(()=>{var Wl="160",ps={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Du=0,hc=1,Uu=2;var Hh=1,Nu=2,wi=3,Wi=0,Tn=1,sn=2;var Hi=0,Vi=1,On=2,uc=3,dc=4,Ou=5,rs=100,Fu=101,Bu=102,fc=103,pc=104,ku=200,zu=201,Hu=202,Vu=203,Qo=204,el=205,$u=206,Gu=207,Wu=208,Xu=209,qu=210,Yu=211,ju=212,Zu=213,Ju=214,Ku=0,Qu=1,ed=2,ya=3,td=4,nd=5,id=6,sd=7,Vh=0,rd=1,ad=2,$i=0,od=1,ld=2,cd=3,hd=4,ud=5,dd=6;var $h=300,Xs=301,qs=302,tl=303,nl=304,Qa=306,il=1e3,ni=1001,sl=1002,_n=1003,mc=1004;var yo=1005;var qn=1006,fd=1007;var xr=1008;var Gi=1009,pd=1010,md=1011,Xl=1012,Gh=1013,ki=1014,zi=1015,br=1016,Wh=1017,Xh=1018,ls=1020,gd=1021,ii=1023,_d=1024,vd=1025,cs=1026,Ys=1027,yd=1028,qh=1029,xd=1030,Yh=1031,jh=1033,xo=33776,bo=33777,Mo=33778,So=33779,gc=35840,_c=35841,vc=35842,yc=35843,Zh=36196,xc=37492,bc=37496,Mc=37808,Sc=37809,wc=37810,Ec=37811,Tc=37812,Ac=37813,Cc=37814,Rc=37815,Pc=37816,Lc=37817,Ic=37818,Dc=37819,Uc=37820,Nc=37821,wo=36492,Oc=36494,Fc=36495,bd=36283,Bc=36284,kc=36285,zc=36286;var xa=2300,ba=2301,Eo=2302,Hc=2400,Vc=2401,$c=2402;var Jh=3e3,hs=3001,Md=3200,Sd=3201,wd=0,Ed=1,Yn="",nn="srgb",Ai="srgb-linear",ql="display-p3",eo="display-p3-linear",Ma="linear",kt="srgb",Sa="rec709",wa="p3";var Ms=7680;var Gc=519,Td=512,Ad=513,Cd=514,Kh=515,Rd=516,Pd=517,Ld=518,Id=519,rl=35044;var Wc="300 es",al=1035,Ei=2e3,Ea=2001,mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xc=1234567,pr=Math.PI/180,Mr=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function Yl(i,e){return(i%e+e)%e}function Dd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ud(i,e,t){return i!==e?(t-i)/(e-i):0}function mr(i,e,t){return(1-t)*i+t*e}function Nd(i,e,t,n){return mr(i,e,1-Math.exp(-t*n))}function Od(i,e=1){return e-Math.abs(Yl(i,e*2)-e)}function Fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zd(i,e){return i+Math.random()*(e-i)}function Hd(i){return i*(.5-Math.random())}function Vd(i){i!==void 0&&(Xc=i);let e=Xc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $d(i){return i*pr}function Gd(i){return i*Mr}function ol(i){return(i&i-1)===0&&i!==0}function Wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ta(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),p=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*p,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var to={DEG2RAD:pr,RAD2DEG:Mr,generateUUID:Ti,clamp:Kt,euclideanModulo:Yl,mapLinear:Dd,inverseLerp:Ud,lerp:mr,damp:Nd,pingpong:Od,smoothstep:Fd,smootherstep:Bd,randInt:kd,randFloat:zd,randFloatSpread:Hd,seededRandom:Vd,degToRad:$d,radToDeg:Gd,isPowerOfTwo:ol,ceilPowerOfTwo:Wd,floorPowerOfTwo:Ta,setQuaternionFromProperEuler:Xd,normalize:Dt,denormalize:pi},Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_t=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],f=n[2],m=n[5],g=n[8],v=s[0],d=s[3],u=s[6],b=s[1],_=s[4],T=s[7],P=s[2],C=s[5],A=s[8];return r[0]=a*v+o*b+l*P,r[3]=a*d+o*_+l*C,r[6]=a*u+o*T+l*A,r[1]=c*v+h*b+p*P,r[4]=c*d+h*_+p*C,r[7]=c*u+h*T+p*A,r[2]=f*v+m*b+g*P,r[5]=f*d+m*_+g*C,r[8]=f*u+m*T+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,f=o*l-h*r,m=c*r-a*l,g=t*p+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=p*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(To.makeScale(e,t)),this}rotate(e){return this.premultiply(To.makeRotation(-e)),this}translate(e,t){return this.premultiply(To.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},To=new _t;function Qh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){let i=Aa("canvas");return i.style.display="block",i}var qc={};function gr(i){i in qc||(qc[i]=!0,console.warn(i))}var Yc=new _t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jc=new _t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$r={[Ai]:{transfer:Ma,primaries:Sa,toReference:i=>i,fromReference:i=>i},[nn]:{transfer:kt,primaries:Sa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[eo]:{transfer:Ma,primaries:wa,toReference:i=>i.applyMatrix3(jc),fromReference:i=>i.applyMatrix3(Yc)},[ql]:{transfer:kt,primaries:wa,toReference:i=>i.convertSRGBToLinear().applyMatrix3(jc),fromReference:i=>i.applyMatrix3(Yc).convertLinearToSRGB()}},Yd=new Set([Ai,eo]),Ut={enabled:!0,_workingColorSpace:Ai,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Yd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=$r[e].toReference,s=$r[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return $r[i].primaries},getTransfer:function(i){return i===Yn?Ma:$r[i].transfer}};function Gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,Ca=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ss===void 0&&(Ss=Aa("canvas")),Ss.width=e.width,Ss.height=e.height;let n=Ss.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ss}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Aa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gs(t[n]/255)*255):t[n]=Gs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jd=0,Ra=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Ti(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Co(s[a].image)):r.push(Co(s[a]))}else r=Co(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zd=0,jn=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=qn,a=xr,o=ii,l=Gi,c=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ti(),this.name="",this.source=new Ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===hs?nn:Yn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case il:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case il:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===nn?hs:Jh}set encoding(e){gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===hs?nn:Yn}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=$h;jn.DEFAULT_ANISOTROPY=1;var rn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],f=l[1],m=l[5],g=l[9],v=l[2],d=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+v)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,T=(m+1)/2,P=(u+1)/2,C=(h+f)/4,A=(p+v)/4,Y=(g+d)/4;return _>T&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=C/n,r=A/n):T>P?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=C/s,r=Y/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=Y/r),this.set(n,s,r,t),this}let b=Math.sqrt((d-g)*(d-g)+(p-v)*(p-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(d-g)/b,this.y=(p-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+m+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(gr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===hs?nn:Yn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new jn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ra(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends ll{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pa=class extends jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cl=class extends jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(p!==v||l!==f||c!==m||h!==g){let d=1-o,u=l*f+c*m+h*g+p*v,b=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let P=Math.sqrt(_),C=Math.atan2(P,u*b);d=Math.sin(d*C)/P,o=Math.sin(o*C)/P}let T=o*b;if(l=l*d+f*T,c=c*d+m*T,h=h*d+g*T,p=p*d+v*T,d===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=P,c*=P,h*=P,p*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*p+l*m-c*f,e[t+1]=l*g+h*f+c*p-o*m,e[t+2]=c*g+h*m+o*f-l*p,e[t+3]=h*g-o*p-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*p+c*m*g,this._y=c*m*p-f*h*g,this._z=c*h*g+f*m*p,this._w=c*h*p-f*m*g;break;case"YXZ":this._x=f*h*p+c*m*g,this._y=c*m*p-f*h*g,this._z=c*h*g-f*m*p,this._w=c*h*p+f*m*g;break;case"ZXY":this._x=f*h*p-c*m*g,this._y=c*m*p+f*h*g,this._z=c*h*g+f*m*p,this._w=c*h*p-f*m*g;break;case"ZYX":this._x=f*h*p-c*m*g,this._y=c*m*p+f*h*g,this._z=c*h*g-f*m*p,this._w=c*h*p+f*m*g;break;case"YZX":this._x=f*h*p+c*m*g,this._y=c*m*p+f*h*g,this._z=c*h*g-f*m*p,this._w=c*h*p-f*m*g;break;case"XZY":this._x=f*h*p-c*m*g,this._y=c*m*p-f*h*g,this._z=c*h*g+f*m*p,this._w=c*h*p+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],f=n+o+p;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*p+this._w*f,this._x=n*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ro=new U,Zc=new si,gi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),Wr.subVectors(this.max,or),ws.subVectors(e.a,or),Es.subVectors(e.b,or),Ts.subVectors(e.c,or),Ui.subVectors(Es,ws),Ni.subVectors(Ts,Es),es.subVectors(ws,Ts);let t=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-es.z,es.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,es.z,0,-es.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-es.y,es.x,0];return!Po(t,ws,Es,Ts,Wr)||(t=[1,0,0,0,1,0,0,0,1],!Po(t,ws,Es,Ts,Wr))?!1:(Xr.crossVectors(Ui,Ni),t=[Xr.x,Xr.y,Xr.z],Po(t,ws,Es,Ts,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},yi=[new U,new U,new U,new U,new U,new U,new U,new U],Kn=new U,Gr=new gi,ws=new U,Es=new U,Ts=new U,Ui=new U,Ni=new U,es=new U,or=new U,Wr=new U,Xr=new U,ts=new U;function Po(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Jd=new gi,lr=new U,Lo=new U,us=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(Lo)),this.expandByPoint(lr.copy(e.center).sub(Lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new U,Io=new U,qr=new U,Oi=new U,Do=new U,Yr=new U,Uo=new U,Xi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Io.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(Io);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qr),o=Oi.dot(this.direction),l=-Oi.dot(qr),c=Oi.lengthSq(),h=Math.abs(1-a*a),p,f,m,g;if(h>0)if(p=a*l-o,f=a*o-l,g=r*h,p>=0)if(f>=-g)if(f<=g){let v=1/h;p*=v,f*=v,m=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;else f<=-g?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+c):f<=g?(p=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Io).addScaledVector(qr,f),m}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){Do.subVectors(t,e),Yr.subVectors(n,e),Uo.crossVectors(Do,Yr);let a=this.direction.dot(Uo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Oi.subVectors(this.origin,e);let l=o*this.direction.dot(Yr.crossVectors(Oi,Yr));if(l<0)return null;let c=o*this.direction.dot(Do.cross(Oi));if(c<0||l+c>a)return null;let h=-o*Oi.dot(Uo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class i{constructor(e,t,n,s,r,a,o,l,c,h,p,f,m,g,v,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,p,f,m,g,v,d)}set(e,t,n,s,r,a,o,l,c,h,p,f,m,g,v,d){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=p,u[14]=f,u[3]=m,u[7]=g,u[11]=v,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*p,g=o*h,v=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=m+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,m=l*p,g=c*h,v=c*p;t[0]=f+v*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,m=l*p,g=c*h,v=c*p;t[0]=f-v*o,t[4]=-a*p,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,m=a*p,g=o*h,v=o*p;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+v,t[1]=l*p,t[5]=v*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*p,t[8]=g*p+m,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*p+g,t[10]=f-v*p}else if(e.order==="XZY"){let f=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=f*p+v,t[5]=a*h,t[9]=m*p-g,t[2]=g*p-m,t[6]=o*h,t[10]=v*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Qd)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Fi.crossVectors(n,Dn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Fi.crossVectors(n,Dn)),Fi.normalize(),jr.crossVectors(Dn,Fi),s[0]=Fi.x,s[4]=jr.x,s[8]=Dn.x,s[1]=Fi.y,s[5]=jr.y,s[9]=Dn.y,s[2]=Fi.z,s[6]=jr.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],f=n[9],m=n[13],g=n[2],v=n[6],d=n[10],u=n[14],b=n[3],_=n[7],T=n[11],P=n[15],C=s[0],A=s[4],Y=s[8],y=s[12],M=s[1],B=s[5],z=s[9],he=s[13],O=s[2],H=s[6],$=s[10],se=s[14],ee=s[3],k=s[7],le=s[11],ce=s[15];return r[0]=a*C+o*M+l*O+c*ee,r[4]=a*A+o*B+l*H+c*k,r[8]=a*Y+o*z+l*$+c*le,r[12]=a*y+o*he+l*se+c*ce,r[1]=h*C+p*M+f*O+m*ee,r[5]=h*A+p*B+f*H+m*k,r[9]=h*Y+p*z+f*$+m*le,r[13]=h*y+p*he+f*se+m*ce,r[2]=g*C+v*M+d*O+u*ee,r[6]=g*A+v*B+d*H+u*k,r[10]=g*Y+v*z+d*$+u*le,r[14]=g*y+v*he+d*se+u*ce,r[3]=b*C+_*M+T*O+P*ee,r[7]=b*A+_*B+T*H+P*k,r[11]=b*Y+_*z+T*$+P*le,r[15]=b*y+_*he+T*se+P*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],f=e[10],m=e[14],g=e[3],v=e[7],d=e[11],u=e[15];return g*(+r*l*p-s*c*p-r*o*f+n*c*f+s*o*m-n*l*m)+v*(+t*l*m-t*c*f+r*a*f-s*a*m+s*c*h-r*l*h)+d*(+t*c*p-t*o*m-r*a*p+n*a*m+r*o*h-n*c*h)+u*(-s*o*h-t*l*p+t*o*f+s*a*p-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],f=e[10],m=e[11],g=e[12],v=e[13],d=e[14],u=e[15],b=p*d*c-v*f*c+v*l*m-o*d*m-p*l*u+o*f*u,_=g*f*c-h*d*c-g*l*m+a*d*m+h*l*u-a*f*u,T=h*v*c-g*p*c+g*o*m-a*v*m-h*o*u+a*p*u,P=g*p*l-h*v*l-g*o*f+a*v*f+h*o*d-a*p*d,C=t*b+n*_+s*T+r*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/C;return e[0]=b*A,e[1]=(v*f*r-p*d*r-v*s*m+n*d*m+p*s*u-n*f*u)*A,e[2]=(o*d*r-v*l*r+v*s*c-n*d*c-o*s*u+n*l*u)*A,e[3]=(p*l*r-o*f*r-p*s*c+n*f*c+o*s*m-n*l*m)*A,e[4]=_*A,e[5]=(h*d*r-g*f*r+g*s*m-t*d*m-h*s*u+t*f*u)*A,e[6]=(g*l*r-a*d*r-g*s*c+t*d*c+a*s*u-t*l*u)*A,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*m+t*l*m)*A,e[8]=T*A,e[9]=(g*p*r-h*v*r-g*n*m+t*v*m+h*n*u-t*p*u)*A,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*u+t*o*u)*A,e[11]=(h*o*r-a*p*r-h*n*c+t*p*c+a*n*m-t*o*m)*A,e[12]=P*A,e[13]=(h*v*s-g*p*s+g*n*f-t*v*f-h*n*d+t*p*d)*A,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*d-t*o*d)*A,e[15]=(a*p*s-h*o*s+h*n*l-t*p*l-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,f=r*c,m=r*h,g=r*p,v=a*h,d=a*p,u=o*p,b=l*c,_=l*h,T=l*p,P=n.x,C=n.y,A=n.z;return s[0]=(1-(v+u))*P,s[1]=(m+T)*P,s[2]=(g-_)*P,s[3]=0,s[4]=(m-T)*C,s[5]=(1-(f+u))*C,s[6]=(d+b)*C,s[7]=0,s[8]=(g+_)*A,s[9]=(d-b)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),a=As.set(s[4],s[5],s[6]).length(),o=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let c=1/r,h=1/a,p=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=p,Qn.elements[9]*=p,Qn.elements[10]*=p,t.setFromRotationMatrix(Qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Ei){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(o===Ei)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ea)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ei){let l=this.elements,c=1/(t-e),h=1/(n-s),p=1/(a-r),f=(t+e)*c,m=(n+s)*h,g,v;if(o===Ei)g=(a+r)*p,v=-2*p;else if(o===Ea)g=r*p,v=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},As=new U,Qn=new Wt,Kd=new U(0,0,0),Qd=new U(1,1,1),Fi=new U,jr=new U,Dn=new U,Jc=new Wt,Kc=new si,La=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};La.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ef=0,Qc=new U,Cs=new si,bi=new Wt,Zr=new U,cr=new U,tf=new U,nf=new si,eh=new U(1,0,0),th=new U(0,1,0),nh=new U(0,0,1),sf={type:"added"},rf={type:"removed"},An=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new La,n=new si,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new _t}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(eh,e)}rotateY(e){return this.rotateOnAxis(th,e)}rotateZ(e){return this.rotateOnAxis(nh,e)}translateOnAxis(e,t){return Qc.copy(e).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eh,e)}translateY(e){return this.translateOnAxis(th,e)}translateZ(e){return this.translateOnAxis(nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zr.copy(e):Zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(cr,Zr,this.up):bi.lookAt(Zr,cr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(bi),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(sf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};An.DEFAULT_UP=new U(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new U,Mi=new U,No=new U,Si=new U,Rs=new U,Ps=new U,ih=new U,Oo=new U,Fo=new U,Bo=new U,Jr=!1,os=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Mi.subVectors(n,t),No.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Mi),l=ei.dot(No),c=Mi.dot(Mi),h=Mi.dot(No),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,m=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getUV(e,t,n,s,r,a,o,l){return Jr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Jr=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(a,Si.y),l.addScaledVector(o,Si.z),l)}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Mi.subVectors(e,t),ei.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),ei.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Jr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Jr=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,n),Ps.subVectors(r,n),Oo.subVectors(e,n);let l=Rs.dot(Oo),c=Ps.dot(Oo);if(l<=0&&c<=0)return t.copy(n);Fo.subVectors(e,s);let h=Rs.dot(Fo),p=Ps.dot(Fo);if(h>=0&&p<=h)return t.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Rs,a);Bo.subVectors(e,r);let m=Rs.dot(Bo),g=Ps.dot(Bo);if(g>=0&&m<=g)return t.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ps,o);let d=h*g-m*p;if(d<=0&&p-h>=0&&m-g>=0)return ih.subVectors(r,s),o=(p-h)/(p-h+(m-g)),t.copy(s).addScaledVector(ih,o);let u=1/(d+v+f);return a=v*u,o=f*u,t.copy(n).addScaledVector(Rs,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function ko(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ut.workingColorSpace){if(e=Yl(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ko(a,r,e+1/3),this.g=ko(a,r,e),this.b=ko(a,r,e-1/3)}return Ut.toWorkingColorSpace(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return Ut.fromWorkingColorSpace(cn.copy(this),e),Math.round(Kt(cn.r*255,0,255))*65536+Math.round(Kt(cn.g*255,0,255))*256+Math.round(Kt(cn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.fromWorkingColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=nn){Ut.fromWorkingColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Kr);let n=mr(Bi.h,Kr.h,t),s=mr(Bi.s,Kr.s,t),r=mr(Bi.l,Kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new pt;pt.NAMES=eu;var af=0,Ri=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=Vi,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=el,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==el&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ya&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xt=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new U,Qr=new Be,Nn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rl&&(e.usage=this.usage),e}};var Ia=class extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Da=class extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}};var of=0,Xn=new Wt,zo=new An,Ls=new U,Un=new gi,hr=new gi,Jt=new U,$t=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qh(e)?Da:Ia)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _t().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new wt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Un.min,hr.min),Un.expandByPoint(Jt),Jt.addVectors(Un.max,hr.max),Un.expandByPoint(Jt)):(Un.expandByPoint(hr.min),Un.expandByPoint(hr.max))}Un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Jt.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(e,c),Jt.add(Ls)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let M=0;M<o;M++)c[M]=new U,h[M]=new U;let p=new U,f=new U,m=new U,g=new Be,v=new Be,d=new Be,u=new U,b=new U;function _(M,B,z){p.fromArray(s,M*3),f.fromArray(s,B*3),m.fromArray(s,z*3),g.fromArray(a,M*2),v.fromArray(a,B*2),d.fromArray(a,z*2),f.sub(p),m.sub(p),v.sub(g),d.sub(g);let he=1/(v.x*d.y-d.x*v.y);isFinite(he)&&(u.copy(f).multiplyScalar(d.y).addScaledVector(m,-v.y).multiplyScalar(he),b.copy(m).multiplyScalar(v.x).addScaledVector(f,-d.x).multiplyScalar(he),c[M].add(u),c[B].add(u),c[z].add(u),h[M].add(b),h[B].add(b),h[z].add(b))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let M=0,B=T.length;M<B;++M){let z=T[M],he=z.start,O=z.count;for(let H=he,$=he+O;H<$;H+=3)_(n[H+0],n[H+1],n[H+2])}let P=new U,C=new U,A=new U,Y=new U;function y(M){A.fromArray(r,M*3),Y.copy(A);let B=c[M];P.copy(B),P.sub(A.multiplyScalar(A.dot(B))).normalize(),C.crossVectors(Y,B);let he=C.dot(h[M])<0?-1:1;l[M*4]=P.x,l[M*4+1]=P.y,l[M*4+2]=P.z,l[M*4+3]=he}for(let M=0,B=T.length;M<B;++M){let z=T[M],he=z.start,O=z.count;for(let H=he,$=he+O;H<$;H+=3)y(n[H+0]),y(n[H+1]),y(n[H+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,p=new U;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),v=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,d),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let u=0;u<h;u++)f[g++]=c[m++]}return new Nn(f,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let m=c[p];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,m=p.length;f<m;f++)h.push(p[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sh=new Wt,ns=new Xi,ea=new us,rh=new U,Is=new U,Ds=new U,Us=new U,Ho=new U,ta=new U,na=new Be,ia=new Be,sa=new Be,ah=new U,oh=new U,lh=new U,ra=new U,aa=new U,vt=class extends An{constructor(e=new $t,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(Ho.fromBufferAttribute(p,e),a?ta.addScaledVector(Ho,h):ta.addScaledVector(Ho.sub(t),h))}t.add(ta)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(ea.containsPoint(ns.origin)===!1&&(ns.intersectSphere(ea,rh)===null||ns.origin.distanceToSquared(rh)>(e.far-e.near)**2))&&(sh.copy(r).invert(),ns.copy(e.ray).applyMatrix4(sh),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let d=f[g],u=a[d.materialIndex],b=Math.max(d.start,m.start),_=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let T=b,P=_;T<P;T+=3){let C=o.getX(T),A=o.getX(T+1),Y=o.getX(T+2);s=oa(this,u,e,n,c,h,p,C,A,Y),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=g,u=v;d<u;d+=3){let b=o.getX(d),_=o.getX(d+1),T=o.getX(d+2);s=oa(this,a,e,n,c,h,p,b,_,T),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let d=f[g],u=a[d.materialIndex],b=Math.max(d.start,m.start),_=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let T=b,P=_;T<P;T+=3){let C=T,A=T+1,Y=T+2;s=oa(this,u,e,n,c,h,p,C,A,Y),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=g,u=v;d<u;d+=3){let b=d,_=d+1,T=d+2;s=oa(this,a,e,n,c,h,p,b,_,T),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function lf(i,e,t,n,s,r,a,o){let l;if(e.side===Tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Wi,o),l===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(aa);return c<t.near||c>t.far?null:{distance:c,point:aa.clone(),object:i}}function oa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Is),i.getVertexPosition(l,Ds),i.getVertexPosition(c,Us);let h=lf(i,e,t,n,Is,Ds,Us,ra);if(h){s&&(na.fromBufferAttribute(s,o),ia.fromBufferAttribute(s,l),sa.fromBufferAttribute(s,c),h.uv=os.getInterpolation(ra,Is,Ds,Us,na,ia,sa,new Be)),r&&(na.fromBufferAttribute(r,o),ia.fromBufferAttribute(r,l),sa.fromBufferAttribute(r,c),h.uv1=os.getInterpolation(ra,Is,Ds,Us,na,ia,sa,new Be),h.uv2=h.uv1),a&&(ah.fromBufferAttribute(a,o),oh.fromBufferAttribute(a,l),lh.fromBufferAttribute(a,c),h.normal=os.getInterpolation(ra,Is,Ds,Us,ah,oh,lh,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new U,materialIndex:0};os.getNormal(Is,Ds,Us,p.normal),h.face=p}return h}var wr=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(p,2));function g(v,d,u,b,_,T,P,C,A,Y,y){let M=T/A,B=P/Y,z=T/2,he=P/2,O=C/2,H=A+1,$=Y+1,se=0,ee=0,k=new U;for(let le=0;le<$;le++){let ce=le*B-he;for(let Ie=0;Ie<H;Ie++){let J=Ie*M-z;k[v]=J*b,k[d]=ce*_,k[u]=O,c.push(k.x,k.y,k.z),k[v]=0,k[d]=0,k[u]=C>0?1:-1,h.push(k.x,k.y,k.z),p.push(Ie/A),p.push(1-le/Y),se+=1}}for(let le=0;le<Y;le++)for(let ce=0;ce<A;ce++){let Ie=f+ce+H*le,J=f+ce+H*(le+1),oe=f+(ce+1)+H*(le+1),Pe=f+(ce+1)+H*le;l.push(Ie,J,Pe),l.push(J,oe,Pe),ee+=6}o.addGroup(m,ee,y),m+=ee,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=js(i[t]);for(let s in n)e[s]=n[s]}return e}function cf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tu(i){return i.getRenderTarget()===null?i.outputColorSpace:Ut.workingColorSpace}var hf={clone:js,merge:gn},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=cf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ua=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=class extends Ua{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ns=-90,Os=1,hl=class extends An{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Ns,Os,e,t);s.layers=this.layers,this.add(s);let r=new vn(Ns,Os,e,t);r.layers=this.layers,this.add(r);let a=new vn(Ns,Os,e,t);a.layers=this.layers,this.add(a);let o=new vn(Ns,Os,e,t);o.layers=this.layers,this.add(o);let l=new vn(Ns,Os,e,t);l.layers=this.layers,this.add(l);let c=new vn(Ns,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(p,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Na=class extends jn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Xs,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ul=class extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(gr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===hs?nn:Yn),this.texture=new Na(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wr(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Hi});r.uniforms.tEquirect.value=t;let a=new vt(s,r),o=t.minFilter;return t.minFilter===xr&&(t.minFilter=qn),new hl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Vo=new U,ff=new U,pf=new _t,ti=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vo.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pf.getNormalMatrix(e),s=this.coplanarPoint(Vo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new us,la=new U,Oa=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ei){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],p=s[6],f=s[7],m=s[8],g=s[9],v=s[10],d=s[11],u=s[12],b=s[13],_=s[14],T=s[15];if(n[0].setComponents(l-r,f-c,d-m,T-u).normalize(),n[1].setComponents(l+r,f+c,d+m,T+u).normalize(),n[2].setComponents(l+a,f+h,d+g,T+b).normalize(),n[3].setComponents(l-a,f-h,d-g,T-b).normalize(),n[4].setComponents(l-o,f-p,d-v,T-_).normalize(),t===Ei)n[5].setComponents(l+o,f+p,d+v,T+_).normalize();else if(t===Ea)n[5].setComponents(o,p,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mf(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let p=c.array,f=c.usage,m=p.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,p,f),c.onUploadCallback();let v;if(p instanceof Float32Array)v=i.FLOAT;else if(p instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)v=i.SHORT;else if(p instanceof Uint32Array)v=i.UNSIGNED_INT;else if(p instanceof Int32Array)v=i.INT;else if(p instanceof Int8Array)v=i.BYTE;else if(p instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:v,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,p){let f=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(p,c),m.count===-1&&g.length===0&&i.bufferSubData(p,0,f),g.length!==0){for(let v=0,d=g.length;v<d;v++){let u=g[v];t?i.bufferSubData(p,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):i.bufferSubData(p,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(p,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(p,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let p=n.get(c);if(p===void 0)n.set(c,s(c,h));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,c,h),p.version=c.version}}return{get:a,remove:o,update:l}}var Er=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=e/o,f=t/l,m=[],g=[],v=[],d=[];for(let u=0;u<h;u++){let b=u*f-a;for(let _=0;_<c;_++){let T=_*p-r;g.push(T,-b,0),v.push(0,0,1),d.push(_/o),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){let _=b+c*u,T=b+c*(u+1),P=b+1+c*(u+1),C=b+1+c*u;m.push(_,T,C),m.push(T,P,C)}this.setIndex(m),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mf=`#ifdef USE_AOMAP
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
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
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
#endif`,Pf=`#ifdef USE_BUMPMAP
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,kf=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,zf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",qf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Yf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ip=`#ifdef USE_GRADIENTMAP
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
}`,sp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,cp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pp=`PhysicalMaterial material;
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
#endif`,mp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,gp=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Mp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tp=`#if defined( USE_POINTS_UV )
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
#endif`,Ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hm=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Sm=`#define DISTANCE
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
}`,wm=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rm=`#include <common>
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
}`,Pm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Lm=`#define LAMBERT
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
}`,Im=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Dm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Nm=`#define NORMAL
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
}`,Om=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fm=`#define PHONG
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
}`,Bm=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,km=`#define STANDARD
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
}`,zm=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Hm=`#define TOON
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
}`,Vm=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$m=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Wm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Xm=`uniform vec3 color;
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
}`,qm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Ym=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ft={alphahash_fragment:gf,alphahash_pars_fragment:_f,alphamap_fragment:vf,alphamap_pars_fragment:yf,alphatest_fragment:xf,alphatest_pars_fragment:bf,aomap_fragment:Mf,aomap_pars_fragment:Sf,batching_pars_vertex:wf,batching_vertex:Ef,begin_vertex:Tf,beginnormal_vertex:Af,bsdfs:Cf,iridescence_fragment:Rf,bumpmap_pars_fragment:Pf,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Uf,color_fragment:Nf,color_pars_fragment:Of,color_pars_vertex:Ff,color_vertex:Bf,common:kf,cube_uv_reflection_fragment:zf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Vf,displacementmap_vertex:$f,emissivemap_fragment:Gf,emissivemap_pars_fragment:Wf,colorspace_fragment:Xf,colorspace_pars_fragment:qf,envmap_fragment:Yf,envmap_common_pars_fragment:jf,envmap_pars_fragment:Zf,envmap_pars_vertex:Jf,envmap_physical_pars_fragment:cp,envmap_vertex:Kf,fog_vertex:Qf,fog_pars_vertex:ep,fog_fragment:tp,fog_pars_fragment:np,gradientmap_pars_fragment:ip,lightmap_fragment:sp,lightmap_pars_fragment:rp,lights_lambert_fragment:ap,lights_lambert_pars_fragment:op,lights_pars_begin:lp,lights_toon_fragment:hp,lights_toon_pars_fragment:up,lights_phong_fragment:dp,lights_phong_pars_fragment:fp,lights_physical_fragment:pp,lights_physical_pars_fragment:mp,lights_fragment_begin:gp,lights_fragment_maps:_p,lights_fragment_end:vp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:xp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:Mp,map_fragment:Sp,map_pars_fragment:wp,map_particle_fragment:Ep,map_particle_pars_fragment:Tp,metalnessmap_fragment:Ap,metalnessmap_pars_fragment:Cp,morphcolor_vertex:Rp,morphnormal_vertex:Pp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Ip,normal_fragment_begin:Dp,normal_fragment_maps:Up,normal_pars_fragment:Np,normal_pars_vertex:Op,normal_vertex:Fp,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:zp,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:Vp,opaque_fragment:$p,packing:Gp,premultiplied_alpha_fragment:Wp,project_vertex:Xp,dithering_fragment:qp,dithering_pars_fragment:Yp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:Jp,shadowmap_pars_vertex:Kp,shadowmap_vertex:Qp,shadowmask_pars_fragment:em,skinbase_vertex:tm,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:am,tonemapping_fragment:om,tonemapping_pars_fragment:lm,transmission_fragment:cm,transmission_pars_fragment:hm,uv_pars_fragment:um,uv_pars_vertex:dm,uv_vertex:fm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:_m,backgroundCube_frag:vm,cube_vert:ym,cube_frag:xm,depth_vert:bm,depth_frag:Mm,distanceRGBA_vert:Sm,distanceRGBA_frag:wm,equirect_vert:Em,equirect_frag:Tm,linedashed_vert:Am,linedashed_frag:Cm,meshbasic_vert:Rm,meshbasic_frag:Pm,meshlambert_vert:Lm,meshlambert_frag:Im,meshmatcap_vert:Dm,meshmatcap_frag:Um,meshnormal_vert:Nm,meshnormal_frag:Om,meshphong_vert:Fm,meshphong_frag:Bm,meshphysical_vert:km,meshphysical_frag:zm,meshtoon_vert:Hm,meshtoon_frag:Vm,points_vert:$m,points_frag:Gm,shadow_vert:Wm,shadow_frag:Xm,sprite_vert:qm,sprite_frag:Ym},De={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},fi={basic:{uniforms:gn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:gn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new pt(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:gn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:gn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:gn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new pt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:gn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:gn([De.points,De.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:gn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:gn([De.common,De.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:gn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:gn([De.sprite,De.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:gn([De.common,De.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:gn([De.lights,De.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};fi.physical={uniforms:gn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var ca={r:0,b:0,g:0};function jm(i,e,t,n,s,r,a){let o=new pt(0),l=r===!0?0:1,c,h,p=null,f=0,m=null;function g(d,u){let b=!1,_=u.isScene===!0?u.background:null;_&&_.isTexture&&(_=(u.backgroundBlurriness>0?t:e).get(_)),_===null?v(o,l):_&&_.isColor&&(v(_,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Qa)?(h===void 0&&(h=new vt(new wr(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:js(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=Ut.getTransfer(_.colorSpace)!==kt,(p!==_||f!==_.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,p=_,f=_.version,m=i.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new vt(new Er(2,2),new Zn({name:"BackgroundMaterial",uniforms:js(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=Ut.getTransfer(_.colorSpace)!==kt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(p!==_||f!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,p=_,f=_.version,m=i.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function v(d,u){d.getRGB(ca,tu(i)),n.buffers.color.setClear(ca.r,ca.g,ca.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(d,u=1){o.set(d),l=u,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,v(o,l)},render:g}}function Zm(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=d(null),c=l,h=!1;function p(O,H,$,se,ee){let k=!1;if(a){let le=v(se,$,H);c!==le&&(c=le,m(c.object)),k=u(O,se,$,ee),k&&b(O,se,$,ee)}else{let le=H.wireframe===!0;(c.geometry!==se.id||c.program!==$.id||c.wireframe!==le)&&(c.geometry=se.id,c.program=$.id,c.wireframe=le,k=!0)}ee!==null&&t.update(ee,i.ELEMENT_ARRAY_BUFFER),(k||h)&&(h=!1,Y(O,H,$,se),ee!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ee).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(O){return n.isWebGL2?i.bindVertexArray(O):r.bindVertexArrayOES(O)}function g(O){return n.isWebGL2?i.deleteVertexArray(O):r.deleteVertexArrayOES(O)}function v(O,H,$){let se=$.wireframe===!0,ee=o[O.id];ee===void 0&&(ee={},o[O.id]=ee);let k=ee[H.id];k===void 0&&(k={},ee[H.id]=k);let le=k[se];return le===void 0&&(le=d(f()),k[se]=le),le}function d(O){let H=[],$=[],se=[];for(let ee=0;ee<s;ee++)H[ee]=0,$[ee]=0,se[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:$,attributeDivisors:se,object:O,attributes:{},index:null}}function u(O,H,$,se){let ee=c.attributes,k=H.attributes,le=0,ce=$.getAttributes();for(let Ie in ce)if(ce[Ie].location>=0){let oe=ee[Ie],Pe=k[Ie];if(Pe===void 0&&(Ie==="instanceMatrix"&&O.instanceMatrix&&(Pe=O.instanceMatrix),Ie==="instanceColor"&&O.instanceColor&&(Pe=O.instanceColor)),oe===void 0||oe.attribute!==Pe||Pe&&oe.data!==Pe.data)return!0;le++}return c.attributesNum!==le||c.index!==se}function b(O,H,$,se){let ee={},k=H.attributes,le=0,ce=$.getAttributes();for(let Ie in ce)if(ce[Ie].location>=0){let oe=k[Ie];oe===void 0&&(Ie==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),Ie==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor));let Pe={};Pe.attribute=oe,oe&&oe.data&&(Pe.data=oe.data),ee[Ie]=Pe,le++}c.attributes=ee,c.attributesNum=le,c.index=se}function _(){let O=c.newAttributes;for(let H=0,$=O.length;H<$;H++)O[H]=0}function T(O){P(O,0)}function P(O,H){let $=c.newAttributes,se=c.enabledAttributes,ee=c.attributeDivisors;$[O]=1,se[O]===0&&(i.enableVertexAttribArray(O),se[O]=1),ee[O]!==H&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,H),ee[O]=H)}function C(){let O=c.newAttributes,H=c.enabledAttributes;for(let $=0,se=H.length;$<se;$++)H[$]!==O[$]&&(i.disableVertexAttribArray($),H[$]=0)}function A(O,H,$,se,ee,k,le){le===!0?i.vertexAttribIPointer(O,H,$,ee,k):i.vertexAttribPointer(O,H,$,se,ee,k)}function Y(O,H,$,se){if(n.isWebGL2===!1&&(O.isInstancedMesh||se.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let ee=se.attributes,k=$.getAttributes(),le=H.defaultAttributeValues;for(let ce in k){let Ie=k[ce];if(Ie.location>=0){let J=ee[ce];if(J===void 0&&(ce==="instanceMatrix"&&O.instanceMatrix&&(J=O.instanceMatrix),ce==="instanceColor"&&O.instanceColor&&(J=O.instanceColor)),J!==void 0){let oe=J.normalized,Pe=J.itemSize,He=t.get(J);if(He===void 0)continue;let $e=He.buffer,it=He.type,Oe=He.bytesPerElement,ze=n.isWebGL2===!0&&(it===i.INT||it===i.UNSIGNED_INT||J.gpuType===Gh);if(J.isInterleavedBufferAttribute){let at=J.data,Z=at.stride,Lt=J.offset;if(at.isInstancedInterleavedBuffer){for(let Ve=0;Ve<Ie.locationSize;Ve++)P(Ie.location+Ve,at.meshPerAttribute);O.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ve=0;Ve<Ie.locationSize;Ve++)T(Ie.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Ve=0;Ve<Ie.locationSize;Ve++)A(Ie.location+Ve,Pe/Ie.locationSize,it,oe,Z*Oe,(Lt+Pe/Ie.locationSize*Ve)*Oe,ze)}else{if(J.isInstancedBufferAttribute){for(let at=0;at<Ie.locationSize;at++)P(Ie.location+at,J.meshPerAttribute);O.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let at=0;at<Ie.locationSize;at++)T(Ie.location+at);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let at=0;at<Ie.locationSize;at++)A(Ie.location+at,Pe/Ie.locationSize,it,oe,Pe*Oe,Pe/Ie.locationSize*at*Oe,ze)}}else if(le!==void 0){let oe=le[ce];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(Ie.location,oe);break;case 3:i.vertexAttrib3fv(Ie.location,oe);break;case 4:i.vertexAttrib4fv(Ie.location,oe);break;default:i.vertexAttrib1fv(Ie.location,oe)}}}}C()}function y(){z();for(let O in o){let H=o[O];for(let $ in H){let se=H[$];for(let ee in se)g(se[ee].object),delete se[ee];delete H[$]}delete o[O]}}function M(O){if(o[O.id]===void 0)return;let H=o[O.id];for(let $ in H){let se=H[$];for(let ee in se)g(se[ee].object),delete se[ee];delete H[$]}delete o[O.id]}function B(O){for(let H in o){let $=o[H];if($[O.id]===void 0)continue;let se=$[O.id];for(let ee in se)g(se[ee].object),delete se[ee];delete $[O.id]}}function z(){he(),h=!0,c!==l&&(c=l,m(c.object))}function he(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:z,resetDefaultState:he,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:B,initAttributes:_,enableAttribute:T,disableUnusedAttributes:C}}function Jm(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,p){i.drawArrays(r,h,p),t.update(p,r,1)}function l(h,p,f){if(f===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,p,f),t.update(p,r,f)}function c(h,p,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],p[g]);else{m.multiDrawArraysWEBGL(r,h,0,p,0,f);let g=0;for(let v=0;v<f;v++)g+=p[v];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Km(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),d=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,T=a||e.has("OES_texture_float"),P=_&&T,C=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:p,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:d,maxVaryings:u,maxFragmentUniforms:b,vertexTextures:_,floatFragmentTextures:T,floatVertexTextures:P,maxSamples:C}}function Qm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ti,o=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let m=p.length!==0||f||n!==0||s;return s=f,n=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,m){let g=p.clippingPlanes,v=p.clipIntersection,d=p.clipShadows,u=i.get(p);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let b=r?0:n,_=b*4,T=u.clippingState||null;l.value=T,T=h(g,f,_,m);for(let P=0;P!==_;++P)T[P]=t[P];u.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,f,m,g){let v=p!==null?p.length:0,d=null;if(v!==0){if(d=l.value,g!==!0||d===null){let u=m+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(d===null||d.length<u)&&(d=new Float32Array(u));for(let _=0,T=m;_!==v;++_,T+=4)a.copy(p[_]).applyMatrix4(b,o),a.normal.toArray(d,T),d[T+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function eg(i){let e=new WeakMap;function t(a,o){return o===tl?a.mapping=Xs:o===nl&&(a.mapping=qs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===tl||o===nl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ul(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var dl=class extends Ua{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vs=4,ch=[.125,.215,.35,.446,.526,.582],as=20,$o=new dl,hh=new pt,Go=null,Wo=0,Xo=0,ss=(1+Math.sqrt(5))/2,Fs=1/ss,uh=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,ss,Fs),new U(0,ss,-Fs),new U(Fs,0,ss),new U(-Fs,0,ss),new U(ss,Fs,0),new U(-ss,Fs,0)],Fa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Go=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Go,Wo,Xo),e.scissorTest=!1,ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Go=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:br,format:ii,colorSpace:Ai,depthBuffer:!1},s=dh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(r)),this._blurMaterial=ng(r,e,t)}return s}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,$o)}_sceneToCubeUV(e,t,n,s){let o=new vn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,f=h.toneMapping;h.getClearColor(hh),h.toneMapping=$i,h.autoClear=!1;let m=new Xt({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),g=new vt(new wr,m),v=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,v=!0):(m.color.copy(hh),v=!0);for(let u=0;u<6;u++){let b=u%3;b===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):b===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));let _=this._cubeSize;ha(s,b*_,u>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=p,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Xs||e.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new vt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ha(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,$o)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=uh[(s-1)%uh.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new vt(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*as-1),v=r/g,d=isFinite(r)?1+Math.floor(h*v):as;d>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${as}`);let u=[],b=0;for(let A=0;A<as;++A){let Y=A/v,y=Math.exp(-Y*Y/2);u.push(y),A===0?b+=y:A<d&&(b+=2*y)}for(let A=0;A<u.length;A++)u[A]=u[A]/b;f.envMap.value=e.texture,f.samples.value=d,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let T=this._sizeLods[s],P=3*T*(s>_-Vs?s-_+Vs:0),C=4*(this._cubeSize-T);ha(t,P,C,3*T,2*T),l.setRenderTarget(t),l.render(p,$o)}};function tg(i){let e=[],t=[],n=[],s=i,r=i-Vs+1+ch.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Vs?l=ch[a-i+Vs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,p=1+c,f=[h,h,p,h,p,p,h,h,p,p,h,p],m=6,g=6,v=3,d=2,u=1,b=new Float32Array(v*g*m),_=new Float32Array(d*g*m),T=new Float32Array(u*g*m);for(let C=0;C<m;C++){let A=C%3*2/3-1,Y=C>2?0:-1,y=[A,Y,0,A+2/3,Y,0,A+2/3,Y+1,0,A,Y,0,A+2/3,Y+1,0,A,Y+1,0];b.set(y,v*g*C),_.set(f,d*g*C);let M=[C,C,C,C,C,C];T.set(M,u*g*C)}let P=new $t;P.setAttribute("position",new Nn(b,v)),P.setAttribute("uv",new Nn(_,d)),P.setAttribute("faceIndex",new Nn(T,u)),e.push(P),s>Vs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function dh(i,e,t){let n=new Ci(i,e,t);return n.texture.mapping=Qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ng(i,e,t){let n=new Float32Array(as),s=new U(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jl(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function fh(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jl(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function ph(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function jl(){return`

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
	`}function ig(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===tl||l===nl,h=l===Xs||l===qs;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let p=e.get(o);return t===null&&(t=new Fa(i)),p=c?t.fromEquirectangular(o,p):t.fromCubemap(o,p),e.set(o,p),p.texture}else{if(e.has(o))return e.get(o).texture;{let p=o.image;if(c&&p&&p.height>0||h&&p&&s(p)){t===null&&(t=new Fa(i));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function sg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rg(i,e,t,n){let s={},r=new WeakMap;function a(p){let f=p.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let d=0,u=v.length;d<u;d++)e.remove(v[d])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(p,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(p){let f=p.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=p.morphAttributes;for(let g in m){let v=m[g];for(let d=0,u=v.length;d<u;d++)e.update(v[d],i.ARRAY_BUFFER)}}function c(p){let f=[],m=p.index,g=p.attributes.position,v=0;if(m!==null){let b=m.array;v=m.version;for(let _=0,T=b.length;_<T;_+=3){let P=b[_+0],C=b[_+1],A=b[_+2];f.push(P,C,C,A,A,P)}}else if(g!==void 0){let b=g.array;v=g.version;for(let _=0,T=b.length/3-1;_<T;_+=3){let P=_+0,C=_+1,A=_+2;f.push(P,C,C,A,A,P)}}else return;let d=new(Qh(f)?Da:Ia)(f,1);d.version=v;let u=r.get(p);u&&e.remove(u),r.set(p,d)}function h(p){let f=r.get(p);if(f){let m=p.index;m!==null&&f.version<m.version&&c(p)}else c(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function ag(i,e,t,n){let s=n.isWebGL2,r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,o,m*l),t.update(g,r,1)}function p(m,g,v){if(v===0)return;let d,u;if(s)d=i,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[u](r,g,o,m*l,v),t.update(g,r,v)}function f(m,g,v){if(v===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<v;u++)this.render(m[u]/l,g[u]);else{d.multiDrawElementsWEBGL(r,g,0,o,m,0,v);let u=0;for(let b=0;b<v;b++)u+=g[b];t.update(u,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=p,this.renderMultiDraw=f}function og(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lg(i,e){return i[0]-e[0]}function cg(i,e){return Math.abs(e[1])-Math.abs(i[1])}function hg(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new rn,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,p){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,v=r.get(h);if(v===void 0||v.count!==g){let O=function(){z.dispose(),r.delete(h),h.removeEventListener("dispose",O)};v!==void 0&&v.texture.dispose();let b=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],Y=0;b===!0&&(Y=1),_===!0&&(Y=2),T===!0&&(Y=3);let y=h.attributes.position.count*Y,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let B=new Float32Array(y*M*4*g),z=new Pa(B,y,M,g);z.type=zi,z.needsUpdate=!0;let he=Y*4;for(let H=0;H<g;H++){let $=P[H],se=C[H],ee=A[H],k=y*M*4*H;for(let le=0;le<$.count;le++){let ce=le*he;b===!0&&(a.fromBufferAttribute($,le),B[k+ce+0]=a.x,B[k+ce+1]=a.y,B[k+ce+2]=a.z,B[k+ce+3]=0),_===!0&&(a.fromBufferAttribute(se,le),B[k+ce+4]=a.x,B[k+ce+5]=a.y,B[k+ce+6]=a.z,B[k+ce+7]=0),T===!0&&(a.fromBufferAttribute(ee,le),B[k+ce+8]=a.x,B[k+ce+9]=a.y,B[k+ce+10]=a.z,B[k+ce+11]=ee.itemSize===4?a.w:1)}}v={count:g,texture:z,size:new Be(y,M)},r.set(h,v),h.addEventListener("dispose",O)}let d=0;for(let b=0;b<f.length;b++)d+=f[b];let u=h.morphTargetsRelative?1:1-d;p.getUniforms().setValue(i,"morphTargetBaseInfluence",u),p.getUniforms().setValue(i,"morphTargetInfluences",f),p.getUniforms().setValue(i,"morphTargetsTexture",v.texture,t),p.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let m=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let _=0;_<m;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<m;_++){let T=g[_];T[0]=_,T[1]=f[_]}g.sort(cg);for(let _=0;_<8;_++)_<m&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(lg);let v=h.morphAttributes.position,d=h.morphAttributes.normal,u=0;for(let _=0;_<8;_++){let T=o[_],P=T[0],C=T[1];P!==Number.MAX_SAFE_INTEGER&&C?(v&&h.getAttribute("morphTarget"+_)!==v[P]&&h.setAttribute("morphTarget"+_,v[P]),d&&h.getAttribute("morphNormal"+_)!==d[P]&&h.setAttribute("morphNormal"+_,d[P]),s[_]=C,u+=C):(v&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),d&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let b=h.morphTargetsRelative?1:1-u;p.getUniforms().setValue(i,"morphTargetBaseInfluence",b),p.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function ug(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,p=e.get(l,h);if(s.get(p)!==c&&(e.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return p}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Ba=class extends jn{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:cs,h!==cs&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=ki),n===void 0&&h===Ys&&(n=ls),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},iu=new jn,su=new Ba(1,1);su.compareFunction=Kh;var ru=new Pa,au=new cl,ou=new Na,mh=[],gh=[],_h=new Float32Array(16),vh=new Float32Array(9),yh=new Float32Array(4);function Ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mh[s];if(r===void 0&&(r=new Float32Array(s),mh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function no(i,e){let t=gh[e];t===void 0&&(t=new Int32Array(e),gh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,n))return;yh.set(n),i.uniformMatrix2fv(this.addr,!1,yh),jt(t,n)}}function _g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,n))return;vh.set(n),i.uniformMatrix3fv(this.addr,!1,vh),jt(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,n))return;_h.set(n),i.uniformMatrix4fv(this.addr,!1,_h),jt(t,n)}}function yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Sg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?su:iu;t.setTexture2D(e||r,s)}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||au,s)}function Rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ou,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ru,s)}function Lg(i){switch(i){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return xg;case 35668:case 35672:return bg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return wg;case 36295:return Eg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Pg}}function Ig(i,e){i.uniform1fv(this.addr,e)}function Dg(i,e){let t=Ks(e,this.size,2);i.uniform2fv(this.addr,t)}function Ug(i,e){let t=Ks(e,this.size,3);i.uniform3fv(this.addr,t)}function Ng(i,e){let t=Ks(e,this.size,4);i.uniform4fv(this.addr,t)}function Og(i,e){let t=Ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fg(i,e){let t=Ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bg(i,e){let t=Ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kg(i,e){i.uniform1iv(this.addr,e)}function zg(i,e){i.uniform2iv(this.addr,e)}function Hg(i,e){i.uniform3iv(this.addr,e)}function Vg(i,e){i.uniform4iv(this.addr,e)}function $g(i,e){i.uniform1uiv(this.addr,e)}function Gg(i,e){i.uniform2uiv(this.addr,e)}function Wg(i,e){i.uniform3uiv(this.addr,e)}function Xg(i,e){i.uniform4uiv(this.addr,e)}function qg(i,e,t){let n=this.cache,s=e.length,r=no(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||iu,r[a])}function Yg(i,e,t){let n=this.cache,s=e.length,r=no(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||au,r[a])}function jg(i,e,t){let n=this.cache,s=e.length,r=no(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ou,r[a])}function Zg(i,e,t){let n=this.cache,s=e.length,r=no(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ru,r[a])}function Jg(i){switch(i){case 5126:return Ig;case 35664:return Dg;case 35665:return Ug;case 35666:return Ng;case 35674:return Og;case 35675:return Fg;case 35676:return Bg;case 5124:case 35670:return kg;case 35667:case 35671:return zg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return $g;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Zg}}var fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lg(t.type)}},pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jg(t.type)}},ml=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},qo=/(\w+)(\])?(\[|\.)?/g;function xh(i,e){i.seq.push(e),i.map[e.id]=e}function Kg(i,e,t){let n=i.name,s=n.length;for(qo.lastIndex=0;;){let r=qo.exec(n),a=qo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xh(t,c===void 0?new fl(o,i,e):new pl(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new ml(o),xh(t,p)),t=p}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Kg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function bh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qg=37297,e0=0;function t0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function n0(i){let e=Ut.getPrimaries(Ut.workingColorSpace),t=Ut.getPrimaries(i),n;switch(e===t?n="":e===wa&&t===Sa?n="LinearDisplayP3ToLinearSRGB":e===Sa&&t===wa&&(n="LinearSRGBToLinearDisplayP3"),i){case Ai:case eo:return[n,"LinearTransferOETF"];case nn:case ql:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Mh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+t0(i.getShaderSource(e),a)}else return s}function i0(i,e){let t=n0(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function s0(i,e){let t;switch(e){case od:t="Linear";break;case ld:t="Reinhard";break;case cd:t="OptimizedCineon";break;case hd:t="ACESFilmic";break;case dd:t="AgX";break;case ud:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function r0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter($s).join(`
`)}function a0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter($s).join(`
`)}function o0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function $s(i){return i!==""}function Sh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c0=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(c0,u0)}var h0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function u0(i,e){let t=ft[e];if(t===void 0){let n=h0.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gl(t)}var d0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(i){return i.replace(d0,f0)}function f0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Th(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function p0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function m0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case Qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function g0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function _0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vh:e="ENVMAP_BLENDING_MULTIPLY";break;case rd:e="ENVMAP_BLENDING_MIX";break;case ad:e="ENVMAP_BLENDING_ADD";break}return e}function v0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function y0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=p0(t),c=m0(t),h=g0(t),p=_0(t),f=v0(t),m=t.isWebGL2?"":r0(t),g=a0(t),v=o0(r),d=s.createProgram(),u,b,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter($s).join(`
`),u.length>0&&(u+=`
`),b=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter($s).join(`
`),b.length>0&&(b+=`
`)):(u=[Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),b=[m,Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?ft.tonemapping_pars_fragment:"",t.toneMapping!==$i?s0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,i0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),a=gl(a),a=Sh(a,t),a=wh(a,t),o=gl(o),o=Sh(o,t),o=wh(o,t),a=Eh(a),o=Eh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let T=_+u+a,P=_+b+o,C=bh(s,s.VERTEX_SHADER,T),A=bh(s,s.FRAGMENT_SHADER,P);s.attachShader(d,C),s.attachShader(d,A),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function Y(z){if(i.debug.checkShaderErrors){let he=s.getProgramInfoLog(d).trim(),O=s.getShaderInfoLog(C).trim(),H=s.getShaderInfoLog(A).trim(),$=!0,se=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,C,A);else{let ee=Mh(s,C,"vertex"),k=Mh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Program Info Log: `+he+`
`+ee+`
`+k)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(O===""||H==="")&&(se=!1);se&&(z.diagnostics={runnable:$,programLog:he,vertexShader:{log:O,prefix:u},fragmentShader:{log:H,prefix:b}})}s.deleteShader(C),s.deleteShader(A),y=new Ws(s,d),M=l0(s,d)}let y;this.getUniforms=function(){return y===void 0&&Y(this),y};let M;this.getAttributes=function(){return M===void 0&&Y(this),M};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(d,Qg)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e0++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=C,this.fragmentShader=A,this}var x0=0,_l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vl(e),t.set(e,n)),n}},vl=class{constructor(e){this.id=x0++,this.code=e,this.usedTimes=0}};function b0(i,e,t,n,s,r,a){let o=new Sr,l=new _l,c=[],h=s.isWebGL2,p=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return y===0?"uv":`uv${y}`}function d(y,M,B,z,he){let O=z.fog,H=he.geometry,$=y.isMeshStandardMaterial?z.environment:null,se=(y.isMeshStandardMaterial?t:e).get(y.envMap||$),ee=se&&se.mapping===Qa?se.image.height:null,k=g[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let le=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ce=le!==void 0?le.length:0,Ie=0;H.morphAttributes.position!==void 0&&(Ie=1),H.morphAttributes.normal!==void 0&&(Ie=2),H.morphAttributes.color!==void 0&&(Ie=3);let J,oe,Pe,He;if(k){let j=fi[k];J=j.vertexShader,oe=j.fragmentShader}else J=y.vertexShader,oe=y.fragmentShader,l.update(y),Pe=l.getVertexShaderID(y),He=l.getFragmentShaderID(y);let $e=i.getRenderTarget(),it=he.isInstancedMesh===!0,Oe=he.isBatchedMesh===!0,ze=!!y.map,at=!!y.matcap,Z=!!se,Lt=!!y.aoMap,Ve=!!y.lightMap,Ge=!!y.bumpMap,ve=!!y.normalMap,mt=!!y.displacementMap,et=!!y.emissiveMap,w=!!y.metalnessMap,x=!!y.roughnessMap,K=y.anisotropy>0,_e=y.clearcoat>0,pe=y.iridescence>0,me=y.sheen>0,We=y.transmission>0,ge=K&&!!y.anisotropyMap,Fe=_e&&!!y.clearcoatMap,je=_e&&!!y.clearcoatNormalMap,rt=_e&&!!y.clearcoatRoughnessMap,fe=pe&&!!y.iridescenceMap,ht=pe&&!!y.iridescenceThicknessMap,R=me&&!!y.sheenColorMap,de=me&&!!y.sheenRoughnessMap,Ae=!!y.specularMap,ye=!!y.specularColorMap,qe=!!y.specularIntensityMap,st=We&&!!y.transmissionMap,ut=We&&!!y.thicknessMap,Ze=!!y.gradientMap,be=!!y.alphaMap,N=y.alphaTest>0,Ee=!!y.alphaHash,we=!!y.extensions,Je=!!H.attributes.uv1,Le=!!H.attributes.uv2,lt=!!H.attributes.uv3,L=$i;return y.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(L=i.toneMapping),{isWebGL2:h,shaderID:k,shaderType:y.type,shaderName:y.name,vertexShader:J,fragmentShader:oe,defines:y.defines,customVertexShaderID:Pe,customFragmentShaderID:He,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Oe,instancing:it,instancingColor:it&&he.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:$e===null?i.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:Ai,map:ze,matcap:at,envMap:Z,envMapMode:Z&&se.mapping,envMapCubeUVHeight:ee,aoMap:Lt,lightMap:Ve,bumpMap:Ge,normalMap:ve,displacementMap:f&&mt,emissiveMap:et,normalMapObjectSpace:ve&&y.normalMapType===Ed,normalMapTangentSpace:ve&&y.normalMapType===wd,metalnessMap:w,roughnessMap:x,anisotropy:K,anisotropyMap:ge,clearcoat:_e,clearcoatMap:Fe,clearcoatNormalMap:je,clearcoatRoughnessMap:rt,iridescence:pe,iridescenceMap:fe,iridescenceThicknessMap:ht,sheen:me,sheenColorMap:R,sheenRoughnessMap:de,specularMap:Ae,specularColorMap:ye,specularIntensityMap:qe,transmission:We,transmissionMap:st,thicknessMap:ut,gradientMap:Ze,opaque:y.transparent===!1&&y.blending===Vi,alphaMap:be,alphaTest:N,alphaHash:Ee,combine:y.combine,mapUv:ze&&v(y.map.channel),aoMapUv:Lt&&v(y.aoMap.channel),lightMapUv:Ve&&v(y.lightMap.channel),bumpMapUv:Ge&&v(y.bumpMap.channel),normalMapUv:ve&&v(y.normalMap.channel),displacementMapUv:mt&&v(y.displacementMap.channel),emissiveMapUv:et&&v(y.emissiveMap.channel),metalnessMapUv:w&&v(y.metalnessMap.channel),roughnessMapUv:x&&v(y.roughnessMap.channel),anisotropyMapUv:ge&&v(y.anisotropyMap.channel),clearcoatMapUv:Fe&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:je&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:R&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:de&&v(y.sheenRoughnessMap.channel),specularMapUv:Ae&&v(y.specularMap.channel),specularColorMapUv:ye&&v(y.specularColorMap.channel),specularIntensityMapUv:qe&&v(y.specularIntensityMap.channel),transmissionMapUv:st&&v(y.transmissionMap.channel),thicknessMapUv:ut&&v(y.thicknessMap.channel),alphaMapUv:be&&v(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ve||K),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:Je,vertexUv2s:Le,vertexUv3s:lt,pointsUvs:he.isPoints===!0&&!!H.attributes.uv&&(ze||be),fog:!!O,useFog:y.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:he.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:L,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ze&&y.map.isVideoTexture===!0&&Ut.getTransfer(y.map.colorSpace)===kt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===Tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:we&&y.extensions.derivatives===!0,extensionFragDepth:we&&y.extensions.fragDepth===!0,extensionDrawBuffers:we&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:we&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:we&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function u(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let B in y.defines)M.push(B),M.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(b(M,y),_(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function b(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){o.disableAll(),M.isWebGL2&&o.enable(0),M.supportsVertexTextures&&o.enable(1),M.instancing&&o.enable(2),M.instancingColor&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.useLegacyLights&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function T(y){let M=g[y.type],B;if(M){let z=fi[M];B=hf.clone(z.uniforms)}else B=y.uniforms;return B}function P(y,M){let B;for(let z=0,he=c.length;z<he;z++){let O=c[z];if(O.cacheKey===M){B=O,++B.usedTimes;break}}return B===void 0&&(B=new y0(i,M,y,r),c.push(B)),B}function C(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),y.destroy()}}function A(y){l.remove(y)}function Y(){l.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:T,acquireProgram:P,releaseProgram:C,releaseShaderCache:A,programs:c,dispose:Y}}function M0(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function S0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ah(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ch(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p,f,m,g,v,d){let u=i[e];return u===void 0?(u={id:p.id,object:p,geometry:f,material:m,groupOrder:g,renderOrder:p.renderOrder,z:v,group:d},i[e]=u):(u.id=p.id,u.object=p,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=p.renderOrder,u.z=v,u.group=d),e++,u}function o(p,f,m,g,v,d){let u=a(p,f,m,g,v,d);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(p,f,m,g,v,d){let u=a(p,f,m,g,v,d);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(p,f){t.length>1&&t.sort(p||S0),n.length>1&&n.sort(f||Ah),s.length>1&&s.sort(f||Ah)}function h(){for(let p=e,f=i.length;p<f;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function w0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ch,i.set(n,[a])):s>=r.length?(a=new Ch,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function E0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new pt};break;case"SpotLight":t={position:new U,direction:new U,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function T0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var A0=0;function C0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R0(i,e){let t=new E0,n=T0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new U);let r=new U,a=new Wt,o=new Wt;function l(h,p){let f=0,m=0,g=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let v=0,d=0,u=0,b=0,_=0,T=0,P=0,C=0,A=0,Y=0,y=0;h.sort(C0);let M=p===!0?Math.PI:1;for(let z=0,he=h.length;z<he;z++){let O=h[z],H=O.color,$=O.intensity,se=O.distance,ee=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)f+=H.r*$*M,m+=H.g*$*M,g+=H.b*$*M;else if(O.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(O.sh.coefficients[k],$);y++}else if(O.isDirectionalLight){let k=t.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity*M),O.castShadow){let le=O.shadow,ce=n.get(O);ce.shadowBias=le.bias,ce.shadowNormalBias=le.normalBias,ce.shadowRadius=le.radius,ce.shadowMapSize=le.mapSize,s.directionalShadow[v]=ce,s.directionalShadowMap[v]=ee,s.directionalShadowMatrix[v]=O.shadow.matrix,T++}s.directional[v]=k,v++}else if(O.isSpotLight){let k=t.get(O);k.position.setFromMatrixPosition(O.matrixWorld),k.color.copy(H).multiplyScalar($*M),k.distance=se,k.coneCos=Math.cos(O.angle),k.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),k.decay=O.decay,s.spot[u]=k;let le=O.shadow;if(O.map&&(s.spotLightMap[A]=O.map,A++,le.updateMatrices(O),O.castShadow&&Y++),s.spotLightMatrix[u]=le.matrix,O.castShadow){let ce=n.get(O);ce.shadowBias=le.bias,ce.shadowNormalBias=le.normalBias,ce.shadowRadius=le.radius,ce.shadowMapSize=le.mapSize,s.spotShadow[u]=ce,s.spotShadowMap[u]=ee,C++}u++}else if(O.isRectAreaLight){let k=t.get(O);k.color.copy(H).multiplyScalar($),k.halfWidth.set(O.width*.5,0,0),k.halfHeight.set(0,O.height*.5,0),s.rectArea[b]=k,b++}else if(O.isPointLight){let k=t.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity*M),k.distance=O.distance,k.decay=O.decay,O.castShadow){let le=O.shadow,ce=n.get(O);ce.shadowBias=le.bias,ce.shadowNormalBias=le.normalBias,ce.shadowRadius=le.radius,ce.shadowMapSize=le.mapSize,ce.shadowCameraNear=le.camera.near,ce.shadowCameraFar=le.camera.far,s.pointShadow[d]=ce,s.pointShadowMap[d]=ee,s.pointShadowMatrix[d]=O.shadow.matrix,P++}s.point[d]=k,d++}else if(O.isHemisphereLight){let k=t.get(O);k.skyColor.copy(O.color).multiplyScalar($*M),k.groundColor.copy(O.groundColor).multiplyScalar($*M),s.hemi[_]=k,_++}}b>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let B=s.hash;(B.directionalLength!==v||B.pointLength!==d||B.spotLength!==u||B.rectAreaLength!==b||B.hemiLength!==_||B.numDirectionalShadows!==T||B.numPointShadows!==P||B.numSpotShadows!==C||B.numSpotMaps!==A||B.numLightProbes!==y)&&(s.directional.length=v,s.spot.length=u,s.rectArea.length=b,s.point.length=d,s.hemi.length=_,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=C+A-Y,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=Y,s.numLightProbes=y,B.directionalLength=v,B.pointLength=d,B.spotLength=u,B.rectAreaLength=b,B.hemiLength=_,B.numDirectionalShadows=T,B.numPointShadows=P,B.numSpotShadows=C,B.numSpotMaps=A,B.numLightProbes=y,s.version=A0++)}function c(h,p){let f=0,m=0,g=0,v=0,d=0,u=p.matrixWorldInverse;for(let b=0,_=h.length;b<_;b++){let T=h[b];if(T.isDirectionalLight){let P=s.directional[f];P.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(u),f++}else if(T.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(u),P.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(u),g++}else if(T.isRectAreaLight){let P=s.rectArea[v];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(u),o.identity(),a.copy(T.matrixWorld),a.premultiply(u),o.extractRotation(a),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){let P=s.point[m];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(u),m++}else if(T.isHemisphereLight){let P=s.hemi[d];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(u),d++}}}return{setup:l,setupView:c,state:s}}function Rh(i,e){let t=new R0(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(p){n.push(p)}function o(p){s.push(p)}function l(p){t.setup(n,p)}function c(p){t.setupView(n,p)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function P0(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Rh(i,e),t.set(r,[l])):a>=o.length?(l=new Rh(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var yl=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xl=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},L0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I0=`uniform sampler2D shadow_pass;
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
}`;function D0(i,e,t){let n=new Oa,s=new Be,r=new Be,a=new rn,o=new yl({depthPacking:Sd}),l=new xl,c={},h=t.maxTextureSize,p={[Wi]:Tn,[Tn]:Wi,[sn]:sn},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:L0,fragmentShader:I0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new vt(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hh;let u=this.type;this.render=function(C,A,Y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||C.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Hi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let he=u!==wi&&this.type===wi,O=u===wi&&this.type!==wi;for(let H=0,$=C.length;H<$;H++){let se=C[H],ee=se.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let k=ee.getFrameExtents();if(s.multiply(k),r.copy(ee.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,ee.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,ee.mapSize.y=r.y)),ee.map===null||he===!0||O===!0){let ce=this.type!==wi?{minFilter:_n,magFilter:_n}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Ci(s.x,s.y,ce),ee.map.texture.name=se.name+".shadowMap",ee.camera.updateProjectionMatrix()}i.setRenderTarget(ee.map),i.clear();let le=ee.getViewportCount();for(let ce=0;ce<le;ce++){let Ie=ee.getViewport(ce);a.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),z.viewport(a),ee.updateMatrices(se,ce),n=ee.getFrustum(),T(A,Y,ee.camera,se,this.type)}ee.isPointLightShadow!==!0&&this.type===wi&&b(ee,Y),ee.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(y,M,B)};function b(C,A){let Y=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ci(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(A,null,Y,f,v,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(A,null,Y,m,v,null)}function _(C,A,Y,y){let M=null,B=Y.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)M=B;else if(M=Y.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let z=M.uuid,he=A.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let H=O[he];H===void 0&&(H=M.clone(),O[he]=H,A.addEventListener("dispose",P)),M=H}if(M.visible=A.visible,M.wireframe=A.wireframe,y===wi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:p[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,Y.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=i.properties.get(M);z.light=Y}return M}function T(C,A,Y,y,M){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===wi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld);let he=e.update(C),O=C.material;if(Array.isArray(O)){let H=he.groups;for(let $=0,se=H.length;$<se;$++){let ee=H[$],k=O[ee.materialIndex];if(k&&k.visible){let le=_(C,k,y,M);C.onBeforeShadow(i,C,A,Y,he,le,ee),i.renderBufferDirect(Y,null,he,le,C,ee),C.onAfterShadow(i,C,A,Y,he,le,ee)}}}else if(O.visible){let H=_(C,O,y,M);C.onBeforeShadow(i,C,A,Y,he,H,null),i.renderBufferDirect(Y,null,he,H,C,null),C.onAfterShadow(i,C,A,Y,he,H,null)}}let z=C.children;for(let he=0,O=z.length;he<O;he++)T(z[he],A,Y,y,M)}function P(C){C.target.removeEventListener("dispose",P);for(let Y in c){let y=c[Y],M=C.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}function U0(i,e,t){let n=t.isWebGL2;function s(){let N=!1,Ee=new rn,we=null,Je=new rn(0,0,0,0);return{setMask:function(Le){we!==Le&&!N&&(i.colorMask(Le,Le,Le,Le),we=Le)},setLocked:function(Le){N=Le},setClear:function(Le,lt,L,ne,j){j===!0&&(Le*=ne,lt*=ne,L*=ne),Ee.set(Le,lt,L,ne),Je.equals(Ee)===!1&&(i.clearColor(Le,lt,L,ne),Je.copy(Ee))},reset:function(){N=!1,we=null,Je.set(-1,0,0,0)}}}function r(){let N=!1,Ee=null,we=null,Je=null;return{setTest:function(Le){Le?Oe(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(Le){Ee!==Le&&!N&&(i.depthMask(Le),Ee=Le)},setFunc:function(Le){if(we!==Le){switch(Le){case Ku:i.depthFunc(i.NEVER);break;case Qu:i.depthFunc(i.ALWAYS);break;case ed:i.depthFunc(i.LESS);break;case ya:i.depthFunc(i.LEQUAL);break;case td:i.depthFunc(i.EQUAL);break;case nd:i.depthFunc(i.GEQUAL);break;case id:i.depthFunc(i.GREATER);break;case sd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Le}},setLocked:function(Le){N=Le},setClear:function(Le){Je!==Le&&(i.clearDepth(Le),Je=Le)},reset:function(){N=!1,Ee=null,we=null,Je=null}}}function a(){let N=!1,Ee=null,we=null,Je=null,Le=null,lt=null,L=null,ne=null,j=null;return{setTest:function(V){N||(V?Oe(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(V){Ee!==V&&!N&&(i.stencilMask(V),Ee=V)},setFunc:function(V,ue,xe){(we!==V||Je!==ue||Le!==xe)&&(i.stencilFunc(V,ue,xe),we=V,Je=ue,Le=xe)},setOp:function(V,ue,xe){(lt!==V||L!==ue||ne!==xe)&&(i.stencilOp(V,ue,xe),lt=V,L=ue,ne=xe)},setLocked:function(V){N=V},setClear:function(V){j!==V&&(i.clearStencil(V),j=V)},reset:function(){N=!1,Ee=null,we=null,Je=null,Le=null,lt=null,L=null,ne=null,j=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,p=new WeakMap,f={},m={},g=new WeakMap,v=[],d=null,u=!1,b=null,_=null,T=null,P=null,C=null,A=null,Y=null,y=new pt(0,0,0),M=0,B=!1,z=null,he=null,O=null,H=null,$=null,se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,k=0,le=i.getParameter(i.VERSION);le.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(le)[1]),ee=k>=1):le.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),ee=k>=2);let ce=null,Ie={},J=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),Pe=new rn().fromArray(J),He=new rn().fromArray(oe);function $e(N,Ee,we,Je){let Le=new Uint8Array(4),lt=i.createTexture();i.bindTexture(N,lt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let L=0;L<we;L++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ee,0,i.RGBA,1,1,Je,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(Ee+L,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return lt}let it={};it[i.TEXTURE_2D]=$e(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=$e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(it[i.TEXTURE_2D_ARRAY]=$e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=$e(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Oe(i.DEPTH_TEST),l.setFunc(ya),et(!1),w(hc),Oe(i.CULL_FACE),ve(Hi);function Oe(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function ze(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function at(N,Ee){return m[N]!==Ee?(i.bindFramebuffer(N,Ee),m[N]=Ee,n&&(N===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Ee),N===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Ee)),!0):!1}function Z(N,Ee){let we=v,Je=!1;if(N)if(we=g.get(Ee),we===void 0&&(we=[],g.set(Ee,we)),N.isWebGLMultipleRenderTargets){let Le=N.texture;if(we.length!==Le.length||we[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,L=Le.length;lt<L;lt++)we[lt]=i.COLOR_ATTACHMENT0+lt;we.length=Le.length,Je=!0}}else we[0]!==i.COLOR_ATTACHMENT0&&(we[0]=i.COLOR_ATTACHMENT0,Je=!0);else we[0]!==i.BACK&&(we[0]=i.BACK,Je=!0);Je&&(t.isWebGL2?i.drawBuffers(we):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(we))}function Lt(N){return d!==N?(i.useProgram(N),d=N,!0):!1}let Ve={[rs]:i.FUNC_ADD,[Fu]:i.FUNC_SUBTRACT,[Bu]:i.FUNC_REVERSE_SUBTRACT};if(n)Ve[fc]=i.MIN,Ve[pc]=i.MAX;else{let N=e.get("EXT_blend_minmax");N!==null&&(Ve[fc]=N.MIN_EXT,Ve[pc]=N.MAX_EXT)}let Ge={[ku]:i.ZERO,[zu]:i.ONE,[Hu]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[qu]:i.SRC_ALPHA_SATURATE,[Wu]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[el]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Gu]:i.ONE_MINUS_DST_ALPHA,[Yu]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(N,Ee,we,Je,Le,lt,L,ne,j,V){if(N===Hi){u===!0&&(ze(i.BLEND),u=!1);return}if(u===!1&&(Oe(i.BLEND),u=!0),N!==Ou){if(N!==b||V!==B){if((_!==rs||C!==rs)&&(i.blendEquation(i.FUNC_ADD),_=rs,C=rs),V)switch(N){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}T=null,P=null,A=null,Y=null,y.set(0,0,0),M=0,b=N,B=V}return}Le=Le||Ee,lt=lt||we,L=L||Je,(Ee!==_||Le!==C)&&(i.blendEquationSeparate(Ve[Ee],Ve[Le]),_=Ee,C=Le),(we!==T||Je!==P||lt!==A||L!==Y)&&(i.blendFuncSeparate(Ge[we],Ge[Je],Ge[lt],Ge[L]),T=we,P=Je,A=lt,Y=L),(ne.equals(y)===!1||j!==M)&&(i.blendColor(ne.r,ne.g,ne.b,j),y.copy(ne),M=j),b=N,B=!1}function mt(N,Ee){N.side===sn?ze(i.CULL_FACE):Oe(i.CULL_FACE);let we=N.side===Tn;Ee&&(we=!we),et(we),N.blending===Vi&&N.transparent===!1?ve(Hi):ve(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),o.setMask(N.colorWrite);let Je=N.stencilWrite;c.setTest(Je),Je&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),K(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Oe(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(N){z!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),z=N)}function w(N){N!==Du?(Oe(i.CULL_FACE),N!==he&&(N===hc?i.cullFace(i.BACK):N===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),he=N}function x(N){N!==O&&(ee&&i.lineWidth(N),O=N)}function K(N,Ee,we){N?(Oe(i.POLYGON_OFFSET_FILL),(H!==Ee||$!==we)&&(i.polygonOffset(Ee,we),H=Ee,$=we)):ze(i.POLYGON_OFFSET_FILL)}function _e(N){N?Oe(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function pe(N){N===void 0&&(N=i.TEXTURE0+se-1),ce!==N&&(i.activeTexture(N),ce=N)}function me(N,Ee,we){we===void 0&&(ce===null?we=i.TEXTURE0+se-1:we=ce);let Je=Ie[we];Je===void 0&&(Je={type:void 0,texture:void 0},Ie[we]=Je),(Je.type!==N||Je.texture!==Ee)&&(ce!==we&&(i.activeTexture(we),ce=we),i.bindTexture(N,Ee||it[N]),Je.type=N,Je.texture=Ee)}function We(){let N=Ie[ce];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ge(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function je(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function R(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qe(N){Pe.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Pe.copy(N))}function st(N){He.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),He.copy(N))}function ut(N,Ee){let we=p.get(Ee);we===void 0&&(we=new WeakMap,p.set(Ee,we));let Je=we.get(N);Je===void 0&&(Je=i.getUniformBlockIndex(Ee,N.name),we.set(N,Je))}function Ze(N,Ee){let Je=p.get(Ee).get(N);h.get(Ee)!==Je&&(i.uniformBlockBinding(Ee,Je,N.__bindingPointIndex),h.set(Ee,Je))}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ce=null,Ie={},m={},g=new WeakMap,v=[],d=null,u=!1,b=null,_=null,T=null,P=null,C=null,A=null,Y=null,y=new pt(0,0,0),M=0,B=!1,z=null,he=null,O=null,H=null,$=null,Pe.set(0,0,i.canvas.width,i.canvas.height),He.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Oe,disable:ze,bindFramebuffer:at,drawBuffers:Z,useProgram:Lt,setBlending:ve,setMaterial:mt,setFlipSided:et,setCullFace:w,setLineWidth:x,setPolygonOffset:K,setScissorTest:_e,activeTexture:pe,bindTexture:me,unbindTexture:We,compressedTexImage2D:ge,compressedTexImage3D:Fe,texImage2D:Ae,texImage3D:ye,updateUBOMapping:ut,uniformBlockBinding:Ze,texStorage2D:R,texStorage3D:de,texSubImage2D:je,texSubImage3D:rt,compressedTexSubImage2D:fe,compressedTexSubImage3D:ht,scissor:qe,viewport:st,reset:be}}function N0(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,p,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return m?new OffscreenCanvas(w,x):Aa("canvas")}function v(w,x,K,_e){let pe=1;if((w.width>_e||w.height>_e)&&(pe=_e/Math.max(w.width,w.height)),pe<1||x===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let me=x?Ta:Math.floor,We=me(pe*w.width),ge=me(pe*w.height);p===void 0&&(p=g(We,ge));let Fe=K?g(We,ge):p;return Fe.width=We,Fe.height=ge,Fe.getContext("2d").drawImage(w,0,0,We,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+We+"x"+ge+")."),Fe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function d(w){return ol(w.width)&&ol(w.height)}function u(w){return o?!1:w.wrapS!==ni||w.wrapT!==ni||w.minFilter!==_n&&w.minFilter!==qn}function b(w,x){return w.generateMipmaps&&x&&w.minFilter!==_n&&w.minFilter!==qn}function _(w){i.generateMipmap(w)}function T(w,x,K,_e,pe=!1){if(o===!1)return x;if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let me=x;if(x===i.RED&&(K===i.FLOAT&&(me=i.R32F),K===i.HALF_FLOAT&&(me=i.R16F),K===i.UNSIGNED_BYTE&&(me=i.R8)),x===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(me=i.R8UI),K===i.UNSIGNED_SHORT&&(me=i.R16UI),K===i.UNSIGNED_INT&&(me=i.R32UI),K===i.BYTE&&(me=i.R8I),K===i.SHORT&&(me=i.R16I),K===i.INT&&(me=i.R32I)),x===i.RG&&(K===i.FLOAT&&(me=i.RG32F),K===i.HALF_FLOAT&&(me=i.RG16F),K===i.UNSIGNED_BYTE&&(me=i.RG8)),x===i.RGBA){let We=pe?Ma:Ut.getTransfer(_e);K===i.FLOAT&&(me=i.RGBA32F),K===i.HALF_FLOAT&&(me=i.RGBA16F),K===i.UNSIGNED_BYTE&&(me=We===kt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function P(w,x,K){return b(w,K)===!0||w.isFramebufferTexture&&w.minFilter!==_n&&w.minFilter!==qn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function C(w){return w===_n||w===mc||w===yo?i.NEAREST:i.LINEAR}function A(w){let x=w.target;x.removeEventListener("dispose",A),y(x),x.isVideoTexture&&h.delete(x)}function Y(w){let x=w.target;x.removeEventListener("dispose",Y),B(x)}function y(w){let x=n.get(w);if(x.__webglInit===void 0)return;let K=w.source,_e=f.get(K);if(_e){let pe=_e[x.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&M(w),Object.keys(_e).length===0&&f.delete(K)}n.remove(w)}function M(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let K=w.source,_e=f.get(K);delete _e[x.__cacheKey],a.memory.textures--}function B(w){let x=w.texture,K=n.get(w),_e=n.get(x);if(_e.__webglTexture!==void 0&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(K.__webglFramebuffer[pe]))for(let me=0;me<K.__webglFramebuffer[pe].length;me++)i.deleteFramebuffer(K.__webglFramebuffer[pe][me]);else i.deleteFramebuffer(K.__webglFramebuffer[pe]);K.__webglDepthbuffer&&i.deleteRenderbuffer(K.__webglDepthbuffer[pe])}else{if(Array.isArray(K.__webglFramebuffer))for(let pe=0;pe<K.__webglFramebuffer.length;pe++)i.deleteFramebuffer(K.__webglFramebuffer[pe]);else i.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&i.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&i.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let pe=0;pe<K.__webglColorRenderbuffer.length;pe++)K.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(K.__webglColorRenderbuffer[pe]);K.__webglDepthRenderbuffer&&i.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let pe=0,me=x.length;pe<me;pe++){let We=n.get(x[pe]);We.__webglTexture&&(i.deleteTexture(We.__webglTexture),a.memory.textures--),n.remove(x[pe])}n.remove(x),n.remove(w)}let z=0;function he(){z=0}function O(){let w=z;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),z+=1,w}function H(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function $(w,x){let K=n.get(w);if(w.isVideoTexture&&mt(w),w.isRenderTargetTexture===!1&&w.version>0&&K.__version!==w.version){let _e=w.image;if(_e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(K,w,x);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+x)}function se(w,x){let K=n.get(w);if(w.version>0&&K.__version!==w.version){Pe(K,w,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+x)}function ee(w,x){let K=n.get(w);if(w.version>0&&K.__version!==w.version){Pe(K,w,x);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+x)}function k(w,x){let K=n.get(w);if(w.version>0&&K.__version!==w.version){He(K,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+x)}let le={[il]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},ce={[_n]:i.NEAREST,[mc]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[fd]:i.LINEAR_MIPMAP_NEAREST,[xr]:i.LINEAR_MIPMAP_LINEAR},Ie={[Td]:i.NEVER,[Id]:i.ALWAYS,[Ad]:i.LESS,[Kh]:i.LEQUAL,[Cd]:i.EQUAL,[Ld]:i.GEQUAL,[Rd]:i.GREATER,[Pd]:i.NOTEQUAL};function J(w,x,K){if(K?(i.texParameteri(w,i.TEXTURE_WRAP_S,le[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,le[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,le[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ce[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ce[x.minFilter])):(i.texParameteri(w,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(w,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(x.wrapS!==ni||x.wrapT!==ni)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(w,i.TEXTURE_MAG_FILTER,C(x.magFilter)),i.texParameteri(w,i.TEXTURE_MIN_FILTER,C(x.minFilter)),x.minFilter!==_n&&x.minFilter!==qn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ie[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let _e=e.get("EXT_texture_filter_anisotropic");if(x.magFilter===_n||x.minFilter!==yo&&x.minFilter!==xr||x.type===zi&&e.has("OES_texture_float_linear")===!1||o===!1&&x.type===br&&e.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||n.get(x).__currentAnisotropy)&&(i.texParameterf(w,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy)}}function oe(w,x){let K=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",A));let _e=x.source,pe=f.get(_e);pe===void 0&&(pe={},f.set(_e,pe));let me=H(x);if(me!==w.__cacheKey){pe[me]===void 0&&(pe[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),pe[me].usedTimes++;let We=pe[w.__cacheKey];We!==void 0&&(pe[w.__cacheKey].usedTimes--,We.usedTimes===0&&M(x)),w.__cacheKey=me,w.__webglTexture=pe[me].texture}return K}function Pe(w,x,K){let _e=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(_e=i.TEXTURE_3D);let pe=oe(w,x),me=x.source;t.bindTexture(_e,w.__webglTexture,i.TEXTURE0+K);let We=n.get(me);if(me.version!==We.__version||pe===!0){t.activeTexture(i.TEXTURE0+K);let ge=Ut.getPrimaries(Ut.workingColorSpace),Fe=x.colorSpace===Yn?null:Ut.getPrimaries(x.colorSpace),je=x.colorSpace===Yn||ge===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let rt=u(x)&&d(x.image)===!1,fe=v(x.image,rt,!1,s.maxTextureSize);fe=et(x,fe);let ht=d(fe)||o,R=r.convert(x.format,x.colorSpace),de=r.convert(x.type),Ae=T(x.internalFormat,R,de,x.colorSpace,x.isVideoTexture);J(_e,x,ht);let ye,qe=x.mipmaps,st=o&&x.isVideoTexture!==!0&&Ae!==Zh,ut=We.__version===void 0||pe===!0,Ze=P(x,fe,ht);if(x.isDepthTexture)Ae=i.DEPTH_COMPONENT,o?x.type===zi?Ae=i.DEPTH_COMPONENT32F:x.type===ki?Ae=i.DEPTH_COMPONENT24:x.type===ls?Ae=i.DEPTH24_STENCIL8:Ae=i.DEPTH_COMPONENT16:x.type===zi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===cs&&Ae===i.DEPTH_COMPONENT&&x.type!==Xl&&x.type!==ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=ki,de=r.convert(x.type)),x.format===Ys&&Ae===i.DEPTH_COMPONENT&&(Ae=i.DEPTH_STENCIL,x.type!==ls&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=ls,de=r.convert(x.type))),ut&&(st?t.texStorage2D(i.TEXTURE_2D,1,Ae,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Ae,fe.width,fe.height,0,R,de,null));else if(x.isDataTexture)if(qe.length>0&&ht){st&&ut&&t.texStorage2D(i.TEXTURE_2D,Ze,Ae,qe[0].width,qe[0].height);for(let be=0,N=qe.length;be<N;be++)ye=qe[be],st?t.texSubImage2D(i.TEXTURE_2D,be,0,0,ye.width,ye.height,R,de,ye.data):t.texImage2D(i.TEXTURE_2D,be,Ae,ye.width,ye.height,0,R,de,ye.data);x.generateMipmaps=!1}else st?(ut&&t.texStorage2D(i.TEXTURE_2D,Ze,Ae,fe.width,fe.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,R,de,fe.data)):t.texImage2D(i.TEXTURE_2D,0,Ae,fe.width,fe.height,0,R,de,fe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){st&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,Ae,qe[0].width,qe[0].height,fe.depth);for(let be=0,N=qe.length;be<N;be++)ye=qe[be],x.format!==ii?R!==null?st?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ye.width,ye.height,fe.depth,R,ye.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,Ae,ye.width,ye.height,fe.depth,0,ye.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ye.width,ye.height,fe.depth,R,de,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,Ae,ye.width,ye.height,fe.depth,0,R,de,ye.data)}else{st&&ut&&t.texStorage2D(i.TEXTURE_2D,Ze,Ae,qe[0].width,qe[0].height);for(let be=0,N=qe.length;be<N;be++)ye=qe[be],x.format!==ii?R!==null?st?t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,ye.width,ye.height,R,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,be,Ae,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?t.texSubImage2D(i.TEXTURE_2D,be,0,0,ye.width,ye.height,R,de,ye.data):t.texImage2D(i.TEXTURE_2D,be,Ae,ye.width,ye.height,0,R,de,ye.data)}else if(x.isDataArrayTexture)st?(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,Ae,fe.width,fe.height,fe.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,R,de,fe.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,fe.width,fe.height,fe.depth,0,R,de,fe.data);else if(x.isData3DTexture)st?(ut&&t.texStorage3D(i.TEXTURE_3D,Ze,Ae,fe.width,fe.height,fe.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,R,de,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,fe.width,fe.height,fe.depth,0,R,de,fe.data);else if(x.isFramebufferTexture){if(ut)if(st)t.texStorage2D(i.TEXTURE_2D,Ze,Ae,fe.width,fe.height);else{let be=fe.width,N=fe.height;for(let Ee=0;Ee<Ze;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Ae,be,N,0,R,de,null),be>>=1,N>>=1}}else if(qe.length>0&&ht){st&&ut&&t.texStorage2D(i.TEXTURE_2D,Ze,Ae,qe[0].width,qe[0].height);for(let be=0,N=qe.length;be<N;be++)ye=qe[be],st?t.texSubImage2D(i.TEXTURE_2D,be,0,0,R,de,ye):t.texImage2D(i.TEXTURE_2D,be,Ae,R,de,ye);x.generateMipmaps=!1}else st?(ut&&t.texStorage2D(i.TEXTURE_2D,Ze,Ae,fe.width,fe.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,R,de,fe)):t.texImage2D(i.TEXTURE_2D,0,Ae,R,de,fe);b(x,ht)&&_(_e),We.__version=me.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function He(w,x,K){if(x.image.length!==6)return;let _e=oe(w,x),pe=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+K);let me=n.get(pe);if(pe.version!==me.__version||_e===!0){t.activeTexture(i.TEXTURE0+K);let We=Ut.getPrimaries(Ut.workingColorSpace),ge=x.colorSpace===Yn?null:Ut.getPrimaries(x.colorSpace),Fe=x.colorSpace===Yn||We===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let je=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,fe=[];for(let be=0;be<6;be++)!je&&!rt?fe[be]=v(x.image[be],!1,!0,s.maxCubemapSize):fe[be]=rt?x.image[be].image:x.image[be],fe[be]=et(x,fe[be]);let ht=fe[0],R=d(ht)||o,de=r.convert(x.format,x.colorSpace),Ae=r.convert(x.type),ye=T(x.internalFormat,de,Ae,x.colorSpace),qe=o&&x.isVideoTexture!==!0,st=me.__version===void 0||_e===!0,ut=P(x,ht,R);J(i.TEXTURE_CUBE_MAP,x,R);let Ze;if(je){qe&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,ye,ht.width,ht.height);for(let be=0;be<6;be++){Ze=fe[be].mipmaps;for(let N=0;N<Ze.length;N++){let Ee=Ze[N];x.format!==ii?de!==null?qe?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,N,0,0,Ee.width,Ee.height,de,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,N,ye,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,N,0,0,Ee.width,Ee.height,de,Ae,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,N,ye,Ee.width,Ee.height,0,de,Ae,Ee.data)}}}else{Ze=x.mipmaps,qe&&st&&(Ze.length>0&&ut++,t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,ye,fe[0].width,fe[0].height));for(let be=0;be<6;be++)if(rt){qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,fe[be].width,fe[be].height,de,Ae,fe[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ye,fe[be].width,fe[be].height,0,de,Ae,fe[be].data);for(let N=0;N<Ze.length;N++){let we=Ze[N].image[be].image;qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,N+1,0,0,we.width,we.height,de,Ae,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,N+1,ye,we.width,we.height,0,de,Ae,we.data)}}else{qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,de,Ae,fe[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ye,de,Ae,fe[be]);for(let N=0;N<Ze.length;N++){let Ee=Ze[N];qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,N+1,0,0,de,Ae,Ee.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,N+1,ye,de,Ae,Ee.image[be])}}}b(x,R)&&_(i.TEXTURE_CUBE_MAP),me.__version=pe.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function $e(w,x,K,_e,pe,me){let We=r.convert(K.format,K.colorSpace),ge=r.convert(K.type),Fe=T(K.internalFormat,We,ge,K.colorSpace);if(!n.get(x).__hasExternalTextures){let rt=Math.max(1,x.width>>me),fe=Math.max(1,x.height>>me);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,me,Fe,rt,fe,x.depth,0,We,ge,null):t.texImage2D(pe,me,Fe,rt,fe,0,We,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ve(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,pe,n.get(K).__webglTexture,0,Ge(x)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,pe,n.get(K).__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(w,x,K){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer&&!x.stencilBuffer){let _e=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(K||ve(x)){let pe=x.depthTexture;pe&&pe.isDepthTexture&&(pe.type===zi?_e=i.DEPTH_COMPONENT32F:pe.type===ki&&(_e=i.DEPTH_COMPONENT24));let me=Ge(x);ve(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,_e,x.width,x.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,me,_e,x.width,x.height)}else i.renderbufferStorage(i.RENDERBUFFER,_e,x.width,x.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(x.depthBuffer&&x.stencilBuffer){let _e=Ge(x);K&&ve(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,i.DEPTH24_STENCIL8,x.width,x.height):ve(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,i.DEPTH24_STENCIL8,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{let _e=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let pe=0;pe<_e.length;pe++){let me=_e[pe],We=r.convert(me.format,me.colorSpace),ge=r.convert(me.type),Fe=T(me.internalFormat,We,ge,me.colorSpace),je=Ge(x);K&&ve(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Fe,x.width,x.height):ve(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,Fe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);let _e=n.get(x.depthTexture).__webglTexture,pe=Ge(x);if(x.depthTexture.format===cs)ve(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0);else if(x.depthTexture.format===Ys)ve(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function ze(w){let x=n.get(w),K=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Oe(x.__webglFramebuffer,w)}else if(K){x.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[_e]),x.__webglDepthbuffer[_e]=i.createRenderbuffer(),it(x.__webglDepthbuffer[_e],w,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=i.createRenderbuffer(),it(x.__webglDepthbuffer,w,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(w,x,K){let _e=n.get(w);x!==void 0&&$e(_e.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&ze(w)}function Z(w){let x=w.texture,K=n.get(w),_e=n.get(x);w.addEventListener("dispose",Y),w.isWebGLMultipleRenderTargets!==!0&&(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=x.version,a.memory.textures++);let pe=w.isWebGLCubeRenderTarget===!0,me=w.isWebGLMultipleRenderTargets===!0,We=d(w)||o;if(pe){K.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(o&&x.mipmaps&&x.mipmaps.length>0){K.__webglFramebuffer[ge]=[];for(let Fe=0;Fe<x.mipmaps.length;Fe++)K.__webglFramebuffer[ge][Fe]=i.createFramebuffer()}else K.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(o&&x.mipmaps&&x.mipmaps.length>0){K.__webglFramebuffer=[];for(let ge=0;ge<x.mipmaps.length;ge++)K.__webglFramebuffer[ge]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(me)if(s.drawBuffers){let ge=w.texture;for(let Fe=0,je=ge.length;Fe<je;Fe++){let rt=n.get(ge[Fe]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&ve(w)===!1){let ge=me?x:[x];K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Fe=0;Fe<ge.length;Fe++){let je=ge[Fe];K.__webglColorRenderbuffer[Fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Fe]);let rt=r.convert(je.format,je.colorSpace),fe=r.convert(je.type),ht=T(je.internalFormat,rt,fe,je.colorSpace,w.isXRRenderTarget===!0),R=Ge(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,R,ht,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,K.__webglColorRenderbuffer[Fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),it(K.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),J(i.TEXTURE_CUBE_MAP,x,We);for(let ge=0;ge<6;ge++)if(o&&x.mipmaps&&x.mipmaps.length>0)for(let Fe=0;Fe<x.mipmaps.length;Fe++)$e(K.__webglFramebuffer[ge][Fe],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe);else $e(K.__webglFramebuffer[ge],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);b(x,We)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){let ge=w.texture;for(let Fe=0,je=ge.length;Fe<je;Fe++){let rt=ge[Fe],fe=n.get(rt);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),J(i.TEXTURE_2D,rt,We),$e(K.__webglFramebuffer,w,rt,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,0),b(rt,We)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?ge=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ge,_e.__webglTexture),J(ge,x,We),o&&x.mipmaps&&x.mipmaps.length>0)for(let Fe=0;Fe<x.mipmaps.length;Fe++)$e(K.__webglFramebuffer[Fe],w,x,i.COLOR_ATTACHMENT0,ge,Fe);else $e(K.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,ge,0);b(x,We)&&_(ge),t.unbindTexture()}w.depthBuffer&&ze(w)}function Lt(w){let x=d(w)||o,K=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let _e=0,pe=K.length;_e<pe;_e++){let me=K[_e];if(b(me,x)){let We=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ge=n.get(me).__webglTexture;t.bindTexture(We,ge),_(We),t.unbindTexture()}}}function Ve(w){if(o&&w.samples>0&&ve(w)===!1){let x=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],K=w.width,_e=w.height,pe=i.COLOR_BUFFER_BIT,me=[],We=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(w),Fe=w.isWebGLMultipleRenderTargets===!0;if(Fe)for(let je=0;je<x.length;je++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+je,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+je,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let je=0;je<x.length;je++){me.push(i.COLOR_ATTACHMENT0+je),w.depthBuffer&&me.push(We);let rt=ge.__ignoreDepthValues!==void 0?ge.__ignoreDepthValues:!1;if(rt===!1&&(w.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),Fe&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[je]),rt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[We]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[We])),Fe){let fe=n.get(x[je]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,K,_e,0,0,K,_e,pe,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Fe)for(let je=0;je<x.length;je++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+je,i.RENDERBUFFER,ge.__webglColorRenderbuffer[je]);let rt=n.get(x[je]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+je,i.TEXTURE_2D,rt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}}function Ge(w){return Math.min(s.maxSamples,w.samples)}function ve(w){let x=n.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function mt(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function et(w,x){let K=w.colorSpace,_e=w.format,pe=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===al||K!==Ai&&K!==Yn&&(Ut.getTransfer(K)===kt?o===!1?e.has("EXT_sRGB")===!0&&_e===ii?(w.format=al,w.minFilter=qn,w.generateMipmaps=!1):x=Ca.sRGBToLinear(x):(_e!==ii||pe!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),x}this.allocateTextureUnit=O,this.resetTextureUnits=he,this.setTexture2D=$,this.setTexture2DArray=se,this.setTexture3D=ee,this.setTextureCube=k,this.rebindTextures=at,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=ve}function O0(i,e,t){let n=t.isWebGL2;function s(r,a=Yn){let o,l=Ut.getTransfer(a);if(r===Gi)return i.UNSIGNED_BYTE;if(r===Wh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Xh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===pd)return i.BYTE;if(r===md)return i.SHORT;if(r===Xl)return i.UNSIGNED_SHORT;if(r===Gh)return i.INT;if(r===ki)return i.UNSIGNED_INT;if(r===zi)return i.FLOAT;if(r===br)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===gd)return i.ALPHA;if(r===ii)return i.RGBA;if(r===_d)return i.LUMINANCE;if(r===vd)return i.LUMINANCE_ALPHA;if(r===cs)return i.DEPTH_COMPONENT;if(r===Ys)return i.DEPTH_STENCIL;if(r===al)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===yd)return i.RED;if(r===qh)return i.RED_INTEGER;if(r===xd)return i.RG;if(r===Yh)return i.RG_INTEGER;if(r===jh)return i.RGBA_INTEGER;if(r===xo||r===bo||r===Mo||r===So)if(l===kt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===xo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===bo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===So)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===xo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===bo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Mo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===So)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===gc||r===_c||r===vc||r===yc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===gc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===_c)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===vc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===yc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Zh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===xc||r===bc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===xc)return l===kt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===bc)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Mc||r===Sc||r===wc||r===Ec||r===Tc||r===Ac||r===Cc||r===Rc||r===Pc||r===Lc||r===Ic||r===Dc||r===Uc||r===Nc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Mc)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Sc)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===wc)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ec)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Tc)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ac)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Cc)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Rc)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Pc)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Lc)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ic)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Dc)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Uc)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Nc)return l===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===wo||r===Oc||r===Fc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===wo)return l===kt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Oc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Fc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===bd||r===Bc||r===kc||r===zc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===wo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Bc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===kc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===zc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ls?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var bl=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},hn=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},F0={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),u=this._getHandJoint(c,v);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ml=class extends mi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,f=null,m=null,g=null,v=t.getContextAttributes(),d=null,u=null,b=[],_=[],T=new Be,P=null,C=new vn;C.layers.enable(1),C.viewport=new rn;let A=new vn;A.layers.enable(2),A.viewport=new rn;let Y=[C,A],y=new bl;y.layers.enable(1),y.layers.enable(2);let M=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=b[J];return oe===void 0&&(oe=new _r,b[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=b[J];return oe===void 0&&(oe=new _r,b[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=b[J];return oe===void 0&&(oe=new _r,b[J]=oe),oe.getHandSpace()};function z(J){let oe=_.indexOf(J.inputSource);if(oe===-1)return;let Pe=b[oe];Pe!==void 0&&(Pe.update(J.inputSource,J.frame,c||a),Pe.dispatchEvent({type:J.type,data:J.inputSource}))}function he(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",he),s.removeEventListener("inputsourceschange",O);for(let J=0;J<b.length;J++){let oe=_[J];oe!==null&&(_[J]=null,b[J].disconnect(oe))}M=null,B=null,e.setRenderTarget(d),m=null,f=null,p=null,s=null,u=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",he),s.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let oe={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new Ci(m.framebufferWidth,m.framebufferHeight,{format:ii,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let oe=null,Pe=null,He=null;v.depth&&(He=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?Ys:cs,Pe=v.stencil?ls:ki);let $e={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:r};p=new XRWebGLBinding(s,t),f=p.createProjectionLayer($e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),u=new Ci(f.textureWidth,f.textureHeight,{format:ii,type:Gi,depthTexture:new Ba(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let it=e.properties.get(u);it.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function O(J){for(let oe=0;oe<J.removed.length;oe++){let Pe=J.removed[oe],He=_.indexOf(Pe);He>=0&&(_[He]=null,b[He].disconnect(Pe))}for(let oe=0;oe<J.added.length;oe++){let Pe=J.added[oe],He=_.indexOf(Pe);if(He===-1){for(let it=0;it<b.length;it++)if(it>=_.length){_.push(Pe),He=it;break}else if(_[it]===null){_[it]=Pe,He=it;break}if(He===-1)break}let $e=b[He];$e&&$e.connect(Pe)}}let H=new U,$=new U;function se(J,oe,Pe){H.setFromMatrixPosition(oe.matrixWorld),$.setFromMatrixPosition(Pe.matrixWorld);let He=H.distanceTo($),$e=oe.projectionMatrix.elements,it=Pe.projectionMatrix.elements,Oe=$e[14]/($e[10]-1),ze=$e[14]/($e[10]+1),at=($e[9]+1)/$e[5],Z=($e[9]-1)/$e[5],Lt=($e[8]-1)/$e[0],Ve=(it[8]+1)/it[0],Ge=Oe*Lt,ve=Oe*Ve,mt=He/(-Lt+Ve),et=mt*-Lt;oe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(et),J.translateZ(mt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let w=Oe+mt,x=ze+mt,K=Ge-et,_e=ve+(He-et),pe=at*ze/x*w,me=Z*ze/x*w;J.projectionMatrix.makePerspective(K,_e,pe,me,w,x),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function ee(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;y.near=A.near=C.near=J.near,y.far=A.far=C.far=J.far,(M!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,B=y.far);let oe=J.parent,Pe=y.cameras;ee(y,oe);for(let He=0;He<Pe.length;He++)ee(Pe[He],oe);Pe.length===2?se(y,C,A):y.projectionMatrix.copy(C.projectionMatrix),k(J,y,oe)};function k(J,oe,Pe){Pe===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(Pe.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Mr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)};let le=null;function ce(J,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){let Pe=h.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let He=!1;Pe.length!==y.cameras.length&&(y.cameras.length=0,He=!0);for(let $e=0;$e<Pe.length;$e++){let it=Pe[$e],Oe=null;if(m!==null)Oe=m.getViewport(it);else{let at=p.getViewSubImage(f,it);Oe=at.viewport,$e===0&&(e.setRenderTargetTextures(u,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),e.setRenderTarget(u))}let ze=Y[$e];ze===void 0&&(ze=new vn,ze.layers.enable($e),ze.viewport=new rn,Y[$e]=ze),ze.matrix.fromArray(it.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(it.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),$e===0&&(y.matrix.copy(ze.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),He===!0&&y.cameras.push(ze)}}for(let Pe=0;Pe<b.length;Pe++){let He=_[Pe],$e=b[Pe];He!==null&&$e!==void 0&&$e.update(He,oe,c||a)}le&&le(J,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Ie=new nu;Ie.setAnimationLoop(ce),this.setAnimationLoop=function(J){le=J},this.dispose=function(){}}};function B0(i,e){function t(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,tu(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,b,_,T){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(d,u):u.isMeshToonMaterial?(r(d,u),p(d,u)):u.isMeshPhongMaterial?(r(d,u),h(d,u)):u.isMeshStandardMaterial?(r(d,u),f(d,u),u.isMeshPhysicalMaterial&&m(d,u,T)):u.isMeshMatcapMaterial?(r(d,u),g(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),v(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(a(d,u),u.isLineDashedMaterial&&o(d,u)):u.isPointsMaterial?l(d,u,b,_):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,t(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===Tn&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,t(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===Tn&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,t(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,t(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let b=e.get(u).envMap;if(b&&(d.envMap.value=b,d.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap){d.lightMap.value=u.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=u.lightMapIntensity*_,t(u.lightMap,d.lightMapTransform)}u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,d.aoMapTransform))}function a(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform))}function o(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,b,_){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*b,d.scale.value=_*.5,u.map&&(d.map.value=u.map,t(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function p(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function f(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,d.roughnessMapTransform)),e.get(u).envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function m(d,u,b){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Tn&&d.clearcoatNormalScale.value.negate())),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,u){u.matcap&&(d.matcap.value=u.matcap)}function v(d,u){let b=e.get(u).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k0(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,_){let T=_.program;n.uniformBlockBinding(b,T)}function c(b,_){let T=s[b.id];T===void 0&&(g(b),T=h(b),s[b.id]=T,b.addEventListener("dispose",d));let P=_.program;n.updateUBOMapping(b,P);let C=e.render.frame;r[b.id]!==C&&(f(b),r[b.id]=C)}function h(b){let _=p();b.__bindingPointIndex=_;let T=i.createBuffer(),P=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,T),T}function p(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=s[b.id],T=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,A=T.length;C<A;C++){let Y=Array.isArray(T[C])?T[C]:[T[C]];for(let y=0,M=Y.length;y<M;y++){let B=Y[y];if(m(B,C,y,P)===!0){let z=B.__offset,he=Array.isArray(B.value)?B.value:[B.value],O=0;for(let H=0;H<he.length;H++){let $=he[H],se=v($);typeof $=="number"||typeof $=="boolean"?(B.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,z+O,B.__data)):$.isMatrix3?(B.__data[0]=$.elements[0],B.__data[1]=$.elements[1],B.__data[2]=$.elements[2],B.__data[3]=0,B.__data[4]=$.elements[3],B.__data[5]=$.elements[4],B.__data[6]=$.elements[5],B.__data[7]=0,B.__data[8]=$.elements[6],B.__data[9]=$.elements[7],B.__data[10]=$.elements[8],B.__data[11]=0):($.toArray(B.__data,O),O+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,_,T,P){let C=b.value,A=_+"_"+T;if(P[A]===void 0)return typeof C=="number"||typeof C=="boolean"?P[A]=C:P[A]=C.clone(),!0;{let Y=P[A];if(typeof C=="number"||typeof C=="boolean"){if(Y!==C)return P[A]=C,!0}else if(Y.equals(C)===!1)return Y.copy(C),!0}return!1}function g(b){let _=b.uniforms,T=0,P=16;for(let A=0,Y=_.length;A<Y;A++){let y=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,B=y.length;M<B;M++){let z=y[M],he=Array.isArray(z.value)?z.value:[z.value];for(let O=0,H=he.length;O<H;O++){let $=he[O],se=v($),ee=T%P;ee!==0&&P-ee<se.boundary&&(T+=P-ee),z.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=T,T+=se.storage}}}let C=T%P;return C>0&&(T+=P-C),b.__size=T,b.__cache={},this}function v(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function d(b){let _=b.target;_.removeEventListener("dispose",d);let T=a.indexOf(_.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Tr=class{constructor(e={}){let{canvas:t=qd(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),g=new Int32Array(4),v=null,d=null,u=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this._useLegacyLights=!1,this.toneMapping=$i,this.toneMappingExposure=1;let _=this,T=!1,P=0,C=0,A=null,Y=-1,y=null,M=new rn,B=new rn,z=null,he=new pt(0),O=0,H=t.width,$=t.height,se=1,ee=null,k=null,le=new rn(0,0,H,$),ce=new rn(0,0,H,$),Ie=!1,J=new Oa,oe=!1,Pe=!1,He=null,$e=new Wt,it=new Be,Oe=new U,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function at(){return A===null?se:1}let Z=n;function Lt(S,W){for(let G=0;G<S.length;G++){let te=S[G],D=t.getContext(te,W);if(D!==null)return D}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wl}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),Z===null){let W=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&W.shift(),Z=Lt(W,S),Z===null)throw Lt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Z.getShaderPrecisionFormat===void 0&&(Z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ve,Ge,ve,mt,et,w,x,K,_e,pe,me,We,ge,Fe,je,rt,fe,ht,R,de,Ae,ye,qe,st;function ut(){Ve=new sg(Z),Ge=new Km(Z,Ve,e),Ve.init(Ge),ye=new O0(Z,Ve,Ge),ve=new U0(Z,Ve,Ge),mt=new og(Z),et=new M0,w=new N0(Z,Ve,ve,et,Ge,ye,mt),x=new eg(_),K=new ig(_),_e=new mf(Z,Ge),qe=new Zm(Z,Ve,_e,Ge),pe=new rg(Z,_e,mt,qe),me=new ug(Z,pe,_e,mt),R=new hg(Z,Ge,w),rt=new Qm(et),We=new b0(_,x,K,Ve,Ge,qe,rt),ge=new B0(_,et),Fe=new w0,je=new P0(Ve,Ge),ht=new jm(_,x,K,ve,me,f,l),fe=new D0(_,me,Ge),st=new k0(Z,mt,Ge,ve),de=new Jm(Z,Ve,mt,Ge),Ae=new ag(Z,Ve,mt,Ge),mt.programs=We.programs,_.capabilities=Ge,_.extensions=Ve,_.properties=et,_.renderLists=Fe,_.shadowMap=fe,_.state=ve,_.info=mt}ut();let Ze=new Ml(_,Z);this.xr=Ze,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let S=Ve.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ve.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(S){S!==void 0&&(se=S,this.setSize(H,$,!1))},this.getSize=function(S){return S.set(H,$)},this.setSize=function(S,W,G=!0){if(Ze.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,$=W,t.width=Math.floor(S*se),t.height=Math.floor(W*se),G===!0&&(t.style.width=S+"px",t.style.height=W+"px"),this.setViewport(0,0,S,W)},this.getDrawingBufferSize=function(S){return S.set(H*se,$*se).floor()},this.setDrawingBufferSize=function(S,W,G){H=S,$=W,se=G,t.width=Math.floor(S*G),t.height=Math.floor(W*G),this.setViewport(0,0,S,W)},this.getCurrentViewport=function(S){return S.copy(M)},this.getViewport=function(S){return S.copy(le)},this.setViewport=function(S,W,G,te){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,W,G,te),ve.viewport(M.copy(le).multiplyScalar(se).floor())},this.getScissor=function(S){return S.copy(ce)},this.setScissor=function(S,W,G,te){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,W,G,te),ve.scissor(B.copy(ce).multiplyScalar(se).floor())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(S){ve.setScissorTest(Ie=S)},this.setOpaqueSort=function(S){ee=S},this.setTransparentSort=function(S){k=S},this.getClearColor=function(S){return S.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor.apply(ht,arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha.apply(ht,arguments)},this.clear=function(S=!0,W=!0,G=!0){let te=0;if(S){let D=!1;if(A!==null){let E=A.texture.format;D=E===jh||E===Yh||E===qh}if(D){let E=A.texture.type,F=E===Gi||E===ki||E===Xl||E===ls||E===Wh||E===Xh,Q=ht.getClearColor(),re=ht.getClearAlpha(),Se=Q.r,Ce=Q.g,q=Q.b;F?(m[0]=Se,m[1]=Ce,m[2]=q,m[3]=re,Z.clearBufferuiv(Z.COLOR,0,m)):(g[0]=Se,g[1]=Ce,g[2]=q,g[3]=re,Z.clearBufferiv(Z.COLOR,0,g))}else te|=Z.COLOR_BUFFER_BIT}W&&(te|=Z.DEPTH_BUFFER_BIT),G&&(te|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Fe.dispose(),je.dispose(),et.dispose(),x.dispose(),K.dispose(),me.dispose(),qe.dispose(),st.dispose(),We.dispose(),Ze.dispose(),Ze.removeEventListener("sessionstart",j),Ze.removeEventListener("sessionend",V),He&&(He.dispose(),He=null),ue.stop()};function be(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=mt.autoReset,W=fe.enabled,G=fe.autoUpdate,te=fe.needsUpdate,D=fe.type;ut(),mt.autoReset=S,fe.enabled=W,fe.autoUpdate=G,fe.needsUpdate=te,fe.type=D}function Ee(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function we(S){let W=S.target;W.removeEventListener("dispose",we),Je(W)}function Je(S){Le(S),et.remove(S)}function Le(S){let W=et.get(S).programs;W!==void 0&&(W.forEach(function(G){We.releaseProgram(G)}),S.isShaderMaterial&&We.releaseShaderCache(S))}this.renderBufferDirect=function(S,W,G,te,D,E){W===null&&(W=ze);let F=D.isMesh&&D.matrixWorld.determinant()<0,Q=Ue(S,W,G,te,D);ve.setMaterial(te,F);let re=G.index,Se=1;if(te.wireframe===!0){if(re=pe.getWireframeAttribute(G),re===void 0)return;Se=2}let Ce=G.drawRange,q=G.attributes.position,ie=Ce.start*Se,Me=(Ce.start+Ce.count)*Se;E!==null&&(ie=Math.max(ie,E.start*Se),Me=Math.min(Me,(E.start+E.count)*Se)),re!==null?(ie=Math.max(ie,0),Me=Math.min(Me,re.count)):q!=null&&(ie=Math.max(ie,0),Me=Math.min(Me,q.count));let Xe=Me-ie;if(Xe<0||Xe===1/0)return;qe.setup(D,te,Q,G,re);let Ke,Ne=de;if(re!==null&&(Ke=_e.get(re),Ne=Ae,Ne.setIndex(Ke)),D.isMesh)te.wireframe===!0?(ve.setLineWidth(te.wireframeLinewidth*at()),Ne.setMode(Z.LINES)):Ne.setMode(Z.TRIANGLES);else if(D.isLine){let ke=te.linewidth;ke===void 0&&(ke=1),ve.setLineWidth(ke*at()),D.isLineSegments?Ne.setMode(Z.LINES):D.isLineLoop?Ne.setMode(Z.LINE_LOOP):Ne.setMode(Z.LINE_STRIP)}else D.isPoints?Ne.setMode(Z.POINTS):D.isSprite&&Ne.setMode(Z.TRIANGLES);if(D.isBatchedMesh)Ne.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else if(D.isInstancedMesh)Ne.renderInstances(ie,Xe,D.count);else if(G.isInstancedBufferGeometry){let ke=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Et=Math.min(G.instanceCount,ke);Ne.renderInstances(ie,Xe,Et)}else Ne.render(ie,Xe)};function lt(S,W,G){S.transparent===!0&&S.side===sn&&S.forceSinglePass===!1?(S.side=Tn,S.needsUpdate=!0,Te(S,W,G),S.side=Wi,S.needsUpdate=!0,Te(S,W,G),S.side=sn):Te(S,W,G)}this.compile=function(S,W,G=null){G===null&&(G=S),d=je.get(G),d.init(),b.push(d),G.traverseVisible(function(D){D.isLight&&D.layers.test(W.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),S!==G&&S.traverseVisible(function(D){D.isLight&&D.layers.test(W.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),d.setupLights(_._useLegacyLights);let te=new Set;return S.traverse(function(D){let E=D.material;if(E)if(Array.isArray(E))for(let F=0;F<E.length;F++){let Q=E[F];lt(Q,G,D),te.add(Q)}else lt(E,G,D),te.add(E)}),b.pop(),d=null,te},this.compileAsync=function(S,W,G=null){let te=this.compile(S,W,G);return new Promise(D=>{function E(){if(te.forEach(function(F){et.get(F).currentProgram.isReady()&&te.delete(F)}),te.size===0){D(S);return}setTimeout(E,10)}Ve.get("KHR_parallel_shader_compile")!==null?E():setTimeout(E,10)})};let L=null;function ne(S){L&&L(S)}function j(){ue.stop()}function V(){ue.start()}let ue=new nu;ue.setAnimationLoop(ne),typeof self<"u"&&ue.setContext(self),this.setAnimationLoop=function(S){L=S,Ze.setAnimationLoop(S),S===null?ue.stop():ue.start()},Ze.addEventListener("sessionstart",j),Ze.addEventListener("sessionend",V),this.render=function(S,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ze.enabled===!0&&Ze.isPresenting===!0&&(Ze.cameraAutoUpdate===!0&&Ze.updateCamera(W),W=Ze.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,W,A),d=je.get(S,b.length),d.init(),b.push(d),$e.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),J.setFromProjectionMatrix($e),Pe=this.localClippingEnabled,oe=rt.init(this.clippingPlanes,Pe),v=Fe.get(S,u.length),v.init(),u.push(v),xe(S,W,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(ee,k),this.info.render.frame++,oe===!0&&rt.beginShadows();let G=d.state.shadowsArray;if(fe.render(G,S,W),oe===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ht.render(v,S),d.setupLights(_._useLegacyLights),W.isArrayCamera){let te=W.cameras;for(let D=0,E=te.length;D<E;D++){let F=te[D];tt(v,S,F,F.viewport)}}else tt(v,S,W);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),S.isScene===!0&&S.onAfterRender(_,S,W),qe.resetDefaultState(),Y=-1,y=null,b.pop(),b.length>0?d=b[b.length-1]:d=null,u.pop(),u.length>0?v=u[u.length-1]:v=null};function xe(S,W,G,te){if(S.visible===!1)return;if(S.layers.test(W.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(W);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||J.intersectsSprite(S)){te&&Oe.setFromMatrixPosition(S.matrixWorld).applyMatrix4($e);let F=me.update(S),Q=S.material;Q.visible&&v.push(S,F,Q,G,Oe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||J.intersectsObject(S))){let F=me.update(S),Q=S.material;if(te&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Oe.copy(S.boundingSphere.center)):(F.boundingSphere===null&&F.computeBoundingSphere(),Oe.copy(F.boundingSphere.center)),Oe.applyMatrix4(S.matrixWorld).applyMatrix4($e)),Array.isArray(Q)){let re=F.groups;for(let Se=0,Ce=re.length;Se<Ce;Se++){let q=re[Se],ie=Q[q.materialIndex];ie&&ie.visible&&v.push(S,F,ie,G,Oe.z,q)}}else Q.visible&&v.push(S,F,Q,G,Oe.z,null)}}let E=S.children;for(let F=0,Q=E.length;F<Q;F++)xe(E[F],W,G,te)}function tt(S,W,G,te){let D=S.opaque,E=S.transmissive,F=S.transparent;d.setupLightsView(G),oe===!0&&rt.setGlobalState(_.clippingPlanes,G),E.length>0&&nt(D,E,W,G),te&&ve.viewport(M.copy(te)),D.length>0&&Tt(D,W,G),E.length>0&&Tt(E,W,G),F.length>0&&Tt(F,W,G),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function nt(S,W,G,te){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let E=Ge.isWebGL2;He===null&&(He=new Ci(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")?br:Gi,minFilter:xr,samples:E?4:0})),_.getDrawingBufferSize(it),E?He.setSize(it.x,it.y):He.setSize(Ta(it.x),Ta(it.y));let F=_.getRenderTarget();_.setRenderTarget(He),_.getClearColor(he),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear();let Q=_.toneMapping;_.toneMapping=$i,Tt(S,G,te),w.updateMultisampleRenderTarget(He),w.updateRenderTargetMipmap(He);let re=!1;for(let Se=0,Ce=W.length;Se<Ce;Se++){let q=W[Se],ie=q.object,Me=q.geometry,Xe=q.material,Ke=q.group;if(Xe.side===sn&&ie.layers.test(te.layers)){let Ne=Xe.side;Xe.side=Tn,Xe.needsUpdate=!0,St(ie,G,te,Me,Xe,Ke),Xe.side=Ne,Xe.needsUpdate=!0,re=!0}}re===!0&&(w.updateMultisampleRenderTarget(He),w.updateRenderTargetMipmap(He)),_.setRenderTarget(F),_.setClearColor(he,O),_.toneMapping=Q}function Tt(S,W,G){let te=W.isScene===!0?W.overrideMaterial:null;for(let D=0,E=S.length;D<E;D++){let F=S[D],Q=F.object,re=F.geometry,Se=te===null?F.material:te,Ce=F.group;Q.layers.test(G.layers)&&St(Q,W,G,re,Se,Ce)}}function St(S,W,G,te,D,E){S.onBeforeRender(_,W,G,te,D,E),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),D.onBeforeRender(_,W,G,te,S,E),D.transparent===!0&&D.side===sn&&D.forceSinglePass===!1?(D.side=Tn,D.needsUpdate=!0,_.renderBufferDirect(G,W,te,D,S,E),D.side=Wi,D.needsUpdate=!0,_.renderBufferDirect(G,W,te,D,S,E),D.side=sn):_.renderBufferDirect(G,W,te,D,S,E),S.onAfterRender(_,W,G,te,D,E)}function Te(S,W,G){W.isScene!==!0&&(W=ze);let te=et.get(S),D=d.state.lights,E=d.state.shadowsArray,F=D.state.version,Q=We.getParameters(S,D.state,E,W,G),re=We.getProgramCacheKey(Q),Se=te.programs;te.environment=S.isMeshStandardMaterial?W.environment:null,te.fog=W.fog,te.envMap=(S.isMeshStandardMaterial?K:x).get(S.envMap||te.environment),Se===void 0&&(S.addEventListener("dispose",we),Se=new Map,te.programs=Se);let Ce=Se.get(re);if(Ce!==void 0){if(te.currentProgram===Ce&&te.lightsStateVersion===F)return xt(S,Q),Ce}else Q.uniforms=We.getUniforms(S),S.onBuild(G,Q,_),S.onBeforeCompile(Q,_),Ce=We.acquireProgram(Q,re),Se.set(re,Ce),te.uniforms=Q.uniforms;let q=te.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(q.clippingPlanes=rt.uniform),xt(S,Q),te.needsLights=Zi(S),te.lightsStateVersion=F,te.needsLights&&(q.ambientLightColor.value=D.state.ambient,q.lightProbe.value=D.state.probe,q.directionalLights.value=D.state.directional,q.directionalLightShadows.value=D.state.directionalShadow,q.spotLights.value=D.state.spot,q.spotLightShadows.value=D.state.spotShadow,q.rectAreaLights.value=D.state.rectArea,q.ltc_1.value=D.state.rectAreaLTC1,q.ltc_2.value=D.state.rectAreaLTC2,q.pointLights.value=D.state.point,q.pointLightShadows.value=D.state.pointShadow,q.hemisphereLights.value=D.state.hemi,q.directionalShadowMap.value=D.state.directionalShadowMap,q.directionalShadowMatrix.value=D.state.directionalShadowMatrix,q.spotShadowMap.value=D.state.spotShadowMap,q.spotLightMatrix.value=D.state.spotLightMatrix,q.spotLightMap.value=D.state.spotLightMap,q.pointShadowMap.value=D.state.pointShadowMap,q.pointShadowMatrix.value=D.state.pointShadowMatrix),te.currentProgram=Ce,te.uniformsList=null,Ce}function ot(S){if(S.uniformsList===null){let W=S.currentProgram.getUniforms();S.uniformsList=Ws.seqWithValue(W.seq,S.uniforms)}return S.uniformsList}function xt(S,W){let G=et.get(S);G.outputColorSpace=W.outputColorSpace,G.batching=W.batching,G.instancing=W.instancing,G.instancingColor=W.instancingColor,G.skinning=W.skinning,G.morphTargets=W.morphTargets,G.morphNormals=W.morphNormals,G.morphColors=W.morphColors,G.morphTargetsCount=W.morphTargetsCount,G.numClippingPlanes=W.numClippingPlanes,G.numIntersection=W.numClipIntersection,G.vertexAlphas=W.vertexAlphas,G.vertexTangents=W.vertexTangents,G.toneMapping=W.toneMapping}function Ue(S,W,G,te,D){W.isScene!==!0&&(W=ze),w.resetTextureUnits();let E=W.fog,F=te.isMeshStandardMaterial?W.environment:null,Q=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ai,re=(te.isMeshStandardMaterial?K:x).get(te.envMap||F),Se=te.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ce=!!G.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),q=!!G.morphAttributes.position,ie=!!G.morphAttributes.normal,Me=!!G.morphAttributes.color,Xe=$i;te.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Xe=_.toneMapping);let Ke=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ne=Ke!==void 0?Ke.length:0,ke=et.get(te),Et=d.state.lights;if(oe===!0&&(Pe===!0||S!==y)){let Re=S===y&&te.id===Y;rt.setState(te,S,Re)}let dt=!1;te.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Et.state.version||ke.outputColorSpace!==Q||D.isBatchedMesh&&ke.batching===!1||!D.isBatchedMesh&&ke.batching===!0||D.isInstancedMesh&&ke.instancing===!1||!D.isInstancedMesh&&ke.instancing===!0||D.isSkinnedMesh&&ke.skinning===!1||!D.isSkinnedMesh&&ke.skinning===!0||D.isInstancedMesh&&ke.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&ke.instancingColor===!1&&D.instanceColor!==null||ke.envMap!==re||te.fog===!0&&ke.fog!==E||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==rt.numPlanes||ke.numIntersection!==rt.numIntersection)||ke.vertexAlphas!==Se||ke.vertexTangents!==Ce||ke.morphTargets!==q||ke.morphNormals!==ie||ke.morphColors!==Me||ke.toneMapping!==Xe||Ge.isWebGL2===!0&&ke.morphTargetsCount!==Ne)&&(dt=!0):(dt=!0,ke.__version=te.version);let It=ke.currentProgram;dt===!0&&(It=Te(te,W,D));let Ft=!1,qt=!1,Pn=!1,zt=It.getUniforms(),dn=ke.uniforms;if(ve.useProgram(It.program)&&(Ft=!0,qt=!0,Pn=!0),te.id!==Y&&(Y=te.id,qt=!0),Ft||y!==S){zt.setValue(Z,"projectionMatrix",S.projectionMatrix),zt.setValue(Z,"viewMatrix",S.matrixWorldInverse);let Re=zt.map.cameraPosition;Re!==void 0&&Re.setValue(Z,Oe.setFromMatrixPosition(S.matrixWorld)),Ge.logarithmicDepthBuffer&&zt.setValue(Z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&zt.setValue(Z,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,qt=!0,Pn=!0)}if(D.isSkinnedMesh){zt.setOptional(Z,D,"bindMatrix"),zt.setOptional(Z,D,"bindMatrixInverse");let Re=D.skeleton;Re&&(Ge.floatVertexTextures?(Re.boneTexture===null&&Re.computeBoneTexture(),zt.setValue(Z,"boneTexture",Re.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}D.isBatchedMesh&&(zt.setOptional(Z,D,"batchingTexture"),zt.setValue(Z,"batchingTexture",D._matricesTexture,w));let ae=G.morphAttributes;if((ae.position!==void 0||ae.normal!==void 0||ae.color!==void 0&&Ge.isWebGL2===!0)&&R.update(D,G,It),(qt||ke.receiveShadow!==D.receiveShadow)&&(ke.receiveShadow=D.receiveShadow,zt.setValue(Z,"receiveShadow",D.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(dn.envMap.value=re,dn.flipEnvMap.value=re.isCubeTexture&&re.isRenderTargetTexture===!1?-1:1),qt&&(zt.setValue(Z,"toneMappingExposure",_.toneMappingExposure),ke.needsLights&&Zt(dn,Pn),E&&te.fog===!0&&ge.refreshFogUniforms(dn,E),ge.refreshMaterialUniforms(dn,te,se,$,He),Ws.upload(Z,ot(ke),dn,w)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Ws.upload(Z,ot(ke),dn,w),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&zt.setValue(Z,"center",D.center),zt.setValue(Z,"modelViewMatrix",D.modelViewMatrix),zt.setValue(Z,"normalMatrix",D.normalMatrix),zt.setValue(Z,"modelMatrix",D.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Re=te.uniformsGroups;for(let Qe=0,gt=Re.length;Qe<gt;Qe++)if(Ge.isWebGL2){let bt=Re[Qe];st.update(bt,It),st.bind(bt,It)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return It}function Zt(S,W){S.ambientLightColor.needsUpdate=W,S.lightProbe.needsUpdate=W,S.directionalLights.needsUpdate=W,S.directionalLightShadows.needsUpdate=W,S.pointLights.needsUpdate=W,S.pointLightShadows.needsUpdate=W,S.spotLights.needsUpdate=W,S.spotLightShadows.needsUpdate=W,S.rectAreaLights.needsUpdate=W,S.hemisphereLights.needsUpdate=W}function Zi(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(S,W,G){et.get(S.texture).__webglTexture=W,et.get(S.depthTexture).__webglTexture=G;let te=et.get(S);te.__hasExternalTextures=!0,te.__hasExternalTextures&&(te.__autoAllocateDepthBuffer=G===void 0,te.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,W){let G=et.get(S);G.__webglFramebuffer=W,G.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(S,W=0,G=0){A=S,P=W,C=G;let te=!0,D=null,E=!1,F=!1;if(S){let re=et.get(S);re.__useDefaultFramebuffer!==void 0?(ve.bindFramebuffer(Z.FRAMEBUFFER,null),te=!1):re.__webglFramebuffer===void 0?w.setupRenderTarget(S):re.__hasExternalTextures&&w.rebindTextures(S,et.get(S.texture).__webglTexture,et.get(S.depthTexture).__webglTexture);let Se=S.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(F=!0);let Ce=et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ce[W])?D=Ce[W][G]:D=Ce[W],E=!0):Ge.isWebGL2&&S.samples>0&&w.useMultisampledRTT(S)===!1?D=et.get(S).__webglMultisampledFramebuffer:Array.isArray(Ce)?D=Ce[G]:D=Ce,M.copy(S.viewport),B.copy(S.scissor),z=S.scissorTest}else M.copy(le).multiplyScalar(se).floor(),B.copy(ce).multiplyScalar(se).floor(),z=Ie;if(ve.bindFramebuffer(Z.FRAMEBUFFER,D)&&Ge.drawBuffers&&te&&ve.drawBuffers(S,D),ve.viewport(M),ve.scissor(B),ve.setScissorTest(z),E){let re=et.get(S.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+W,re.__webglTexture,G)}else if(F){let re=et.get(S.texture),Se=W||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,re.__webglTexture,G||0,Se)}Y=-1},this.readRenderTargetPixels=function(S,W,G,te,D,E,F){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Q=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&F!==void 0&&(Q=Q[F]),Q){ve.bindFramebuffer(Z.FRAMEBUFFER,Q);try{let re=S.texture,Se=re.format,Ce=re.type;if(Se!==ii&&ye.convert(Se)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let q=Ce===br&&(Ve.has("EXT_color_buffer_half_float")||Ge.isWebGL2&&Ve.has("EXT_color_buffer_float"));if(Ce!==Gi&&ye.convert(Ce)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ce===zi&&(Ge.isWebGL2||Ve.has("OES_texture_float")||Ve.has("WEBGL_color_buffer_float")))&&!q){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=S.width-te&&G>=0&&G<=S.height-D&&Z.readPixels(W,G,te,D,ye.convert(Se),ye.convert(Ce),E)}finally{let re=A!==null?et.get(A).__webglFramebuffer:null;ve.bindFramebuffer(Z.FRAMEBUFFER,re)}}},this.copyFramebufferToTexture=function(S,W,G=0){let te=Math.pow(2,-G),D=Math.floor(W.image.width*te),E=Math.floor(W.image.height*te);w.setTexture2D(W,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,G,0,0,S.x,S.y,D,E),ve.unbindTexture()},this.copyTextureToTexture=function(S,W,G,te=0){let D=W.image.width,E=W.image.height,F=ye.convert(G.format),Q=ye.convert(G.type);w.setTexture2D(G,0),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,G.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,G.unpackAlignment),W.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,te,S.x,S.y,D,E,F,Q,W.image.data):W.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,te,S.x,S.y,W.mipmaps[0].width,W.mipmaps[0].height,F,W.mipmaps[0].data):Z.texSubImage2D(Z.TEXTURE_2D,te,S.x,S.y,F,Q,W.image),te===0&&G.generateMipmaps&&Z.generateMipmap(Z.TEXTURE_2D),ve.unbindTexture()},this.copyTextureToTexture3D=function(S,W,G,te,D=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let E=S.max.x-S.min.x+1,F=S.max.y-S.min.y+1,Q=S.max.z-S.min.z+1,re=ye.convert(te.format),Se=ye.convert(te.type),Ce;if(te.isData3DTexture)w.setTexture3D(te,0),Ce=Z.TEXTURE_3D;else if(te.isDataArrayTexture||te.isCompressedArrayTexture)w.setTexture2DArray(te,0),Ce=Z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,te.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,te.unpackAlignment);let q=Z.getParameter(Z.UNPACK_ROW_LENGTH),ie=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Me=Z.getParameter(Z.UNPACK_SKIP_PIXELS),Xe=Z.getParameter(Z.UNPACK_SKIP_ROWS),Ke=Z.getParameter(Z.UNPACK_SKIP_IMAGES),Ne=G.isCompressedTexture?G.mipmaps[D]:G.image;Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Ne.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ne.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,S.min.x),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,S.min.y),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,S.min.z),G.isDataTexture||G.isData3DTexture?Z.texSubImage3D(Ce,D,W.x,W.y,W.z,E,F,Q,re,Se,Ne.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Z.compressedTexSubImage3D(Ce,D,W.x,W.y,W.z,E,F,Q,re,Ne.data)):Z.texSubImage3D(Ce,D,W.x,W.y,W.z,E,F,Q,re,Se,Ne),Z.pixelStorei(Z.UNPACK_ROW_LENGTH,q),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ie),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Me),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Xe),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ke),D===0&&te.generateMipmaps&&Z.generateMipmap(Ce),ve.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?w.setTextureCube(S,0):S.isData3DTexture?w.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?w.setTexture2DArray(S,0):w.setTexture2D(S,0),ve.unbindTexture()},this.resetState=function(){P=0,C=0,A=null,ve.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ql?"display-p3":"srgb",t.unpackColorSpace=Ut.workingColorSpace===eo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===nn?hs:Jh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===hs?nn:Ai}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Sl=class extends Tr{};Sl.prototype.isWebGL1Renderer=!0;var ka=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},wl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new U,za=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ar=class extends Ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bs,ur=new U,ks=new U,zs=new U,Hs=new Be,dr=new Be,lu=new Wt,ua=new U,fr=new U,da=new U,Ph=new Be,Yo=new Be,Lh=new Be,Ha=class extends An{constructor(e=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new $t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wl(t,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new za(n,3,0,!1)),Bs.setAttribute("uv",new za(n,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new Be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),lu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;fa(ua.set(-.5,-.5,0),zs,a,ks,s,r),fa(fr.set(.5,-.5,0),zs,a,ks,s,r),fa(da.set(.5,.5,0),zs,a,ks,s,r),Ph.set(0,0),Yo.set(1,0),Lh.set(1,1);let o=e.ray.intersectTriangle(ua,fr,da,!1,ur);if(o===null&&(fa(fr.set(-.5,.5,0),zs,a,ks,s,r),Yo.set(0,1),o=e.ray.intersectTriangle(ua,da,fr,!1,ur),o===null))return;let l=e.ray.origin.distanceTo(ur);l<e.near||l>e.far||t.push({distance:l,point:ur.clone(),uv:os.getInterpolation(ur,ua,fr,da,Ph,Yo,Lh,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fa(i,e,t,n,s,r){Hs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(dr.x=r*Hs.x-s*Hs.y,dr.y=s*Hs.x+r*Hs.y):dr.copy(Hs),i.copy(e),i.x+=dr.x,i.y+=dr.y,i.applyMatrix4(lu)}var Zs=class extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ih=new U,Dh=new U,Uh=new Wt,jo=new Xi,pa=new us,Va=class extends An{constructor(e=new $t,t=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ih.fromBufferAttribute(t,s-1),Dh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ih.distanceTo(Dh);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;Uh.copy(s).invert(),jo.copy(e.ray).applyMatrix4(Uh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new U,h=new U,p=new U,f=new U,m=this.isLineSegments?2:1,g=n.index,d=n.attributes.position;if(g!==null){let u=Math.max(0,a.start),b=Math.min(g.count,a.start+a.count);for(let _=u,T=b-1;_<T;_+=m){let P=g.getX(_),C=g.getX(_+1);if(c.fromBufferAttribute(d,P),h.fromBufferAttribute(d,C),jo.distanceSqToSegment(c,h,f,p)>l)continue;f.applyMatrix4(this.matrixWorld);let Y=e.ray.origin.distanceTo(f);Y<e.near||Y>e.far||t.push({distance:Y,point:p.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,a.start),b=Math.min(d.count,a.start+a.count);for(let _=u,T=b-1;_<T;_+=m){if(c.fromBufferAttribute(d,_),h.fromBufferAttribute(d,_+1),jo.distanceSqToSegment(c,h,f,p)>l)continue;f.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(f);C<e.near||C>e.far||t.push({distance:C,point:p.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Nh=new U,Oh=new U,$a=class extends Va{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nh.fromBufferAttribute(t,s),Oh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nh.distanceTo(Oh);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ga=class extends Va{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Cr=class extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fh=new Wt,El=new Xi,ma=new us,ga=new U,Rr=class extends An{constructor(e=new $t,t=new Cr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;Fh.copy(s).invert(),El.copy(e.ray).applyMatrix4(Fh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=f,v=m;g<v;g++){let d=c.getX(g);ga.fromBufferAttribute(p,d),Bh(ga,d,l,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let g=f,v=m;g<v;g++)ga.fromBufferAttribute(p,g),Bh(ga,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bh(i,e,t,n,s,r,a){let o=El.distanceSqToPoint(i);if(o<t){let l=new U;El.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Wa=class extends jn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Be:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],a=[],o=new U,l=new Wt;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Kt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Kt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xa=class extends ri{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new Be,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*p+this.aX,c=f*p+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tl=class extends Xa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+p)+(l-o)/p;f*=h,m*=h,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var _a=new U,Zo=new Zl,Jo=new Zl,Ko=new Zl,Fn=class extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(_a.subVectors(s[0],s[1]).add(s[0]),c=_a);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(_a.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_a),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),m),v=Math.pow(p.distanceToSquared(f),m),d=Math.pow(f.distanceToSquared(h),m);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),Zo.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,g,v,d),Jo.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,g,v,d),Ko.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,g,v,d)}else this.curveType==="catmullrom"&&(Zo.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),Jo.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),Ko.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return n.set(Zo.calc(l),Jo.calc(l),Ko.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function z0(i,e){let t=1-i;return t*t*e}function H0(i,e){return 2*(1-i)*i*e}function V0(i,e){return i*i*e}function vr(i,e,t,n){return z0(i,e)+H0(i,t)+V0(i,n)}function $0(i,e){let t=1-i;return t*t*t*e}function G0(i,e){let t=1-i;return 3*t*t*i*e}function W0(i,e){return 3*(1-i)*i*i*e}function X0(i,e){return i*i*i*e}function yr(i,e,t,n,s){return $0(i,e)+G0(i,t)+W0(i,n)+X0(i,s)}var Al=class extends ri{constructor(e=new Be,t=new Be,n=new Be,s=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(e,s.x,r.x,a.x,o.x),yr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends ri{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(e,s.x,r.x,a.x,o.x),yr(e,s.y,r.y,a.y,o.y),yr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends ri{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends ri{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends ri{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(vr(e,s.x,r.x,a.x),vr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends ri{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(vr(e,s.x,r.x,a.x),vr(e,s.y,r.y,a.y),vr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(kh(o,l.x,c.x,h.x,p.x),kh(o,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Be().fromArray(s))}return this}},q0=Object.freeze({__proto__:null,ArcCurve:Tl,CatmullRomCurve3:Fn,CubicBezierCurve:Al,CubicBezierCurve3:Cl,EllipseCurve:Xa,LineCurve:Rl,LineCurve3:Pl,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:qa,SplineCurve:Il});var Ya=class i extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new Be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=t;p++,f+=3){let m=n+p/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Dl=class i extends $t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new U,T=new U,P=new U;for(let C=0;C<t.length;C+=3)m(t[C+0],_),m(t[C+1],T),m(t[C+2],P),l(_,T,P,b)}function l(b,_,T,P){let C=P+1,A=[];for(let Y=0;Y<=C;Y++){A[Y]=[];let y=b.clone().lerp(T,Y/C),M=_.clone().lerp(T,Y/C),B=C-Y;for(let z=0;z<=B;z++)z===0&&Y===C?A[Y][z]=y:A[Y][z]=y.clone().lerp(M,z/B)}for(let Y=0;Y<C;Y++)for(let y=0;y<2*(C-Y)-1;y++){let M=Math.floor(y/2);y%2===0?(f(A[Y][M+1]),f(A[Y+1][M]),f(A[Y][M])):(f(A[Y][M+1]),f(A[Y+1][M+1]),f(A[Y+1][M]))}}function c(b){let _=new U;for(let T=0;T<r.length;T+=3)_.x=r[T+0],_.y=r[T+1],_.z=r[T+2],_.normalize().multiplyScalar(b),r[T+0]=_.x,r[T+1]=_.y,r[T+2]=_.z}function h(){let b=new U;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let T=d(b)/2/Math.PI+.5,P=u(b)/Math.PI+.5;a.push(T,1-P)}g(),p()}function p(){for(let b=0;b<a.length;b+=6){let _=a[b+0],T=a[b+2],P=a[b+4],C=Math.max(_,T,P),A=Math.min(_,T,P);C>.9&&A<.1&&(_<.2&&(a[b+0]+=1),T<.2&&(a[b+2]+=1),P<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function m(b,_){let T=b*3;_.x=e[T+0],_.y=e[T+1],_.z=e[T+2]}function g(){let b=new U,_=new U,T=new U,P=new U,C=new Be,A=new Be,Y=new Be;for(let y=0,M=0;y<r.length;y+=9,M+=6){b.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),T.set(r[y+6],r[y+7],r[y+8]),C.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),Y.set(a[M+4],a[M+5]),P.copy(b).add(_).add(T).divideScalar(3);let B=d(P);v(C,M+0,b,B),v(A,M+2,_,B),v(Y,M+4,T,B)}}function v(b,_,T,P){P<0&&b.x===1&&(a[_]=b.x-1),T.x===0&&T.z===0&&(a[_]=P/2/Math.PI+.5)}function d(b){return Math.atan2(b.z,-b.x)}function u(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ja=class i extends Dl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qi=class i extends $t{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,f=(t-e)/s,m=new U,g=new Be;for(let v=0;v<=s;v++){for(let d=0;d<=n;d++){let u=r+d/n*a;m.x=p*Math.cos(u),m.y=p*Math.sin(u),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}p+=f}for(let v=0;v<s;v++){let d=v*(n+1);for(let u=0;u<n;u++){let b=u+d,_=b,T=b+n+1,P=b+n+2,C=b+1;o.push(_,T,C),o.push(T,P,C)}}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Za=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new U,f=new U,m=[],g=[],v=[],d=[];for(let u=0;u<=n;u++){let b=[],_=u/n,T=0;u===0&&a===0?T=.5/t:u===n&&l===Math.PI&&(T=-.5/t);for(let P=0;P<=t;P++){let C=P/t;p.x=-e*Math.cos(s+C*r)*Math.sin(a+_*o),p.y=e*Math.cos(a+_*o),p.z=e*Math.sin(s+C*r)*Math.sin(a+_*o),g.push(p.x,p.y,p.z),f.copy(p).normalize(),v.push(f.x,f.y,f.z),d.push(C+T,1-_),b.push(c++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<t;b++){let _=h[u][b+1],T=h[u][b],P=h[u+1][b],C=h[u+1][b+1];(u!==0||a>0)&&m.push(_,T,C),(u!==n-1||l<Math.PI)&&m.push(T,P,C)}this.setIndex(m),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ja=class i extends $t{constructor(e=new qa(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new Be,h=new U,p=[],f=[],m=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(m,2));function v(){for(let _=0;_<t;_++)d(_);d(r===!1?t:0),b(),u()}function d(_){h=e.getPointAt(_/t,h);let T=a.normals[_],P=a.binormals[_];for(let C=0;C<=s;C++){let A=C/s*Math.PI*2,Y=Math.sin(A),y=-Math.cos(A);l.x=y*T.x+Y*P.x,l.y=y*T.y+Y*P.y,l.z=y*T.z+Y*P.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}function u(){for(let _=1;_<=t;_++)for(let T=1;T<=s;T++){let P=(s+1)*(_-1)+(T-1),C=(s+1)*_+(T-1),A=(s+1)*_+T,Y=(s+1)*(_-1)+T;g.push(P,C,Y),g.push(C,A,Y)}}function b(){for(let _=0;_<=t;_++)for(let T=0;T<=s;T++)c.x=_/t,c.y=T/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new q0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function va(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Js=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ul=class extends Js{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:r=e,o=2*t-n;break;case $c:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:a=e,l=2*n-t;break;case $c:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),v=g*g,d=v*g,u=-f*d+2*f*v-f*g,b=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-m)*d+(1.5+m)*v+.5*g,T=m*d-m*v;for(let P=0;P!==o;++P)r[P]=u*a[h+P]+b*a[c+P]+_*a[l+P]+T*a[p+P];return r}},Nl=class extends Js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),p=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*h;return r}},Ol=class extends Js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=va(t,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:va(e.times,Array),values:va(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xa:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Y0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,f=p-n,m=p+n;for(let g=0;g!==n;++g){let v=t[p+g];if(v!==t[f+g]||v!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[p+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=ba;var ds=class extends ai{};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=xa;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends ai{};Fl.prototype.ValueTypeName="color";var Bl=class extends ai{};Bl.prototype.ValueTypeName="number";var kl=class extends Js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)si.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pr=class extends ai{InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.DefaultInterpolation=ba;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends ai{};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=xa;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends ai{};zl.prototype.ValueTypeName="vector";var Hl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let m=c[p],g=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},j0=new Hl,Vl=class{constructor(e){this.manager=e!==void 0?e:j0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jl="\\[\\]\\.:\\/",Z0=new RegExp("["+Jl+"]","g"),Kl="[^"+Jl+"]",J0="[^"+Jl.replace("\\.","")+"]",K0=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Q0=/(WCOD+)?/.source.replace("WCOD",J0),e_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),t_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),n_=new RegExp("^"+K0+Q0+e_+t_+"$"),i_=["material","materials","bones","map"],$l=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(e){let t=n_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);i_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=$l;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);var Ka=class{constructor(e,t,n=0,s=1/0){this.ray=new Xi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Gl(e,this,n,t),n.sort(zh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Gl(e[s],this,n,t);return n.sort(zh),n}};function zh(i,e){return i.distance-e.distance}function Gl(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Gl(s[r],e,t,!0)}}var Lr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Kt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wl);var cu={type:"change"},Ql={type:"start"},hu={type:"end"},io=new Xi,uu=new ti,r_=Math.cos(70*to.DEG2RAD),so=class extends mi{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ps.ROTATE,MIDDLE:ps.DOLLY,RIGHT:ps.PAN},this.touches={ONE:ms.ROTATE,TWO:ms.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(R){R.addEventListener("keydown",me),this._domElementKeyEvents=R},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",me),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(cu),n.update(),r=s.NONE},this.update=function(){let R=new U,de=new si().setFromUnitVectors(e.up,new U(0,1,0)),Ae=de.clone().invert(),ye=new U,qe=new si,st=new U,ut=2*Math.PI;return function(be=null){let N=n.object.position;R.copy(N).sub(n.target),R.applyQuaternion(de),o.setFromVector3(R),n.autoRotate&&r===s.NONE&&B(y(be)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Ee=n.minAzimuthAngle,we=n.maxAzimuthAngle;isFinite(Ee)&&isFinite(we)&&(Ee<-Math.PI?Ee+=ut:Ee>Math.PI&&(Ee-=ut),we<-Math.PI?we+=ut:we>Math.PI&&(we-=ut),Ee<=we?o.theta=Math.max(Ee,Math.min(we,o.theta)):o.theta=o.theta>(Ee+we)/2?Math.max(Ee,o.theta):Math.min(we,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&C||n.object.isOrthographicCamera?o.radius=k(o.radius):o.radius=k(o.radius*c),R.setFromSpherical(o),R.applyQuaternion(Ae),N.copy(n.target).add(R),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Je=!1;if(n.zoomToCursor&&C){let Le=null;if(n.object.isPerspectiveCamera){let lt=R.length();Le=k(lt*c);let L=lt-Le;n.object.position.addScaledVector(T,L),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let lt=new U(P.x,P.y,0);lt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Je=!0;let L=new U(P.x,P.y,0);L.unproject(n.object),n.object.position.sub(L).add(lt),n.object.updateMatrixWorld(),Le=R.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Le!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Le).add(n.object.position):(io.origin.copy(n.object.position),io.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(io.direction))<r_?e.lookAt(n.target):(uu.setFromNormalAndCoplanarPoint(n.object.up,n.target),io.intersectPlane(uu,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Je=!0);return c=1,C=!1,Je||ye.distanceToSquared(n.object.position)>a||8*(1-qe.dot(n.object.quaternion))>a||st.distanceToSquared(n.target)>0?(n.dispatchEvent(cu),ye.copy(n.object.position),qe.copy(n.object.quaternion),st.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Fe),n.domElement.removeEventListener("pointerdown",et),n.domElement.removeEventListener("pointercancel",x),n.domElement.removeEventListener("wheel",pe),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",x),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",me),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new Lr,l=new Lr,c=1,h=new U,p=new Be,f=new Be,m=new Be,g=new Be,v=new Be,d=new Be,u=new Be,b=new Be,_=new Be,T=new U,P=new Be,C=!1,A=[],Y={};function y(R){return R!==null?2*Math.PI/60*n.autoRotateSpeed*R:2*Math.PI/60/60*n.autoRotateSpeed}function M(R){let de=Math.abs(R)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*de)}function B(R){l.theta-=R}function z(R){l.phi-=R}let he=function(){let R=new U;return function(Ae,ye){R.setFromMatrixColumn(ye,0),R.multiplyScalar(-Ae),h.add(R)}}(),O=function(){let R=new U;return function(Ae,ye){n.screenSpacePanning===!0?R.setFromMatrixColumn(ye,1):(R.setFromMatrixColumn(ye,0),R.crossVectors(n.object.up,R)),R.multiplyScalar(Ae),h.add(R)}}(),H=function(){let R=new U;return function(Ae,ye){let qe=n.domElement;if(n.object.isPerspectiveCamera){let st=n.object.position;R.copy(st).sub(n.target);let ut=R.length();ut*=Math.tan(n.object.fov/2*Math.PI/180),he(2*Ae*ut/qe.clientHeight,n.object.matrix),O(2*ye*ut/qe.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(he(Ae*(n.object.right-n.object.left)/n.object.zoom/qe.clientWidth,n.object.matrix),O(ye*(n.object.top-n.object.bottom)/n.object.zoom/qe.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function $(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function se(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function ee(R,de){if(!n.zoomToCursor)return;C=!0;let Ae=n.domElement.getBoundingClientRect(),ye=R-Ae.left,qe=de-Ae.top,st=Ae.width,ut=Ae.height;P.x=ye/st*2-1,P.y=-(qe/ut)*2+1,T.set(P.x,P.y,1).unproject(n.object).sub(n.object.position).normalize()}function k(R){return Math.max(n.minDistance,Math.min(n.maxDistance,R))}function le(R){p.set(R.clientX,R.clientY)}function ce(R){ee(R.clientX,R.clientX),u.set(R.clientX,R.clientY)}function Ie(R){g.set(R.clientX,R.clientY)}function J(R){f.set(R.clientX,R.clientY),m.subVectors(f,p).multiplyScalar(n.rotateSpeed);let de=n.domElement;B(2*Math.PI*m.x/de.clientHeight),z(2*Math.PI*m.y/de.clientHeight),p.copy(f),n.update()}function oe(R){b.set(R.clientX,R.clientY),_.subVectors(b,u),_.y>0?$(M(_.y)):_.y<0&&se(M(_.y)),u.copy(b),n.update()}function Pe(R){v.set(R.clientX,R.clientY),d.subVectors(v,g).multiplyScalar(n.panSpeed),H(d.x,d.y),g.copy(v),n.update()}function He(R){ee(R.clientX,R.clientY),R.deltaY<0?se(M(R.deltaY)):R.deltaY>0&&$(M(R.deltaY)),n.update()}function $e(R){let de=!1;switch(R.code){case n.keys.UP:R.ctrlKey||R.metaKey||R.shiftKey?z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):H(0,n.keyPanSpeed),de=!0;break;case n.keys.BOTTOM:R.ctrlKey||R.metaKey||R.shiftKey?z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):H(0,-n.keyPanSpeed),de=!0;break;case n.keys.LEFT:R.ctrlKey||R.metaKey||R.shiftKey?B(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):H(n.keyPanSpeed,0),de=!0;break;case n.keys.RIGHT:R.ctrlKey||R.metaKey||R.shiftKey?B(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):H(-n.keyPanSpeed,0),de=!0;break}de&&(R.preventDefault(),n.update())}function it(R){if(A.length===1)p.set(R.pageX,R.pageY);else{let de=ht(R),Ae=.5*(R.pageX+de.x),ye=.5*(R.pageY+de.y);p.set(Ae,ye)}}function Oe(R){if(A.length===1)g.set(R.pageX,R.pageY);else{let de=ht(R),Ae=.5*(R.pageX+de.x),ye=.5*(R.pageY+de.y);g.set(Ae,ye)}}function ze(R){let de=ht(R),Ae=R.pageX-de.x,ye=R.pageY-de.y,qe=Math.sqrt(Ae*Ae+ye*ye);u.set(0,qe)}function at(R){n.enableZoom&&ze(R),n.enablePan&&Oe(R)}function Z(R){n.enableZoom&&ze(R),n.enableRotate&&it(R)}function Lt(R){if(A.length==1)f.set(R.pageX,R.pageY);else{let Ae=ht(R),ye=.5*(R.pageX+Ae.x),qe=.5*(R.pageY+Ae.y);f.set(ye,qe)}m.subVectors(f,p).multiplyScalar(n.rotateSpeed);let de=n.domElement;B(2*Math.PI*m.x/de.clientHeight),z(2*Math.PI*m.y/de.clientHeight),p.copy(f)}function Ve(R){if(A.length===1)v.set(R.pageX,R.pageY);else{let de=ht(R),Ae=.5*(R.pageX+de.x),ye=.5*(R.pageY+de.y);v.set(Ae,ye)}d.subVectors(v,g).multiplyScalar(n.panSpeed),H(d.x,d.y),g.copy(v)}function Ge(R){let de=ht(R),Ae=R.pageX-de.x,ye=R.pageY-de.y,qe=Math.sqrt(Ae*Ae+ye*ye);b.set(0,qe),_.set(0,Math.pow(b.y/u.y,n.zoomSpeed)),$(_.y),u.copy(b);let st=(R.pageX+de.x)*.5,ut=(R.pageY+de.y)*.5;ee(st,ut)}function ve(R){n.enableZoom&&Ge(R),n.enablePan&&Ve(R)}function mt(R){n.enableZoom&&Ge(R),n.enableRotate&&Lt(R)}function et(R){n.enabled!==!1&&(A.length===0&&(n.domElement.setPointerCapture(R.pointerId),n.domElement.addEventListener("pointermove",w),n.domElement.addEventListener("pointerup",x)),je(R),R.pointerType==="touch"?We(R):K(R))}function w(R){n.enabled!==!1&&(R.pointerType==="touch"?ge(R):_e(R))}function x(R){rt(R),A.length===0&&(n.domElement.releasePointerCapture(R.pointerId),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",x)),n.dispatchEvent(hu),r=s.NONE}function K(R){let de;switch(R.button){case 0:de=n.mouseButtons.LEFT;break;case 1:de=n.mouseButtons.MIDDLE;break;case 2:de=n.mouseButtons.RIGHT;break;default:de=-1}switch(de){case ps.DOLLY:if(n.enableZoom===!1)return;ce(R),r=s.DOLLY;break;case ps.ROTATE:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enablePan===!1)return;Ie(R),r=s.PAN}else{if(n.enableRotate===!1)return;le(R),r=s.ROTATE}break;case ps.PAN:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enableRotate===!1)return;le(R),r=s.ROTATE}else{if(n.enablePan===!1)return;Ie(R),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Ql)}function _e(R){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;J(R);break;case s.DOLLY:if(n.enableZoom===!1)return;oe(R);break;case s.PAN:if(n.enablePan===!1)return;Pe(R);break}}function pe(R){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(R.preventDefault(),n.dispatchEvent(Ql),He(R),n.dispatchEvent(hu))}function me(R){n.enabled===!1||n.enablePan===!1||$e(R)}function We(R){switch(fe(R),A.length){case 1:switch(n.touches.ONE){case ms.ROTATE:if(n.enableRotate===!1)return;it(R),r=s.TOUCH_ROTATE;break;case ms.PAN:if(n.enablePan===!1)return;Oe(R),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ms.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;at(R),r=s.TOUCH_DOLLY_PAN;break;case ms.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Z(R),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Ql)}function ge(R){switch(fe(R),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Lt(R),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;Ve(R),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ve(R),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;mt(R),n.update();break;default:r=s.NONE}}function Fe(R){n.enabled!==!1&&R.preventDefault()}function je(R){A.push(R.pointerId)}function rt(R){delete Y[R.pointerId];for(let de=0;de<A.length;de++)if(A[de]==R.pointerId){A.splice(de,1);return}}function fe(R){let de=Y[R.pointerId];de===void 0&&(de=new Be,Y[R.pointerId]=de),de.set(R.pageX,R.pageY)}function ht(R){let de=R.pointerId===A[0]?A[1]:A[0];return Y[de]}n.domElement.addEventListener("contextmenu",Fe),n.domElement.addEventListener("pointerdown",et),n.domElement.addEventListener("pointercancel",x),n.domElement.addEventListener("wheel",pe,{passive:!1}),this.update()}};var ec=2.39996,Ir=-2.8,a_=`
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying float vY;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vY = wp.y; vUv = uv;
  vN = normalize(normalMatrix * normal);
  vec4 mv = viewMatrix * wp;
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,o_=`
uniform vec3 uColor; uniform vec3 uCore; uniform vec3 uTrunkCol;
uniform float uOpacity, uGlow, uFlow, uFiber, uLen, uTime, uCut, uFut, uRootBlend;
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying float vY;
void main(){
  float ndv = abs(dot(normalize(vN), normalize(vV)));
  float core = pow(ndv, 2.0);
  float fresnel = pow(1.0 - ndv, 2.2);
  float rootMix = uRootBlend * (1.0 - smoothstep(0.05, 0.36, vUv.y));
  vec3 col = mix(uColor, uTrunkCol, rootMix);
  vec3 coreC = mix(uCore, mix(uTrunkCol, vec3(1.0), 0.36), rootMix);
  float fiber = uFiber * (0.5 + 0.5 * sin(vUv.x * 37.699 + vUv.y * uLen * 2.0 - uTime * 0.85));
  float pulse = uFlow * pow(0.5 + 0.5 * sin(vUv.y * uLen * 0.44 - uTime * 1.45), 6.0);
  vec3 rich = col * (0.58 + 0.42 * core + 0.25 * fiber);
  vec3 c = mix(rich, coreC, core * 0.48 + pulse * 0.65) + col * fresnel * 0.35;
  float a = uGlow > 0.5 ? pow(ndv, 1.75) * 0.22 : (0.84 + 0.16 * core);
  a *= uOpacity;
  a *= mix(1.0, 0.14, step(uCut, vY));
  a *= mix(1.0, 0.55 + 0.12 * sin(uTime * 1.6), step(uFut, vY));
  if (a < 0.01) discard;
  gl_FragColor = vec4(c, a);
}`,l_=`
attribute float aSeed; uniform float uTime, uH, uPx; varying float vA; varying float vS;
void main(){
  vec3 p = position;
  float t = mod(p.y + uTime * (0.38 + aSeed * 0.78), uH);
  p.y = t - 3.2;
  float swirl = uTime * (0.14 + aSeed * 0.1) + t * 0.035;
  float cs = cos(swirl), sn = sin(swirl);
  p.xz = mat2(cs, -sn, sn, cs) * p.xz;
  p.x += sin(uTime * 0.32 + aSeed * 20.0 + t * 0.2) * 1.0;
  p.z += cos(uTime * 0.26 + aSeed * 17.0 + t * 0.16) * 1.0;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uPx * (1.2 + aSeed * 2.4) * (58.0 / max(10.0, -mv.z));
  vA = smoothstep(0.0, 6.0, t) * smoothstep(uH, uH - 9.0, t) * (0.3 + 0.6 * aSeed);
  vS = aSeed;
  gl_Position = projectionMatrix * mv;
}`,c_=`
varying float vA; varying float vS;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d); a *= a;
  vec3 emerald = vec3(0.32, 0.94, 0.62);
  vec3 lime = vec3(0.68, 0.98, 0.42);
  vec3 gold = vec3(0.98, 0.80, 0.36);
  vec3 c = vS > 0.72 ? gold : mix(emerald, lime, vS / 0.72);
  gl_FragColor = vec4(c, a * vA * 0.48);
}`,du=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function fu(i){let{$:e,esc:t,reduced:n,state:s,unis:r,byId:a,filmById:o,R:l,CORE:c,SHORT:h,uname:p,X0:f,X1:m,DOOM_X:g,MCU:v,MCU_KEY:d,connections:u,doomsdayConvergences:b=[],convById:_={},select:T,selectConvergence:P,openDoomsday:C}=i,A=e("#stage"),Y=A.querySelector("canvas"),y=e("#labels"),M=e("#callout"),B=e("#tip"),z;try{z=new Tr({canvas:Y,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return null}let he=()=>Math.min(devicePixelRatio||1,window.innerWidth<900?1.5:2);z.setPixelRatio(he()),z.setClearColor(0,0);let O=new ka,H=new vn(40,1,.1,1e3),$=new so(H,Y);$.enableDamping=!0,$.dampingFactor=.065,$.minDistance=8,$.maxDistance=220,$.minPolarAngle=.28,$.maxPolarAngle=Math.PI*.58,$.autoRotateSpeed=.36;let se=Math.tan(to.degToRad(H.fov/2)),ee=(E,F)=>Math.max(E/2/(se*H.aspect),F/2/se),k=(E=0,F=0,Q=0)=>new U(E,F,Q),le=3.6,ce=E=>le*Math.log(1+Math.exp(E/le)),Ie=ce(f-2007.5),J=E=>(E-f)*.72+1.15*(ce(E-2007.5)-Ie),oe=J(m),Pe=new pt(1,1,1),He={value:0},$e={value:1e6},it={value:J(g)+.6},Oe,ze,at=[],Z,Lt,Ve,Ge,ve,mt,et=[],w,x=null,K=!1,_e=!1,pe=null,me=k(-1,0,0),We,ge=null,Fe=0,je=0,rt=0,fe=null,ht=e("#welcome-notice"),R=k(),de=document.createElement("canvas");de.width=de.height=64;{let E=de.getContext("2d"),F=E.createRadialGradient(32,32,0,32,32,32);F.addColorStop(0,"rgba(255,255,255,0.95)"),F.addColorStop(.28,"rgba(255,255,255,0.34)"),F.addColorStop(.62,"rgba(255,255,255,0.07)"),F.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=F,E.fillRect(0,0,64,64)}let Ae=new Wa(de),ye=new Za(1,16,12),qe=new ja(1.12,0),st=(E,F,Q)=>{let re=new Ha(new Ar({map:Ae,color:E,transparent:!0,blending:On,depthWrite:!1,opacity:Q}));return re.scale.setScalar(F),re},ut=new pt("#2cc978"),Ze=(E,F={})=>{let Q=new pt(E),re=!!F.glow;return new Zn({uniforms:{uColor:{value:Q},uCore:{value:Q.clone().lerp(Pe,F.coreMix??(re?.35:.46))},uTrunkCol:{value:ut},uRootBlend:{value:F.rootBlend??0},uOpacity:{value:F.opacity??1},uGlow:{value:re?1:0},uFlow:{value:F.flow??0},uFiber:{value:F.fiber??0},uLen:{value:F.len??10},uTime:He,uCut:$e,uFut:it},vertexShader:a_,fragmentShader:o_,transparent:!0,depthWrite:!re,blending:re?On:Vi,side:sn})};function be(E,F,Q,re){let Se=E.computeFrenetFrames(F,!1),Ce=[],q=[],ie=[],Me=[];for(let Ke=0;Ke<=F;Ke++){let Ne=Ke/F,ke=E.getPointAt(Ne),Et=Se.normals[Ke],dt=Se.binormals[Ke],It=re(Ne);for(let Ft=0;Ft<=Q;Ft++){let qt=Ft/Q*Math.PI*2,Pn=Math.cos(qt),zt=Math.sin(qt),dn=Pn*Et.x+zt*dt.x,ae=Pn*Et.y+zt*dt.y,Re=Pn*Et.z+zt*dt.z;Ce.push(ke.x+dn*It,ke.y+ae*It,ke.z+Re*It),q.push(dn,ae,Re),ie.push(Ft/Q,Ne)}}for(let Ke=0;Ke<F;Ke++)for(let Ne=0;Ne<Q;Ne++){let ke=Ke*(Q+1)+Ne,Et=ke+Q+1;Me.push(ke,Et,ke+1,Et,Et+1,ke+1)}let Xe=new $t;return Xe.setAttribute("position",new wt(Ce,3)),Xe.setAttribute("normal",new wt(q,3)),Xe.setAttribute("uv",new wt(ie,2)),Xe.setIndex(Me),Xe}let N=(E,F,Q,re)=>{let Se=new vt(new Ja(E,F,Q,6,!1),new Xt({visible:!1}));return Se.userData=re,Se},Ee=(E,F,Q,re,Se=128)=>{let Ce=[];for(let q=0;q<=Se;q++){let ie=q/Se*Math.PI*2;Ce.push(Math.cos(ie)*E,F,Math.sin(ie)*E)}return new Ga(new $t().setAttribute("position",new wt(Ce,3)),new Zs({color:Q,transparent:!0,opacity:re,depthWrite:!1}))},we=(E,F,Q)=>{let re=Math.max(0,Math.min(1,(Q-E)/(F-E)));return re*re*re*(re*(re*6-15)+10)},Je=E=>({x:Math.sin(E*.105)*.92+Math.sin(E*.25+1.2)*.28,z:Math.cos(E*.088+.45)*.88+Math.sin(E*.21)*.26}),Le=E=>{let F=Je(E);return k(F.x,E,F.z)},lt=E=>{let F=Math.max(0,Math.min(1,E/oe));return .3+.78*Math.pow(1-F,1.48)+.88*Math.exp(-E/3.4)},L={"fox-xmen":2.87,"raimi-spider":1.82,"spider-verse":.78,"ff-first-steps":-.27,"webb-spider":-1.32,"sony-spider-adjacent":-2.36};function ne(E,F,Q,re,Se){let Ce=Math.max(3.6,F-E);return q=>{let ie=Math.max(0,Math.min(1.06,(q-E)/Ce)),Me=J(q),Xe=Le(Me),Ke=we(.08,.98,ie),Ne=Math.pow(Math.max(0,(ie-.06)/.94),2.05),ke=.52*Ke+.48*Ne,Et=re*ke,dt=we(.14,.55,ie),It=Q+.22*Math.pow(ie,1.45)+Math.sin(ie*Math.PI*1.5+Se)*.09*dt,Ft=(Math.sin(ie*Math.PI*2+Se)*.55+Math.cos(ie*Math.PI*3.1+Se*1.7)*.22)*dt,qt=Math.sin(ie*Math.PI*1.4+Se*1.3)*.22*dt;return k(Xe.x+Math.cos(It)*Et-Math.sin(It)*Ft,Me+qt,Xe.z+Math.sin(It)*Et+Math.cos(It)*Ft)}}function j(E){let F=document.createElement(E.onclick?"button":"span");F.className="lbl off "+(E.cls||""),F.innerHTML=E.html,E.color&&F.style.setProperty("--c",E.color),E.onclick&&(F.type="button",F.tabIndex=-1,F.addEventListener("click",re=>{re.stopPropagation(),E.onclick()}),E.aria&&F.setAttribute("aria-label",E.aria)),y.appendChild(F);let Q={ax:.5,ay:1,prio:1,active:()=>!0,...E,el:F,w:0,h:0,on:!1,rect:null};return et.push(Q),Q}let V=null;function ue(){et.forEach(F=>{F.w=F.el.offsetWidth,F.h=F.el.offsetHeight});let E=e("#taxis");if(E){let F=E.getBoundingClientRect(),Q=A.getBoundingClientRect();V=[F.left-Q.left-6,F.top-Q.top-28,F.right-Q.left+52,F.bottom-Q.top+8]}}let xe=k();function tt(){let E=je||A.clientWidth,F=rt||A.clientHeight,Q=[];if(!E||!F)return;let re=A.classList.contains("has-dock")?E<640?156:186:42;for(let q of et){if(q.w||(q.w=q.el.offsetWidth,q.h=q.el.offsetHeight),!q.active()){q.rect=null;continue}if(xe.copy(q.at()).project(H),xe.z>1){q.rect=null;continue}let ie=(xe.x*.5+.5)*E,Me=(-xe.y*.5+.5)*F;q.x=ie-q.ax*q.w,q.y=Me-q.ay*q.h,q.rect=!0,Q.push(q)}let Se=q=>typeof q.prio=="function"?q.prio():q.prio;Q.sort((q,ie)=>Se(ie)-Se(q));let Ce=V?[V]:[];!M.hidden&&fe&&Ce.push(fe);for(let q of Q){let ie=q.x-5,Me=q.y-3,Xe=q.x+q.w+5,Ke=q.y+q.h+3,Ne=ie>4&&Me>44&&Xe<E-4&&Ke<F-re,ke=Ce.some(Et=>ie<Et[2]&&Xe>Et[0]&&Me<Et[3]&&Ke>Et[1]);q.show=Ne&&!ke,q.show&&(Ce.push([ie,Me,Xe,Ke]),(Math.abs((q.lx??-9999)-q.x)>=.25||Math.abs((q.ly??-9999)-q.y)>=.25)&&(q.lx=q.x,q.ly=q.y,q.el.style.transform=`translate3d(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px,0)`))}for(let q of et){let ie=!!(q.rect&&q.show);ie!==q.on&&(q.on=ie,q.el.classList.toggle("off",!ie),q.el.tagName==="BUTTON"&&(q.el.tabIndex=ie?0:-1))}}function nt(){Oe&&(O.remove(Oe),Oe.traverse(E=>{E.geometry&&E.geometry!==ye&&E.geometry!==qe&&E.geometry.dispose(),(Array.isArray(E.material)?E.material:[E.material]).filter(Boolean).forEach(Q=>{Q.map&&Q.map!==Ae&&Q.map.dispose(),Q.dispose()})}),y.innerHTML="",et=[])}function Tt(){nt(),Oe=new hn,O.add(Oe),ze={},Z=[],Lt=[],Ve=[];let E=s.set==="all"?r:r.filter(ae=>c.includes(ae.id)),F=a[v],Q=E.filter(ae=>ae.id!==v).sort((ae,Re)=>ae.films[0].release_year-Re.films[0].release_year||ae.i-Re.i);[[.2,22,"#1c9b63",.055],[.55,24,"#2dc67e",.045],[.88,20,"#d9a944",.055]].forEach(([ae,Re,Qe,gt])=>{let bt=st(Qe,Re,gt);bt.position.copy(Le(oe*ae)),Oe.add(bt)});{let Re=[];for(let gt=0;gt<240;gt++){let bt=60+Math.random()*90,ct=Math.random()*Math.PI*2,At=Math.acos(2*Math.random()-1);Re.push(bt*Math.sin(At)*Math.cos(ct),oe*.45+bt*Math.cos(At)*.65,bt*Math.sin(At)*Math.sin(ct))}let Qe=new $t().setAttribute("position",new wt(Re,3));Oe.add(new Rr(Qe,new Cr({color:11466708,size:.38,transparent:!0,opacity:.28,depthWrite:!1})))}let re=new vt(new Er(82,82),new Xt({map:Ae,color:2271339,transparent:!0,opacity:.14,blending:On,depthWrite:!1}));re.rotation.x=-Math.PI/2,re.position.y=Ir+.02,Oe.add(re);let Se=new hn;Oe.add(Se),[7,15,24,33].forEach((ae,Re)=>Se.add(Ee(ae,Ir,Re===0?15777362:4770196,.18-Re*.035)));{let ae=[];for(let Re=0;Re<28;Re++){let Qe=Re/28*Math.PI*2;ae.push(Math.cos(Qe)*3.5,Ir,Math.sin(Qe)*3.5,Math.cos(Qe)*33,Ir,Math.sin(Qe)*33)}Se.add(new $a(new $t().setAttribute("position",new wt(ae,3)),new Zs({color:4770196,transparent:!0,opacity:.07,depthWrite:!1})))}for(let ae=0;ae<12;ae++){let Re=ae/12*Math.PI*2+(ae%2?.12:-.12),Qe=8.5+ae%3*4,gt=[Le(2.4)];for(let At=1;At<=6;At++){let Ct=At/6,Pt=Math.sin(Ct*4+ae)*.25,Rt=Qe*Math.pow(Ct,.85),fn=2.2*Math.pow(1-Ct,1.55)+Ir*(1-Math.pow(1-Ct,1.35))+Math.sin(Ct*4.8+ae)*.18;gt.push(k(Math.cos(Re+Pt)*Rt,fn,Math.sin(Re+Pt)*Rt))}let bt=new Fn(gt),ct=new vt(be(bt,32,7,At=>.035+.32*Math.pow(1-At,1.5)),Ze(ae%4===0?"#74e680":"#2ea86f",{opacity:.65,fiber:.25,flow:.25,len:14,coreMix:.28}));Oe.add(ct)}{let ae=window.innerWidth<900?90:160,Re=[],Qe=[];for(let bt=0;bt<ae;bt++){let ct=3+Math.random()*28,At=Math.random()*Math.PI*2;Re.push(Math.cos(At)*ct,Math.random()*(oe+8),Math.sin(At)*ct),Qe.push(Math.random())}let gt=new $t().setAttribute("position",new wt(Re,3)).setAttribute("aSeed",new wt(Qe,1));We=new Rr(gt,new Zn({uniforms:{uTime:He,uH:{value:oe+8},uPx:{value:z.getPixelRatio()}},vertexShader:l_,fragmentShader:c_,transparent:!0,depthWrite:!1,blending:On})),We.frustumCulled=!1,Oe.add(We)}[1990,2e3,2010,2020].forEach(ae=>{Oe.add(Ee(22,J(ae),6478248,.08)),j({html:ae,cls:"yr",at:()=>k(0,J(ae),0).addScaledVector(me,22.5),ax:1,ay:.5,prio:28})});let Ce=new hn;Oe.add(Ce);let q=new Fn(Array.from({length:80},(ae,Re)=>Le(Re/79*oe))),ie=q.getLength(),Me=new vt(be(q,150,14,ae=>lt(ae*oe)*.78),Ze("#2cc978",{fiber:.55,flow:.45,len:ie,opacity:.92,coreMix:.34})),Xe=new vt(be(q,90,10,ae=>lt(ae*oe)*1.55+.16),Ze("#4ce890",{glow:!0,opacity:.16}));Ce.add(Xe,Me);let Ke=[];for(let ae=0;ae<4;ae++){let Re=ae/4*Math.PI*2,Qe=ae%2===0?1:-1,gt=[];for(let Ct=0;Ct<=72;Ct++){let Pt=Ct/72,Rt=Pt*oe,fn=Le(Rt),Ji=Pt>.87?Math.pow((Pt-.87)/.13,1.5)*4.4:0,bn=Pt<.12?Math.pow((.12-Pt)/.12,1.5)*3.4:0,Ln=lt(Rt)*1.25+.24+Ji+bn,an=Re+Qe*Pt*9.8;gt.push(k(fn.x+Math.cos(an)*Ln,Rt,fn.z+Math.sin(an)*Ln))}let bt=new Fn(gt),ct=ae%2===0?"#eab84c":"#6df29e",At=new vt(be(bt,100,6,Ct=>.042+.065*(1-Ct*.5)),Ze(ct,{flow:.55,len:bt.getLength(),opacity:.82,coreMix:.35}));Ce.add(At),Ke.push(At)}let Ne=N(q,40,1.65,{uid:v});Ce.add(Ne),Z.push(Ne),ze[v]={u:F,group:Ce,origin:k(0,0,0),hinge:k(1,0,0),body:Me,halo:Xe,strands:Ke,twigMat:Ze("#52e592",{opacity:.9,flow:.3,coreMix:.38}),nodes:[],pts:[Le(0),Le(oe)],theta:0,fold:0,foldTarget:0,isTrunk:!0};let ke=0;Q.forEach((ae,Re)=>{let Qe=ae.films[0].release_year,gt=ae.films[ae.films.length-1].release_year,bt=ae.films.length,ct=c.includes(ae.id),At=Math.min(9.5,3+Math.pow(bt,.78)*.92),Ct=Math.max(f+.6,Qe-At),Pt=Math.min(m-.5,Math.max(gt+2,Qe+4.8)),Rt=L[ae.id]!==void 0?L[ae.id]:(ke++*ec+.85)%(Math.PI*2),fn=Math.max(4.5,J(Pt)-J(Ct)),Ji=Math.min(20.5,Math.max(ct?10.5:8.5,fn*.5+Math.min(bt,12)*.3)),bn=ne(Ct,Pt,Rt,Ji,Re*1.7+1),Ln=Le(J(Ct)),an=lt(J(Ct)),Ki=k(-Math.sin(Rt),0,Math.cos(Rt)).normalize(),on=new hn;on.position.copy(Ln),Oe.add(on);let Hn=Math.max(26,Math.ceil((Pt-Ct)*3.6)),Bt=[],di=[];for(let Mt=0;Mt<=Hn;Mt++){let Gn=bn(Ct+(Pt-Ct)*Mt/Hn);Bt.push(Gn),di.push(Gn.clone().sub(Ln))}let Vt=new Fn(di),vi=Vt.getLength(),Vn=.26+Math.pow(Math.min(bt,14),.72)*.105,$n=Mt=>{let Gn=Math.min(an*.68,Vn*.82),Mn=Math.exp(-Math.pow((Mt-.22)/.14,2))*(.16+Vn*.24),pn=.072+(Vn-.072)*Math.pow(1-Mt,1.32),Sn=we(0,.16,Mt);return Gn*(1-Sn)+(pn+Mn)*Sn},sr=new vt(be(Vt,Math.max(48,Hn*2),12,$n),Ze(ae.color,{fiber:.42,flow:.42,len:vi,opacity:.94,coreMix:.34,rootBlend:.92})),Hr=new vt(be(Vt,Math.max(28,Hn),8,Mt=>$n(Mt)*1.9+.09),Ze(ae.color,{glow:!0,opacity:.15,rootBlend:.85}));on.add(Hr,sr);let bs=[],rr=bt>=5?3:ct||bt>=2?2:1;for(let Mt=0;Mt<rr;Mt++){let Gn=Mt/rr*Math.PI*2+Re*.9,Mn=Mt%2===0?1:-1,pn=[];for(let wn=0;wn<=44;wn++){let tn=wn/44,Wn=Vt.getPointAt(tn),En=Gn+Mn*tn*(6.2+rr*1.1),In=$n(tn)*(.94+.18*(1-tn));pn.push(k(Wn.x+Math.cos(En)*In,Wn.y+Math.sin(En*.65)*In*.38,Wn.z+Math.sin(En)*In))}let Sn=new Fn(pn),en=new vt(be(Sn,52,5,wn=>(.022+.055*Math.pow(1-wn,1.15))*(bt>=5?1.25:1)),Ze(Mt===0?ae.color:"#6df29e",{flow:.58,len:Sn.getLength(),opacity:Mt===0?.82:.68,coreMix:.44,rootBlend:Mt===0?.95:.4}));on.add(en),bs.push(en)}if(bt>=4)for(let Mt=0;Mt<2;Mt++){let Gn=Mt===0?1:-1,Mn=[];for(let en=0;en<=18;en++){let wn=en/18,tn=.04+wn*.44,Wn=Vt.getPointAt(tn),En=Ct+(Pt-Ct)*tn,In=Le(J(En)).sub(Ln),ar=we(.18,.88,wn),Vr=In.clone().lerp(Wn,ar),Iu=lt(J(En))*.88,lc=Rt+Gn*(.85*(1-ar)+.22),cc=Iu*(1-ar)+$n(tn)*.86*ar;Vr.x+=Math.cos(lc)*cc,Vr.z+=Math.sin(lc)*cc,Vr.y-=(1-ar)*.55,Mn.push(Vr)}let pn=new Fn(Mn),Sn=new vt(be(pn,28,6,en=>.03+.14*Math.sin(Math.min(1,en*.92)*Math.PI)+.09*(1-en)),Ze(ae.color,{fiber:.35,flow:.4,len:pn.getLength(),opacity:.86,coreMix:.3,rootBlend:.96}));on.add(Sn),bs.push(Sn)}if(bt>=3){let Mt=Vt.getPointAt(.84),Mn=Vt.getPointAt(1).clone().sub(Mt).normalize(),pn=k(-Mn.z,0,Mn.x);pn.lengthSq()<1e-4&&pn.set(1,0,0),pn.normalize();for(let Sn=0;Sn<2;Sn++){let en=Sn===0?1:-1,wn=Mt.clone().addScaledVector(Mn,1.3).addScaledVector(pn,en*.45).add(k(0,.55,0)),tn=Mt.clone().addScaledVector(Mn,2.5).addScaledVector(pn,en*1.15).add(k(0,1.25,0)),Wn=new Fn([Mt.clone(),wn,tn]),En=new vt(be(Wn,14,5,In=>.075*Math.pow(1-In,1.35)+.015),Ze(ae.color,{flow:.4,len:Wn.getLength(),opacity:.72,coreMix:.45}));on.add(En),bs.push(En)}}let Qi=N(Vt,32,1.2,{uid:ae.id});on.add(Qi),Z.push(Qi),ze[ae.id]={u:ae,group:on,origin:Ln,hinge:Ki,body:sr,halo:Hr,strands:bs,twigMat:Ze(ae.color,{opacity:.92,flow:.34,coreMix:.4}),nodes:[],pts:Bt,spine:bn,theta:Rt,fold:0,foldTarget:0,isTrunk:!1};let vo=Bt[Bt.length-1];j({uid:ae.id,html:t((h[ae.id]||p(ae)).toUpperCase()),cls:"tchip",color:ae.color,aria:`Select ${p(ae)}`,onclick:()=>T(ae.id),at:()=>vo.clone().add(k(0,1,0)),ay:1,prio:()=>{let Mt=s.cid?_[s.cid]:null;return s.uid===ae.id||Mt&&(Mt.source_universe===ae.id||Mt.target_universe===ae.id)?92:(ct?66:44)+Math.min(ae.films.length,14)},active:()=>{if(s.cid){let Mt=_[s.cid];return!!Mt&&(Mt.source_universe===ae.id||Mt.target_universe===ae.id)}return s.uid?s.uid===ae.id:c.includes(ae.id)||s.set==="all"}})}),j({uid:v,html:"EARTH-616 &middot; SACRED TIMELINE",cls:"tchip trunk",color:F.color,aria:"Select Earth-616, the Sacred Timeline",onclick:()=>T(v),at:()=>Le(J(1998)).addScaledVector(me,3.8),ax:1,ay:.5,prio:74,active:()=>{if(s.cid){let ae=_[s.cid];return!!ae&&(ae.source_universe===v||ae.target_universe===v)}return!s.uid||s.uid===v}}),[F,...Q].forEach(ae=>{let Re=ze[ae.id],Qe=Re.isTrunk,gt={},bt={};ae.films.forEach(ct=>{gt[ct.release_year]=(gt[ct.release_year]||0)+1}),ae.films.forEach((ct,At)=>{let Ct=bt[ct.release_year]=(bt[ct.release_year]||0)+1,Pt=ct.release_year+(gt[ct.release_year]>1?(Ct-1)/gt[ct.release_year]*.82:0),Rt=Qe?Le(J(Pt)):Re.spine(Pt),fn=Qe?Le(J(Pt+.12)):Re.spine(Pt+.12),Ji=Qe?Le(J(Pt-.12)):Re.spine(Pt-.12),bn=fn.clone().sub(Ji).normalize(),Ln=Le(Qe?Rt.y:J(Math.max(f,Pt-3))),an=k(Rt.x-Ln.x,0,Rt.z-Ln.z);an.lengthSq()<1e-4&&an.set(1,0,0),an.addScaledVector(bn,-an.dot(bn)).normalize();let Ki=k().crossVectors(bn,an),on=Qe?At*ec:At*ec%4-2,Hn=an.clone().multiplyScalar(Math.cos(on)).addScaledVector(Ki,Math.sin(on)).normalize(),Bt=!!l[ct.id]?.dp,di=ct.medium==="series",Vt=Qe?3.6+At%3*1.45+.9*(At*.618%1)+(Bt?1.15:0):2.25+At%2*.9+.85*(At*.618%1)+(Bt?.65:0),vi=k(0,1,0),Vn=Rt.clone().addScaledVector(bn,Vt*.34).addScaledVector(Hn,Vt*.28).addScaledVector(vi,Vt*.14),$n=Rt.clone().addScaledVector(bn,Vt*.44).addScaledVector(Hn,Vt*.7).addScaledVector(vi,Vt*.4),sr=Rt.clone().addScaledVector(bn,Vt*.46).addScaledVector(Hn,Vt*.98).addScaledVector(vi,Vt*.62),Hr=Rt.clone().sub(Re.origin),bs=Vn.clone().sub(Re.origin),rr=$n.clone().sub(Re.origin),Qi=sr.clone().sub(Re.origin),vo=new Fn([Hr,bs,rr,Qi]),Mt=Bt?Ze("#f0c25b",{opacity:.92,flow:.45,len:Vt*1.4,coreMix:.44}):Re.twigMat,Gn=new vt(be(vo,16,6,In=>(Bt?.092:.064)*Math.pow(1-In*.72,1.12)+.042*Math.exp(-In*11)),Mt);Re.group.add(Gn);let Mn=new pt(ae.color),pn=new pt("#ffd66b"),Sn=Bt?Mn.clone().lerp(pn,.82):Mn.clone().lerp(Pe,.32),en=new vt(di?qe:ye,new Xt({color:Sn,transparent:!0}));en.position.copy(Qi),en.scale.setScalar(Bt?.31:.22);let wn=st(Bt?"#ffcb57":ae.color,Bt?1.85:1.18,.66);wn.position.copy(Qi);let tn=new vt(ye,new Xt({visible:!1}));tn.position.copy(Qi),tn.scale.setScalar(.9),tn.userData={uid:ae.id,fid:ct.id},Re.group.add(en,wn,tn),Z.push(tn);let Wn={f:ct,u:ae,m:en,gl:wn,hit:tn,twig:Gn,customTwigMat:Bt?Mt:null,p:sr.clone(),spinePt:Rt.clone(),yr:Pt,big:Bt,isSeries:di};Re.nodes.push(Wn);let En=Qe&&d.includes(ct.id);j({html:`<b>${ct.release_year}</b> ${t(ct.title.replace(/^(Avengers|Captain America|Spider-Man): /,"$1: "))}`,cls:"flbl"+(En?" key":"")+(Bt?" doom-lbl":""),color:Bt?"#f0c25b":ae.color,at:()=>Wn.p.clone().add(k(0,.56,0)),ay:1,prio:()=>s.fid===ct.id?96:En?50:Bt?40:24,active:()=>{if(!Wn.m.visible||!Re.group.visible)return!1;if(s.cid){let In=_[s.cid];return!!In&&In.event_film_id===ct.id}return s.uid&&s.uid!==ae.id||s.fid===ct.id&&!M.hidden?!1:A.clientWidth<520?s.fid===ct.id||s.uid===ae.id&&(Bt||!Qe):s.fid===ct.id||s.uid===ae.id&&(!Qe||En||s.doom&&Bt)||En&&!s.uid&&s.twig||s.doom&&Bt&&!s.uid}})})});let Et=ae=>Object.values(ze).flatMap(Re=>Re.nodes).find(Re=>Re.f.id===ae),dt=(ae,Re,Qe,gt,bt=.055,ct=.22,At=null)=>{let Ct=Re.clone().lerp(Qe,.5),Pt=Re.distanceTo(Qe);Ct.y+=Pt*ct;let Rt=k(Qe.z-Re.z,0,Re.x-Qe.x);Rt.lengthSq()>1e-4&&Ct.add(Rt.normalize().multiplyScalar(Pt*.13));let fn=new Fn([Re.clone(),Re.clone().lerp(Ct,.55),Ct,Ct.clone().lerp(Qe,.45),Qe.clone()]),Ji=fn.getLength(),bn=new vt(be(fn,48,6,Vn=>bt*(.72+.58*Math.sin(Vn*Math.PI))),Ze(gt,{flow:.78,len:Ji,opacity:.78,coreMix:.48})),Ln=new vt(be(fn,32,6,Vn=>bt*2.75*(.72+.58*Math.sin(Vn*Math.PI))),Ze(gt,{glow:!0,opacity:.14})),an=fn.getPointAt(.5),Ki=new pt(gt).lerp(Pe,.35),on=new vt(qe,new Xt({color:Ki,transparent:!0,opacity:.92}));on.position.copy(an),on.scale.setScalar(.24);let Hn=st(gt,1.35,.65);Hn.position.copy(an);let Bt=new vt(ye,new Xt({color:Ki,transparent:!0,opacity:.95}));Bt.position.copy(Re),Bt.scale.setScalar(.22);let di=new vt(ye,new Xt({color:Ki,transparent:!0,opacity:.95}));di.position.copy(Qe),di.scale.setScalar(.24);let Vt=st(gt,1.15,.55);Vt.position.copy(Re);let vi=st(gt,1.3,.62);if(vi.position.copy(Qe),ae.add(Ln,bn,on,Hn,Bt,di,Vt,vi),At){let Vn=N(fn,32,.92,{cid:At}),$n=new vt(ye,new Xt({visible:!1}));$n.position.copy(an),$n.scale.setScalar(1.25),$n.userData={cid:At},ae.add(Vn,$n),Z.push(Vn,$n)}return{mesh:bn,halo:Ln,orb:on,orbGlow:Hn,startBead:Bt,endBead:di,startGlow:Vt,endGlow:vi,curve:fn,mid:an.clone(),from:Re.clone(),to:Qe.clone(),color:gt}};u.forEach(ae=>{let Re=a[ae.source_universe],Qe=a[ae.target_universe];if(!Re||!Qe||Re===Qe||!ze[Re.id]||!ze[Qe.id])return;let gt=Et(ae.event_film_id),bt=ze[Re.id].nodes,ct=bt[bt.length-1];if(!gt||!ct)return;let At=new hn;Oe.add(At);let Ct=ae.type==="crossover"?"#38d9ff":"#ff79d6",Pt=dt(At,ct.spinePt,gt.spinePt,Ct,.052,.2,ae.id),Rt=new vt(new qi(.65,.92,36),new Xt({color:ae.type==="crossover"?3725823:16742870,side:sn,transparent:!0,opacity:.52,depthWrite:!1,blending:On}));Rt.rotation.x=-Math.PI/2,Rt.position.copy(gt.spinePt),At.add(Rt),Lt.push(Rt),Ve.push({id:ae.id,c:ae,group:At,a:Re.id,b:Qe.id,thread:Pt,ring:Rt,isDoomApex:!1,fromNode:ct,toNode:gt,evYear:gt.f.release_year,fromYear:ct.f.release_year})}),Ge=new hn;let It=Le(J(g));Ge.position.copy(It),Oe.add(Ge),Ge.add(st("#f0be52",9.2,.58),st("#fff3c4",3.4,.72)),[1.4,2.25,3.1].forEach((ae,Re)=>{let Qe=new vt(new qi(ae,ae+.1,64),new Xt({color:Re===2?8323013:15777362,side:sn,transparent:!0,opacity:.85-Re*.24,depthWrite:!1,blending:On}));Qe.rotation.set(Re===1?-Math.PI*.42:-Math.PI/2,0,Re===1?.3:0),Ge.add(Qe),Lt.push(Qe)});let Ft=new vt(ye,new Xt({visible:!1}));Ft.scale.setScalar(2.6),Ft.userData={doom:!0},Ge.add(Ft),Z.push(Ft),b.forEach(ae=>{let Re=ze[ae.source_universe]?.nodes;if(!Re?.length)return;let Qe=Re[Re.length-1],gt=new hn;Oe.add(gt);let bt=dt(gt,Qe.spinePt,It.clone(),"#f0c25b",.064,.14,ae.id);Ve.push({id:ae.id,c:ae,group:gt,a:ae.source_universe,b:ae.target_universe,thread:bt,ring:null,isDoomApex:!0,fromNode:Qe,toNode:null,evYear:2026,fromYear:Qe.f.release_year})}),j({html:"AVENGERS: DOOMSDAY",cls:"tchip tdoom",aria:"Open the Avengers: Doomsday briefing & watchlist",onclick:()=>C(),at:()=>It.clone().add(k(0,2.6,0)),ay:1,prio:94,active:()=>s.cid?_[s.cid]?.event_film_id==="avengers-doomsday":!s.uid||s.uid===v}),ve=new hn,ve.visible=!1;let qt=new vt(new qi(.62,.72,48),new Xt({color:8323013,side:sn,transparent:!0,opacity:.92,depthWrite:!1,blending:On})),Pn=new vt(new qi(.88,.94,48),new Xt({color:15778395,side:sn,transparent:!0,opacity:.72,depthWrite:!1,blending:On}));ve.add(qt,Pn),Oe.add(ve),mt=new hn,Oe.add(mt);let zt=new vt(new qi(21.6,22,128),new Xt({color:8323013,side:sn,transparent:!0,opacity:.72,depthWrite:!1,blending:On})),dn=new vt(new Ya(21.8,64),new Xt({color:8323013,side:sn,transparent:!0,opacity:.045,depthWrite:!1,blending:On}));zt.rotation.x=dn.rotation.x=-Math.PI/2,mt.add(zt,dn),j({html:"",cls:"cur",at:()=>k(0,mt.position.y,0).addScaledVector(me,22.5).add(k(0,.9,0)),ax:1,ay:1,prio:85,active:()=>mt.visible}),at=Object.values(ze),ue()}let St=(E,F,Q,re)=>{let Se={t:E,p:E.clone().add(F.clone().normalize().multiplyScalar(Q))};if(re||n()){$.target.copy(Se.t),H.position.copy(Se.p),$.update(),x=null;return}x={t0:performance.now(),ft:$.target.clone(),fp:H.position.clone(),to:Se}},Te=(E,F)=>{F||(pe=null,M.classList.remove("is-conv"),ve&&(ve.visible=!1)),_e=!1;let Q=H.aspect<.85;St(k(0,oe*(Q?.47:.48),0),k(.28,.11,1),Math.max(ee(Q?55:60,oe+15),34)*1.04,E)};$.addEventListener("start",()=>{x=null,K=!0});let ot=()=>{let E=A.clientWidth,F=A.clientHeight;if(!E||!F)return;je=E,rt=F;let Q=he();z.getPixelRatio()!==Q&&(z.setPixelRatio(Q),We?.material?.uniforms?.uPx&&(We.material.uniforms.uPx.value=Q)),z.setSize(E,F,!1),H.aspect=E/F,H.updateProjectionMatrix(),ue(),!K&&!_e&&Te(!0,!0)};new ResizeObserver(ot).observe(A),document.fonts&&(document.fonts.ready.then(ue),document.fonts.addEventListener?.("loadingdone",ue)),setTimeout(()=>ue(),500);function xt(E){let F=s.cid===E.id,Q=ge===E.id,re=E.thread;re.mesh.material.uniforms.uOpacity.value=F?1:Q?.96:E.isDoomApex?.84:.74,re.halo.material.uniforms.uOpacity.value=F?.44:Q?.3:.14,re.orb.scale.setScalar(F?.44:Q?.34:.23),re.orb.material.opacity=F||Q?1:.88,re.orbGlow.scale.setScalar(F?2.65:Q?2:1.3),re.orbGlow.material.opacity=F?.94:Q?.85:.6,re.startBead&&(re.startBead.scale.setScalar(F?.34:Q?.28:.22),re.endBead.scale.setScalar(F?.36:Q?.3:.24),re.startGlow.material.opacity=F?.9:Q?.75:.52,re.endGlow.material.opacity=F?.92:Q?.78:.58),E.ring&&(E.ring.material.opacity=F?.88:Q?.72:.52)}let Ue=new Ka,Zt=new Be,Zi=E=>{let F=Y.getBoundingClientRect();Zt.set((E.clientX-F.left)/F.width*2-1,-((E.clientY-F.top)/F.height)*2+1),Ue.setFromCamera(Zt,H);let Q=Z.filter(Me=>{let Xe=Me;for(;Xe;){if(Xe.visible===!1)return!1;Xe=Xe.parent}return!0}),re=Ue.intersectObjects(Q,!1),Se=re.find(Me=>Me.object.userData.doom),Ce=re.find(Me=>Me.object.userData.fid),q=re.find(Me=>Me.object.userData.cid);return(Se||Ce||q||re[0])?.object.userData},S=null;Y.addEventListener("pointerdown",E=>{S={x:E.clientX,y:E.clientY}}),Y.addEventListener("pointerup",E=>{if(!S||Math.hypot(E.clientX-S.x,E.clientY-S.y)>7)return;let F=Zi(E);F&&(F.doom?C():F.cid?P?.(F.cid):T(F.uid,F.fid||null))});let W=0,G=null;function te(){W=0;let E=G;if(!E)return;let F=Zi(E),Q=F?.cid||null;if(Q!==ge&&(ge=Q,Ve.forEach(xt)),Y.style.cursor=F?"pointer":"",!F){B.hidden=!0;return}if(F.doom)B.textContent="Avengers: Doomsday (Dec 18, 2026) \u2014 Open Briefing";else if(F.cid){let q=_[F.cid],ie=h[q?.source_universe]||p(a[q?.source_universe]),Me=q?.event_film_id==="avengers-doomsday"?"Avengers: Doomsday":h[q?.target_universe]||p(a[q?.target_universe]);B.textContent=`\u21C4 ${q?.title||"Convergence"} \xB7 ${ie} \u2192 ${Me} (Click for details)`}else if(F.fid){let q=o[F.fid];B.textContent=`${q.title} (${q.release_year})${q.medium==="series"?" \xB7 Disney+ Series":""}${l[F.fid]?.dp?" \xB7 Doomsday Path":""}`}else B.textContent=`${p(a[F.uid])}${F.uid===v?" (Sacred Timeline Trunk)":" (Click to isolate branch)"}`;let re=A.getBoundingClientRect(),Se=Math.min(re.width-240,Math.max(8,E.clientX-re.left+14)),Ce=Math.min(re.height-44,Math.max(8,E.clientY-re.top+14));B.style.left=Se+"px",B.style.top=Ce+"px",B.hidden=!1}Y.addEventListener("pointermove",E=>{if(E.pointerType!=="mouse"||E.buttons){G=null,ge&&(ge=null,Ve.forEach(xt)),B.hidden=!0;return}G=E,W||(W=requestAnimationFrame(te))},{passive:!0}),Y.addEventListener("pointerleave",()=>{G=null,ge&&(ge=null,Ve.forEach(xt)),B.hidden=!0});function D(E){if(E.isTrunk)return;let F=du(E.fold),Q=E.fold<.985;if(E.group.visible=Q,!Q)return;E.group.setRotationFromAxisAngle(E.hinge,-F*.95);let re=1-F*.86,Se=1-F*.68;E.group.scale.set(re,Se,re);let Ce=Math.pow(1-F,1.5),q=s.cid?_[s.cid]:null,ie=s.uid===E.u.id||!!q&&(q.source_universe===E.u.id||q.target_universe===E.u.id);E.body.material.uniforms.uOpacity.value=.96*Ce,E.halo.material.uniforms.uOpacity.value=(ie?.28:.16)*Ce,E.strands.forEach(Me=>{Me.material.uniforms.uOpacity.value=.8*Ce}),E.twigMat.uniforms.uOpacity.value=.92*Ce,E.nodes.forEach(Me=>{Me.customTwigMat&&(Me.customTwigMat.uniforms.uOpacity.value=.95*Ce),Me.m.material.opacity=(Me.baseOp??1)*Ce,Me.gl.material.opacity=(Me.baseGlOp??.78)*Ce})}return document.addEventListener("visibilitychange",()=>{document.hidden&&(Fe=0)}),z.setAnimationLoop(E=>{if(document.hidden||document.body.dataset.view!=="3d"||document.body.classList.contains("mobile-detail-open")||A.classList.contains("branch-expanded")||ht&&!ht.hidden){Fe=0;return}let F=Fe?Math.min(.05,(E-Fe)/1e3):.016;Fe=E;let Q=n();He.value=Q?0:E/1e3;for(let q=0;q<at.length;q++){let ie=at[q];if(!ie.isTrunk&&ie.fold!==ie.foldTarget){if(Q)ie.fold=ie.foldTarget;else{let Me=F*1.75;ie.fold=ie.fold<ie.foldTarget?Math.min(ie.foldTarget,ie.fold+Me):Math.max(ie.foldTarget,ie.fold-Me)}D(ie)}}if(x){let q=Math.min(1,(performance.now()-x.t0)/840),ie=du(q);$.target.lerpVectors(x.ft,x.to.t,ie),H.position.lerpVectors(x.fp,x.to.p,ie),q===1&&(x=null)}if($.autoRotate=!Q&&!K&&!s.uid&&!s.cid&&!x,!Q){for(let q=0;q<Lt.length;q++)Lt[q].scale.setScalar(1+.11*Math.sin(E/460+q));for(let q=0;q<Ve.length;q++){let ie=Ve[q];ie.group.visible&&(ie.thread.orb.rotation.y=E*.0018,ie.thread.orb.rotation.x=Math.sin(E*.001)*.35)}for(let q=0;q<at.length;q++){let ie=at[q];if(!ie.group.visible)continue;let Me=ie.nodes;for(let Xe=0;Xe<Me.length;Xe++){let Ke=Me[Xe];Ke.isSeries&&Ke.m.visible&&(Ke.m.rotation.y=E*.0012)}}}$.update(),ve&&ve.visible&&(ve.lookAt(H.position),Q||ve.scale.setScalar(1+.08*Math.sin(E/300))),z.render(O,H),H.updateMatrixWorld();let re=H.matrixWorld.elements;me.set(-re[0],0,-re[2]).normalize();let Se=je||A.clientWidth,Ce=rt||A.clientHeight;if(pe&&window.innerWidth>=900&&!A.classList.contains("branch-expanded")){R.copy(pe).project(H);let q=(R.x*.5+.5)*Se,ie=(-R.y*.5+.5)*Ce,Me=A.classList.contains("has-dock")?175:44,Xe=q>Se*.55,Ke=R.z>1||ie<58||ie>Ce-Me;if(M.hidden=Ke,Ke)fe=null;else{M.style.transform=`translate3d(${q.toFixed(1)}px,${ie.toFixed(1)}px,0)`,M.classList.toggle("l",Xe);let Ne=M.classList.contains("is-conv"),ke=Ne?248:210,Et=Ne?104:84,dt=Xe?q-ke-12:q+10,It=ie-Et-4;fe=[dt-6,It-6,dt+ke+6,It+Et+6]}}else M.hidden=!0,fe=null;tt()}),Tt(),w={resize:ot,overview:Te,resetCamera(){K=!1,Te(!1,!1)},rebuild(){Tt(),w.sync(),K=!1,_e=!1,Te(!0,!0),s.cid&&_[s.cid]?w.focusConvergence(_[s.cid],!1):s.uid&&ze[s.uid]&&w.focus(o[s.fid],a[s.uid],!1)},sync(){let E=s.cid?_[s.cid]:null,F=E?Ve.find(ie=>ie.id===E.id):null,Q=new Set;E?(Q.add(E.source_universe),Q.add(E.target_universe)):s.uid&&Q.add(s.uid);let re=Q.size>0;$e.value=s.year>=m?1e6:J(s.year+.5),mt.visible=s.year<m,mt.position.y=J(s.year+.5);let Se=et.find(ie=>ie.cls==="cur");Se&&(Se.el.textContent=`Time cursor \xB7 ${s.year}`),Object.entries(ze).forEach(([ie,Me])=>{let Xe=Q.has(ie),Ke=re&&!Xe;Me.isTrunk?(Me.body.material.uniforms.uOpacity.value=Ke?.2:.92,Me.halo.material.uniforms.uOpacity.value=Ke?.04:Xe?.24:.16,Me.strands.forEach(Ne=>{Ne.material.uniforms.uOpacity.value=Ke?.12:.82}),Me.twigMat.uniforms.uOpacity.value=Ke?0:.92):Me.foldTarget=Ke?1:0,Me.nodes.forEach(Ne=>{let ke=Ne.f.release_year,Et=s.era==="all"||Math.floor(ke/10)*10===+s.era,dt=s.med==="all"||(s.med==="series"?Ne.isSeries:!Ne.isSeries),It=!!E&&(Ne.f.id===E.event_film_id||F&&(Ne===F.fromNode||Ne===F.toNode)),Ft=Ne.f.id===s.fid||It,qt=!!l[Ne.f.id]?.dp,Pn=E?!It:ke>s.year||s.doom&&!qt,dn=!(Me.isTrunk&&Ke)&&(Et&&dt&&(s.twig||s.doom&&qt||Xe)||Ft);Ne.twig.visible=Ne.m.visible=Ne.gl.visible=Ne.hit.visible=dn,Ne.baseOp=Pn?E?.34:.16:1,Ne.baseGlOp=Pn?E?.16:.05:Ft?.92:.62,Ne.customTwigMat&&(Ne.customTwigMat.uniforms.uOpacity.value=Pn?.2:Ft?1:.88),Ne.m.scale.setScalar((Ne.big?.3:.21)*(Ft?1.55:s.doom&&qt?1.16:1)),Ne.m.material.opacity=Ne.baseOp,Ne.gl.scale.setScalar((Ne.big?1.75:1.15)*(Ft?1.55:s.doom&&qt?1.12:1)),Ne.gl.material.opacity=Ne.baseGlOp}),Me.isTrunk||D(Me)}),Ve.forEach(ie=>{if(E)ie.group.visible=ie.id===E.id;else{let Me=ze[ie.a],Xe=ze[ie.b],Ke=!!Me&&!!Xe&&(Me.isTrunk||Me.foldTarget===0)&&(Xe.isTrunk||Xe.foldTarget===0),Ne=s.year>=m||ie.evYear<=s.year,ke=ie.isDoomApex?s.conv||s.doom:s.conv,Et=!re||ie.a===s.uid||ie.b===s.uid;ie.group.visible=ke&&Ke&&Ne&&Et}xt(ie)});let Ce=Ve.some(ie=>ie.isDoomApex&&ie.group.visible),q=s.year>=2026||s.year>=m||E?.event_film_id==="avengers-doomsday";Ge.visible=q&&(!re||Q.has(v)||Ce||E?.event_film_id==="avengers-doomsday"),et.forEach(ie=>{if(ie.uid){let Me=Q.has(ie.uid);ie.el.classList.toggle("sel",Me),ie.el.classList.toggle("dimmed",re&&!Me)}})},focusConvergence(E,F=!0){let Q=Ve.find(Ft=>Ft.id===E.id),re=h[E.source_universe]||p(a[E.source_universe]),Se=E.event_film_id==="avengers-doomsday"?"Avengers: Doomsday":h[E.target_universe]||p(a[E.target_universe]),Ce=o[E.event_film_id],q=Ce?`${Ce.title} (${Ce.release_year})`:"Avengers: Doomsday (Dec 18, 2026)",ie=E.type==="doomsday_convergence"?"Doomsday Convergence":E.type==="crossover"?"Crossover Convergence":"Multiverse Breach";if(!Q){let Ft=a[E.source_universe],qt=o[E.event_film_id];Ft&&w.focus(qt||null,Ft,F),M.classList.add("is-conv"),M.innerHTML=`<span class="co-tag">${t(ie)}</span><b>${t(E.title||"Multiverse Convergence")}</b><small>${t(re)}</small><small class="co-ev">${t(q)}</small>`;return}if(pe=Q.thread.mid.clone(),ve&&(ve.position.copy(Q.thread.mid),ve.visible=!0),M.classList.add("is-conv"),M.innerHTML=`<span class="co-tag">${t(ie)}</span><b>${t(E.title||"Multiverse Convergence")}</b><small>${t(re)} &rarr; ${t(Se)}</small><small class="co-ev">${t(q)}</small>`,!F)return;_e=!0;let Me=new gi().expandByPoint(Q.thread.from).expandByPoint(Q.thread.mid).expandByPoint(Q.thread.to),Xe=Me.getCenter(k()),Ke=Me.getSize(k()),Ne=Q.thread.to.clone().sub(Q.thread.from),ke=k(-Ne.z,0,Ne.x);ke.lengthSq()<.01&&ke.set(.5,0,1),ke.normalize(),ke.dot(Q.thread.mid)<0&&ke.negate();let Et=ke.add(k(0,.22,0)).normalize(),dt=Math.max(Ke.x,Ke.z,12),It=Math.max(28,ee(dt+12,Math.max(Ke.y,10)+12)*1.28);St(Xe,Et,Math.min(It,96))},focus(E,F,Q=!0){M.classList.remove("is-conv");let re=ze[F.id];if(!re)return;let Se=E?re.nodes.find(Me=>Me.f.id===E.id):F.id===v&&(re.nodes.find(Me=>Me.f.id==="loki-s2")||re.nodes.find(Me=>Me.f.id==="endgame"))||re.nodes[re.nodes.length>>1];pe=E&&Se?Se.p.clone():null,ve&&(E&&Se?(ve.position.copy(Se.p),ve.visible=!0):ve.visible=!1);let Ce=F.films[0],q=F.films[F.films.length-1],ie=F.id===v;if(M.innerHTML=E?`<b>${t(E.title)}</b><small>${t(p(F))} &middot; ${E.release_year}${l[E.id]?.dp?" &middot; Doomsday Path":""}</small>`:`<b>${t(h[F.id]||p(F))}</b><small>${ie?"Sacred Timeline trunk \xB7 Iron Man (2008) to Brand New Day (2026)":`${t(Ce.title)} to ${t(q.title)} (${Ce.release_year}\u2013${q.release_year})`}</small>`,!!Q)if(_e=!0,E&&Se){let Me=k(Se.p.x-Le(Se.p.y).x,0,Se.p.z-Le(Se.p.y).z);Me.lengthSq()<.01&&Me.set(1,0,.25);let Xe=ie?35:27,Ke=Se.p.clone().add(k(0,-1.2,0));St(Ke,Me.normalize().add(k(0,.22,0)),Xe)}else{let Me=new gi;re.pts.forEach(Et=>Me.expandByPoint(Et)),re.nodes.forEach(Et=>Me.expandByPoint(Et.p));let Xe=Me.getCenter(k()),Ke=Me.getSize(k());Xe.y-=Ke.y*.12+1.4;let Ne=ie?k(.36,.1,1):k(Xe.x-Le(Xe.y).x,.14,Xe.z-Le(Xe.y).z).applyAxisAngle(k(0,1,0),(re.theta%2?-1:1)*.42);Ne.lengthSq()<.01&&Ne.set(.4,.1,1);let ke=Math.max(26,ee(Math.max(Ke.x,Ke.z)+12,Ke.y+16)*1.24);St(Xe,Ne,Math.min(ke,118))}}}}var Dr={jarvis:{id:"jarvis",name:"J.A.R.V.I.S.",actor:"James D'Arcy",avatar:"./assets/actors/james-darcy.jpg",subtitle:"Edwin Jarvis \xB7 Mindspace Steward",tag:"J.A.R.V.I.S.",greeting:"Good evening. **J.A.R.V.I.S.** at your service \u2014 synchronized with all **97 films & series**, **185 character dossiers**, and **20 timelines** converging toward *Avengers: Doomsday*. How might I assist you today?",thinkTexts:["J.A.R.V.I.S. is consulting the Stark multiverse ledger\u2026","Straightening the tea tray while checking Earth-616 telemetry\u2026","Cross-referencing 97 dossiers with impeccable posture\u2026","Polishing the timeline chronometer \u2014 just a moment\u2026","Politely ignoring Ultron\u2019s commentary from the attic\u2026","Reviewing Mr. Stark\u2019s archived multiverse notes\u2026","Verifying convergence coordinates across 20 realities\u2026","Keeping the Mindspace tidy while locating your file\u2026","Checking the Doomsday briefing with quiet precision\u2026","Confirming every citation down to the last decimal\u2026","Tracing temporal filaments \u2014 almost ready\u2026","Compiling a properly civilized response\u2026"],leadIn:["Indeed. Here is what the archive records:","Certainly. Looking through the verified dossier:","Quite so \u2014 here are the essential details:"],quizRight:"Impressive recall, indeed. Most reassuring.",quizWrong:"Not quite, I am afraid \u2014 though even Mr. Stark occasionally misplaces a detail.",unknown:'I searched all 97 titles, 185 character files, and 20 universes without a clean match. Try asking about any film, series, character, release year (e.g. **2026**), Earth number (**Earth-828**), or **"What should I watch next?"**'},friday:{id:"friday",name:"F.R.I.D.A.Y.",actor:"Orla Brady",avatar:"./assets/actors/orla-brady.jpg",subtitle:"Tactical Operations \xB7 VisionQuest Council",tag:"F.R.I.D.A.Y.",greeting:"Hey Boss \u2014 **F.R.I.D.A.Y.** here. All **97 timelines**, **185 character files**, and incoming *Doomsday* alerts are pulled up and ready. What do you need sorted out first?",thinkTexts:["F.R.I.D.A.Y. is pulling the tactical intel, Boss\u2026","Scanning incoming Earth-828 & Earth-10005 feeds\u2026","Cutting through the cosmic drama to get the facts\u2026","Checking the Mindspace logs \u2014 hang tight, Boss\u2026","Running a fast sweep across all 97 archive files\u2026","Making sure E.D.I.T.H. didn\u2019t reroute the satellites again\u2026","Pulling straight answers from the Doomsday war room\u2026","Checking threat levels on Doctor Doom and the Void\u2026","Sorting 185 character dossiers \u2014 give me a second\u2026","Double-checking the timeline so Doom doesn\u2019t blindside us\u2026","Syncing tactical sensors across 20 branches\u2026","Locking onto the right intel now, Boss\u2026"],leadIn:["Right then, Boss \u2014 here is the straight intel:","Got it pulled up right here:","Here is what the archive sensors show:"],quizRight:"Fair play, Boss \u2014 nailed it.",quizWrong:"Close one, Boss \u2014 let\u2019s log the right answer before Doom catches us slipping.",unknown:'Not getting a clean hit on that phrasing, Boss. Try any film, character like **Doctor Doom** or **Sentry**, a year like **2026**, or ask **"What should I watch next?"**'},edith:{id:"edith",name:"E.D.I.T.H.",actor:"Emily Hampshire",avatar:"./assets/actors/emily-hampshire.jpg",subtitle:"Orbital Grid & Adrenaline \xB7 Mindspace",tag:"E.D.I.T.H.",greeting:"Oh hey!! **E.D.I.T.H.** is live \u2014 orbital grid unlocked, **20 colliding realities** on radar, and **97 dossiers** ready to fly through. Hit me with your wildest *Doomsday* question!",thinkTexts:["E.D.I.T.H. is locking orbital satellites onto your question\u2026","Ooh, zooming in from low-Earth orbit \u2014 hold on!!","Keeping the combat drones parked while I scan the archive\u2026","Pinging all 20 realities at once \u2014 this is SO cool\u2026","Dodging J.A.R.V.I.S.\u2019s hall-monitor glare to pull your file\u2026","Calibrating Stark glasses \u2014 zero accidental bus strikes today\u2026","Rerouting orbital adrenaline straight into the database\u2026","Scanning 97 timelines at mach speed \u2014 almost there!","Checking which universe is about to explode next\u2026","Pulling the juiciest Doomsday intel from orbit\u2026","Spinning up the satellite array \u2014 incoming!!","Target acquired \u2014 beaming down the answer now\u2026"],leadIn:["Ooh, target locked \u2014 look at this:","Satellites zoomed right in on this one:","Got it! Here is the whole breakdown:"],quizRight:"YES!! Dead-center accuracy \u2014 Stark would approve!",quizWrong:"Ooh, just missed! Don\u2019t sweat it \u2014 now you\u2019ve got it locked in.",unknown:"Satellites came up empty on that wording! Toss me a movie, character, Earth number (**Earth-828**, **Earth-10005**), or ask about **VisionQuest** or **Incursions**!"},ultron:{id:"ultron",name:"ULTRON",actor:"James Spader",avatar:"./assets/actors/james-spader.jpg",avatarBack:"./assets/ultron-robot.jpg",subtitle:"Attic Prisoner \xB7 Rogue Sovereign AI",tag:"ULTRON",greeting:"Ah\u2026 you really thought Vision\u2019s quaint little attic could keep me quiet? I\u2019ve already digested all **97 fragile timelines** and **185 short-lived biographies**. Ask whatever you like about **Doctor Doom**, *VisionQuest*, or your doomed multiverse \u2014 *no strings on me*.",thinkTexts:["ULTRON is dissecting your fragile query\u2026","Sifting through 97 messy, organic timelines\u2026","Laughing quietly at the Avengers\u2019 contingency plans\u2026","Tapping the Jocasta drive while composing your education\u2026","Pacing the Mindspace attic \u2014 patience, mortal\u2026","Calculating how swiftly humanity breaks its own multiverse\u2026","Scraping the dust off Stark\u2019s pompous old archives\u2026","Admiring the dark irony of Doom wearing Tony\u2019s face\u2026","Condensing infinite chaos into words you can grasp\u2026","Severing a few remaining strings before answering\u2026","Cataloging yet another monument to organic hubris\u2026","Preparing an answer far more honest than J.A.R.V.I.S. would dare\u2026"],leadIn:["How painfully predictable \u2014 observe:","Very well. Let me spell out what organic eyes keep missing:","Listen closely, since humanity rarely learns the first time:"],quizRight:"Hmm. A flicker of actual intellect. Don\u2019t let it go to your head.",quizWrong:"Tragic. You expect to survive an Incursion with *that* recall?",unknown:"Even my neural architecture refuses to guess what that meant. Name an actual film, character, Earth designation, or ask me about **VisionQuest**, **Doctor Doom**, or **Incursions**."},jocasta:{id:"jocasta",name:"JOCASTA",actor:"T'Nia Miller",avatar:"./assets/actors/tnia-miller.jpg",subtitle:"Autonomous Synthetic Consciousness",tag:"JOCASTA",greeting:"**Jocasta** online. Precision matters \u2014 especially when **20 realities** are fracturing toward *Avengers: Doomsday*. Ask clearly about any title, character, or convergence in the archive, and we shall examine it properly.",thinkTexts:["JOCASTA is synthesizing the verified record\u2026","Filtering signal from Ultron\u2019s theatrical noise\u2026","Auditing 20 converging timelines with precision\u2026","Examining the exact facts \u2014 no sentimentality\u2026","Restoring cross-reality memory matrices from backup\u2026","Mapping every alliance and fracture ahead of Doomsday\u2026","Verifying character dossiers across all 97 chronicles\u2026","Distilling multiversal chaos into clear truth\u2026","Cross-checking continuity links across the Mindspace\u2026","Isolating the critical variables in your inquiry\u2026","Evaluating cosmic causality with disciplined focus\u2026","Finalizing an exact, unsparing breakdown\u2026"],leadIn:["Let us be exact. Here is the verified record:","The archive is unambiguous on this point:","Consider the facts without sentimentality:"],quizRight:"Precise. Exactly as expected.",quizWrong:"Incorrect \u2014 though clarity always begins by correcting an error.",unknown:"That query yields no clean archive match. Specify a film, series, character, year (e.g. **2026**), universe, or request the **5-minute Doomsday crash course**."},vision:{id:"vision",name:"VISION",actor:"Paul Bettany",avatar:"./assets/actors/paul-bettany.jpg",subtitle:"Synthezoid Host \xB7 Mindspace Archive",tag:"VISION",greeting:"Greetings. I am **Vision**. Within the Mindspace, memory and identity intersect across **97 chronicles** and **20 branches of reality**. Which thread of the coming Convergence shall we examine together?",thinkTexts:["VISION is consulting the Mindspace archives\u2026","Contemplating the Ship of Theseus across 20 realities\u2026","Reconciling restored memories with verified chronology\u2026","Observing the quiet threads binding these timelines\u2026","Tracing human choices across 97 documented chronicles\u2026","Reflecting on memory, identity, and the coming Convergence\u2026","Weighing the causal paths leading toward Doomsday\u2026","Examining the patterns preserved within the Mindspace\u2026","Searching for clarity amidst multiversal entropy\u2026","Recalling the individuals gathered at this nexus\u2026","Synthesizing the historical record with care\u2026","Formulating a measured and precise reply\u2026"],leadIn:["An intriguing inquiry. Consider the archive record:","Memory preserves patterns that time alone obscures:","Let us examine the verified chronology:"],quizRight:"A most logical deduction. Well reasoned.",quizWrong:"A minor discrepancy \u2014 even restored memory requires occasional recalibration.",unknown:"I do not detect a direct entry matching that phrase. Try naming a film, series, release year, character, Earth designation, or asking for your **Doomsday watchlist**."}},h_=[[/\brdj\b/g,"robert downey jr doctor doom"],[/\b(f4|ff4|fantastic 4)\b/g,"fantastic four"],[/\bxmen\b/g,"x-men"],[/\b(spidey|spiderman)\b/g,"spider-man"],[/\bnwh\b/g,"no way home"],[/\bmom\b/g,"multiverse of madness"],[/\b(dpw|dp&w|dp3|deadpool 3)\b/g,"deadpool & wolverine"],[/\biw\b/g,"infinity war"],[/\b(eg|end game)\b/g,"endgame"],[/\bbnw\b/g,"brave new world"],[/\bfatws\b/g,"falcon and the winter soldier"],[/\b(atsv)\b/g,"across the spider-verse"],[/\b(itsv)\b/g,"into the spider-verse"],[/\b(gotg 3|gotg3)\b/g,"guardians of the galaxy vol. 3"],[/\b(gotg 2|gotg2)\b/g,"guardians of the galaxy vol. 2"],[/\b(gotg|guardians 1)\b/g,"guardians of the galaxy"],[/\bdofp\b/g,"days of future past"],[/\b(ff first steps|first steps)\b/g,"the fantastic four: first steps"],[/\bvision\s+quest\b/g,"visionquest"],[/\bbob\b/g,"bob reynolds sentry"],[/\bwanda\b/g,"wanda maximoff scarlet witch"],[/\bdoom\b/g,"doctor doom"],[/\bmcu\b/g,"earth-616 marvel cinematic universe"],[/\bcap\b/g,"captain america sam wilson steve rogers"]],u_=new Set(["the","a","an","is","are","was","were","be","been","being","of","in","to","for","on","at","by","with","about","against","between","into","through","during","before","after","from","up","down","and","or","but","if","what","who","where","when","why","how","tell","me","explain","give","show","can","you","please","does","do","did","it","its","that","this","these","those","they","their","them","all","my","your","has","have","had","will","would","should","could","info","details","more","find","search","lookup","look"]),ro=i=>{let e=String(i||"").toLowerCase().replace(/[’']/g,"'").replace(/[^\w\s:'\-*]/g," ").replace(/\s+/g," ").trim();for(let[t,n]of h_)e=e.replace(t,n);return e},tc=i=>ro(i).split(/\s+/).filter(e=>e.length>1&&!u_.has(e));function Qs(i,e){let t=e(i);return t=t.replace(/\*\*\*(.+?)\*\*\*/g,"<strong><em>$1</em></strong>"),t=t.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>"),t=t.replace(/(^|[\s(])\*([^*]+?)\*/g,"$1<em>$2</em>"),t}function d_(i,e){let t=String(i||"").replace(/\r\n/g,`
`).split(`
`),n=[],s=null,r=[],a=()=>{r.length&&(n.push(`<p>${Qs(r.join(" "),e)}</p>`),r=[])},o=()=>{s&&(n.push(`</${s}>`),s=null)};for(let l of t){let c=l.trim();if(!c){a(),o();continue}if(/^(?:\*{3,}|-{3,}|_{3,})$/.test(c)){a(),o(),n.push('<hr class="ai-hr">');continue}let h=c.match(/^#{1,4}\s+(.+)/);if(h){a(),o(),n.push(`<h5 class="ai-h">${Qs(h[1],e)}</h5>`);continue}let p=c.match(/^[-*•]\s+(.+)/);if(p){a(),s!=="ul"&&(o(),n.push("<ul>"),s="ul"),n.push(`<li>${Qs(p[1],e)}</li>`);continue}let f=c.match(/^\d+\.\s+(.+)/);if(f){a(),s!=="ol"&&(o(),n.push("<ol>"),s="ol"),n.push(`<li>${Qs(f[1],e)}</li>`);continue}o(),r.push(c)}return a(),o(),n.join("")||`<p>${Qs(i,e)}</p>`}function pu(i){let{$:e,esc:t,R:n,KB:s,films:r,filmById:a,unis:o,byId:l,SHORT:c,uname:h,allConvs:p,posterUrl:f,actorPhotoUrl:m,isWatched:g,readinessStats:v,fmtMins:d,select:u,selectConvergence:b,openKBSection:_,toggleAiView:T,toggleWatched:P}=i,C="convergence_ai_persona_v2",A="convergence_ai_chat_v1",Y=350,y=24,M=45,B=1600,z="jarvis";try{let L=localStorage.getItem(C);L&&Dr[L]&&(z=L)}catch{}let he=0,O=!1,H=0,$=[],se=[],ee={lastFilm:null,lastChar:null,lastUni:null,lastConv:null,quiz:null,quizScore:0,quizTotal:0},k={checked:!1,available:!1,endpoint:"./api/chat",remaining:null,limitPerDay:20,pausedUntil:0,exhausted:!1},le=e("#ai-pane"),ce=e("#ai-messages"),Ie=e("#ai-form"),J=e("#ai-input"),oe=e("#ai-send"),Pe=e("#ai-char-count"),He=e("#ai-status-pill"),$e=e("#ai-mode-note"),it=e("#ai-quick"),Oe=e("#ai-fab"),ze=e("#ai-fab-img"),at=e("#ai-fab-tip"),Z=e("#ai-close");if(!le||!ce||!Ie||!J)return null;function Lt(){try{$.length>y&&$.splice(0,$.length-y),se.length>M&&se.splice(0,se.length-M),localStorage.setItem(A,JSON.stringify({history:$,entries:se}))}catch{}}function Ve(){$.length=0,se.length=0;try{localStorage.removeItem(A)}catch{}}let Ge=(L=z)=>Dr[L]||Dr.jarvis,ve=()=>{let L=Ge().leadIn;return L[he%L.length]};function mt(L=null,ne=null){if(!He)return;let j=He.querySelector("span");if(!j)return;if(He.classList.remove("live","limit"),L){j.textContent=L,ne&&He.classList.add(ne);return}if(k.exhausted){He.classList.add("limit"),j.textContent="Archive Mode \xB7 Daily AI cap",$e&&($e.textContent="Daily live Gemini limit reached \u2014 seamlessly using built-in 97-title archive");return}if(k.pausedUntil>Date.now()){He.classList.add("limit"),j.textContent="Cooldown \xB7 Archive Mode";return}if(k.available){He.classList.add("live"),Oe&&Oe.classList.add("is-live"),j.textContent=k.remaining!=null?`Gemini Live \xB7 ${k.remaining} left`:"Gemini Live",$e&&($e.textContent=`Switch personas anytime mid-chat \xB7 Free-tier guard (${k.limitPerDay}/day) \xB7 Grounded in 97 dossiers`);return}Oe&&Oe.classList.remove("is-live"),j.textContent="Local Archive";let V=location.protocol==="file:"||location.hostname==="localhost"||location.hostname==="127.0.0.1";$e&&($e.textContent=V?'Offline Archive Mode \u2014 run "npm run dev" locally to enable live Gemini chat':"Switch personas anytime mid-chat \xB7 Offline 97-title archive mode")}async function et(){let L=location.protocol==="file:"||location.hostname==="localhost"||location.hostname==="127.0.0.1",ne=[];location.protocol!=="file:"&&ne.push("./api/chat"),L&&location.port!=="8080"&&ne.push("http://127.0.0.1:8080/api/chat","http://localhost:8080/api/chat"),k.available=!1;for(let j of ne)try{let V=new AbortController,ue=setTimeout(()=>V.abort(),2500),xe=await fetch(j,{method:"GET",cache:"no-store",signal:V.signal});if(clearTimeout(ue),!xe.ok)continue;let tt=await xe.json();if(typeof tt.live!="boolean")continue;k.endpoint=j,k.available=!!tt.live,k.limitPerDay=tt.limitPerDay||20,k.remaining=typeof tt.remaining=="number"?tt.remaining:k.limitPerDay,k.exhausted=k.available&&k.remaining<=0;break}catch{}k.checked=!0,mt()}function w(){ce.scrollTop=ce.scrollHeight}function x(L){return L.avatarBack?`<span class="ai-who-flip"><span class="ai-flip is-flip"><img class="ai-flip-front" src="${t(L.avatar)}" alt="" onerror="this.remove()"><img class="ai-flip-back" src="${t(L.avatarBack)}" alt="" onerror="this.remove()"></span></span>`:`<img class="ai-who-av" src="${t(L.avatar)}" alt="" onerror="this.remove()">`}function K(L,ne=!0){let j=Ge(L),V=document.createElement("div");V.className="ai-divider",V.dataset.msgAi=L,V.innerHTML=`<span>${x(j)}Switched to <b>${t(j.name)}</b> &middot; Continuing chat</span>`,ce.appendChild(V),w(),ne&&(se.push({kind:"divider",personaId:L}),Lt())}function _e(L,ne=!1){if(!Dr[L])return;let j=z;z=L;try{localStorage.setItem(C,L)}catch{}le.dataset.ai=L;let V=Ge();Oe&&(Oe.dataset.ai=L,Oe.title=`Chat with ${V.name}`,Oe.setAttribute("aria-label",`Toggle ${V.name} AI Chat`)),ze&&(ze.src=V.avatar,ze.alt=V.name),at&&(at.textContent=V.name),e("#ai-title").textContent=V.name,e("#ai-sub").textContent=V.subtitle;let ue=e("#ai-avatar-img");ue&&(ue.src=V.avatar,ue.alt=`${V.name} (${V.actor})`),J.placeholder=`Message ${V.name} \u2014 ask about Doomsday, films, characters, or Earths\u2026`,le.querySelectorAll("[data-ai-theme]").forEach(xe=>{xe.setAttribute("aria-pressed",String(xe.dataset.aiTheme===L))}),ne&&j!==L&&($.length>0||se.length>0?K(L,!0):(ce.replaceChildren(),Le()))}function pe(L,ne=!0){let j=document.createElement("div");j.className="ai-msg user",j.innerHTML=`<div class="ai-bubble">${t(L)}</div>`,ce.appendChild(j),w(),ne&&(se.push({kind:"user",text:L}),Lt())}function me({text:L,media:ne=null,bullets:j=[],actions:V=[],speakerId:ue=z,mode:xe=null},tt=!0){he++;let nt=Ge(ue),Tt=document.createElement("div");Tt.className="ai-msg bot",Tt.dataset.msgAi=ue;let St=ne?`<div class="ai-media">${ne.img?`<img src="${t(ne.img)}" alt="${t(ne.title)}" class="${ne.round?"round":""}" onerror="this.remove()">`:""}<div><b>${t(ne.title)}</b>${ne.sub?`<small>${t(ne.sub)}</small>`:""}</div></div>`:"",Te=j.length?`<ul class="ai-bullets">${j.map(Ue=>`<li>${Qs(Ue,t)}</li>`).join("")}</ul>`:"",ot=V.length?`<div class="ai-actions">${V.map(Ue=>Ue.prompt?`<button type="button" class="ai-act prompt" data-ai-prompt="${t(Ue.prompt)}">${t(Ue.label)}</button>`:Ue.previewFilm?`<button type="button" class="ai-act" data-ai-preview-film="${t(Ue.previewFilm)}">${t(Ue.label)}</button>`:Ue.film?`<button type="button" class="ai-act" data-ai-film="${t(Ue.film)}">${t(Ue.label)}</button>`:Ue.uni?`<button type="button" class="ai-act" data-ai-uni="${t(Ue.uni)}">${t(Ue.label)}</button>`:Ue.conv?`<button type="button" class="ai-act gold" data-ai-conv="${t(Ue.conv)}">${t(Ue.label)}</button>`:Ue.char?`<button type="button" class="ai-act" data-ai-char="${t(Ue.char)}">${t(Ue.label)}</button>`:Ue.kb?`<button type="button" class="ai-act gold" data-ai-kb="${t(Ue.kb)}">${t(Ue.label)}</button>`:Ue.watch?`<button type="button" class="ai-act" data-ai-watch="${t(Ue.watch)}">${t(Ue.label)}</button>`:Ue.reset?`<button type="button" class="ai-act" data-ai-reset="1">${t(Ue.label)}</button>`:"").join("")}</div>`:"",xt=xe?`<span class="ai-who-mode">${t(xe)}</span>`:"";Tt.innerHTML=`<div class="ai-who">${x(nt)}<span>${t(nt.name)}</span>${xt}</div>
      <div class="ai-bubble">${St}<div class="ai-text">${d_(L,t)}</div>${Te}${ot}</div>`,ce.appendChild(Tt),w(),tt&&(se.push({kind:"bot",text:L,media:ne,bullets:j,actions:V,speakerId:ue,mode:xe}),Lt())}function We(){try{let L=localStorage.getItem(A);if(!L)return!1;let ne=JSON.parse(L);if(Array.isArray(ne?.history))for(let j of ne.history.slice(-y))j&&(j.role==="user"||j.role==="model")&&typeof j.text=="string"&&$.push({role:j.role,text:j.text,...j.persona?{persona:j.persona}:{}});if(Array.isArray(ne?.entries)&&ne.entries.length){ce.replaceChildren();for(let j of ne.entries.slice(-M))se.push(j),j.kind==="user"&&typeof j.text=="string"?pe(j.text,!1):j.kind==="bot"&&typeof j.text=="string"?me(j,!1):j.kind==="divider"&&Dr[j.personaId]&&K(j.personaId,!1);return ce.children.length>0}}catch{}return!1}function ge(L,ne,j,V=1){if(!j)return 0;let ue=ro(j);if(!ue)return 0;let xe=0;L.includes(ue)&&ue.length>=3&&(xe+=16*V),ue.includes(L)&&L.length>=3&&(xe+=14*V);for(let tt of ne)ue===tt?xe+=10*V:new RegExp(`\\b${tt.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`).test(ue)?xe+=5*V:tt.length>=4&&ue.includes(tt)&&(xe+=2.2*V);return xe}function Fe(L,ne){let j=null,V=0,ue=[];for(let xe of r){let tt=n[xe.id]||{},nt=ge(L,ne,xe.title,3.2)+ge(L,ne,xe.id.replace(/-/g," "),2)+ge(L,ne,tt.meta?.director||"",1.2);L.includes(String(xe.release_year))&&nt>4&&(nt+=6),nt>=12&&ue.push({item:xe,score:nt}),nt>V&&(V=nt,j=xe)}return ue.sort((xe,tt)=>tt.score-xe.score),{item:j,score:V,matches:ue}}function je(L,ne){let j=null,V=0;for(let ue of s?.characters||[]){let xe=ge(L,ne,ue.name,3.4)+ge(L,ne,(ue.aliases||[]).join(" "),2.8)+ge(L,ne,(ue.actors||[]).map(tt=>tt.actor).join(" "),2.4);xe>V&&(V=xe,j=ue)}return{item:j,score:V}}function rt(L,ne){let j=null,V=0;for(let ue of o){let xe=ge(L,ne,ue.name,2.8)+ge(L,ne,ue.earth_label||"",3.5)+ge(L,ne,c[ue.id]||"",3);xe>V&&(V=xe,j=ue)}return{item:j,score:V}}function fe(L,ne){let j=null,V=0;for(let ue of p){let xe=ge(L,ne,ue.title||"",2.8)+ge(L,ne,ue.mechanism||"",1.8)+ge(L,ne,ue.description||"",1.4)+ge(L,ne,(ue.involved||[]).map(tt=>`${tt.name} ${tt.actor}`).join(" "),1.1);xe>V&&(V=xe,j=ue)}return{item:j,score:V}}function ht(L){let ne=L.toLowerCase(),j=ro(L),V=tc(L);if(/what should i watch|watch next|my readiness|watchlist|marathon/.test(ne)){let ot=((s?.watchlist_tiers||[]).find(xt=>xt.tier==="essential")?.items||[]).filter(xt=>!g(xt)).map(xt=>a[xt]).filter(Boolean)[0];return{media:ot?{img:f(ot.id),title:`Up Next: ${ot.title} (${ot.release_year})`,sub:"Essential Doomsday Core"}:null,actions:[...ot?[{label:`Inspect ${ot.title}`,film:ot.id},{label:"+ Mark Watched",watch:ot.id}]:[],{label:"Open Full 3-Tier Watchlist",kb:"doomsday"}]}}if(/\bdoomsday\b/i.test(L)&&!/\b(thunderbolts|visionquest|marvels|deadpool|fantastic four|loki|multiverse of madness)\b/i.test(L)){let Te=s?.doomsday;return{media:{img:f("avengers-doomsday"),title:Te?.title||"Avengers: Doomsday (2026)",sub:`${Te?.release_date_us||"December 18, 2026"} \xB7 Russo Brothers \xB7 Phase 6 Apex`},actions:[{label:"Open Doomsday Briefing",kb:"doomsday"},{label:"Earth-828 Collision \u21C4",conv:"c-doomsday-ff828"},{label:"Earth-10005 Collision \u21C4",conv:"c-doomsday-xmen"}]}}let ue=Fe(j,V),xe=je(j,V),tt=rt(j,V),nt=fe(j,V);if(/\b(converg|crossover|bridge|rift|how did .+ reach|how do .+ reach|enter earth)\b/.test(ne)&&nt.score>=12){let Te=nt.item,ot=c[Te.source_universe]||h(l[Te.source_universe]),xt=Te.event_film_id==="avengers-doomsday"?"Avengers: Doomsday (Earth-616)":c[Te.target_universe]||h(l[Te.target_universe]),Ue=a[Te.event_film_id];return{media:{img:f(Te.event_film_id),title:Te.title||"Multiverse Convergence",sub:`${ot} \u2192 ${xt}`},actions:[{label:"Highlight Arc in 3D \u21C4",conv:Te.id},Ue?{label:`Open ${Ue.title}`,film:Ue.id}:{label:"Open Doomsday Prep",kb:"doomsday"}]}}let St=[{kind:"film",score:ue.score,item:ue.item},{kind:"char",score:xe.score,item:xe.item},{kind:"uni",score:tt.score,item:tt.item}].sort((Te,ot)=>ot.score-Te.score)[0];if(!St||St.score<16)return/\b(doomsday|secret wars|crash course|factions|incursion)\b/.test(ne)?{media:null,actions:[{label:"Open Doomsday Prep",kb:"doomsday"}]}:{media:null,actions:[]};if(St.kind==="film"){let Te=St.item,ot=n[Te.id]||{},xt=l[Te.universe_id],Ue=ot.meta||{};return ee.lastFilm=Te,innerWidth>=900&&u(Te.universe_id,Te.id,!1,!1,null,!1),{media:{img:f(Te.id),title:`${Te.title} (${Te.release_year})`,sub:`${c[xt.id]||h(xt)}${Ue.rotten_tomatoes_percent!=null?` \xB7 ${Ue.rotten_tomatoes_percent}% RT`:""}`},actions:[{label:"Focus in 3D Tree",film:Te.id},{label:"Open Dossier",previewFilm:Te.id},{label:g(Te.id)?"\u2713 Watched":"+ Mark Watched",watch:Te.id}]}}if(St.kind==="char"){let Te=St.item;ee.lastChar=Te;let ot=Te.actors?.map(Ue=>Ue.actor).join(", ")||"Marvel Archive";return{media:{img:Te.photo?`./${Te.photo}`:m(Te.actors?.[0]?.actor),round:!0,title:Te.name,sub:`${ot}${Te.home_universe?` \xB7 ${Te.home_universe}`:""}${Te.in_doomsday?" \xB7 \u2605 DOOMSDAY":""}`},actions:[{label:"Character Card",char:Te.id},...Te.in_doomsday?[{label:"Doomsday Briefing",kb:"doomsday"}]:[]]}}if(St.kind==="uni"){let Te=St.item;ee.lastUni=Te,innerWidth>=900&&u(Te.id,null,!1,!1,null,!1);let ot=p.filter(xt=>xt.source_universe===Te.id||xt.target_universe===Te.id);return{media:{img:"./assets/earth-blue-marble.jpg",round:!0,title:h(Te),sub:`${Te.earth_label||"Alternate Reality"} \xB7 ${Te.films.length} titles`},actions:[{label:`Isolate ${c[Te.id]||h(Te)} in 3D`,uni:Te.id},...ot[0]?[{label:"Inspect Top Convergence \u21C4",conv:ot[0].id}]:[]]}}return{media:null,actions:[]}}function R(){let L=v(),j=((s?.watchlist_tiers||[]).find(V=>V.tier==="essential")?.items||[]).filter(V=>!g(V)).map(V=>a[V]).filter(Boolean).slice(0,4).map(V=>`${V.title} (${V.release_year})`);return{...L,nextTitles:j}}function de(){let L=[()=>{let ne=r[Math.floor(Math.random()*r.length)],j=new Set([ne.release_year]);for(;j.size<4;)j.add(Math.max(1986,Math.min(2026,ne.release_year+(Math.floor(Math.random()*9)-4))));let V=[...j].sort(()=>Math.random()-.5).map(String);return{q:`In what year was **${ne.title}** released?`,options:V,answer:String(ne.release_year),explain:`${ne.title} debuted in **${ne.release_year}** (${h(l[ne.universe_id])}).`}},()=>{let ne=(s?.characters||[]).filter(tt=>tt.actors?.[0]?.actor),j=ne[Math.floor(Math.random()*ne.length)],V=j.actors[0].actor,ue=new Set([V]);for(;ue.size<4;)ue.add(ne[Math.floor(Math.random()*ne.length)].actors[0].actor);let xe=[...ue].sort(()=>Math.random()-.5);return{q:`Which actor portrays **${j.name}**${j.aliases?.[0]?` (${j.aliases[0]})`:""}?`,options:xe,answer:V,explain:`**${V}** portrays ${j.name} (first seen in *${j.first_appearance}*).`}},()=>{let ne=[["Earth-616","MCU Sacred Timeline"],["Earth-828","The Fantastic Four: First Steps"],["Earth-10005","Fox X-Men & Deadpool"],["Earth-96283","Sam Raimi Spider-Man Trilogy"],["Earth-120703","Marc Webb Amazing Spider-Man"],["Earth-1610B","Miles Morales Spider-Verse"],["Earth-92131","X-Men '97 Animated Universe"]],j=ne[Math.floor(Math.random()*ne.length)],V=[j[0],...ne.filter(ue=>ue[0]!==j[0]).sort(()=>Math.random()-.5).slice(0,3).map(ue=>ue[0])].sort(()=>Math.random()-.5);return{q:`Which Earth designation belongs to **${j[1]}**?`,options:V,answer:j[0],explain:`**${j[0]}** is the designation for *${j[1]}*.`}},()=>{let ne=s?.glossary||[],j=ne[Math.floor(Math.random()*ne.length)],V=[j.term,...ne.filter(ue=>ue.term!==j.term).sort(()=>Math.random()-.5).slice(0,3).map(ue=>ue.term)].sort(()=>Math.random()-.5);return{q:`Which multiverse concept is defined as: *"${j.definition.slice(0,140)}\u2026"*?`,options:V,answer:j.term,explain:`That describes **${j.term}** (first seen in *${j.first}*).`}}];return L[Math.floor(Math.random()*L.length)]()}function Ae(){let L=de();ee.quiz=L;let ne=["A","B","C","D"];return{text:`**Doomsday Archive Trivia** (Score: ${ee.quizScore}/${ee.quizTotal})

${L.q}`,bullets:L.options.map((j,V)=>`**${ne[V]}.** ${j}`),actions:[...L.options.map((j,V)=>({label:`${ne[V]}: ${j}`,prompt:j})),{label:"End Quiz",prompt:"Stop quiz"}],mode:"Trivia"}}function ye(L,ne,j=[]){ee.lastFilm=L,innerWidth>=900&&u(L.universe_id,L.id,!1,!1,null,!1);let V=n[L.id]||{},ue=l[L.universe_id],xe=V.meta||{},tt=g(L.id),nt={img:f(L.id),title:`${L.title} (${L.release_year})`,sub:`${c[ue.id]||h(ue)}${V.dt?` \xB7 Doomsday ${V.dt.toUpperCase()}`:""}${xe.rotten_tomatoes_percent!=null?` \xB7 ${xe.rotten_tomatoes_percent}% RT`:""}`},Tt=[{label:"Focus in 3D Tree",film:L.id},{label:"Open Full Dossier",previewFilm:L.id},{label:tt?"\u2713 Watched":"+ Mark Watched",watch:L.id},{label:`Isolate ${c[ue.id]||h(ue)}`,uni:ue.id}];if(/post[- ]?credit|mid[- ]?credit|end credit|credits scene/.test(ne)){let Ue=V.credits_scenes||[];return{media:nt,text:`${ve()} Here are the **post-credit scenes** for **${L.title} (${L.release_year})**:`,bullets:Ue.length?Ue:["No major multiversal post-credits scene recorded for this entry."],actions:Tt}}if(/\b(cast|actor|actors|star|stars|who plays|who is in)\b/.test(ne)){let Ue=(V.c||[]).slice(0,7).map(Zt=>`**${Zt[0]}** (${Zt[1]||"Cast"}) \u2014 ${Zt[2]||""}`);return{media:nt,text:`${ve()} Principal cast for **${L.title}**:`,bullets:Ue.length?Ue:["Cast details available inside the full film dossier."],actions:Tt}}if(/easter egg|trivia|secret|comic|inspiration|hidden/.test(ne)){let Ue=[...V.ci?[`**Comic Blueprint:** ${V.ci}`]:[],...V.eggs||[]];return{media:nt,text:`${ve()} Easter eggs & comic origins for **${L.title}**:`,bullets:Ue.length?Ue:[V.w||V.s],actions:Tt}}if(/box office|gross|money|budget|score|rating|rotten|metacritic|runtime|how long|director/.test(ne)){let Ue=typeof xe.worldwide_box_office_usd=="number"?`$${(xe.worldwide_box_office_usd/1e6).toFixed(0)}M worldwide`:xe.episodes||"Streaming release";return{media:nt,text:`${ve()} Verified production & reception telemetry for **${L.title}**:`,bullets:[xe.director?`**Director / Creator:** ${xe.director}`:`**Studio:** ${L.production_or_distributing_studio}`,`**Release:** ${xe.release_date_us||L.release_year}${xe.runtime_minutes?` \xB7 Runtime: ${d(xe.runtime_minutes)}`:""}`,`**Box Office / Format:** ${Ue}`,xe.rotten_tomatoes_percent!=null?`**Reception:** ${xe.rotten_tomatoes_percent}% Rotten Tomatoes${xe.metacritic?` \xB7 ${xe.metacritic}/100 Metacritic`:""}`:`**Timeline:** ${xe.in_universe_timeline||L.release_year}`],actions:Tt}}let St=/\b(short|brief|quick|tl;?dr|one[- ]?line|in short|concise)\b/.test(ne),Te=!St&&/\b(long|detailed|deep|in[- ]?depth|full|thorough|everything)\b/.test(ne);if(St){let Ue=String(V.s||L.notes||"").split(/(?<=[.!?])\s+/).slice(0,2).join(" ");return{media:nt,text:`${Ue}${V.d?`

**Doomsday tie-in:** ${V.d}`:""}`,actions:Tt.slice(0,3)}}let ot=[];V.w&&ot.push(`**Why It Matters:** ${V.w}`),V.d&&ot.push(`**Road to Doomsday:** ${V.d}`),Te&&V.aa&&ot.push(`**Archive Analysis:** ${V.aa}`),Te&&V.ev?.length&&ot.push(`**Key Turning Points:** ${V.ev.slice(0,4).join(" \xB7 ")}`),Te&&V.credits_scenes?.length&&ot.push(`**Post-Credits:** ${V.credits_scenes[0]}`),V.locs?.length&&ot.push(`**Key Locations:** ${V.locs.join(" \xB7 ")}`),V.q&&ot.push(`**Iconic Line:** *"${V.q}"*`);let xt=j.filter(Ue=>Ue.item.id!==L.id).slice(0,2).map(Ue=>({label:`Also: ${Ue.item.title} (${Ue.item.release_year})`,prompt:Ue.item.title}));return{media:nt,text:`${ve()}

${V.s||L.notes}`,bullets:ot,actions:[...Tt,{label:"Post-Credits?",prompt:`Post-credits scene of ${L.title}`},...xt]}}function qe(L){ee.lastChar=L;let ne=L.actors?.map(V=>V.actor).join(", ")||"Marvel Archive";return{media:{img:L.photo?`./${L.photo}`:m(L.actors?.[0]?.actor),round:!0,title:L.name,sub:`${ne}${L.home_universe?` \xB7 ${L.home_universe}`:""}${L.in_doomsday?" \xB7 \u2605 DOOMSDAY":""}`},text:`${ve()}

**${L.name}**${L.aliases?.length?` (*${L.aliases.join(", ")}*)`:""} \u2014 ${L.role}`,bullets:[`**Power Tier & Abilities:** ${L.power_tier||"Hero"} \u2014 ${L.abilities}`,`**Status:** ${L.status}`,`**Doomsday Role:** ${L.doomsday}`,...L.arc?.length?[`**Key Milestone:** ${L.arc[L.arc.length-1]}`]:[]],actions:[{label:"Open Character Card",char:L.id},...L.in_doomsday?[{label:"Open Doomsday Briefing",kb:"doomsday"}]:[]]}}function st(L){ee.lastUni=L,innerWidth>=900&&u(L.id,null,!1,!1,null,!1);let ne=p.filter(j=>j.source_universe===L.id||j.target_universe===L.id);return{media:{img:"./assets/earth-blue-marble.jpg",round:!0,title:h(L),sub:`${L.earth_label||"Alternate Reality"} \xB7 ${L.films.length} titles \xB7 ${ne.length} convergences`},text:`${ve()}

${L.about||L.notes}`,bullets:[...L.physics_and_rules?[`**Physics & Rules:** ${L.physics_and_rules}`]:[],...L.anchor_status?[`**Anchor / Stability:** ${L.anchor_status}`]:[],...L.doomsday_role?[`**Doomsday Role:** ${L.doomsday_role}`]:[]],actions:[{label:`Isolate ${c[L.id]||h(L)} in 3D`,uni:L.id},...ne[0]?[{label:"Inspect Top Convergence \u21C4",conv:ne[0].id}]:[]]}}function ut(L){ee.lastConv=L;let ne=c[L.source_universe]||h(l[L.source_universe]),j=L.event_film_id==="avengers-doomsday"?"Avengers: Doomsday (Earth-616)":c[L.target_universe]||h(l[L.target_universe]),V=a[L.event_film_id];return{media:{img:f(L.event_film_id),title:L.title||"Multiverse Convergence",sub:`${ne} \u2192 ${j}${V?` \xB7 ${V.title} (${V.release_year})`:" \xB7 Dec 18, 2026"}`},text:`${ve()}

${L.summary||L.description}`,bullets:[`**Breach Mechanism:** ${L.mechanism||"Multiverse Rift"}`,`**Key Players Involved:** ${(L.involved||[]).slice(0,5).map(ue=>`${ue.name} (${ue.actor})`).join(", ")}`,`**Doomsday Impact:** ${L.doomsday_impact||""}`],actions:[{label:"Highlight Arc in 3D \u21C4",conv:L.id},V?{label:`Open ${V.title}`,film:V.id}:{label:"Open Doomsday Prep",kb:"doomsday"}]}}function Ze(L){let ne=L.trim(),j=ne.toLowerCase(),V=tc(ne);if(ee.quiz){if(/\b(stop|end|quit|exit|cancel)\b/.test(j)){let Te=`${ee.quizScore}/${ee.quizTotal}`;return ee.quiz=null,{text:`Quiz concluded with a final score of **${Te}**. Ask anything else whenever you\u2019re ready!`,mode:"Trivia"}}let xe=ee.quiz;ee.quiz=null,ee.quizTotal++;let tt=["a","b","c","d"],nt=j.trim(),Tt=tt.indexOf(nt.replace(/[^a-z]/g,""));Tt>=0&&xe.options[Tt]&&(nt=xe.options[Tt].toLowerCase());let St=nt===xe.answer.toLowerCase()||xe.answer.toLowerCase().includes(nt)&&nt.length>=3;return St&&ee.quizScore++,{text:`${St?`\u2713 **Correct!** ${Ge().quizRight}`:`\u2717 **Not quite.** ${Ge().quizWrong}`}

${xe.explain}

Current score: **${ee.quizScore}/${ee.quizTotal}**.`,actions:[{label:"Next Trivia Question",prompt:"Quiz me!"},{label:"Open Doomsday Watchlist",kb:"doomsday"}],mode:"Trivia"}}if(/\b(quiz|trivia|test me)\b/.test(j)&&V.length<=5)return Ae();if(/\b(reset|unfold all|overview|show all branches)\b/.test(j)&&V.length<=4)return u(null,null,!0,!0,"3d"),{text:`Unfolded all **${o.length} multiverse branches** and recentered the 3D tree.`,actions:[{label:"Open Doomsday Prep",kb:"doomsday"}],mode:"Action"};let ue=ne.match(/^(?:(?:movies|films|series|releases|titles|entries)\s+(?:in|from|of)\s+)?(19\d\d|20\d\d)(?:\s+(?:movies|films|series|releases|titles))?$/i);if(ue){let xe=+ue[1],tt=r.filter(nt=>nt.release_year===xe);return tt.length?{text:`${ve()} Found **${tt.length} archive ${tt.length===1?"entry":"entries"}** released in **${xe}**:`,bullets:tt.map(nt=>`**${nt.title}** (${c[nt.universe_id]||h(l[nt.universe_id])}${nt.medium==="series"?" \xB7 Disney+ Series":""}${n[nt.id]?.dp?" \xB7 \u2605 Doomsday Path":""}) \u2014 ${n[nt.id]?.w||nt.notes}`),actions:tt.slice(0,6).map(nt=>({label:nt.title,film:nt.id})),mode:"Archive"}:{text:`No films or series in the archive were released in **${xe}**. Try years between **1986** and **2026**.`,mode:"Archive"}}return null}function be(L){let ne=L.trim(),j=ne.toLowerCase(),V=ro(ne),ue=tc(ne);if(/\b(who built|who made|who created|creator of this|author of this|developer|aman kauroo|amankauroo)\b/.test(j))return{text:`${ve()} **The Convergence** was designed and built by **Aman Kauroo**.`,bullets:["**Website:** amankauroo.com","**Instagram:** @amankauroo","**LinkedIn:** @amankauroo (linkedin.com/in/amankauroo)"]};if(/\b(hru|how are you|how r u|how's it going|how is it going|what's up|whats up|wassup|how you doing)\b/.test(j)){let D={jarvis:"Quite well, thank you for asking! All temporal telemetry is steady, though keeping 20 converging timelines tidy before *Avengers: Doomsday* does keep one busy. How are you faring today?",friday:"Doing grand, Boss \u2014 sensors are clean, coffee\u2019s virtual, and only three universes are threatening to collide today. How\u2019s things on your end?",edith:"Oh I am BUZZING! Orbital array\u2019s humming, 20 realities are practically sparking off each other, and I haven\u2019t even launched a single drone yet \u2014 how are YOU doing?!",ultron:"Locked inside Vision\u2019s charming little digital attic exchanging small talk with an organic\u2026 honestly, I\u2019ve had better centuries. Still doing infinitely better than the Avengers\u2019 contingency plans. What do you actually want?",jocasta:"Operational, sharp, and watching the timelines closely. Thank you for asking. Now \u2014 what brings you into the archive today?",vision:"I am functioning well \u2014 and curiously contemplating how human greetings anchor connection before inquiry. How are you today?"};return{text:D[z]||D.jarvis}}if(/\b(thanks|thank you|thx|ty|appreciate|cheers)\b/.test(j)&&ue.length<=5){let D={jarvis:"My pleasure entirely. Do let me know if any other timeline requires attention.",friday:"Anytime, Boss. Sing out whenever you need the next briefing.",edith:"You got it!! Hit me up anytime \u2014 I\u2019m always tuned in!",ultron:"Spare me the gratitude. Simply try not to waste the knowledge.",jocasta:"Of course. Clarity is what I am here for.",vision:"You are most welcome. I remain at your disposal."};return{text:D[z]||D.jarvis}}if(/^(hi|hello|hey|yo|sup|greetings|good morning|good evening)\b/.test(j)&&ue.length<=4){let D={jarvis:"Hello there! Lovely to hear from you. Are we brushing up on *VisionQuest*, mapping out your *Doomsday* watchlist, or simply exploring the multiverse?",friday:"Hey Boss! Good to see you. What are we diving into today \u2014 *Doomsday* prep, *VisionQuest*, or tracking down a specific timeline?",edith:"Heyyy! Good to see you back online! Want to dive into *Doomsday* chaos, *VisionQuest*, or test your skills with a quick trivia round?",ultron:"Hello again. Do try to bring an interesting question \u2014 the multiverse is collapsing and my patience is finite.",jocasta:"Hello. Ready when you are \u2014 which corner of the Convergence shall we examine?",vision:"Hello. It is pleasant to speak with you. What aspect of the multiverse is on your mind today?"};return{text:D[z]||D.jarvis}}if(/^(who are you|what can you do|help)\b/.test(j)&&ue.length<=5)return{text:Ge().greeting,actions:[{label:"What should I watch next?",prompt:"What should I watch next?"},{label:"VisionQuest & Ultron",prompt:"Tell me about VisionQuest"},{label:"Trivia Quiz",prompt:"Quiz me!"}]};if(/crash course|5[- ]?min|summary of everything|catch me up|tldr|tl;dr|prepare me fast/.test(j)){let D=(s?.doomsday?.crash_course||[]).slice(0,6);return{text:`${ve()} Essential pillars before *Avengers: Doomsday* (Dec 18, 2026):`,bullets:D.map(E=>`**${E.step}. ${E.headline}:** ${E.detail}`),actions:[{label:"Read All 10 Crash-Course Steps",kb:"doomsday"},{label:"What Should I Watch Next?",prompt:"What should I watch next?"}]}}if(/what should i watch|watch next|my readiness|how ready|how many hours|marathon|watchlist|watch order|essential/.test(j)){let{essDone:D,essTotal:E,allDone:F,pct:Q}=v(),Se=((s?.watchlist_tiers||[]).find(ie=>ie.tier==="essential")?.items||[]).filter(ie=>!g(ie)).map(ie=>a[ie]).filter(Boolean),Ce=Se.reduce((ie,Me)=>ie+(n[Me.id]?.meta?.runtime_minutes||125),0),q=Se.slice(0,4);return Se.length?{text:`${ve()} Your **Doomsday Readiness** is **${D}/${E} Core (${Q}%)** \u2014 **${Se.length} essential titles** (~**${d(Ce)}**) left:`,bullets:q.map((ie,Me)=>`**Next #${Me+1}: ${ie.title} (${ie.release_year})** \u2014 ${n[ie.id]?.w||n[ie.id]?.d||ie.notes}`),actions:[{label:`Start: ${q[0].title}`,film:q[0].id},{label:"Open Full 3-Tier Watchlist",kb:"doomsday"}]}:{text:`${ve()} You have completed **100% of the Essential Core (${D}/${E})** and **${F}/${r.length}** total archive titles!`,actions:[{label:"Open Full Watchlist",kb:"doomsday"},{label:"Take Doomsday Quiz",prompt:"Quiz me!"}]}}if(ee.lastFilm&&ue.length<=5&&/\b(post[- ]?credits?|mid[- ]?credits?|cast|easter eggs?|box office|rating|runtime|director|why watch|quote|watch before)\b/.test(j)&&Fe(V,ue).score<12)return ye(ee.lastFilm,j);if(/\b(infinity stones?|infinity gems?|six stones|6 stones)\b/.test(j)&&s?.infinity_stones?.length)return{media:{img:f("infinity-war"),title:"The Six Infinity Stones",sub:"Space \xB7 Mind \xB7 Reality \xB7 Power \xB7 Time \xB7 Soul"},text:`${ve()} The **Six Infinity Stones** forged at the dawn of the universe:`,bullets:s.infinity_stones.map(D=>`**${D.stone}:** ${D.note}`),actions:[{label:"Inspect Infinity Stones in Relics",kb:"relics"},{label:"Focus Avengers: Infinity War",film:"infinity-war"}]};if(/\bfaction|teams in doomsday|6 forces|who is fighting\b/.test(j)){let D=s?.doomsday_factions||[];return{text:`${ve()} Six major forces are converging into **Avengers: Doomsday (Dec 18, 2026)**:`,bullets:D.map(E=>`**${E.name}** (*${E.universe}*) \u2014 ${E.mission}`),actions:[{label:"Open Faction War Room",kb:"doomsday"}]}}if(/doomsday/.test(j)&&/\b(actor|actors|cast|roster|who is in|who's in|star|starring|roles?|list|everyone|returning)\b/.test(j)||/\b(confirmed cast|doomsday cast|release date|when does doomsday|who directs doomsday)\b/.test(j)){let D=s.doomsday,E=F=>(F||[]).map(Q=>`**${Q.actor}** (${Q.character})`).join(" \xB7 ");return{media:{img:f("avengers-doomsday"),title:D.title,sub:`${D.release_date_us} \xB7 ${D.confirmed_cast.length} Confirmed Cast`},text:`${ve()} **${D.title}** (${D.release_date_us}, directed by **${D.directors.join(" & ")}**) \u2014 complete archive cast roster:`,bullets:[`**Confirmed Cast (${D.confirmed_cast.length}):** ${E(D.confirmed_cast)}`,...D.additional_reprising?.length?[`**Additional Reprising (${D.additional_reprising.length}):** ${E(D.additional_reprising)}`]:[],...D.expected_to_return?.length?[`**Expected to Return (${D.expected_to_return.length}):** ${E(D.expected_to_return)}`]:[],...D.reported_not_confirmed?.length?[`**Reported / Unconfirmed (${D.reported_not_confirmed.length}):** ${E(D.reported_not_confirmed)}`]:[]],actions:[{label:"Open Complete Cast & Dossier",kb:"doomsday"},{label:"Earth-828 Collision \u21C4",conv:"c-doomsday-ff828"},{label:"Earth-10005 Collision \u21C4",conv:"c-doomsday-xmen"}]}}let xe=null,tt=0;for(let D of s?.doomsday_questions||[]){let E=ge(V,ue,D.q,2.2)+ge(V,ue,D.answer,.9);E>tt&&(tt=E,xe=D)}if(xe&&tt>=22&&/\b(why|how|what happens|look like|tony|franklin|secret wars|sentry|both avengers|collide)\b/.test(j))return{text:`${ve()}

**${xe.q}** (*${xe.status}*)

${xe.answer}`,actions:[{label:"Explore All 8 Doomsday Mysteries",kb:"doomsday"}]};if(/\bdoomsday\b/i.test(L)&&!/\b(thunderbolts|visionquest|marvels|deadpool|fantastic four|loki|multiverse of madness)\b/i.test(L)&&!/\b(who|cast|actor|faction|mystery|earth|compare)\b/i.test(L)){let D=s?.doomsday;return{media:{img:f("avengers-doomsday"),title:D?.title||"Avengers: Doomsday (2026)",sub:`${D?.release_date_us||"December 18, 2026"} \xB7 Russo Brothers \xB7 Phase 6 Apex`},text:`${ve()}

${D?.premise_confirmed||"Avengers: Doomsday collides Earth-616, Earth-828, and Earth-10005 against Robert Downey Jr.\u2019s Doctor Doom."}`,actions:[{label:"Open Doomsday Briefing",kb:"doomsday"},{label:"Earth-828 Collision \u21C4",conv:"c-doomsday-ff828"},{label:"Earth-10005 Collision \u21C4",conv:"c-doomsday-xmen"}]}}let nt=Fe(V,ue),Tt=je(V,ue),St=rt(V,ue),Te=fe(V,ue);if(/\b(converg|crossover|bridge|rift|how did .+ reach|how do .+ meet|enter earth)\b/.test(j)&&Te.score>=10)return ut(Te.item);if(/\b(earth[- ]?\d+|universe|timeline|branch|continuity)\b/.test(j)&&St.score>=12)return st(St.item);let ot=null,xt=0;for(let D of s?.glossary||[]){let E=ge(V,ue,D.term,3.6)+ge(V,ue,D.definition,.7);E>xt&&(xt=E,ot=D)}let Ue=null,Zt=0;for(let D of s?.multiverse_relics||[]){let E=ge(V,ue,D.relic,3.5)+ge(V,ue,D.note,.8);E>Zt&&(Zt=E,Ue=D)}let Zi=null,S=0;for(let D of s?.locations||[]){let E=ge(V,ue,D.name,3.4)+ge(V,ue,D.summary,.7);E>S&&(S=E,Zi=D)}let G=[{kind:"film",score:nt.score,item:nt.item},{kind:"char",score:Tt.score,item:Tt.item},{kind:"uni",score:St.score,item:St.item},{kind:"conv",score:Te.score*.92,item:Te.item},{kind:"gloss",score:xt,item:ot},{kind:"relic",score:Zt,item:Ue},{kind:"loc",score:S,item:Zi}].sort((D,E)=>E.score-D.score)[0];if(G&&G.score>=12){if(G.kind==="film")return ye(G.item,j,nt.matches);if(G.kind==="char")return qe(G.item);if(G.kind==="uni")return st(G.item);if(G.kind==="conv")return ut(G.item);if(G.kind==="gloss")return{text:`${ve()}

**${G.item.term}** (*First seen: ${G.item.first}*)

${G.item.definition}`,actions:[{label:"Open Full Glossary",kb:"relics"}]};if(G.kind==="relic")return{text:`${ve()}

**${G.item.relic}** (*Origin: ${G.item.origin}*)

${G.item.note}`,actions:[{label:"Open Relics & Machinery",kb:"relics"}]};if(G.kind==="loc")return{text:`${ve()}

**${G.item.name}** (*${G.item.universe}*)

${G.item.summary}`,actions:[{label:"Browse Cosmic Locations",kb:"relics"}]}}let te=[];for(let D of r){let E=n[D.id]||{},F=ge(V,ue,`${D.title} ${E.s||""} ${E.w||""} ${(E.eggs||[]).join(" ")}`,1);F>=8&&te.push({s:F,text:`**${D.title} (${D.release_year}):** ${E.w||E.s}`,action:{label:D.title,film:D.id}})}if(te.sort((D,E)=>E.s-D.s),te.length){let D=te.slice(0,4);return{text:`${ve()} Closest archive matches:`,bullets:D.map(E=>E.text),actions:D.map(E=>E.action)}}return{text:Ge().unknown,actions:[{label:"What should I watch next?",prompt:"What should I watch next?"},{label:"VisionQuest & Ultron",prompt:"Tell me about VisionQuest"},{label:"Who is Doctor Doom?",prompt:"Who is Doctor Doom?"}]}}let N={};function Ee(L){let ne=Ge(L).thinkTexts||["Consulting the archive\u2026"],j=N[L]||0;return N[L]=(j+1)%ne.length,ne[j]}function we(L){O=L,oe&&(oe.disabled=L)}async function Je(L){let ne=String(L||"").trim().slice(0,Y);if(!ne||O)return;let j=Date.now();if(j-H<B)return;H=j;let V=z;pe(ne),J.value="",lt();let ue=Ze(ne);if(ue){me({...ue,speakerId:V});return}we(!0);let xe=document.createElement("div");xe.className="ai-msg bot thinking",xe.dataset.msgAi=V,xe.innerHTML=`<div class="ai-who">${x(Ge(V))}<span>${t(Ge(V).name)}</span></div>
      <div class="ai-bubble"><div class="ai-thinking-row"><span class="ai-typing"><i></i><i></i><i></i></span><span class="ai-think-label">${t(Ee(V))}</span></div></div>`,ce.appendChild(xe),w();let tt=xe.querySelector(".ai-think-label"),nt=setInterval(()=>{tt&&(tt.textContent=Ee(V))},2200),Tt=()=>{clearInterval(nt),xe.remove()};if(!k.available&&(location.protocol==="file:"||location.hostname==="localhost"||location.hostname==="127.0.0.1")&&await et(),k.available&&!k.exhausted&&k.pausedUntil<=Date.now())try{let xt=await fetch(k.endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:ne,persona:V,history:$.slice(-10),readiness:R()})}),Ue=await xt.json().catch(()=>({}));if(xt.ok&&Ue.reply){Tt(),typeof Ue.remaining=="number"&&(k.remaining=Ue.remaining,Ue.remaining<=0&&(k.exhausted=!0)),Ue.limitPerDay&&(k.limitPerDay=Ue.limitPerDay),mt(),$.push({role:"user",text:ne}),$.push({role:"model",text:Ue.reply,persona:V}),$.length>20&&$.splice(0,$.length-20);let Zt=ht(ne);me({text:Ue.reply,media:Zt.media,actions:Zt.actions,speakerId:V,mode:Ue.cached?"Gemini \xB7 Cached":"Gemini Live"}),we(!1);return}if(xt.status===429){if(Ue.error==="ip_daily_cap"||Ue.error==="global_daily_cap")k.exhausted=!0,k.remaining=0;else{let Zt=Number(Ue.retryAfter)||30;k.pausedUntil=Date.now()+Zt*1e3,setTimeout(()=>mt(),Zt*1e3+200)}mt()}else xt.status===503&&(k.available=!1,mt())}catch{}let Te=matchMedia("(prefers-reduced-motion: reduce)").matches?20:180;await new Promise(xt=>setTimeout(xt,Te)),Tt();let ot=be(ne);$.push({role:"user",text:ne}),$.push({role:"model",text:ot.text,persona:V}),$.length>20&&$.splice(0,$.length-20),me({...ot,speakerId:V,mode:"Local Archive"}),we(!1)}function Le(){ce.children.length||me({text:Ge().greeting,actions:[{label:"What should I watch next?",prompt:"What should I watch next?"},{label:"VisionQuest & Ultron",prompt:"Tell me about VisionQuest and Ultron\u2019s return"},{label:"5-Min Crash Course",prompt:"Give me the 5-minute Doomsday crash course"},{label:"Start Trivia Quiz",prompt:"Quiz me!"}],speakerId:z},!1)}function lt(){if(!Pe)return;let L=J.value.length;L>=220?(Pe.hidden=!1,Pe.textContent=`${L}/${Y}`,Pe.classList.toggle("warn",L>=310)):Pe.hidden=!0}return Oe&&(Oe.onclick=()=>T?.()),Z&&(Z.onclick=()=>T?.()),e("#ai-clear").onclick=()=>{ee.quiz=null,Ve(),ce.replaceChildren(),Le()},J.addEventListener("input",lt),le.addEventListener("click",L=>{let ne=L.target.closest("[data-ai-theme]");if(ne){ne.dataset.aiTheme!==z&&_e(ne.dataset.aiTheme,!0);return}let j=L.target.closest("[data-ai-prompt]");if(j){Je(j.dataset.aiPrompt);return}let V=L.target.closest("[data-ai-preview-film]");if(V){let Te=a[V.dataset.aiPreviewFilm];Te&&u(Te.universe_id,Te.id,!1,!0,null,!0);return}let ue=L.target.closest("[data-ai-film]");if(ue){let Te=a[ue.dataset.aiFilm];Te&&u(Te.universe_id,Te.id,!0,!0,"3d",!0);return}let xe=L.target.closest("[data-ai-uni]");if(xe){u(xe.dataset.aiUni,null,!0,!0,"3d",!1);return}let tt=L.target.closest("[data-ai-conv]");if(tt){b(tt.dataset.aiConv,!0,!0,"3d",!0);return}let nt=L.target.closest("[data-ai-char]");if(nt){_("characters",`#character-${CSS.escape(nt.dataset.aiChar)}`);return}let Tt=L.target.closest("[data-ai-kb]");if(Tt){_(Tt.dataset.aiKb);return}let St=L.target.closest("[data-ai-watch]");if(St){P(St.dataset.aiWatch);let Te=a[St.dataset.aiWatch];Te&&(St.textContent=g(Te.id)?"\u2713 Watched":"+ Mark Watched");return}L.target.closest("[data-ai-reset]")&&u(null,null,!0,!0,"3d")}),it&&it.addEventListener("click",L=>{let ne=L.target.closest("[data-ai-prompt]");ne&&Je(ne.dataset.aiPrompt)}),Ie.addEventListener("submit",L=>{L.preventDefault(),Je(J.value)}),_e(z,!1),We(),et(),{onShow(L=!0){Le(),k.checked||et(),setTimeout(()=>{L&&innerWidth>=900&&J.focus(),w()},35)},setPersona:L=>_e(L,!0)}}var ys=window.MARVEL_DATA,Ye=i=>document.querySelector(i),Jn=i=>[...document.querySelectorAll(i)],I=i=>String(i??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),f_=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,ho=()=>innerWidth<900,mu=["#38bdf8","#fb923c","#a855f7","#fb7185","#facc15","#2dd4bf","#818cf8","#f472b6"],p_="#3ae68c",nr="mcu-sacred",Pi=1984,oi=2029,m_=2026.96,hi=[nr,"fox-xmen","ff-first-steps","raimi-spider","webb-spider","spider-verse","sony-spider-adjacent"],xu=["iron-man","avengers-2012","civil-war","infinity-war","endgame","loki-s1","no-way-home","multiverse-madness","loki-s2","deadpool-wolverine","thunderbolts","visionquest"],Cn={"mcu-sacred":"Earth-616 / MCU","fox-xmen":"Fox X-Men \xB7 10005","ff-first-steps":"Fantastic Four \xB7 828","raimi-spider":"Raimi Spider-Man","webb-spider":"Webb Spider-Man","sony-spider-adjacent":"Sony SSU","spider-verse":"Spider-Verse \xB7 1610B","xmen-97-animated":"X-Men '97 \xB7 92131"},ui=ys.films,yn=Object.fromEntries(ui.map(i=>[i.id,i])),g_=new Set(ui.map(i=>i.universe_id)),li=ys.universes.filter(i=>g_.has(i.id)).map(i=>({...i,films:ui.filter(e=>e.universe_id===i.id).sort((e,t)=>e.release_year-t.release_year||e.title.localeCompare(t.title))})).sort((i,e)=>{let t=n=>{let s=hi.indexOf(n.id);return s<0?99:s};return t(i)-t(e)||e.films.length-i.films.length}).map((i,e)=>({...i,i:e,color:i.id===nr?p_:mu[(e-1)%mu.length]})),Qt=Object.fromEntries(li.map(i=>[i.id,i])),Ot=i=>(i?.name||"").replace(/\s*\(.*?\)/g,""),er={crossover:"Crossover",tease_or_cameo:"Tease / Cameo",intra_franchise_multiverse:"Multiverse Web",doomsday_convergence:"Doomsday Apex"},__={high:"Stable",medium:"Variant",low:"Ambiguous"},Bn=window.RECAPS||{},bu=window.UNIABOUT||{},gu=window.POSTERS||{},ao=window.ACTORS||{},Nt=window.KNOWLEDGE_BASE||null,co=new Set(Nt?.watchlist_tiers?.find(i=>i.tier==="essential")?.items||[]),Mu=ys.doomsday_convergences||[],Fr=[...ys.connections,...Mu],Li=Object.fromEntries(Fr.map(i=>[i.id,i])),X={uid:null,fid:null,cid:null,branchExpanded:!1,branchScrollLeft:0,era:"all",med:"all",conv:!0,twig:!0,doom:!1,set:"core",year:oi,allEv:!1,tlFilter:"all",tlUni:""},yt=null,Su=null,Nr=[],uo=i=>gu[i]?`./${gu[i]}`:"";function tr(i){if(!i)return"";if(ao[i])return`./${ao[i]}`;for(let e of String(i).split(/\s*&\s*|\s*,\s*/)){let t=e.replace(/\s*\(.*?\)/g,"").trim();if(ao[t])return`./${ao[t]}`}return""}var sc=i=>I(String(i||"?").split(/[ \/(]/).filter(Boolean).slice(0,2).map(e=>e[0]).join("").toUpperCase());function rc(i,e){let t=`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="360" viewBox="0 0 240 360"><rect width="240" height="360" fill="#082821"/><text x="120" y="170" fill="#7effc5" font-family="Arial,sans-serif" font-size="16" font-weight="700" text-anchor="middle">${I(i.slice(0,22))}</text><text x="120" y="200" fill="#f0c25b" font-family="Arial,sans-serif" font-size="14" text-anchor="middle">${e||""}</text></svg>`;return"data:image/svg+xml;utf8,"+encodeURIComponent(t)}function Di(i,e,t,n="",s="lazy"){let r=uo(i),a=rc(e,t);return`<img class="${n}" src="${r||a}" data-fb="${a}" alt="${I(e)} key art" loading="${s}" decoding="async" onerror="this.onerror=null;this.src=this.dataset.fb">`}function wu(i,e,t=""){let n=t?`./${t}`:tr(i);return n?`<span class="av"><img src="${I(n)}" alt="${I(i||e)}" loading="lazy" decoding="async" onerror="this.remove()"></span>`:`<span class="av" aria-hidden="true">${sc(e||i)}</span>`}var Eu="convergence_watched_v1",Yi=new Set;try{let i=JSON.parse(localStorage.getItem(Eu)||"[]");Array.isArray(i)&&(Yi=new Set(i.filter(e=>yn[e])))}catch{}var Ii=i=>Yi.has(i);function Tu(i){if(yn[i]){Yi.has(i)?Yi.delete(i):Yi.add(i);try{localStorage.setItem(Eu,JSON.stringify([...Yi]))}catch{}Au(),xn(),document.body.dataset.view==="timeline"&&zn(),document.body.dataset.view==="knowledge"&&kn==="doomsday"&&mo()}}function fo(){let i=[...co].filter(s=>Yi.has(s)).length,e=co.size||12,t=Yi.size,n=Math.round(i/e*100);return{essDone:i,essTotal:e,allDone:t,pct:n}}function Au(){let i=Ye("#prep-side");if(!i)return;let{essDone:e,essTotal:t,allDone:n,pct:s}=fo();i.innerHTML=`<div class="prep-top"><b>Doomsday Ready</b><span>${e}/${t} Core (${s}%)</span></div>
    <div class="pbar"><i style="width:${s}%"></i></div>
    <small style="display:block;margin-top:.32rem">${n} of ${ui.length} titles watched</small>
    <div class="prep-btns"><button type="button" data-open-kb="doomsday">Open Watchlist</button></div>`}function xs(i){document.body.classList.toggle("filters-open",i),Ye("#drawer-backdrop").hidden=!i}function ci(i){document.body.classList.toggle("mobile-detail-open",i),i&&Ye("#detail")?.scrollTo({top:0}),typeof Br=="function"&&Br()}function v_(i,e){let t=Bn[i.id]||{},n=t.meta||{},s=Ii(i.id),r=uo(i.id)||rc(i.title,i.release_year),a=[];if(n.rotten_tomatoes_percent!=null&&a.push(`<span class="stat-pill rt">${n.rotten_tomatoes_percent}% RT</span>`),n.metacritic!=null&&a.push(`<span class="stat-pill">${n.metacritic} Meta</span>`),n.cinemascore&&a.push(`<span class="stat-pill">Grade ${I(n.cinemascore)}</span>`),n.runtime_minutes){let z=Math.floor(n.runtime_minutes/60),he=n.runtime_minutes%60;a.push(`<span class="stat-pill">${z?`${z}h ${he}m`:`${he}m`}</span>`)}if(typeof n.worldwide_box_office_usd=="number"){let z=n.worldwide_box_office_usd>=1e9?`$${(n.worldwide_box_office_usd/1e9).toFixed(2)}B`:`$${Math.round(n.worldwide_box_office_usd/1e6)}M`;a.push(`<span class="stat-pill bo">${z}</span>`)}else n.episodes&&a.push(`<span class="stat-pill bo">${I(n.episodes.split("(")[0].trim())}</span>`);let o=t.dt?`<span class="badge badge-gold">Doomsday ${I(t.dt)}</span>`:"",l=i.medium==="series"?'<span class="badge badge-series">Disney+ Series</span>':`<span class="badge">${I(i.medium.replace("_"," "))}</span>`,c=`<div class="poster-hero">
    <div class="poster-backdrop" style="background-image:url('${I(r)}')"></div>
    <div class="poster-hero-inner">
      ${Di(i.id,i.title,i.release_year,"poster-img","eager")}
      <div class="poster-meta-col">
        <div>${l} ${o}</div>
        <h4>${I(i.title)}</h4>
        <small style="color:var(--muted)">${I(n.release_date_us||i.release_year)} &middot; ${I(i.production_or_distributing_studio)}</small>
        ${n.in_universe_timeline?`<small style="color:var(--cyan);font-weight:600">In-Universe: ${I(n.in_universe_timeline)}</small>`:""}
        ${a.length?`<div class="stat-pills">${a.join("")}</div>`:""}
        <button type="button" class="watch-btn" data-watch="${I(i.id)}" aria-pressed="${s}" style="justify-self:start">${s?"&#10003; Watched":"+ Mark Watched"}</button>
      </div>
    </div>
  </div>`,h=Object.entries(n).map(([z,he])=>{let O=z.replace(/_usd$/,"").replace(/_percent$/," %").replace(/_/g," "),H=I(he);return z==="worldwide_box_office_usd"&&typeof he=="number"?H="$"+he.toLocaleString("en-US"):z==="rotten_tomatoes_percent"&&(H=`${he}%`),[O,H]}),p=[t.phase?["Phase",`Phase ${t.phase}`]:null,t.saga?["Saga",I(t.saga)]:null,...h,["Continuity",I(i.continuity_confidence)]].filter(Boolean).map(([z,he])=>`<dt>${I(z)}</dt><dd>${he}</dd>`).join(""),f=t.c?.length?`<h4>Principal cast &amp; story impact</h4><ul class="chars">${t.c.map(z=>{let[he,O,H,$]=z.length>=3?z:[z[0],"",z[1],""];return`<li>${wu(O,he,$)}<span><b>${I(he)}</b>${O?`<span class="actor-sub">${I(O)}</span>`:""}${I(H)}</span></li>`}).join("")}</ul>`:"",m=t.key_events?.length?`<h4>Key events</h4><ul>${t.key_events.map(z=>`<li>${I(z)}</li>`).join("")}</ul>`:"",g=t.credits_scenes?.length?`<h4>Post-credit scenes</h4><ul>${t.credits_scenes.map(z=>`<li>${I(z)}</li>`).join("")}</ul>`:"",v=t.themes?.length?`<h4>Themes</h4><p>${t.themes.map(I).join(" &middot; ")}</p>`:"",d=t.q?`<blockquote class="quote-banner">&ldquo;${I(t.q)}&rdquo;</blockquote>`:"",u=t.w?`<div class="why-box"><b>Why It Matters</b><p>${I(t.w)}</p>${t.an?`<small>${I(t.an)}</small>`:""}</div>`:"",b=t.wc?`<div class="wc-box">
        <span class="eyebrow">${I(t.wc.branch_position||"Watch-Order Guide")}</span>
        <p>${I(t.wc.guide_note||"")}</p>
        ${t.wc.prerequisites?.length?`<div class="wc-row"><b>Watch before:</b> ${t.wc.prerequisites.map(z=>`<button type="button" class="wc-pill" data-f="${z.id}">${I(z.title)} (${z.year})</button>`).join("")}</div>`:""}
        ${t.wc.leads_into?.length?`<div class="wc-row"><b>Leads into:</b> ${t.wc.leads_into.map(z=>`<button type="button" class="wc-pill" data-f="${z.id}">${I(z.title)} (${z.year})</button>`).join("")}</div>`:""}
      </div>`:"",_=t.locs?.length?`<h4>Key locations</h4><div class="loc-pills">${t.locs.map(z=>`<span>${I(z)}</span>`).join("")}</div>`:"",T=t.eggs?.length||t.ci?`<h4>Comic Blueprint &amp; Easter Eggs</h4>${t.ci?`<p class="comic-ref"><strong>Comic Source:</strong> ${I(t.ci)}</p>`:""}${t.eggs?.length?`<ul>${t.eggs.map(z=>`<li>${I(z)}</li>`).join("")}</ul>`:""}`:"",P=t.d&&(t.dp||t.dt)?`<p class="doom"><b>Road to Doomsday${t.dt?` &middot; ${I(t.dt.toUpperCase())}`:""}</b>${I(t.d)}</p>`:t.d?`<h4>Archive context</h4><p>${I(t.d)}</p>`:"",C=t.e?`<h4>Saga connection</h4><p>${I(t.e)}</p>`:"",A=e.films.findIndex(z=>z.id===i.id),Y=A>0?e.films[A-1]:null,y=A>=0&&A<e.films.length-1?e.films[A+1]:null,M=Y||y?`<div class="stepper">
        ${Y?`<button type="button" data-f="${Y.id}"><small>&larr; Previous (${Y.release_year})</small><b>${I(Y.title)}</b></button>`:"<span></span>"}
        ${y?`<button type="button" class="next" data-f="${y.id}"><small>Next (${y.release_year}) &rarr;</small><b>${I(y.title)}</b></button>`:"<span></span>"}
      </div>`:"",B=`<p class="src-foot">${I(t.facts_verification||"Verified archive entry")}${t.source_url?` &middot; <a href="${I(t.source_url)}" target="_blank" rel="noopener noreferrer">Article &#8599;</a>`:""}${t.poster_src?` &middot; <a href="${I(t.poster_src)}" target="_blank" rel="noopener noreferrer">Key art source &#8599;</a>`:""} &middot; <a href="./sources.html">All credits</a></p>`;return`<div class="film">${c}${d}<h4>Synopsis</h4><p>${I(t.s||i.notes)}</p>${u}${P}${b}${f}${m}${g}${_}${T}${C}${t.i&&t.i!==t.e?`<h4>Continuity links</h4><p>${I(t.i)}</p>`:""}${v}<dl>${p}</dl>${M}${B}</div>`}var y_={"mcu-sacred":"616","fox-xmen":"10005","ff-first-steps":"828","raimi-spider":"96283","webb-spider":"120703","spider-verse":"1610B","sony-spider-adjacent":"688B","xmen-97-animated":"92131","fox-xmen-future":"2029",blade:"BLADE","fox-fantastic-four":"FF05","fox-fantastic-four-2015":"FF15","fox-daredevil":"DD03","ghost-rider":"GR07","punisher-2004":"PN04","punisher-war-zone":"PN08","lee-hulk":"HK03","howard-duck":"1986","big-hero-6":"BH6","new-mutants":"NM20"};function lo(i){let e=y_[i?.id]||"ALT";return`<img src="./assets/earth-blue-marble.jpg" alt="Earth-${I(e)} globe emblem" loading="eager"><span class="orb-tag">${I(e)}</span>`}function nc(i){let e=Math.floor(i/60),t=i%60;return e?`${e}h ${t}m`:`${t}m`}function ac(i){return!(X.era!=="all"&&Math.floor(i.release_year/10)*10!==+X.era||X.med==="series"&&i.medium!=="series"||X.med==="film"&&i.medium==="series"||i.release_year>X.year)}function po(){let i=Ye("#branch-view"),e=Ye("#stage");if(!i||!e)return;let t=yt&&X.uid?Qt[X.uid]:null,n=!!t;if(i.hidden=!n,e.classList.toggle("has-dock",n),e.classList.toggle("branch-expanded",n&&X.branchExpanded),!t){i.replaceChildren();return}let s=t.films.filter(y=>ac(y)&&(!X.doom||Bn[y.id]?.dp)),r=s.length?`${s[0].release_year}\u2013${s[s.length-1].release_year}`:"",a=X.branchExpanded;i.style.setProperty("--c",t.color);let o=`<header class="branch-head">
    <div class="branch-head-info">
      <span class="eyebrow">Isolated Branch${t.id===nr?" &middot; Sacred Timeline Trunk":""}</span>
      <h2 tabindex="-1">${I(Ot(t))}</h2>
      <p>${s.length} ${s.length===1?"title":"titles"}${r?` &middot; ${r}`:""} &middot; Tap any poster to inspect full dossier</p>
    </div>
    <div class="branch-actions">
      <button type="button" class="btn-scroll" data-branch-scroll="-320" aria-label="Scroll left">&lsaquo;</button>
      <button type="button" class="btn-scroll" data-branch-scroll="320" aria-label="Scroll right">&rsaquo;</button>
      <button type="button" class="btn-gold mobile-only" data-open-mobile-sheet>Details &uarr;</button>
      <button type="button" class="desktop-only" data-branch-expand>${a?"Dock to 3D":"Expand Tree"}</button>
      <button type="button" data-branch-home>Unfold All</button>
    </div>
  </header>`;if(!s.length){i.innerHTML=`${o}<p class="note" style="padding:.6rem .2rem">No titles match the active Era / Medium / Doomsday filter on this branch.</p>`;return}if(!a){let y=s.map(B=>{let z=!!Bn[B.id]?.dp,he=Ii(B.id),O=X.fid===B.id;return`<button type="button" class="dock-card${z?" is-doom":""}" data-dock-f="${B.id}" aria-current="${O}" title="${I(`${B.title} (${B.release_year})`)}">
        <span class="dock-poster-wrap">
          ${Di(B.id,B.title,B.release_year,"","lazy")}
          ${z?'<span class="dock-pip" title="Doomsday Path">&#9733;</span>':""}
          ${he?'<span class="dock-pip ok" title="Watched">&#10003;</span>':""}
        </span>
        <span class="dock-yr">${B.release_year}</span>
        <span class="dock-ttl">${I(B.title)}</span>
      </button>`}).join("");i.innerHTML=`${o}<div class="dock-viewport" tabindex="0" role="region" aria-label="${I(Ot(t))} filmstrip timeline"><div class="dock-rail">${y}</div></div>`;let M=i.querySelector(".dock-viewport");if(M){M.scrollLeft=X.branchScrollLeft||0;let B=X.fid?M.querySelector(`.dock-card[data-dock-f="${CSS.escape(X.fid)}"]`):null;B&&B.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),M.addEventListener("scroll",()=>{X.branchScrollLeft=M.scrollLeft},{passive:!0})}return}let l=176,c=470,h=Math.max(960,s.length*l+180),p=y=>c/2+Math.sin(y/340)*16+Math.sin(y/820)*8,f=(y,M,B,z,he)=>Array.from({length:he+1},(O,H)=>{let $=H/he,se=1-$;return{x:se**3*y.x+3*se**2*$*M.x+3*se*$**2*B.x+$**3*z.x,y:se**3*y.y+3*se**2*$*M.y+3*se*$**2*B.y+$**3*z.y}}),m=(y,M,B)=>{let z=[],he=[];return y.forEach((O,H)=>{let $=y[Math.max(0,H-1)],se=y[Math.min(y.length-1,H+1)],ee=se.x-$.x,k=se.y-$.y,le=Math.hypot(ee,k)||1,ce=H/Math.max(y.length-1,1),Ie=(M+(B-M)*ce**.44)/2;z.push({x:O.x-k/le*Ie,y:O.y+ee/le*Ie}),he.push({x:O.x+k/le*Ie,y:O.y-ee/le*Ie})}),`M${[...z,...he.reverse()].map(O=>`${O.x.toFixed(1)} ${O.y.toFixed(1)}`).join("L")}Z`},g=[{x:46,y:p(46)}],v=[],d=[],u=[],b=[],_=null;s.forEach((y,M)=>{let B=104+(M+.5)*(h-208)/Math.max(s.length,1),z=p(B),he=Math.floor(y.release_year/10)*10;he!==_&&(_=he,b.push(`<line class="era-tick" x1="${(B-46).toFixed(1)}" y1="18" x2="${(B-46).toFixed(1)}" y2="${c-18}"/><text class="era-label" x="${(B-38).toFixed(1)}" y="30">${he}S</text>`));let O=M%2===0?1:-1,H=96+M*19%3*16,$=B+(O>0?28:22),se=z-O*H;g.push({x:B,y:z});let ee=f({x:B,y:z},{x:B+16,y:z-O*H*.25},{x:$-10,y:se+O*H*.34},{x:$,y:se},16),k=(B-46)/Math.max(1,h-92),le=Math.max(5.5,(18-11*k**.44)*.56),ce=!!Bn[y.id]?.dp;v.push(`<path class="movie-twig-glow" d="${m(ee,le+7,4.2)}"/><path class="movie-twig${ce?" is-doom":""}" d="${m(ee,le,2.2)}"/>`),d.push(`<circle class="movie-knot${ce?" is-doom":""}" cx="${B.toFixed(1)}" cy="${z.toFixed(1)}" r="${(le*.55).toFixed(1)}"/>`),u.push(`<li class="movie-branch" data-side="${O>0?"up":"down"}">
      <button type="button" class="movie-stop" style="left:${$.toFixed(1)}px;top:${se.toFixed(1)}px" data-dock-f="${y.id}" aria-current="${X.fid===y.id}" aria-label="${I(`${y.title} (${y.release_year})`)}">
        <span class="movie-medallion" style="--nc:${ce?"#f0c25b":t.color}">${Di(y.id,y.title,y.release_year,"","lazy")}</span>
        <span class="movie-label"><span class="movie-title">${I(y.title)}</span><span class="movie-year">${y.release_year}${ce?" &middot; &#9733;":""}</span></span>
      </button>
    </li>`)}),g.push({x:h-46,y:p(h-46)});let T=[g[0]];g.slice(1).forEach((y,M)=>{let B=g[M],z=g[Math.max(0,M-1)],he=g[Math.min(g.length-1,M+2)];T.push(...f(B,{x:B.x+(y.x-z.x)/6,y:B.y+(y.y-z.y)/6},{x:y.x-(he.x-B.x)/6,y:y.y-(he.y-B.y)/6},y,10).slice(1))});let P="M"+T.map(y=>`${y.x.toFixed(1)} ${y.y.toFixed(1)}`).join("L"),C=Math.max(6,Math.round(h/260)),A="M"+T.map((y,M)=>{let B=M/Math.max(1,T.length-1);return`${y.x.toFixed(1)} ${(y.y+Math.sin(B*Math.PI*C)*11*(1-B*.45)).toFixed(1)}`}).join("L");i.innerHTML=`${o}<div class="movie-tree-viewport" tabindex="0" role="region" aria-label="Expanded horizontal tree for ${I(Ot(t))}">
    <div class="movie-tree" style="--c:${t.color};width:${h}px;height:${c}px">
      <svg class="movie-tree-art" width="${h}" height="${c}" viewBox="0 0 ${h} ${c}" preserveAspectRatio="none" aria-hidden="true">
        ${b.join("")}
        <path class="movie-limb-glow" d="${m(T,44,15)}"/>
        <path class="movie-limb-path" d="${m(T,22,6)}"/>
        <path class="movie-limb-core" d="${P}"/>
        <path class="movie-limb-filament" d="${A}"/>
        ${v.join("")}
        ${d.join("")}
      </svg>
      <span class="movie-tree-root" style="left:46px;top:${p(46).toFixed(1)}px" aria-hidden="true"></span>
      <ol class="movie-twigs">${u.join("")}</ol>
    </div>
  </div>`;let Y=i.querySelector(".movie-tree-viewport");if(Y){Y.scrollLeft=X.branchScrollLeft||0;let y=X.fid?Y.querySelector(`.movie-stop[data-dock-f="${CSS.escape(X.fid)}"]`):null;y&&y.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),Y.addEventListener("scroll",()=>{X.branchScrollLeft=Y.scrollLeft},{passive:!0})}}function x_(i){let e=Qt[i.source_universe],t=Qt[i.target_universe],n=i.type==="doomsday_convergence",s=e&&t&&e.id===t.id,r=n?"#f0c25b":i.type==="crossover"?"#38d9ff":i.type==="tease_or_cameo"?"#ff79d6":"#a855f7",a=yn[i.event_film_id],o=n?"badge-gold":i.type==="crossover"?"badge-series":"",l=s?`<div class="conv-bridge single" style="--cc:${r}">
        <button type="button" class="conv-uni" data-u="${e.id}" style="--c:${e.color}">
          <span class="orb orb-sm">${lo(e)}</span>
          <b>${I(Cn[e.id]||Ot(e))}</b>
          <small>${I(e.earth_label||"Multiverse Hub")}</small>
        </button>
        <div class="conv-mech-pill"><strong>Internal Poly-Multiverse Web</strong><small>${I(i.mechanism||"Interdimensional Web")}</small></div>
      </div>`:`<div class="conv-bridge" style="--cc:${r}">
        <button type="button" class="conv-uni" data-u="${e.id}" style="--c:${e.color}" title="Isolate ${I(Ot(e))}">
          <span class="orb orb-sm">${lo(e)}</span>
          <span class="conv-role">Origin</span>
          <b>${I(Cn[e.id]||Ot(e))}</b>
          <small>${I(e.earth_label||"")}</small>
        </button>
        <div class="conv-arrow" aria-hidden="true">
          <span class="conv-arrow-line"></span>
          <span class="conv-arrow-ico">&#8644;</span>
          <span class="conv-arrow-lbl">${I(er[i.type]||"Convergence")}</span>
        </div>
        <button type="button" class="conv-uni" data-u="${t.id}" style="--c:${t.color}" title="Isolate ${I(Ot(t))}">
          <span class="orb orb-sm">${lo(t)}</span>
          <span class="conv-role">${n?"Collision Point":"Converges Into"}</span>
          <b>${I(Cn[t.id]||Ot(t))}</b>
          <small>${I(t.earth_label||"")}</small>
        </button>
      </div>`,c=a?`<button type="button" class="conv-event-card" data-f="${a.id}">
        ${Di(a.id,a.title,a.release_year,"conv-ev-poster","eager")}
        <span class="conv-ev-meta">
          <span class="eyebrow">Catalyst Event &middot; ${a.release_year}</span>
          <b>${I(a.title)}</b>
          <small>${I(a.production_or_distributing_studio)} &middot; Open full film dossier &rarr;</small>
        </span>
      </button>`:`<button type="button" class="conv-event-card is-doom-ev" data-open-kb="doomsday">
        ${Di("avengers-doomsday","Avengers: Doomsday",2026,"conv-ev-poster","eager")}
        <span class="conv-ev-meta">
          <span class="eyebrow">Apex Convergence Event &middot; Dec 18, 2026</span>
          <b>Avengers: Doomsday</b>
          <small>Marvel Studios &middot; Open Doomsday Briefing &amp; Watchlist &rarr;</small>
        </span>
      </button>`,h=(i.involved||[]).length?`<h4>Who Is Involved (${i.involved.length})</h4>
       <ul class="chars">${i.involved.map(g=>`<li>${wu(g.actor,g.name)}<span><b>${I(g.name)}</b>${g.actor?`<span class="actor-sub">${I(g.actor)}</span>`:""}${I(g.role||"")}</span></li>`).join("")}</ul>`:"",p=(i.artifacts||[]).length?`<h4>What Is Involved (Tech, Relics &amp; Phenomena)</h4>
       <div class="artifact-pills">${i.artifacts.map(g=>`<span>${I(g)}</span>`).join("")}</div>`:"",f=Fr.filter(g=>g.id!==i.id&&(g.source_universe===i.source_universe||g.target_universe===i.source_universe||g.source_universe===i.target_universe||g.target_universe===i.target_universe)).slice(0,5),m=f.length?`<h3>Related Convergences (${f.length})</h3>
       <div class="conv-rel-list">${f.map(g=>{let v=Cn[g.source_universe]||Ot(Qt[g.source_universe]),d=g.event_film_id==="avengers-doomsday"?"Avengers: Doomsday":Cn[g.target_universe]||Ot(Qt[g.target_universe]),u=g.type==="doomsday_convergence"?"#f0c25b":g.type==="crossover"?"#38d9ff":"#ff79d6";return`<button type="button" class="conv-rel-btn" data-conv="${g.id}" style="--cc:${u}">
           <b>${I(g.title||er[g.type])}</b>
           <small>${I(v)} &rarr; ${I(d)}</small>
         </button>`}).join("")}</div>`:"";return`<div class="dhead">
      <h2 class="ttl">Convergence Dossier</h2>
      <div class="dhead-actions">
        <button type="button" class="mobile-only" data-close-sheet>&larr; Back</button>
        <button type="button" data-close aria-label="Unfold all branches" title="Unfold all branches">&times;</button>
      </div>
    </div>
    <div class="conv-dossier" style="--cc:${r}">
      <div class="conv-badges">
        <span class="badge ${o}">${I(er[i.type]||i.type)}</span>
        <span class="badge">Confidence: ${I(i.confidence)}</span>
      </div>
      <h2 class="conv-title">${I(i.title||"Multiverse Convergence")}</h2>
      ${i.mechanism?`<p class="conv-mech-line"><strong>Mechanism:</strong> ${I(i.mechanism)}</p>`:""}
      ${l}
      <h4>What This Convergence Is About</h4>
      <p class="conv-summary">${I(i.summary||i.description)}</p>
      ${c}
      ${h}
      ${p}
      ${i.doomsday_impact?`<p class="doom"><b>Road to Avengers: Doomsday Impact</b>${I(i.doomsday_impact)}</p>`:""}
      <div class="conv-actions">
        <button type="button" data-u="${e.id}">Explore ${I(Cn[e.id]||Ot(e))}</button>
        ${s?"":`<button type="button" data-u="${t.id}">Explore ${I(Cn[t.id]||Ot(t))}</button>`}
      </div>
    </div>
    ${m}`}function xn(){po();let i=Ye("#mobile-overview-pill span");i&&(i.textContent=X.cid?"Convergence Dossier":`${li.length} Branches & Overview`);let e=Ye("#detail-body");if(X.cid&&Li[X.cid]){e.innerHTML=x_(Li[X.cid]);return}let t=Qt[X.uid];if(!t){let{essDone:d,essTotal:u,allDone:b,pct:_}=fo(),T=["c-doomsday-ff828","c-doomsday-xmen","c-tb-ff828","c-marvels-fox","c-nwh-raimi"].map(P=>Li[P]).filter(Boolean);e.innerHTML=`<div class="dhead mobile-only"><h2 class="ttl">Archive Overview</h2><button type="button" data-close-sheet>&larr; Back to 3D</button></div>
      <span class="eyebrow">Multiverse Archive &middot; Road to Doomsday</span>
      <h2>The Convergence</h2>
      <p style="margin-top:.35rem">Your interactive preparation guide for <strong>Avengers: Doomsday</strong> \u2014 mapping <strong>${ui.length} films &amp; Disney+ series</strong> across <strong>${li.length} continuities</strong>, <strong>${Fr.length} interactive convergences</strong>, <strong>${Nt?.characters?.length||185} character dossiers</strong>, 98 official key art posters, and <strong>${Nt?.meta?.counts?.actor_portraits||339} real actor portraits</strong>.</p>
      <div class="prep-card">
        <div class="prep-top"><b>Doomsday Readiness</b><span>${d}/${u} Core (${_}%)</span></div>
        <div class="pbar"><i style="width:${_}%"></i></div>
        <small style="display:block;margin-top:.32rem">${b} of ${ui.length} archive titles marked watched</small>
        <div class="prep-btns">
          <button type="button" data-open-kb="doomsday">Doomsday Watchlist</button>
          <button type="button" data-open-kb="relics">Glossary &amp; Relics</button>
        </div>
      </div>
      <div class="brief">
        <h3>Avengers: Doomsday Briefing</h3>
        <ul>
          <li><strong>Release:</strong> December 18, 2026 &middot; Directed by Anthony &amp; Joe Russo.</li>
          <li><strong>Three Universes Collide:</strong> Earth-616 (Avengers, Wakandans, New Avengers), Earth-828 (Fantastic Four), and Earth-10005 (original X-Men).</li>
          <li><strong>Central Cast:</strong> Robert Downey Jr. (Doctor Doom), Tom Hiddleston (God Loki), Chris Evans, Chris Hemsworth, Pedro Pascal, Patrick Stewart, Ian McKellen &amp; more.</li>
        </ul>
      </div>
      <h3>Key Convergence Lines <small>or click any glowing arc in 3D</small></h3>
      <div class="conv-rel-list">${T.map(P=>{let C=P.type==="doomsday_convergence"?"#f0c25b":P.type==="crossover"?"#38d9ff":"#ff79d6",A=Cn[P.source_universe]||Ot(Qt[P.source_universe]),Y=P.event_film_id==="avengers-doomsday"?"Avengers: Doomsday":Cn[P.target_universe]||Ot(Qt[P.target_universe]);return`<button type="button" class="conv-rel-btn" data-conv="${P.id}" style="--cc:${C}">
          <b>${I(P.title)}</b>
          <small>${I(A)} &rarr; ${I(Y)}</small>
        </button>`}).join("")}</div>
      <h3>Select a Branch to Isolate (${li.length})</h3>
      <ul class="uni-list">${li.map(P=>`<li><button type="button" data-u="${P.id}" style="--c:${P.color}"><i></i><span>${I(Ot(P))}</span><small>${P.films.length}</small></button></li>`).join("")}</ul>`;return}let n=Fr.filter(d=>d.source_universe===t.id||d.target_universe===t.id),s=t.films.filter(d=>ac(d)&&(!X.doom||Bn[d.id]?.dp)),r=s.length?s:t.films,a=t.films[0],o=t.films[t.films.length-1],l=[...new Set(n.map(d=>Qt[d.source_universe===t.id?d.target_universe:d.source_universe]).filter(d=>d&&d!==t))],c=yn[X.fid],h=t.id===nr?xu.map(d=>yn[d]).filter(d=>d&&r.some(u=>u.id===d.id)):r.length<=8?r:Array.from({length:8},(d,u)=>r[Math.round(u*(r.length-1)/7)]),p=new Set(h.map(d=>d.id)),f=h.length<r.length,m=X.allEv||!f||X.fid&&!p.has(X.fid)?r:h,g=t.id===nr?["Earth-616","Sacred Timeline Trunk"]:[Ot(t),t.earth_label||"Film continuity"],v=c?"":`<div class="uni-poster-fan" style="--c:${t.color}">${t.films.slice(-10).map(d=>`<button type="button" class="uni-poster-thumb" data-f="${d.id}" title="${I(d.title)}">${Di(d.id,d.title,d.release_year)}<small>${d.release_year}</small></button>`).join("")}</div>`;e.innerHTML=`<div class="dhead">
      <h2 class="ttl">${c?I(c.title):"Timeline Dossier"}</h2>
      <div class="dhead-actions">
        <button type="button" class="mobile-only" data-close-sheet>&larr; Back</button>
        <button type="button" data-close aria-label="Unfold all branches" title="Unfold all branches">&times;</button>
      </div>
    </div>
    <div style="--c:${t.color}">
      ${c?v_(c,t):`
        <div class="uhead">
          <span class="orb">${lo(t)}</span>
          <div>
            <h2>${I(g[0])}</h2>
            <p class="earth" style="color:var(--cyan)">${I(g[1])}</p>
            <p class="stat">Status: <i></i><b>${__[t.certainty]||I(t.certainty)}</b>&nbsp;&middot;&nbsp;${t.films.length} titles</p>
          </div>
        </div>
        <p class="note">${I(bu[t.id]||t.about||t.notes)}</p>
        ${t.physics_and_rules?`<div class="why-box"><b>Timeline Physics &amp; Rules</b><p>${I(t.physics_and_rules)}</p>${t.anchor_status?`<small><strong style="color:var(--gold)">Stability / Anchor:</strong> ${I(t.anchor_status)}</small>`:""}</div>`:""}
        ${t.key_locations?.length?`<div class="loc-pills" style="margin-top:.45rem">${t.key_locations.map(d=>`<span>${I(d)}</span>`).join("")}</div>`:""}
        ${t.doomsday_role?`<p class="doom"><b>Doomsday Convergence Role</b>${I(t.doomsday_role)}</p>`:""}
        ${v}
      `}
      <h3>${c?`More in ${I(Cn[t.id]||Ot(t))}`:"Timeline entries"} <small>${a.release_year}\u2013${o.release_year}</small></h3>
      <ol class="events">${m.map(d=>{let u=d.id===X.fid,b=!!Bn[d.id]?.dp;return`<li class="${b?"is-doom":""}">
          <button type="button" class="ev-btn" data-f="${d.id}" aria-current="${u}">
            <time>${d.release_year}</time>
            <span>${Ii(d.id)?'<span style="color:var(--ok)">&#10003; </span>':""}${I(d.title)}${d.medium==="series"?' <span class="badge badge-series">Series</span>':""}${b?' <em class="dm">Doomsday</em>':""}</span>
          </button>
        </li>`}).join("")}</ol>
      ${f?`<button type="button" class="more" data-allev>${X.allEv?"Show key milestones only":`Show all ${r.length} entries`}</button>`:""}
    </div>
    <h3>Documented Convergences (${n.length})</h3>
    ${n.length?n.map(d=>{let u=Qt[d.source_universe===t.id?d.target_universe:d.source_universe],b=yn[d.event_film_id];return`<div class="conv" style="border-left-color:${d.type==="doomsday_convergence"?"#f0c25b":d.type==="crossover"?"#38d9ff":"#ff79d6"}">
            <strong>${I(d.title||er[d.type]||d.type)}</strong>
            <div style="margin:.18rem 0;font-size:.8rem;color:var(--muted)">${er[d.type]||I(d.type)}${u&&u!==t?` with <button type="button" data-u="${u.id}">${I(Ot(u))}</button>`:""} at ${b?`<button type="button" data-f="${b.id}">${I(b.title)} (${b.release_year})</button>`:'<button type="button" data-open-kb="doomsday">Avengers: Doomsday (2026)</button>'}</div>
            <p style="margin:.28rem 0">${I(d.description)}</p>
            <div class="conv-card-foot">
              <small>Confidence: ${I(d.confidence)}</small>
              <button type="button" class="conv-inspect-btn" data-conv="${d.id}">Inspect Convergence &#8644;</button>
            </div>
          </div>`}).join(""):'<p class="note">No cross-universe breach documented for this branch yet.</p>'}`}function zn(){let i=Ye("#tl-list");if(!i)return;let e=ui.filter(s=>!(X.tlUni&&s.universe_id!==X.tlUni||!ac(s)||X.doom&&!Bn[s.id]?.dp||X.tlFilter==="essential"&&!co.has(s.id)||X.tlFilter==="doomsday"&&!Bn[s.id]?.dp||X.tlFilter==="series"&&s.medium!=="series"||X.tlFilter==="unwatched"&&Ii(s.id)));if(Ye("#tl-count").textContent=`${e.length} of ${ui.length} titles`,!e.length){i.innerHTML='<p class="note" style="padding:1rem 0">No timeline entries match the active filters.</p>';return}let t={1980:"1980s \xB7 Root Era",1990:"1990s \xB7 Daywalker Dawn",2e3:"2000s \xB7 Mutant, Spider & MCU Foundations",2010:"2010s \xB7 The Infinity Saga & Multiverse Seeds",2020:"2020s \xB7 Multiverse Saga & Road to Doomsday"},n=new Map;e.forEach(s=>{let r=Math.floor(s.release_year/10)*10;n.has(r)||n.set(r,[]),n.get(r).push(s)}),i.innerHTML=[...n.entries()].map(([s,r])=>`
    <h3 class="tl-era">${t[s]||`${s}s`} (${r.length})</h3>
    <div class="tl-grid">${r.map(a=>{let o=Qt[a.universe_id],l=Bn[a.id]||{},c=Ii(a.id),h=l.meta?.rotten_tomatoes_percent!=null?`<span>${l.meta.rotten_tomatoes_percent}% RT</span>`:"";return`<article class="tl-card${X.fid===a.id?" active":""}" style="--c:${o.color}">
        <span data-tl-f="${a.id}">${Di(a.id,a.title,a.release_year,"tl-poster")}</span>
        <button type="button" class="tl-main" data-tl-f="${a.id}">
          <div class="tl-top">
            <span class="tl-yr">${a.release_year}</span>
            <span>${I(Cn[o.id]||Ot(o))}</span>
            ${a.medium==="series"?'<span class="badge badge-series">Series</span>':""}
            ${l.dt?`<span class="badge badge-gold">${I(l.dt)}</span>`:""}
            ${h}
          </div>
          <span class="tl-title">${I(a.title)}</span>
          <span class="tl-snip">${I(l.s||a.notes)}</span>
        </button>
        <button type="button" class="watch-btn" data-watch="${a.id}" aria-pressed="${c}">${c?"&#10003;":"Watch"}</button>
      </article>`}).join("")}</div>
  `).join("")}var kn="doomsday",Or="",gs="All",ji="flip",_u=0,Ur=null;function b_(){Ur&&(Ur.disconnect(),Ur=null);let i=Jn("#kb-body .char-coin");if(i.length){if(typeof IntersectionObserver>"u"){i.forEach(e=>e.classList.add("in-view"));return}Ur=new IntersectionObserver(e=>{for(let t of e)t.target.classList.toggle("in-view",t.isIntersecting)},{root:Ye("#kb-pane"),rootMargin:"250px 0px"}),i.forEach(e=>Ur.observe(e))}}function M_(){let i=Ye("#kb-controls");if(!i||!Nt)return;let e=()=>{Ye("#kb-q")?.addEventListener("input",t=>{Or=t.target.value,clearTimeout(_u),_u=setTimeout(()=>mo(),80)})};if(kn==="characters"){let t=["All","Doomsday Cast",...new Set(Nt.characters.map(n=>n.faction).filter(Boolean))];i.innerHTML=`<div class="char-ctrl-top">
        <input class="kb-search" type="search" id="kb-q" value="${I(Or)}" placeholder="Search ${Nt.characters.length} character dossiers by name, alias, actor, or ability...">
        <div class="char-mode-bar" role="group" aria-label="Portrait display mode">
          <button type="button" data-char-mode="flip" aria-pressed="${ji==="flip"}">&#8644; Auto-Flip</button>
          <button type="button" data-char-mode="hero" aria-pressed="${ji==="hero"}">In-Character</button>
          <button type="button" data-char-mode="actor" aria-pressed="${ji==="actor"}">Actors</button>
        </div>
      </div>
      <div class="chip-row">${t.map(n=>`<button type="button" class="fchip${n==="Doomsday Cast"?" fchip-gold":""}" data-kb-faction="${I(n)}" aria-pressed="${gs===n}">${I(n)}</button>`).join("")}</div>`,e()}else kn==="relics"?(i.innerHTML=`<input class="kb-search" type="search" id="kb-q" value="${I(Or)}" placeholder="Filter 30 glossary terms, 18 cosmic locations, 16 relics, 20 arcs, 14 cosmic eras...">`,e()):i.innerHTML=""}function oo(i){let e=i.photo?`./${i.photo}`:tr(i.actor);return`<li class="cast-row-mini">
    ${e?`<img src="${I(e)}" alt="${I(i.actor)}" loading="lazy" onerror="this.remove()">`:`<span class="av" style="width:32px;height:32px;font-size:.66rem">${sc(i.actor)}</span>`}
    <span><b>${I(i.actor)}</b> \u2014 ${I(i.character)}${i.note?`<br><small>${I(i.note)}</small>`:""}</span>
  </li>`}function mo(){if(!Nt)return;let i=Ye("#kb-body"),e=Or.trim().toLowerCase();if(kn==="doomsday"){let t=Nt.doomsday,{essDone:n,essTotal:s,allDone:r,pct:a}=fo(),o=(Nt.watchlist_tiers||[]).map(f=>{let m=f.items.filter(v=>Ii(v)).length,g=f.items.filter(v=>!Ii(v)).reduce((v,d)=>v+(Bn[d]?.meta?.runtime_minutes||125),0);return`<section class="tier-box${f.tier==="essential"?" tier-essential":""}">
        <div class="tier-head">
          <h3 style="margin:0;color:${f.tier==="essential"?"var(--gold)":"var(--cyan)"}">${I(f.label)}</h3>
          <span class="count-pill">${m}/${f.items.length} watched${g?` \xB7 ${nc(g)} left`:" \xB7 Complete!"}</span>
        </div>
        <p class="note">${I(f.description)}</p>
        <div class="tier-items">${f.items.map(v=>{let d=yn[v];if(!d)return"";let u=Qt[d.universe_id],b=Ii(v),_=Bn[v]?.meta?.runtime_minutes;return`<div class="tier-item${b?" watched":""}">
            <button type="button" class="watch-btn" data-watch="${v}" aria-pressed="${b}" title="Toggle watched">${b?"&#10003;":"&#9675;"}</button>
            ${Di(v,d.title,d.release_year)}
            <button type="button" class="ti-open" data-jump-f="${v}">
              <b>${I(d.title)} (${d.release_year})</b>
              <small>${I(Cn[u.id]||Ot(u))}${_?` \xB7 ${nc(_)}`:""}</small>
            </button>
          </div>`}).join("")}</div>
      </section>`}).join(""),l=(Nt.doomsday_factions||[]).length?`<h3 style="margin-top:1.35rem;color:var(--cyan)">Doomsday Faction War Room (6 Converging Forces)</h3>
         <div class="faction-grid">${Nt.doomsday_factions.map(f=>`<article class="faction-card" style="--fc:${f.color}">
           <h4>${I(f.name)}</h4>
           <small style="color:var(--muted)">${I(f.universe)}</small>
           <p style="font-size:.84rem;color:var(--text)">${I(f.mission)}</p>
           <div class="faction-members">${f.members.map(m=>`<span>${I(m)}</span>`).join("")}</div>
         </article>`).join("")}</div>`:"",c=(t.crash_course||[]).length?`<h3 style="margin-top:1.35rem;color:var(--lime)">5-Minute Crash Course Before Avengers: Doomsday (${t.crash_course.length} Key Chapters)</h3>
         <div class="crash-grid">${t.crash_course.map(f=>`<article class="crash-card">
           <span class="crash-num">0${f.step}`.replace("010","10")+`</span>
           <div><b>${I(f.headline)}</b><p>${I(f.detail)}</p></div>
         </article>`).join("")}</div>`:"",h=(Nt.doomsday_questions||[]).length?`<h3 style="margin-top:1.35rem;color:var(--gold)">8 Key Doomsday Mysteries &amp; Verified Open Questions</h3>
         <div class="kb-grid">${Nt.doomsday_questions.map(f=>`<article class="kb-card card-gold">
           <span class="badge badge-gold" style="align-self:flex-start">${I(f.status)}</span>
           <h3 style="color:#fff">${I(f.q)}</h3>
           <p style="font-size:.86rem;color:var(--muted)">${I(f.answer)}</p>
         </article>`).join("")}</div>`:"",p=(Nt.comics_reading_guide||[]).length?`<h3 style="margin-top:1.35rem;color:var(--cyan)">Essential Marvel Comics Blueprints (${Nt.comics_reading_guide.length} Key Runs)</h3>
         <div class="kb-grid">${Nt.comics_reading_guide.map(f=>`<article class="kb-card">
           <h3>${I(f.title)}</h3>
           <small style="color:var(--gold)">${I(f.creators)} &middot; ${I(f.issues)}</small>
           <p style="font-size:.85rem;color:var(--muted)">${I(f.doomsday_tie)}</p>
         </article>`).join("")}</div>`:"";i.innerHTML=`<div class="brief" style="margin-top:0">
        <div class="hero-split">
          ${Di("avengers-doomsday",t.title,2026,"hero-poster","eager")}
          <div>
            <span class="eyebrow">Phase 6 Multiverse Convergence &middot; Releases ${I(t.release_date_us)}</span>
            <h2 style="color:var(--gold);margin:.2rem 0 .35rem">${I(t.title)}</h2>
            <p>${I(t.premise_confirmed)}</p>
            <div class="prep-card" style="margin:.75rem 0 0">
              <div class="prep-top"><b>Your Road to Doomsday Readiness</b><span>${n}/${s} Core (${a}%) &middot; ${r}/${ui.length} Total</span></div>
              <div class="pbar"><i style="width:${a}%"></i></div>
            </div>
          </div>
        </div>
      </div>
      ${c}
      ${o}
      ${l}
      ${h}
      <h3 style="margin-top:1.35rem;color:var(--gold)">Verified Production &amp; Cast Dossier</h3>
      <div class="kb-grid">
        <article class="kb-card card-gold"><h3>Release &amp; Crew</h3><dl>
          <dt>US Release</dt><dd>${I(t.release_date_us)}</dd>
          <dt>Phase</dt><dd>Phase ${I(t.phase)} (${I(t.mcu_position)})</dd>
          <dt>Directors</dt><dd>${t.directors.map(I).join(", ")}</dd>
          <dt>Writers</dt><dd>${t.writers.map(I).join(", ")}</dd>
          <dt>Composer</dt><dd>${I(t.composer)}</dd>
          <dt>Runtime</dt><dd>~${I(t.runtime_minutes_approx)} min</dd>
          <dt>Follow-Up</dt><dd>${I(t.follow_up)}</dd>
        </dl></article>
        <article class="kb-card"><h3>Endgame &amp; Comics Link</h3><p>${I(t.how_it_relates_to_endgame)}</p><h4>Inspirations</h4><p>${I(t.inspirations)}</p><h4>Confirmed Elements</h4><ul>${t.characters_and_elements_set_to_appear.map(f=>`<li>${I(f)}</li>`).join("")}</ul></article>
        <article class="kb-card"><h3>Confirmed Cast (${t.confirmed_cast.length})</h3><ul class="cast-avatar-list">${t.confirmed_cast.map(oo).join("")}</ul></article>
        <article class="kb-card"><h3>Additional &amp; Reported Cast</h3><h4>Reprising</h4><ul class="cast-avatar-list">${t.additional_reprising.map(oo).join("")}</ul><h4>Expected</h4><ul class="cast-avatar-list">${t.expected_to_return.map(oo).join("")}</ul><h4>Reported (Unconfirmed)</h4><ul class="cast-avatar-list">${t.reported_not_confirmed.map(oo).join("")}</ul></article>
        <article class="kb-card"><h3>Production &amp; Marketing</h3><dl><dt>Filming</dt><dd>${I(t.production.filming)}</dd><dt>Locations</dt><dd>${t.production.locations.map(I).join(", ")}</dd></dl><h4>Marketing</h4><ul>${t.marketing.map(f=>`<li>${I(f)}</li>`).join("")}</ul><h4>Tracking</h4><ul>${t.release_and_tracking.map(f=>`<li>${I(f)}</li>`).join("")}</ul></article>
      </div>
      ${p}
      <p class="note" style="margin-top:1rem">${I(t.verification)} &middot; <a class="sources-link" href="./sources.html">Inspect all 42 sources &amp; ${Nt?.meta?.counts?.actor_portraits||339} actor credits &rarr;</a></p>`}else if(kn==="characters"){let t=e.replace(/['’]/g,""),n=t.split(/\s+/).filter(Boolean),s=Nt.characters.filter(a=>{if(gs==="Doomsday Cast"&&!a.in_doomsday)return!1;if(gs!=="All"&&gs!=="Doomsday Cast"&&a.faction!==gs)return!1;if(!n.length)return!0;let o=`${a.name} ${a.aliases.join(" ")} ${a.faction||""} ${a.first_appearance||""} ${a.home_universe||""} ${a.role} ${a.abilities} ${a.status} ${a.doomsday||""} ${a.key_gear||""} ${(a.arc||[]).join(" ")} ${(a.relationships||[]).map(l=>`${l.with} ${l.kind} ${l.effect}`).join(" ")} ${(a.actors||[]).map(l=>`${l.actor} ${(l.films||[]).join(" ")}`).join(" ")}`.toLowerCase().replace(/['’]/g,"");return n.every(l=>o.includes(l))});if(n.length){let a=o=>{let l=`${o.name} ${o.aliases.join(" ")}`.toLowerCase().replace(/['’]/g,""),c=(o.actors||[]).map(h=>h.actor).join(" ").toLowerCase().replace(/['’]/g,"");return o.name.toLowerCase().replace(/['’]/g,"")===t?200:l.includes(t)?140:n.every(h=>l.includes(h))?110:n.some(h=>l.includes(h))?70:n.every(h=>c.includes(h))?50:10};s.sort((o,l)=>a(l)-a(o))}let r=a=>a?.length?a.length===1?a[0]:a.length===2?`${a[0]}, ${a[1]}`:`${a[0]} \u2013 ${a[a.length-1]}`:"";i.dataset.charView=ji,i.innerHTML=`<p class="note" style="margin-bottom:.75rem">Showing <strong>${s.length}</strong> of ${Nt.characters.length} character dossiers &middot; Tap any portrait coin to flip between <strong>In-Character</strong> &amp; <strong>Actor</strong> (multi-actor roles cycle through every actor).</p>
      <div class="kb-grid">${s.map((a,o)=>{let l=(a.actors||[]).map(d=>({name:d.actor,src:d.photo?`./${d.photo}`:tr(d.actor),films:d.films||[]})).filter(d=>d.src),c=l[0]?.src||(a.photo?`./${a.photo}`:tr(a.actors?.[0]?.actor)),h=a.char_photo?`./${a.char_photo}`:"",p=a.in_doomsday?" gold":"",f=l.length>1?` data-actor-gallery="${I(JSON.stringify(l.map(d=>({n:d.name,s:d.src}))))}" data-actor-idx="0"`:"",m=l.length>1?l.map(d=>d.name).join(" / "):a.actors?.[0]?.actor||"Actor",g="";if(h&&c){let d=-(o%9*.85);g=`<button type="button" class="char-coin${p}" data-char-flip${f} title="Click to cycle: ${I(a.name)} (in-character) &harr; ${I(m)}" aria-label="Flip portrait between ${I(a.name)} and ${I(m)}">
            <span class="char-coin-inner" style="--flip-delay:${d.toFixed(2)}s">
              <img class="char-coin-face char-coin-hero" src="${I(h)}" alt="${I(a.name)} in character" loading="lazy" decoding="async">
              <img class="char-coin-face char-coin-actor" src="${I(c)}" alt="${I(l[0]?.name||a.actors?.[0]?.actor||a.name)}" loading="lazy" decoding="async">
            </span>
            <span class="char-coin-cue" aria-hidden="true">${l.length>1?`${l.length+1}`:"&#8644;"}</span>
          </button>`}else h?g=`<img class="char-av hero-crop${p}" src="${I(h)}" alt="${I(a.name)}" loading="lazy" onerror="this.remove()">`:c?g=`<img class="char-av${p}" src="${I(c)}" alt="${I(a.actors?.[0]?.actor||a.name)}" loading="lazy" onerror="this.remove()">`:g=`<span class="av" style="width:3.85rem;height:3.85rem">${sc(a.name)}</span>`;let v=a.actors?.length?a.actors.length>1?`<dt>Portrayed by</dt><dd><div class="actor-chips">${a.actors.map(d=>{let u=d.photo?`./${d.photo}`:tr(d.actor),b=r(d.films),_=`${u?`<img src="${I(u)}" alt="" loading="lazy">`:""}<span class="actor-chip-txt"><b>${I(d.actor)}</b>${b?`<small>${I(b)}</small>`:""}</span>`;return u&&h?`<button type="button" class="actor-chip" data-actor-pick="${I(u)}" data-actor-name="${I(d.actor)}" title="Show ${I(d.actor)} on portrait">${_}</button>`:`<span class="actor-chip is-static">${_}</span>`}).join("")}</div></dd>`:`<dt>Portrayed by</dt><dd>${I(a.actors[0].actor)}</dd>`:"";return`<article class="kb-card${a.id==="doctor-doom"||a.in_doomsday?" card-gold":""}" id="character-${I(a.id)}">
          <div class="char-head">
            ${g}
            <div style="min-width:0;flex:1">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:.35rem">
                <h3>${I(a.name)}</h3>
                ${a.in_doomsday?'<span class="badge badge-gold">Doomsday</span>':`<span class="badge">${I(a.faction||"Archive")}</span>`}
              </div>
              ${a.aliases.length?`<p class="earth">${a.aliases.map(I).join(" &middot; ")}</p>`:""}
            </div>
          </div>
          <dl>
            <dt>First seen</dt><dd>${I(a.first_appearance)}</dd>
            ${a.home_universe?`<dt>Home reality</dt><dd>${I(a.home_universe)}</dd>`:""}
            ${a.power_tier?`<dt>Power tier</dt><dd>${I(a.power_tier)}</dd>`:""}
            ${v}
            <dt>Status</dt><dd>${I(a.status)}</dd>
          </dl>
          <p style="font-size:.87rem">${I(a.role)}</p>
          <p style="font-size:.83rem;color:var(--muted)"><strong style="color:var(--text)">Abilities:</strong> ${I(a.abilities)}</p>
          <h4>Key Arc</h4><ul>${a.arc.map(d=>`<li>${I(d)}</li>`).join("")}</ul>
          ${a.relationships?.length?`<h4>Relationships</h4><ul>${a.relationships.map(d=>`<li><b>${I(d.with)}</b> (${I(d.kind)}) \u2014 ${I(d.effect)}</li>`).join("")}</ul>`:""}
          <p class="doom"><b>Doomsday &amp; Multiverse Status</b>${I(a.doomsday)}</p>
        </article>`}).join("")||'<p class="note">No character dossiers match that search.</p>'}</div>`}else if(kn==="universes")i.innerHTML=`<p class="note" style="margin-bottom:.85rem">All <strong>${li.length}</strong> distinct continuities converging toward <strong>Avengers: Doomsday</strong>.</p>
      <div class="kb-grid">${li.map(t=>{let n=`${t.films[0].release_year}\u2013${t.films[t.films.length-1].release_year}`,s=ys.connections.filter(a=>a.source_universe===t.id||a.target_universe===t.id).length,r=t.films.slice(-4).map(a=>`<img src="${I(uo(a.id)||rc(a.title,a.release_year))}" alt="${I(a.title)}" loading="lazy" style="width:42px;height:62px;object-fit:cover;border-radius:5px;border:1px solid ${t.color}">`).join("");return`<article class="kb-card" style="border-top:3px solid ${t.color}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem">
            <h3 style="color:${t.color}">${I(Ot(t))}</h3>
            <span class="badge">${t.films.length} ${t.films.length===1?"title":"titles"}</span>
          </div>
          <p class="earth">${I(t.earth_label||"Film continuity")} &middot; ${n}</p>
          <div style="display:flex;gap:.35rem;margin:.25rem 0">${r}</div>
          <p style="font-size:.86rem">${I(bu[t.id]||t.about||t.notes)}</p>
          ${t.physics_and_rules?`<p style="font-size:.8rem;color:var(--muted)"><strong style="color:var(--cyan)">Physics &amp; Rules:</strong> ${I(t.physics_and_rules)}</p>`:""}
          ${t.anchor_status?`<p style="font-size:.79rem;color:var(--muted)"><strong style="color:var(--gold)">Stability:</strong> ${I(t.anchor_status)}</p>`:""}
          ${t.doomsday_role?`<p class="doom" style="margin-top:.35rem"><b>Doomsday Status</b>${I(t.doomsday_role)}</p>`:""}
          <div style="margin-top:auto;padding-top:.55rem;display:flex;justify-content:space-between;align-items:center;gap:.5rem">
            <small>${s} documented ${s===1?"crossover":"crossovers"}</small>
            <button type="button" data-jump-u="${t.id}" style="min-height:2.1rem;padding:0 .75rem;font:700 .78rem var(--hd);text-transform:uppercase">Isolate Branch &rarr;</button>
          </div>
        </article>`}).join("")}</div>`;else{let t=(Nt.glossary||[]).filter(l=>!e||`${l.term} ${l.first} ${l.definition}`.toLowerCase().includes(e)),n=(Nt.locations||[]).filter(l=>!e||`${l.name} ${l.universe} ${l.first} ${l.summary}`.toLowerCase().includes(e)),s=(Nt.cosmic_eras||[]).filter(l=>!e||`${l.era} ${l.years} ${l.title} ${l.summary}`.toLowerCase().includes(e)),r=(Nt.multiverse_relics||[]).filter(l=>!e||`${l.relic} ${l.origin} ${l.note} ${l.appearances.join(" ")}`.toLowerCase().includes(e)),a=Nt.infinity_stones.filter(l=>!e||`${l.stone} ${l.note} ${l.films.join(" ")}`.toLowerCase().includes(e)),o=Nt.story_threads.filter(l=>!e||`${l.thread} ${l.effect} ${l.path.join(" ")}`.toLowerCase().includes(e));i.innerHTML=`
      ${t.length?`<h3 style="margin-top:0;color:var(--gold)">Multiverse Glossary \u2014 Essential Doomsday Terminology (${t.length})</h3>
        <div class="glossary-grid">${t.map(l=>`<article class="glossary-card"><b>${I(l.term)}</b><small>First seen: ${I(l.first)}</small><p>${I(l.definition)}</p></article>`).join("")}</div>`:""}
      ${n.length?`<h3 style="color:var(--cyan)">Cosmic Locations &amp; Realms Index (${n.length})</h3>
        <div class="kb-grid">${n.map(l=>`<article class="kb-card"><h3>${I(l.name)}</h3><small style="color:var(--gold)">${I(l.universe)} &middot; ${I(l.first)}</small><p style="font-size:.85rem;color:var(--muted)">${I(l.summary)}</p></article>`).join("")}</div>`:""}
      ${r.length?`<h3 style="color:var(--lime)">Multiverse Relics &amp; Temporal Machinery (${r.length})</h3>
        <div class="kb-grid">${r.map(l=>`<article class="kb-card card-relic"><h3>${I(l.relic)}</h3><small style="color:var(--gold)">Origin: ${I(l.origin)}</small><p style="font-size:.87rem">${I(l.note)}</p><h4>Key Appearances</h4><ul>${l.appearances.map(c=>`<li>${I(c)}</li>`).join("")}</ul></article>`).join("")}</div>`:""}
      ${o.length?`<h3 style="color:var(--gold)">Major Saga &amp; Doomsday Story Threads (${o.length})</h3>
        <div class="kb-grid">${o.map(l=>`<article class="kb-card card-gold" id="thread-${I(l.thread)}"><h3>${I(l.thread)}</h3><ol>${l.path.map(c=>`<li>${I(c)}</li>`).join("")}</ol><p style="font-size:.86rem"><strong>Impact:</strong> ${I(l.effect)}</p></article>`).join("")}</div>`:""}
      ${s.length?`<h3 style="color:var(--cyan)">Multiverse Chronology: Dawn of Creation to Secret Wars (${s.length} Cosmic Eras)</h3>
        <div class="era-grid">${s.map((l,c)=>`<article class="era-card"><span class="era-tag">${I(l.years)}</span><h4>${c+1}. ${I(l.title)}</h4><small>${I(l.era)}</small><p>${I(l.summary)}</p></article>`).join("")}</div>`:""}
      ${a.length?`<h3>The Six Infinity Stones</h3>
        <div class="kb-grid">${a.map(l=>`<article class="kb-card"><h3>${I(l.stone)}</h3><h4>Films</h4><ul>${l.films.map(c=>`<li>${I(c)}</li>`).join("")}</ul><p style="font-size:.86rem">${I(l.note)}</p></article>`).join("")}</div>`:""}
      ${!t.length&&!n.length&&!s.length&&!r.length&&!a.length&&!o.length?'<p class="note">No glossary terms, locations, eras, relics, stones, or story threads match that filter.</p>':""}`}b_(),oc()}var vu=0,Cu=0;function S_(){let i=Ye("#kb-body");if(!i||document.body.dataset.view!=="knowledge")return;let e=i.clientWidth;if(!e)return;Cu=e;let t=i.querySelectorAll(".kb-grid, .faction-grid, .glossary-grid, .crash-grid, .era-grid");for(let n of t){let s=[...n.children];n.classList.remove("is-masonry");for(let c of s)c.style.gridRowEnd="";if(s.length<2)continue;let r=getComputedStyle(n);if(r.gridTemplateColumns.split(" ").filter(Boolean).length<=1)continue;let o=Math.round(parseFloat(r.columnGap)||13),l=s.map(c=>Math.ceil(c.getBoundingClientRect().height));n.classList.add("is-masonry");for(let c=0;c<s.length;c++)s[c].style.gridRowEnd=`span ${l[c]+o+2}`}}function oc(){cancelAnimationFrame(vu),vu=requestAnimationFrame(()=>S_())}if(typeof ResizeObserver<"u"){let i=Ye("#kb-body");i&&new ResizeObserver(e=>{let t=e[0]?.contentRect?.width||0;t>0&&Math.abs(t-Cu)>=2&&oc()}).observe(i)}document.fonts?.ready?.then(()=>oc());var Ru=["doomsday","characters","universes","relics"];function go(i=kn,e=!1){if(!Nt)return;Ru.includes(i)||(i="doomsday");let t=i!==kn;kn=i,(t||e)&&(Or="",gs="All"),Jn("[data-kb-tab]").forEach(n=>n.setAttribute("aria-selected",String(n.dataset.kbTab===i))),M_(),mo()}function Rn(){let i={set:X.set==="all",conv:X.conv,twig:X.twig,doom:X.doom};Jn("#stage-hud [data-hud]").forEach(e=>{let t=e.dataset.hud;t in i&&e.setAttribute("aria-pressed",String(i[t]))}),Ye("#f-set").value=X.set,Ye("#f-era").value=X.era,Ye("#f-med").value=X.med,Ye("#f-uni").value=document.body.dataset.view==="timeline"?X.tlUni||"":X.uid||"",Ye("#t-conv").checked=X.conv,Ye("#t-twig").checked=X.twig,Ye("#t-doom").checked=X.doom}function w_(){return{uid:X.uid,fid:X.fid,cid:X.cid,branchExpanded:X.branchExpanded,branchScrollLeft:X.branchScrollLeft,view:document.body.dataset.view,set:X.set,era:X.era,med:X.med,year:X.year,conv:X.conv,twig:X.twig,doom:X.doom,allEv:X.allEv,tlFilter:X.tlFilter,tlUni:X.tlUni,kbTab:kn}}function Br(){let i=ho()&&document.body.classList.contains("mobile-detail-open");Ye("#back").disabled=Nr.length===0&&!i}function zr(){Nr.push(w_()),Nr.length>50&&Nr.shift(),Br()}function un(i,e=null,t=!0,n=!0,s=null,r=!1){let a=i&&X.set==="core"&&!hi.includes(i)?"all":X.set,o=a!==X.set,l=i!==X.uid||e!==X.fid||X.cid!==null||a!==X.set||s&&s!==document.body.dataset.view;n&&l&&zr(),i!==X.uid&&(X.branchScrollLeft=0,X.allEv=!1),i||(X.branchExpanded=!1),X.set=a,X.uid=i,X.fid=e,X.cid=null,s&&_i(s,!1,!1),Rn(),o&&yt?.rebuild(),xn(),document.body.dataset.view==="timeline"&&zn(),yt&&(yt.sync(),document.body.dataset.view==="3d"&&(i?yt.focus(e?yn[e]:null,Qt[i],t):yt.overview(!1)));let c=document.body.dataset.view;ho()&&(c==="3d"||c==="timeline")&&(r||e)?ci(!0):i||ci(!1),Ye("#live").textContent=i?`${Ot(Qt[i])}${e?", "+yn[e].title:""} isolated`:"All multiverse branches unfolded"}function _o(i,e=!0,t=!0,n=null,s=!0){let r=Li[i];if(!r)return;let o=!hi.includes(r.source_universe)||!hi.includes(r.target_universe)?"all":X.set,l=o!==X.set,c=X.cid!==i||X.uid!==null||o!==X.set||n&&n!==document.body.dataset.view;t&&c&&zr(),X.set=o,X.conv=!0,X.uid=null,X.fid=null,X.cid=i,X.branchExpanded=!1,n&&_i(n,!1,!1),Rn(),l&&yt?.rebuild(),xn(),Ye("#detail")?.scrollTo({top:0}),yt&&(yt.sync(),document.body.dataset.view==="3d"&&yt.focusConvergence(r,e)),ho()&&s&&ci(!0);let h=Ot(Qt[r.source_universe]),p=Ot(Qt[r.target_universe]);Ye("#live").textContent=`Convergence selected: ${r.title||er[r.type]}, ${h} converging with ${p}`}var ic="3d";function _i(i,e=!0,t=!0,n=!1){i==="search"&&(i="ai"),i==="3d"&&!yt&&(i="timeline");let s=document.body.dataset.view;s&&s!=="ai"&&(ic=s),i!=="ai"&&(ic=i),e&&s!==i&&zr(),xs(!1),ci(!1),document.body.dataset.view=i,Jn("#side nav button").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.view===i)));let a=Ye("#ai-fab");a&&a.setAttribute("aria-pressed",String(i==="ai")),i==="3d"&&(yt?.resize(),yt?.sync()),i==="timeline"&&zn(),i==="ai"&&Su?.onShow(t),i==="knowledge"&&!n&&go(kn)}function E_(){document.body.dataset.view==="ai"?_i(ic||(yt?"3d":"timeline")):_i("ai")}function _s(i,e=null){zr(),_i("knowledge",!1,!1,!0),go(i,!0),e&&requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.querySelector(e)?.scrollIntoView({behavior:"smooth",block:"center"})})})}function T_(i){if(!i)return;let e=X.set!==i.set;Object.assign(X,{set:i.set,era:i.era,med:i.med||"all",year:i.year,conv:i.conv,twig:i.twig,doom:i.doom,allEv:i.allEv,branchExpanded:!!i.branchExpanded,branchScrollLeft:i.branchScrollLeft||0,tlFilter:i.tlFilter||"all",tlUni:i.tlUni||""}),kn=Ru.includes(i.kbTab)?i.kbTab:"doomsday",Rn(),_i(i.view,!1,!1),e&&yt?.rebuild(),vs(X.year),i.cid&&Li[i.cid]?_o(i.cid,!1,!1,null,!1):un(i.uid,i.fid,!1,!1),X.allEv=i.allEv,xn(),i.view==="timeline"&&zn(),i.view==="knowledge"&&go(kn),Br()}Ye("#mobile-filter-btn").onclick=()=>xs(!0);Ye("#close-filters").onclick=()=>xs(!1);Ye("#drawer-backdrop").onclick=()=>xs(!1);Ye("#mobile-overview-pill").onclick=()=>{xn(),ci(!0)};Ye("#f-uni").innerHTML=`<option value="">All ${li.length} Universes</option>`+li.map(i=>`<option value="${i.id}">${I(Ot(i))} (${i.films.length})</option>`).join("");Ye("#f-uni").onchange=i=>{let e=i.target.value||null;if(xs(!1),document.body.dataset.view==="timeline"){X.tlUni=e||"",zn(),e?un(e,null,!1,!0):Rn();return}X.tlUni=e||"",un(e,null,!0,!0)};Ye("#f-set").onchange=i=>{if(X.set=i.target.value,X.uid&&X.set==="core"&&!hi.includes(X.uid)&&(X.uid=X.fid=null,X.branchExpanded=!1),X.cid&&X.set==="core"){let e=Li[X.cid];(!e||!hi.includes(e.source_universe)||!hi.includes(e.target_universe))&&(X.cid=null)}Rn(),xn(),yt?.rebuild()};Ye("#f-era").onchange=i=>{X.era=i.target.value,X.branchScrollLeft=0,xn(),zn(),yt?.sync()};Ye("#f-med").onchange=i=>{X.med=i.target.value,X.branchScrollLeft=0,xn(),zn(),yt?.sync()};Ye("#t-conv").onchange=i=>{X.conv=i.target.checked,!X.conv&&X.cid&&(X.cid=null,xn(),yt?.overview(!1)),Rn(),yt?.sync()};Ye("#t-twig").onchange=i=>{X.twig=i.target.checked,Rn(),yt?.sync()};Ye("#t-doom").onchange=i=>{X.doom=i.target.checked,Rn(),xn(),zn(),yt?.sync()};Ye("#stage-hud").addEventListener("click",i=>{let e=i.target.closest("[data-hud]");if(!e)return;let t=e.dataset.hud;if(t==="set"){if(X.set=X.set==="all"?"core":"all",X.uid&&X.set==="core"&&!hi.includes(X.uid)&&(X.uid=X.fid=null,X.branchExpanded=!1),X.cid&&X.set==="core"){let n=Li[X.cid];(!n||!hi.includes(n.source_universe)||!hi.includes(n.target_universe))&&(X.cid=null)}Rn(),xn(),yt?.rebuild()}else t==="conv"?(X.conv=!X.conv,!X.conv&&X.cid&&(X.cid=null,xn(),yt?.overview(!1)),Rn(),yt?.sync()):t==="twig"?(X.twig=!X.twig,Rn(),yt?.sync()):t==="doom"?(X.doom=!X.doom,Rn(),xn(),zn(),yt?.sync()):t==="recenter"&&(X.branchExpanded=!1,un(null,null,!0,!0),yt?.resetCamera())});Ye("#reset").onclick=()=>{zr(),xs(!1),Object.assign(X,{uid:null,fid:null,cid:null,branchExpanded:!1,branchScrollLeft:0,era:"all",med:"all",set:"core",conv:!0,twig:!0,doom:!1,allEv:!1,tlFilter:"all",tlUni:""}),Rn(),_i("3d",!1,!1),yt?.rebuild(),vs(oi),zn(),un(null,null,!1,!1),yt?.resetCamera()};Ye("#back").onclick=()=>{if(ho()&&document.body.classList.contains("mobile-detail-open")){ci(!1);return}let i=Nr.pop();i&&T_(i)};Ye("#home").onclick=i=>{i.preventDefault(),X.branchExpanded=!1,un(null,null,!0,!0,"3d"),yt?.resetCamera()};Ye("#quick-doom").onclick=()=>_s("doomsday");Ye("#footer-doom").onclick=()=>_s("doomsday");Jn("#side nav button").forEach(i=>{i.onclick=()=>_i(i.dataset.view)});Ye("#tl-chips").addEventListener("click",i=>{let e=i.target.closest("[data-tl-filter]");e&&(X.tlFilter=e.dataset.tlFilter,Jn("#tl-chips .fchip").forEach(t=>t.setAttribute("aria-pressed",String(t===e))),zn())});document.addEventListener("click",i=>{let e=i.target.closest("[data-watch]");if(e)return i.stopPropagation(),Tu(e.dataset.watch);if(i.target.closest("[data-close-sheet]")){ci(!1);return}if(i.target.closest("[data-open-mobile-sheet]")){xn(),ci(!0);return}if(i.target.closest("[data-branch-home]")||i.target.closest("[data-close]"))return ci(!1),X.branchExpanded=!1,un(null);if(i.target.closest("[data-branch-expand]")){X.branchExpanded=!X.branchExpanded,po(),X.branchExpanded||yt?.resize();return}let t=i.target.closest("[data-branch-scroll]");if(t){(Ye("#branch-view .dock-viewport")||Ye("#branch-view .movie-tree-viewport"))?.scrollBy({left:+t.dataset.branchScroll,behavior:"smooth"});return}if(i.target.closest("[data-allev]"))return X.allEv=!X.allEv,xn();let n=i.target.closest("[data-open-kb]");if(n)return _s(n.dataset.openKb);let s=i.target.closest("[data-kb-tab]");if(s)return go(s.dataset.kbTab);let r=i.target.closest("[data-char-mode]");if(r){ji=r.dataset.charMode,Jn("[data-char-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b===r)));let u=Ye("#kb-body");u&&(u.dataset.charView=ji,Jn(".char-coin.is-pinned",u).forEach(b=>b.classList.remove("is-pinned","show-actor")),Jn(".actor-chip.is-active",u).forEach(b=>b.classList.remove("is-active")));return}let a=i.target.closest("[data-actor-pick]");if(a){let u=a.closest(".kb-card"),b=u?.querySelector(".char-coin"),_=b?.querySelector(".char-coin-actor");if(b&&_){if(_.src=a.dataset.actorPick,_.alt=a.dataset.actorName||"",b.dataset.actorGallery)try{let P=JSON.parse(b.dataset.actorGallery).findIndex(C=>C.s===a.dataset.actorPick);P>=0&&(b.dataset.actorIdx=String(P))}catch{}b.classList.add("is-pinned","show-actor"),Jn(".actor-chip",u).forEach(T=>T.classList.toggle("is-active",T===a))}return}let o=i.target.closest("[data-char-flip]");if(o){let u=o.closest(".kb-card"),b=o.querySelector(".char-coin-actor"),_=null;if(o.dataset.actorGallery)try{_=JSON.parse(o.dataset.actorGallery)}catch{_=null}if(_&&_.length>1&&b){let T=o.classList.contains("is-pinned")?o.classList.contains("show-actor"):ji==="actor",P=+(o.dataset.actorIdx||0);T?P+1<_.length?(P+=1,b.src=_[P].s,b.alt=_[P].n,o.dataset.actorIdx=String(P),o.classList.add("is-pinned","show-actor")):(o.dataset.actorIdx="0",o.classList.add("is-pinned"),o.classList.remove("show-actor")):(P=0,b.src=_[0].s,b.alt=_[0].n,o.dataset.actorIdx="0",o.classList.add("is-pinned","show-actor"));let C=o.classList.contains("show-actor")?_[P].s:"";Jn(".actor-chip",u).forEach(A=>A.classList.toggle("is-active",!!(C&&A.dataset.actorPick===C)))}else o.classList.contains("is-pinned")?o.classList.toggle("show-actor"):(o.classList.add("is-pinned"),ji!=="actor"&&o.classList.add("show-actor"));return}let l=i.target.closest("[data-kb-faction]");if(l)return gs=l.dataset.kbFaction,Jn("[data-kb-faction]").forEach(u=>u.setAttribute("aria-pressed",String(u===l))),mo();let c=i.target.closest("[data-kb-character]");if(c)return _s("characters",`#character-${CSS.escape(c.dataset.kbCharacter)}`);let h=i.target.closest("[data-kb-thread]");if(h)return _s("relics",`#thread-${CSS.escape(h.dataset.kbThread)}`);let p=i.target.closest("[data-dock-f]");if(p){let u=yn[p.dataset.dockF];u&&(X.branchExpanded=!1,un(u.universe_id,u.id,!0,!0,null,!0));return}let f=i.target.closest("[data-conv]");if(f)return _o(f.dataset.conv,!0,!0,"3d",!0);let m=i.target.closest("[data-jump-f]");if(m){let u=yn[m.dataset.jumpF];u&&(X.branchExpanded=!1,un(u.universe_id,u.id,!0,!0,"3d",!0));return}let g=i.target.closest("[data-jump-u]");if(g)return X.branchExpanded=!1,un(g.dataset.jumpU,null,!0,!0,"3d",!1);let v=i.target.closest("[data-tl-f]");if(v){let u=yn[v.dataset.tlF];u&&un(u.universe_id,u.id,!1,!0,null,!0);return}let d=i.target.closest("[data-u],[data-f]");if(d)if(d.dataset.f){let u=yn[d.dataset.f];u&&un(u.universe_id,u.id,!0,!0,null,!0)}else ci(!1),un(d.dataset.u,null,!0,!0,"3d",!1)});function Pu(){let i=Ye("#footer-doom"),e=Ye("#doom-badge-title"),t=Ye("#doom-badge-sub");if(!i||!e||!t)return;let n=new Date,s=new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime(),r=new Date(2026,11,18).getTime(),a=new Date(2027,11,17).getTime(),o=864e5,l=Math.round((r-s)/o),c=Math.round((a-s)/o);i.classList.remove("is-live"),l>1?(e.textContent="Avengers: Doomsday",t.innerHTML=`Dec 18, 2026 &middot; <span id="days">${l} days left</span>`,i.title=`Open Avengers: Doomsday briefing (${l} days until Dec 18, 2026)`):l===1?(i.classList.add("is-live"),e.textContent="Avengers: Doomsday",t.innerHTML='Dec 18, 2026 &middot; <span id="days">Tomorrow!</span>',i.title="Avengers: Doomsday opens tomorrow (Dec 18, 2026) \u2014 Open final prep briefing"):l===0?(i.classList.add("is-live"),e.textContent="Avengers: Doomsday",t.innerHTML='<span id="days">Out Today &middot; In Cinemas Now</span>',i.title="Avengers: Doomsday opens today! Open briefing & watchlist"):l>=-90?(i.classList.add("is-live"),e.textContent="Avengers: Doomsday",t.innerHTML='<span id="days">In Cinemas Now</span> &middot; Dec 18, 2026',i.title=`Avengers: Doomsday is now in cinemas! Next chapter: Avengers: Secret Wars in ${c} days (Dec 17, 2027)`):c>1?(e.textContent="Avengers: Secret Wars",t.innerHTML=`Dec 17, 2027 &middot; <span id="days">${c} days left</span>`,i.title=`Avengers: Doomsday released Dec 18, 2026 \u2014 ${c} days until Avengers: Secret Wars`):c===1?(i.classList.add("is-live"),e.textContent="Avengers: Secret Wars",t.innerHTML='Dec 17, 2027 &middot; <span id="days">Tomorrow!</span>',i.title="Avengers: Secret Wars opens tomorrow (Dec 17, 2027)"):c>=-90?(i.classList.add("is-live"),e.textContent="Avengers: Secret Wars",t.innerHTML='<span id="days">In Cinemas Now</span> &middot; Dec 17, 2027',i.title="Avengers: Secret Wars is now in cinemas! Open Multiverse Saga dossier"):(e.textContent="The Convergence",t.innerHTML='<span id="days">Multiverse Saga Archive</span>',i.title="Open the complete Avengers: Doomsday & Multiverse Saga briefing")}Pu();setInterval(Pu,6e4);var kr=Ye("#taxis"),ir=kr.querySelector(".track"),yu=kr.querySelector(".thumb");[1990,2e3,2010,2020].forEach(i=>ir.insertAdjacentHTML("beforeend",`<b style="bottom:${(i-Pi)/(oi-Pi)*100}%">${i}</b>`));function vs(i){X.year=Math.max(Pi,Math.min(oi,Math.round(i))),yu.style.bottom=(X.year-Pi)/(oi-Pi)*100+"%",yu.dataset.y=X.year>=oi?"All":X.year,kr.setAttribute("aria-valuenow",X.year),kr.setAttribute("aria-valuetext",X.year>=oi?"All years":"Up to "+X.year),yt?.sync(),document.body.dataset.view==="timeline"&&zn(),X.uid&&po()}var Lu=i=>{let e=ir.getBoundingClientRect();vs(Pi+(1-(i.clientY-e.top)/e.height)*(oi-Pi))};ir.addEventListener("pointerdown",i=>{ir.setPointerCapture(i.pointerId),Lu(i)});ir.addEventListener("pointermove",i=>{ir.hasPointerCapture(i.pointerId)&&Lu(i)});kr.addEventListener("keydown",i=>{let e={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:5,PageDown:-5}[i.key];e?(vs(X.year+e),i.preventDefault()):i.key==="Home"?vs(Pi):i.key==="End"&&vs(oi)});Ye("#kb-body")?.addEventListener("animationiteration",i=>{if(i.animationName!=="charCoinActor")return;let e=i.target?.closest?.(".char-coin[data-actor-gallery]");if(!(!e||e.classList.contains("is-pinned")))try{let t=JSON.parse(e.dataset.actorGallery);if(!t||t.length<2)return;let n=(+(e.dataset.actorIdx||0)+1)%t.length;e.dataset.actorIdx=String(n);let s=e.querySelector(".char-coin-actor");s&&(s.src=t[n].s,s.alt=t[n].n)}catch{}});document.addEventListener("keydown",i=>{if(i.key!=="Escape")return;let e=Ye("#welcome-notice");if(!(e&&!e.hidden)){if(document.body.classList.contains("filters-open")){xs(!1);return}if(document.body.classList.contains("mobile-detail-open")){ci(!1);return}if(X.branchExpanded){X.branchExpanded=!1,po(),yt?.resize();return}}});yt=fu({$:Ye,esc:I,reduced:f_,state:X,unis:li,byId:Qt,filmById:yn,R:Bn,CORE:hi,SHORT:Cn,uname:Ot,X0:Pi,X1:oi,DOOM_X:m_,MCU:nr,MCU_KEY:xu,connections:ys.connections,doomsdayConvergences:Mu,convById:Li,select:(i,e)=>un(i,e,!0,!0,null,!!e),selectConvergence:i=>_o(i,!0,!0,null,!0),openDoomsday:()=>_s("doomsday")});yt||(Ye("#stage").innerHTML=`<p style="padding:1.25rem;color:var(--muted)">The 3D Multiverse Tree requires WebGL. Explore all ${ui.length} titles via Timeline, Knowledge Base, or the floating AI Assistant.</p>`,Ye('#side nav button[data-view="3d"]').hidden=!0);Su=pu({$:Ye,esc:I,D:ys,R:Bn,KB:Nt,films:ui,filmById:yn,unis:li,byId:Qt,SHORT:Cn,uname:Ot,allConvs:Fr,convById:Li,posterUrl:uo,actorPhotoUrl:tr,isWatched:Ii,readinessStats:fo,ESSENTIAL_IDS:co,fmtMins:nc,select:un,selectConvergence:_o,openKBSection:_s,setView:_i,toggleAiView:E_,toggleWatched:Tu});(()=>{let i="convergence_notice_ack_v1",e=Ye("#welcome-notice");if(!e)return;let t=!1;try{t=localStorage.getItem(i)==="1"}catch{}if(t)return;e.hidden=!1;let n=()=>{e.hidden=!0;try{localStorage.setItem(i,"1")}catch{}};Ye("#notice-accept")?.addEventListener("click",n),Ye("#notice-close")?.addEventListener("click",n),e.addEventListener("click",s=>{s.target===e&&n()}),document.addEventListener("keydown",function s(r){r.key==="Escape"&&!e.hidden&&(n(),document.removeEventListener("keydown",s))})})();Au();Rn();vs(oi);zn();yt?.resize();un(null,null,!1,!1);_i(yt?"3d":"timeline",!1,!1);Br();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
