(()=>{var Nl="160",rs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},as={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mu=0,ec=1,Su=2;var Lh=1,wu=2,_i=3,Bi=0,xn=1,Kt=2;var Ui=0,Ni=1,Cn=2,tc=3,nc=4,Eu=5,Zi=100,Tu=101,Au=102,ic=103,sc=104,Cu=200,Ru=201,Pu=202,Lu=203,$o=204,Go=205,Iu=206,Du=207,Uu=208,Nu=209,Ou=210,Fu=211,Bu=212,ku=213,zu=214,Hu=0,Vu=1,$u=2,ha=3,Gu=4,Wu=5,Xu=6,qu=7,Ih=0,Yu=1,ju=2,Oi=0,Zu=1,Ju=2,Ku=3,Qu=4,ed=5,td=6;var Dh=300,Fs=301,Bs=302,Wo=303,Xo=304,Ga=306,qo=1e3,Yn=1001,Yo=1002,dn=1003,rc=1004;var lo=1005;var kn=1006,nd=1007;var dr=1008;var Fi=1009,id=1010,sd=1011,Ol=1012,Uh=1013,Ii=1014,Di=1015,fr=1016,Nh=1017,Oh=1018,Qi=1020,rd=1021,jn=1023,ad=1024,od=1025,es=1026,ks=1027,ld=1028,Fh=1029,cd=1030,Bh=1031,kh=1033,co=33776,ho=33777,uo=33778,fo=33779,ac=35840,oc=35841,lc=35842,cc=35843,zh=36196,hc=37492,uc=37496,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,_c=37813,vc=37814,yc=37815,xc=37816,bc=37817,Mc=37818,Sc=37819,wc=37820,Ec=37821,po=36492,Tc=36494,Ac=36495,hd=36283,Cc=36284,Rc=36285,Pc=36286;var ua=2300,da=2301,mo=2302,Lc=2400,Ic=2401,Dc=2402;var Hh=3e3,ts=3001,ud=3200,dd=3201,fd=0,pd=1,zn="",Jt="srgb",xi="srgb-linear",Fl="display-p3",Wa="display-p3-linear",fa="linear",Ot="srgb",pa="rec709",ma="p3";var fs=7680;var Uc=519,md=512,gd=513,_d=514,Vh=515,vd=516,yd=517,xd=518,bd=519,jo=35044;var Nc="300 es",Zo=1035,vi=2e3,ga=2001,li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oc=1234567,ar=Math.PI/180,pr=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Xt(i,e,t){return Math.max(e,Math.min(t,i))}function Bl(i,e){return(i%e+e)%e}function Md(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sd(i,e,t){return i!==e?(t-i)/(e-i):0}function or(i,e,t){return(1-t)*i+t*e}function wd(i,e,t,n){return or(i,e,1-Math.exp(-t*n))}function Ed(i,e=1){return e-Math.abs(Bl(i,e*2)-e)}function Td(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ad(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rd(i,e){return i+Math.random()*(e-i)}function Pd(i){return i*(.5-Math.random())}function Ld(i){i!==void 0&&(Oc=i);let e=Oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Id(i){return i*ar}function Dd(i){return i*pr}function Jo(i){return(i&i-1)===0&&i!==0}function Ud(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _a(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),p=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*p,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xa={DEG2RAD:ar,RAD2DEG:pr,generateUUID:yi,clamp:Xt,euclideanModulo:Bl,mapLinear:Md,inverseLerp:Sd,lerp:or,damp:wd,pingpong:Ed,smoothstep:Td,smootherstep:Ad,randInt:Cd,randFloat:Rd,randFloatSpread:Pd,seededRandom:Ld,degToRad:Id,radToDeg:Dd,isPowerOfTwo:Jo,ceilPowerOfTwo:Ud,floorPowerOfTwo:_a,setQuaternionFromProperEuler:Nd,normalize:Lt,denormalize:oi},Oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],f=n[2],m=n[5],g=n[8],v=s[0],d=s[3],u=s[6],b=s[1],_=s[4],T=s[7],P=s[2],R=s[5],A=s[8];return r[0]=a*v+o*b+l*P,r[3]=a*d+o*_+l*R,r[6]=a*u+o*T+l*A,r[1]=c*v+h*b+p*P,r[4]=c*d+h*_+p*R,r[7]=c*u+h*T+p*A,r[2]=f*v+m*b+g*P,r[5]=f*d+m*_+g*R,r[8]=f*u+m*T+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,f=o*l-h*r,m=c*r-a*l,g=t*p+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=p*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(go.makeScale(e,t)),this}rotate(e){return this.premultiply(go.makeRotation(-e)),this}translate(e,t){return this.premultiply(go.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},go=new pt;function $h(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Od(){let i=va("canvas");return i.style.display="block",i}var Fc={};function lr(i){i in Fc||(Fc[i]=!0,console.warn(i))}var Bc=new pt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),kc=new pt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ur={[xi]:{transfer:fa,primaries:pa,toReference:i=>i,fromReference:i=>i},[Jt]:{transfer:Ot,primaries:pa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Wa]:{transfer:fa,primaries:ma,toReference:i=>i.applyMatrix3(kc),fromReference:i=>i.applyMatrix3(Bc)},[Fl]:{transfer:Ot,primaries:ma,toReference:i=>i.convertSRGBToLinear().applyMatrix3(kc),fromReference:i=>i.applyMatrix3(Bc).convertLinearToSRGB()}},Fd=new Set([xi,Wa]),It={enabled:!0,_workingColorSpace:xi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Fd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ur[e].toReference,s=Ur[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ur[i].primaries},getTransfer:function(i){return i===zn?fa:Ur[i].transfer}};function Ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _o(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,ya=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=va("canvas")),ps.width=e.width,ps.height=e.height;let n=ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=va("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ns(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ns(t[n]/255)*255):t[n]=Ns(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bd=0,xa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=yi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vo(s[a].image)):r.push(vo(s[a]))}else r=vo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kd=0,Hn=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=kn,a=dr,o=jn,l=Fi,c=i.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=yi(),this.name="",this.source=new xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ts?Jt:zn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qo:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qo:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Jt?ts:Hh}set encoding(e){lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ts?Jt:zn}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Dh;Hn.DEFAULT_ANISOTROPY=1;var Qt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],f=l[1],m=l[5],g=l[9],v=l[2],d=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+v)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,T=(m+1)/2,P=(u+1)/2,R=(h+f)/4,A=(p+v)/4,q=(g+d)/4;return _>T&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=R/n,r=A/n):T>P?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=R/s,r=q/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=q/r),this.set(n,s,r,t),this}let b=Math.sqrt((d-g)*(d-g)+(p-v)*(p-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(d-g)/b,this.y=(p-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+m+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ko=class extends li{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(lr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ts?Jt:zn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends Ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends Hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qo=class extends Hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(p!==v||l!==f||c!==m||h!==g){let d=1-o,u=l*f+c*m+h*g+p*v,b=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let P=Math.sqrt(_),R=Math.atan2(P,u*b);d=Math.sin(d*R)/P,o=Math.sin(o*R)/P}let T=o*b;if(l=l*d+f*T,c=c*d+m*T,h=h*d+g*T,p=p*d+v*T,d===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=P,c*=P,h*=P,p*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*p+l*m-c*f,e[t+1]=l*g+h*f+c*p-o*m,e[t+2]=c*g+h*m+o*f-l*p,e[t+3]=h*g-o*p-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*p+c*m*g,this._y=c*m*p-f*h*g,this._z=c*h*g+f*m*p,this._w=c*h*p-f*m*g;break;case"YXZ":this._x=f*h*p+c*m*g,this._y=c*m*p-f*h*g,this._z=c*h*g-f*m*p,this._w=c*h*p+f*m*g;break;case"ZXY":this._x=f*h*p-c*m*g,this._y=c*m*p+f*h*g,this._z=c*h*g+f*m*p,this._w=c*h*p-f*m*g;break;case"ZYX":this._x=f*h*p-c*m*g,this._y=c*m*p+f*h*g,this._z=c*h*g-f*m*p,this._w=c*h*p+f*m*g;break;case"YZX":this._x=f*h*p+c*m*g,this._y=c*m*p+f*h*g,this._z=c*h*g-f*m*p,this._w=c*h*p-f*m*g;break;case"XZY":this._x=f*h*p-c*m*g,this._y=c*m*p-f*h*g,this._z=c*h*g+f*m*p,this._w=c*h*p+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],f=n+o+p;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*p+this._w*f,this._x=n*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new F,zc=new Zn,ci=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qs),Or.subVectors(this.max,Qs),ms.subVectors(e.a,Qs),gs.subVectors(e.b,Qs),_s.subVectors(e.c,Qs),Ai.subVectors(gs,ms),Ci.subVectors(_s,gs),Wi.subVectors(ms,_s);let t=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Wi.z,Wi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Wi.z,0,-Wi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Wi.y,Wi.x,0];return!xo(t,ms,gs,_s,Or)||(t=[1,0,0,0,1,0,0,0,1],!xo(t,ms,gs,_s,Or))?!1:(Fr.crossVectors(Ai,Ci),t=[Fr.x,Fr.y,Fr.z],xo(t,ms,gs,_s,Or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},di=[new F,new F,new F,new F,new F,new F,new F,new F],Gn=new F,Nr=new ci,ms=new F,gs=new F,_s=new F,Ai=new F,Ci=new F,Wi=new F,Qs=new F,Or=new F,Fr=new F,Xi=new F;function xo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zd=new ci,er=new F,bo=new F,ns=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(bo)),this.expandByPoint(er.copy(e.center).sub(bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new F,Mo=new F,Br=new F,Ri=new F,So=new F,kr=new F,wo=new F,ki=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Mo.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(Mo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Br),o=Ri.dot(this.direction),l=-Ri.dot(Br),c=Ri.lengthSq(),h=Math.abs(1-a*a),p,f,m,g;if(h>0)if(p=a*l-o,f=a*o-l,g=r*h,p>=0)if(f>=-g)if(f<=g){let v=1/h;p*=v,f*=v,m=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;else f<=-g?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+c):f<=g?(p=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Mo).addScaledVector(Br,f),m}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){So.subVectors(t,e),kr.subVectors(n,e),wo.crossVectors(So,kr);let a=this.direction.dot(wo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);let l=o*this.direction.dot(kr.crossVectors(Ri,kr));if(l<0)return null;let c=o*this.direction.dot(So.cross(Ri));if(c<0||l+c>a)return null;let h=-o*Ri.dot(wo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class i{constructor(e,t,n,s,r,a,o,l,c,h,p,f,m,g,v,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,p,f,m,g,v,d)}set(e,t,n,s,r,a,o,l,c,h,p,f,m,g,v,d){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=p,u[14]=f,u[3]=m,u[7]=g,u[11]=v,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*p,g=o*h,v=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=m+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,m=l*p,g=c*h,v=c*p;t[0]=f+v*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,m=l*p,g=c*h,v=c*p;t[0]=f-v*o,t[4]=-a*p,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,m=a*p,g=o*h,v=o*p;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+v,t[1]=l*p,t[5]=v*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*p,t[8]=g*p+m,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*p+g,t[10]=f-v*p}else if(e.order==="XZY"){let f=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=f*p+v,t[5]=a*h,t[9]=m*p-g,t[2]=g*p-m,t[6]=o*h,t[10]=v*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hd,e,Vd)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Pi.crossVectors(n,En),Pi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Pi.crossVectors(n,En)),Pi.normalize(),zr.crossVectors(En,Pi),s[0]=Pi.x,s[4]=zr.x,s[8]=En.x,s[1]=Pi.y,s[5]=zr.y,s[9]=En.y,s[2]=Pi.z,s[6]=zr.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],f=n[9],m=n[13],g=n[2],v=n[6],d=n[10],u=n[14],b=n[3],_=n[7],T=n[11],P=n[15],R=s[0],A=s[4],q=s[8],x=s[12],S=s[1],H=s[5],$=s[9],re=s[13],U=s[2],W=s[6],j=s[10],ie=s[14],V=s[3],J=s[7],ae=s[11],oe=s[15];return r[0]=a*R+o*S+l*U+c*V,r[4]=a*A+o*H+l*W+c*J,r[8]=a*q+o*$+l*j+c*ae,r[12]=a*x+o*re+l*ie+c*oe,r[1]=h*R+p*S+f*U+m*V,r[5]=h*A+p*H+f*W+m*J,r[9]=h*q+p*$+f*j+m*ae,r[13]=h*x+p*re+f*ie+m*oe,r[2]=g*R+v*S+d*U+u*V,r[6]=g*A+v*H+d*W+u*J,r[10]=g*q+v*$+d*j+u*ae,r[14]=g*x+v*re+d*ie+u*oe,r[3]=b*R+_*S+T*U+P*V,r[7]=b*A+_*H+T*W+P*J,r[11]=b*q+_*$+T*j+P*ae,r[15]=b*x+_*re+T*ie+P*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],f=e[10],m=e[14],g=e[3],v=e[7],d=e[11],u=e[15];return g*(+r*l*p-s*c*p-r*o*f+n*c*f+s*o*m-n*l*m)+v*(+t*l*m-t*c*f+r*a*f-s*a*m+s*c*h-r*l*h)+d*(+t*c*p-t*o*m-r*a*p+n*a*m+r*o*h-n*c*h)+u*(-s*o*h-t*l*p+t*o*f+s*a*p-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],f=e[10],m=e[11],g=e[12],v=e[13],d=e[14],u=e[15],b=p*d*c-v*f*c+v*l*m-o*d*m-p*l*u+o*f*u,_=g*f*c-h*d*c-g*l*m+a*d*m+h*l*u-a*f*u,T=h*v*c-g*p*c+g*o*m-a*v*m-h*o*u+a*p*u,P=g*p*l-h*v*l-g*o*f+a*v*f+h*o*d-a*p*d,R=t*b+n*_+s*T+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/R;return e[0]=b*A,e[1]=(v*f*r-p*d*r-v*s*m+n*d*m+p*s*u-n*f*u)*A,e[2]=(o*d*r-v*l*r+v*s*c-n*d*c-o*s*u+n*l*u)*A,e[3]=(p*l*r-o*f*r-p*s*c+n*f*c+o*s*m-n*l*m)*A,e[4]=_*A,e[5]=(h*d*r-g*f*r+g*s*m-t*d*m-h*s*u+t*f*u)*A,e[6]=(g*l*r-a*d*r-g*s*c+t*d*c+a*s*u-t*l*u)*A,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*m+t*l*m)*A,e[8]=T*A,e[9]=(g*p*r-h*v*r-g*n*m+t*v*m+h*n*u-t*p*u)*A,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*u+t*o*u)*A,e[11]=(h*o*r-a*p*r-h*n*c+t*p*c+a*n*m-t*o*m)*A,e[12]=P*A,e[13]=(h*v*s-g*p*s+g*n*f-t*v*f-h*n*d+t*p*d)*A,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*d-t*o*d)*A,e[15]=(a*p*s-h*o*s+h*n*l-t*p*l-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,f=r*c,m=r*h,g=r*p,v=a*h,d=a*p,u=o*p,b=l*c,_=l*h,T=l*p,P=n.x,R=n.y,A=n.z;return s[0]=(1-(v+u))*P,s[1]=(m+T)*P,s[2]=(g-_)*P,s[3]=0,s[4]=(m-T)*R,s[5]=(1-(f+u))*R,s[6]=(d+b)*R,s[7]=0,s[8]=(g+_)*A,s[9]=(d-b)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),a=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);let c=1/r,h=1/a,p=1/o;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=p,Wn.elements[9]*=p,Wn.elements[10]*=p,t.setFromRotationMatrix(Wn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=vi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(o===vi)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ga)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vi){let l=this.elements,c=1/(t-e),h=1/(n-s),p=1/(a-r),f=(t+e)*c,m=(n+s)*h,g,v;if(o===vi)g=(a+r)*p,v=-2*p;else if(o===ga)g=r*p,v=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vs=new F,Wn=new Ht,Hd=new F(0,0,0),Vd=new F(1,1,1),Pi=new F,zr=new F,En=new F,Hc=new Ht,Vc=new Zn,Ma=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ma.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$d=0,$c=new F,ys=new Zn,pi=new Ht,Hr=new F,tr=new F,Gd=new F,Wd=new Zn,Gc=new F(1,0,0),Wc=new F(0,1,0),Xc=new F(0,0,1),Xd={type:"added"},qd={type:"removed"},bn=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Ma,n=new Zn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new pt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(Gc,e)}rotateY(e){return this.rotateOnAxis(Wc,e)}rotateZ(e){return this.rotateOnAxis(Xc,e)}translateOnAxis(e,t){return $c.copy(e).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gc,e)}translateY(e){return this.translateOnAxis(Wc,e)}translateZ(e){return this.translateOnAxis(Xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hr.copy(e):Hr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(tr,Hr,this.up):pi.lookAt(Hr,tr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(pi),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Xd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,Gd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Wd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bn.DEFAULT_UP=new F(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new F,mi=new F,Eo=new F,gi=new F,xs=new F,bs=new F,qc=new F,To=new F,Ao=new F,Co=new F,Vr=!1,Ki=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),mi.subVectors(n,t),Eo.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(mi),l=Xn.dot(Eo),c=mi.dot(mi),h=mi.dot(Eo),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,m=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getUV(e,t,n,s,r,a,o,l){return Vr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Vr=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),mi.subVectors(e,t),Xn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Vr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Vr=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,n),bs.subVectors(r,n),To.subVectors(e,n);let l=xs.dot(To),c=bs.dot(To);if(l<=0&&c<=0)return t.copy(n);Ao.subVectors(e,s);let h=xs.dot(Ao),p=bs.dot(Ao);if(h>=0&&p<=h)return t.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(xs,a);Co.subVectors(e,r);let m=xs.dot(Co),g=bs.dot(Co);if(g>=0&&m<=g)return t.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(bs,o);let d=h*g-m*p;if(d<=0&&p-h>=0&&m-g>=0)return qc.subVectors(r,s),o=(p-h)/(p-h+(m-g)),t.copy(s).addScaledVector(qc,o);let u=1/(d+v+f);return a=v*u,o=f*u,t.copy(n).addScaledVector(xs,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},$r={h:0,s:0,l:0};function Ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=It.workingColorSpace){if(e=Bl(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ro(a,r,e+1/3),this.g=Ro(a,r,e),this.b=Ro(a,r,e-1/3)}return It.toWorkingColorSpace(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=Gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}copyLinearToSRGB(e){return this.r=_o(e.r),this.g=_o(e.g),this.b=_o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return It.fromWorkingColorSpace(an.copy(this),e),Math.round(Xt(an.r*255,0,255))*65536+Math.round(Xt(an.g*255,0,255))*256+Math.round(Xt(an.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.fromWorkingColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=It.workingColorSpace){return It.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Jt){It.fromWorkingColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL($r);let n=or(Li.h,$r.h,t),s=or(Li.s,$r.s,t),r=or(Li.l,$r.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new ft;ft.NAMES=Gh;var Yd=0,Mi=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Ni,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Go,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$o&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ha&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vt=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new F,Gr=new Oe,An=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jo&&(e.usage=this.usage),e}};var Sa=class extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wa=class extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}};var jd=0,Bn=new Ht,Po=new bn,Ms=new F,Tn=new ci,nr=new ci,Wt=new F,kt=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($h(e)?wa:Sa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Po.lookAt(e),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Mt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(Tn.min,nr.min),Tn.expandByPoint(Wt),Wt.addVectors(Tn.max,nr.max),Tn.expandByPoint(Wt)):(Tn.expandByPoint(nr.min),Tn.expandByPoint(nr.max))}Tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wt.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(e,c),Wt.add(Ms)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let S=0;S<o;S++)c[S]=new F,h[S]=new F;let p=new F,f=new F,m=new F,g=new Oe,v=new Oe,d=new Oe,u=new F,b=new F;function _(S,H,$){p.fromArray(s,S*3),f.fromArray(s,H*3),m.fromArray(s,$*3),g.fromArray(a,S*2),v.fromArray(a,H*2),d.fromArray(a,$*2),f.sub(p),m.sub(p),v.sub(g),d.sub(g);let re=1/(v.x*d.y-d.x*v.y);isFinite(re)&&(u.copy(f).multiplyScalar(d.y).addScaledVector(m,-v.y).multiplyScalar(re),b.copy(m).multiplyScalar(v.x).addScaledVector(f,-d.x).multiplyScalar(re),c[S].add(u),c[H].add(u),c[$].add(u),h[S].add(b),h[H].add(b),h[$].add(b))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let S=0,H=T.length;S<H;++S){let $=T[S],re=$.start,U=$.count;for(let W=re,j=re+U;W<j;W+=3)_(n[W+0],n[W+1],n[W+2])}let P=new F,R=new F,A=new F,q=new F;function x(S){A.fromArray(r,S*3),q.copy(A);let H=c[S];P.copy(H),P.sub(A.multiplyScalar(A.dot(H))).normalize(),R.crossVectors(q,H);let re=R.dot(h[S])<0?-1:1;l[S*4]=P.x,l[S*4+1]=P.y,l[S*4+2]=P.z,l[S*4+3]=re}for(let S=0,H=T.length;S<H;++S){let $=T[S],re=$.start,U=$.count;for(let W=re,j=re+U;W<j;W+=3)x(n[W+0]),x(n[W+1]),x(n[W+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,p=new F;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),v=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,d),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let u=0;u<h;u++)f[g++]=c[m++]}return new An(f,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let m=c[p];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,m=p.length;f<m;f++)h.push(p[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yc=new Ht,qi=new ki,Wr=new ns,jc=new F,Ss=new F,ws=new F,Es=new F,Lo=new F,Xr=new F,qr=new Oe,Yr=new Oe,jr=new Oe,Zc=new F,Jc=new F,Kc=new F,Zr=new F,Jr=new F,mt=class extends bn{constructor(e=new kt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(Lo.fromBufferAttribute(p,e),a?Xr.addScaledVector(Lo,h):Xr.addScaledVector(Lo.sub(t),h))}t.add(Xr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(Wr.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Wr,jc)===null||qi.origin.distanceToSquared(jc)>(e.far-e.near)**2))&&(Yc.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Yc),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let d=f[g],u=a[d.materialIndex],b=Math.max(d.start,m.start),_=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let T=b,P=_;T<P;T+=3){let R=o.getX(T),A=o.getX(T+1),q=o.getX(T+2);s=Kr(this,u,e,n,c,h,p,R,A,q),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=g,u=v;d<u;d+=3){let b=o.getX(d),_=o.getX(d+1),T=o.getX(d+2);s=Kr(this,a,e,n,c,h,p,b,_,T),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let d=f[g],u=a[d.materialIndex],b=Math.max(d.start,m.start),_=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let T=b,P=_;T<P;T+=3){let R=T,A=T+1,q=T+2;s=Kr(this,u,e,n,c,h,p,R,A,q),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=g,u=v;d<u;d+=3){let b=d,_=d+1,T=d+2;s=Kr(this,a,e,n,c,h,p,b,_,T),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Zd(i,e,t,n,s,r,a,o){let l;if(e.side===xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Bi,o),l===null)return null;Jr.copy(o),Jr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jr);return c<t.near||c>t.far?null:{distance:c,point:Jr.clone(),object:i}}function Kr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ss),i.getVertexPosition(l,ws),i.getVertexPosition(c,Es);let h=Zd(i,e,t,n,Ss,ws,Es,Zr);if(h){s&&(qr.fromBufferAttribute(s,o),Yr.fromBufferAttribute(s,l),jr.fromBufferAttribute(s,c),h.uv=Ki.getInterpolation(Zr,Ss,ws,Es,qr,Yr,jr,new Oe)),r&&(qr.fromBufferAttribute(r,o),Yr.fromBufferAttribute(r,l),jr.fromBufferAttribute(r,c),h.uv1=Ki.getInterpolation(Zr,Ss,ws,Es,qr,Yr,jr,new Oe),h.uv2=h.uv1),a&&(Zc.fromBufferAttribute(a,o),Jc.fromBufferAttribute(a,l),Kc.fromBufferAttribute(a,c),h.normal=Ki.getInterpolation(Zr,Ss,ws,Es,Zc,Jc,Kc,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new F,materialIndex:0};Ki.getNormal(Ss,ws,Es,p.normal),h.face=p}return h}var gr=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(p,2));function g(v,d,u,b,_,T,P,R,A,q,x){let S=T/A,H=P/q,$=T/2,re=P/2,U=R/2,W=A+1,j=q+1,ie=0,V=0,J=new F;for(let ae=0;ae<j;ae++){let oe=ae*H-re;for(let ve=0;ve<W;ve++){let te=ve*S-$;J[v]=te*b,J[d]=oe*_,J[u]=U,c.push(J.x,J.y,J.z),J[v]=0,J[d]=0,J[u]=R>0?1:-1,h.push(J.x,J.y,J.z),p.push(ve/A),p.push(1-ae/q),ie+=1}}for(let ae=0;ae<q;ae++)for(let oe=0;oe<A;oe++){let ve=f+oe+W*ae,te=f+oe+W*(ae+1),ue=f+(oe+1)+W*(ae+1),Ce=f+(oe+1)+W*ae;l.push(ve,te,Ce),l.push(te,ue,Ce),V+=6}o.addGroup(m,V,x),m+=V,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=zs(i[t]);for(let s in n)e[s]=n[s]}return e}function Jd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wh(i){return i.getRenderTarget()===null?i.outputColorSpace:It.workingColorSpace}var Kd={clone:zs,merge:un},Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=Jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ea=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fn=class extends Ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ts=-90,As=1,el=class extends bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ts,As,e,t);s.layers=this.layers,this.add(s);let r=new fn(Ts,As,e,t);r.layers=this.layers,this.add(r);let a=new fn(Ts,As,e,t);a.layers=this.layers,this.add(a);let o=new fn(Ts,As,e,t);o.layers=this.layers,this.add(o);let l=new fn(Ts,As,e,t);l.layers=this.layers,this.add(l);let c=new fn(Ts,As,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(p,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ta=class extends Hn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(lr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ts?Jt:zn),this.texture=new Ta(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gr(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Ui});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===dr&&(t.minFilter=kn),new el(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Io=new F,tf=new F,nf=new pt,qn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Io.subVectors(n,t).cross(tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Io),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nf.getNormalMatrix(e),s=this.coplanarPoint(Io).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new ns,Qr=new F,Aa=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],p=s[6],f=s[7],m=s[8],g=s[9],v=s[10],d=s[11],u=s[12],b=s[13],_=s[14],T=s[15];if(n[0].setComponents(l-r,f-c,d-m,T-u).normalize(),n[1].setComponents(l+r,f+c,d+m,T+u).normalize(),n[2].setComponents(l+a,f+h,d+g,T+b).normalize(),n[3].setComponents(l-a,f-h,d-g,T-b).normalize(),n[4].setComponents(l-o,f-p,d-v,T-_).normalize(),t===vi)n[5].setComponents(l+o,f+p,d+v,T+_).normalize();else if(t===ga)n[5].setComponents(o,p,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qr.x=s.normal.x>0?e.max.x:e.min.x,Qr.y=s.normal.y>0?e.max.y:e.min.y,Qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sf(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let p=c.array,f=c.usage,m=p.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,p,f),c.onUploadCallback();let v;if(p instanceof Float32Array)v=i.FLOAT;else if(p instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)v=i.SHORT;else if(p instanceof Uint32Array)v=i.UNSIGNED_INT;else if(p instanceof Int32Array)v=i.INT;else if(p instanceof Int8Array)v=i.BYTE;else if(p instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:v,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,p){let f=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(p,c),m.count===-1&&g.length===0&&i.bufferSubData(p,0,f),g.length!==0){for(let v=0,d=g.length;v<d;v++){let u=g[v];t?i.bufferSubData(p,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):i.bufferSubData(p,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(p,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(p,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let p=n.get(c);if(p===void 0)n.set(c,s(c,h));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,c,h),p.version=c.version}}return{get:a,remove:o,update:l}}var _r=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=e/o,f=t/l,m=[],g=[],v=[],d=[];for(let u=0;u<h;u++){let b=u*f-a;for(let _=0;_<c;_++){let T=_*p-r;g.push(T,-b,0),v.push(0,0,1),d.push(_/o),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){let _=b+c*u,T=b+c*(u+1),P=b+1+c*(u+1),R=b+1+c*u;m.push(_,T,R),m.push(T,P,R)}this.setIndex(m),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(v,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,af=`#ifdef USE_ALPHAHASH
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
#endif`,of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uf=`#ifdef USE_AOMAP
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
#endif`,df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ff=`#ifdef USE_BATCHING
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
#endif`,pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vf=`#ifdef USE_IRIDESCENCE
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
#endif`,yf=`#ifdef USE_BUMPMAP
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Cf=`#define PI 3.141592653589793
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
} // validated`,Rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pf=`vec3 transformedNormal = objectNormal;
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
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Of=`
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
}`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xf=`#ifdef USE_GRADIENTMAP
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
}`,qf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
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
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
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
#endif`,sp=`struct PhysicalMaterial {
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
}`,rp=`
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,up=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yp=`#ifdef USE_MORPHNORMALS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ap=`#ifdef USE_NORMALMAP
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
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$p=`float getShadowMask() {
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
}`,Gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define MATCAP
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
}`,wm=`#define NORMAL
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
}`,Em=`#define NORMAL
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
}`,Tm=`#define PHONG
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
}`,Am=`#define PHONG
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
}`,Cm=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Pm=`#define TOON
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
}`,Lm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Nm=`uniform vec3 color;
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
}`,Om=`uniform float rotation;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:rf,alphahash_pars_fragment:af,alphamap_fragment:of,alphamap_pars_fragment:lf,alphatest_fragment:cf,alphatest_pars_fragment:hf,aomap_fragment:uf,aomap_pars_fragment:df,batching_pars_vertex:ff,batching_vertex:pf,begin_vertex:mf,beginnormal_vertex:gf,bsdfs:_f,iridescence_fragment:vf,bumpmap_pars_fragment:yf,clipping_planes_fragment:xf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:Mf,clipping_planes_vertex:Sf,color_fragment:wf,color_pars_fragment:Ef,color_pars_vertex:Tf,color_vertex:Af,common:Cf,cube_uv_reflection_fragment:Rf,defaultnormal_vertex:Pf,displacementmap_pars_vertex:Lf,displacementmap_vertex:If,emissivemap_fragment:Df,emissivemap_pars_fragment:Uf,colorspace_fragment:Nf,colorspace_pars_fragment:Of,envmap_fragment:Ff,envmap_common_pars_fragment:Bf,envmap_pars_fragment:kf,envmap_pars_vertex:zf,envmap_physical_pars_fragment:Kf,envmap_vertex:Hf,fog_vertex:Vf,fog_pars_vertex:$f,fog_fragment:Gf,fog_pars_fragment:Wf,gradientmap_pars_fragment:Xf,lightmap_fragment:qf,lightmap_pars_fragment:Yf,lights_lambert_fragment:jf,lights_lambert_pars_fragment:Zf,lights_pars_begin:Jf,lights_toon_fragment:Qf,lights_toon_pars_fragment:ep,lights_phong_fragment:tp,lights_phong_pars_fragment:np,lights_physical_fragment:ip,lights_physical_pars_fragment:sp,lights_fragment_begin:rp,lights_fragment_maps:ap,lights_fragment_end:op,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:up,map_fragment:dp,map_pars_fragment:fp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:_p,morphcolor_vertex:vp,morphnormal_vertex:yp,morphtarget_pars_vertex:xp,morphtarget_vertex:bp,normal_fragment_begin:Mp,normal_fragment_maps:Sp,normal_pars_fragment:wp,normal_pars_vertex:Ep,normal_vertex:Tp,normalmap_pars_fragment:Ap,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Pp,iridescence_pars_fragment:Lp,opaque_fragment:Ip,packing:Dp,premultiplied_alpha_fragment:Up,project_vertex:Np,dithering_fragment:Op,dithering_pars_fragment:Fp,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:Hp,shadowmap_vertex:Vp,shadowmask_pars_fragment:$p,skinbase_vertex:Gp,skinning_pars_vertex:Wp,skinning_vertex:Xp,skinnormal_vertex:qp,specularmap_fragment:Yp,specularmap_pars_fragment:jp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Jp,transmission_fragment:Kp,transmission_pars_fragment:Qp,uv_pars_fragment:em,uv_pars_vertex:tm,uv_vertex:nm,worldpos_vertex:im,background_vert:sm,background_frag:rm,backgroundCube_vert:am,backgroundCube_frag:om,cube_vert:lm,cube_frag:cm,depth_vert:hm,depth_frag:um,distanceRGBA_vert:dm,distanceRGBA_frag:fm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:_m,meshbasic_vert:vm,meshbasic_frag:ym,meshlambert_vert:xm,meshlambert_frag:bm,meshmatcap_vert:Mm,meshmatcap_frag:Sm,meshnormal_vert:wm,meshnormal_frag:Em,meshphong_vert:Tm,meshphong_frag:Am,meshphysical_vert:Cm,meshphysical_frag:Rm,meshtoon_vert:Pm,meshtoon_frag:Lm,points_vert:Im,points_frag:Dm,shadow_vert:Um,shadow_frag:Nm,sprite_vert:Om,sprite_frag:Fm},Re={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},ai={basic:{uniforms:un([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:un([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ft(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:un([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:un([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:un([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ft(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:un([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:un([Re.points,Re.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:un([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:un([Re.common,Re.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:un([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:un([Re.sprite,Re.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:un([Re.common,Re.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:un([Re.lights,Re.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};ai.physical={uniforms:un([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var ea={r:0,b:0,g:0};function Bm(i,e,t,n,s,r,a){let o=new ft(0),l=r===!0?0:1,c,h,p=null,f=0,m=null;function g(d,u){let b=!1,_=u.isScene===!0?u.background:null;_&&_.isTexture&&(_=(u.backgroundBlurriness>0?t:e).get(_)),_===null?v(o,l):_&&_.isColor&&(v(_,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Ga)?(h===void 0&&(h=new mt(new gr(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:zs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=It.getTransfer(_.colorSpace)!==Ot,(p!==_||f!==_.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,p=_,f=_.version,m=i.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new mt(new _r(2,2),new Vn({name:"BackgroundMaterial",uniforms:zs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=It.getTransfer(_.colorSpace)!==Ot,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(p!==_||f!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,p=_,f=_.version,m=i.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function v(d,u){d.getRGB(ea,Wh(i)),n.buffers.color.setClear(ea.r,ea.g,ea.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(d,u=1){o.set(d),l=u,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,v(o,l)},render:g}}function km(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=d(null),c=l,h=!1;function p(U,W,j,ie,V){let J=!1;if(a){let ae=v(ie,j,W);c!==ae&&(c=ae,m(c.object)),J=u(U,ie,j,V),J&&b(U,ie,j,V)}else{let ae=W.wireframe===!0;(c.geometry!==ie.id||c.program!==j.id||c.wireframe!==ae)&&(c.geometry=ie.id,c.program=j.id,c.wireframe=ae,J=!0)}V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,q(U,W,j,ie),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,W,j){let ie=j.wireframe===!0,V=o[U.id];V===void 0&&(V={},o[U.id]=V);let J=V[W.id];J===void 0&&(J={},V[W.id]=J);let ae=J[ie];return ae===void 0&&(ae=d(f()),J[ie]=ae),ae}function d(U){let W=[],j=[],ie=[];for(let V=0;V<s;V++)W[V]=0,j[V]=0,ie[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:j,attributeDivisors:ie,object:U,attributes:{},index:null}}function u(U,W,j,ie){let V=c.attributes,J=W.attributes,ae=0,oe=j.getAttributes();for(let ve in oe)if(oe[ve].location>=0){let ue=V[ve],Ce=J[ve];if(Ce===void 0&&(ve==="instanceMatrix"&&U.instanceMatrix&&(Ce=U.instanceMatrix),ve==="instanceColor"&&U.instanceColor&&(Ce=U.instanceColor)),ue===void 0||ue.attribute!==Ce||Ce&&ue.data!==Ce.data)return!0;ae++}return c.attributesNum!==ae||c.index!==ie}function b(U,W,j,ie){let V={},J=W.attributes,ae=0,oe=j.getAttributes();for(let ve in oe)if(oe[ve].location>=0){let ue=J[ve];ue===void 0&&(ve==="instanceMatrix"&&U.instanceMatrix&&(ue=U.instanceMatrix),ve==="instanceColor"&&U.instanceColor&&(ue=U.instanceColor));let Ce={};Ce.attribute=ue,ue&&ue.data&&(Ce.data=ue.data),V[ve]=Ce,ae++}c.attributes=V,c.attributesNum=ae,c.index=ie}function _(){let U=c.newAttributes;for(let W=0,j=U.length;W<j;W++)U[W]=0}function T(U){P(U,0)}function P(U,W){let j=c.newAttributes,ie=c.enabledAttributes,V=c.attributeDivisors;j[U]=1,ie[U]===0&&(i.enableVertexAttribArray(U),ie[U]=1),V[U]!==W&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,W),V[U]=W)}function R(){let U=c.newAttributes,W=c.enabledAttributes;for(let j=0,ie=W.length;j<ie;j++)W[j]!==U[j]&&(i.disableVertexAttribArray(j),W[j]=0)}function A(U,W,j,ie,V,J,ae){ae===!0?i.vertexAttribIPointer(U,W,j,V,J):i.vertexAttribPointer(U,W,j,ie,V,J)}function q(U,W,j,ie){if(n.isWebGL2===!1&&(U.isInstancedMesh||ie.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let V=ie.attributes,J=j.getAttributes(),ae=W.defaultAttributeValues;for(let oe in J){let ve=J[oe];if(ve.location>=0){let te=V[oe];if(te===void 0&&(oe==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),oe==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let ue=te.normalized,Ce=te.itemSize,ke=t.get(te);if(ke===void 0)continue;let He=ke.buffer,Be=ke.type,Fe=ke.bytesPerElement,qe=n.isWebGL2===!0&&(Be===i.INT||Be===i.UNSIGNED_INT||te.gpuType===Uh);if(te.isInterleavedBufferAttribute){let lt=te.data,Y=lt.stride,Ct=te.offset;if(lt.isInstancedInterleavedBuffer){for(let Ue=0;Ue<ve.locationSize;Ue++)P(ve.location+Ue,lt.meshPerAttribute);U.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ue=0;Ue<ve.locationSize;Ue++)T(ve.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,He);for(let Ue=0;Ue<ve.locationSize;Ue++)A(ve.location+Ue,Ce/ve.locationSize,Be,ue,Y*Fe,(Ct+Ce/ve.locationSize*Ue)*Fe,qe)}else{if(te.isInstancedBufferAttribute){for(let lt=0;lt<ve.locationSize;lt++)P(ve.location+lt,te.meshPerAttribute);U.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let lt=0;lt<ve.locationSize;lt++)T(ve.location+lt);i.bindBuffer(i.ARRAY_BUFFER,He);for(let lt=0;lt<ve.locationSize;lt++)A(ve.location+lt,Ce/ve.locationSize,Be,ue,Ce*Fe,Ce/ve.locationSize*lt*Fe,qe)}}else if(ae!==void 0){let ue=ae[oe];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(ve.location,ue);break;case 3:i.vertexAttrib3fv(ve.location,ue);break;case 4:i.vertexAttrib4fv(ve.location,ue);break;default:i.vertexAttrib1fv(ve.location,ue)}}}}R()}function x(){$();for(let U in o){let W=o[U];for(let j in W){let ie=W[j];for(let V in ie)g(ie[V].object),delete ie[V];delete W[j]}delete o[U]}}function S(U){if(o[U.id]===void 0)return;let W=o[U.id];for(let j in W){let ie=W[j];for(let V in ie)g(ie[V].object),delete ie[V];delete W[j]}delete o[U.id]}function H(U){for(let W in o){let j=o[W];if(j[U.id]===void 0)continue;let ie=j[U.id];for(let V in ie)g(ie[V].object),delete ie[V];delete j[U.id]}}function $(){re(),h=!0,c!==l&&(c=l,m(c.object))}function re(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:$,resetDefaultState:re,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:H,initAttributes:_,enableAttribute:T,disableUnusedAttributes:R}}function zm(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,p){i.drawArrays(r,h,p),t.update(p,r,1)}function l(h,p,f){if(f===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,p,f),t.update(p,r,f)}function c(h,p,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],p[g]);else{m.multiDrawArraysWEBGL(r,h,0,p,0,f);let g=0;for(let v=0;v<f;v++)g+=p[v];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Hm(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),d=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,T=a||e.has("OES_texture_float"),P=_&&T,R=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:p,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:d,maxVaryings:u,maxFragmentUniforms:b,vertexTextures:_,floatFragmentTextures:T,floatVertexTextures:P,maxSamples:R}}function Vm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new qn,o=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let m=p.length!==0||f||n!==0||s;return s=f,n=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,m){let g=p.clippingPlanes,v=p.clipIntersection,d=p.clipShadows,u=i.get(p);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let b=r?0:n,_=b*4,T=u.clippingState||null;l.value=T,T=h(g,f,_,m);for(let P=0;P!==_;++P)T[P]=t[P];u.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,f,m,g){let v=p!==null?p.length:0,d=null;if(v!==0){if(d=l.value,g!==!0||d===null){let u=m+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(d===null||d.length<u)&&(d=new Float32Array(u));for(let _=0,T=m;_!==v;++_,T+=4)a.copy(p[_]).applyMatrix4(b,o),a.normal.toArray(d,T),d[T+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function $m(i){let e=new WeakMap;function t(a,o){return o===Wo?a.mapping=Fs:o===Xo&&(a.mapping=Bs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wo||o===Xo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new tl(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var nl=class extends Ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ds=4,Qc=[.125,.215,.35,.446,.526,.582],Ji=20,Do=new nl,eh=new ft,Uo=null,No=0,Oo=0,ji=(1+Math.sqrt(5))/2,Cs=1/ji,th=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,ji,Cs),new F(0,ji,-Cs),new F(Cs,0,ji),new F(-Cs,0,ji),new F(ji,Cs,0),new F(-ji,Cs,0)],Ca=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uo,No,Oo),e.scissorTest=!1,ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:fr,format:jn,colorSpace:xi,depthBuffer:!1},s=nh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gm(r)),this._blurMaterial=Wm(r,e,t)}return s}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,n,s){let o=new fn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,f=h.toneMapping;h.getClearColor(eh),h.toneMapping=Oi,h.autoClear=!1;let m=new Vt({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),g=new mt(new gr,m),v=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,v=!0):(m.color.copy(eh),v=!0);for(let u=0;u<6;u++){let b=u%3;b===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):b===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));let _=this._cubeSize;ta(s,b*_,u>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=p,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Fs||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ta(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Do)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=th[(s-1)%th.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new mt(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ji-1),v=r/g,d=isFinite(r)?1+Math.floor(h*v):Ji;d>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Ji}`);let u=[],b=0;for(let A=0;A<Ji;++A){let q=A/v,x=Math.exp(-q*q/2);u.push(x),A===0?b+=x:A<d&&(b+=2*x)}for(let A=0;A<u.length;A++)u[A]=u[A]/b;f.envMap.value=e.texture,f.samples.value=d,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let T=this._sizeLods[s],P=3*T*(s>_-Ds?s-_+Ds:0),R=4*(this._cubeSize-T);ta(t,P,R,3*T,2*T),l.setRenderTarget(t),l.render(p,Do)}};function Gm(i){let e=[],t=[],n=[],s=i,r=i-Ds+1+Qc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ds?l=Qc[a-i+Ds-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,p=1+c,f=[h,h,p,h,p,p,h,h,p,p,h,p],m=6,g=6,v=3,d=2,u=1,b=new Float32Array(v*g*m),_=new Float32Array(d*g*m),T=new Float32Array(u*g*m);for(let R=0;R<m;R++){let A=R%3*2/3-1,q=R>2?0:-1,x=[A,q,0,A+2/3,q,0,A+2/3,q+1,0,A,q,0,A+2/3,q+1,0,A,q+1,0];b.set(x,v*g*R),_.set(f,d*g*R);let S=[R,R,R,R,R,R];T.set(S,u*g*R)}let P=new kt;P.setAttribute("position",new An(b,v)),P.setAttribute("uv",new An(_,d)),P.setAttribute("faceIndex",new An(T,u)),e.push(P),s>Ds&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nh(i,e,t){let n=new bi(i,e,t);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Wm(i,e,t){let n=new Float32Array(Ji),s=new F(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function ih(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function sh(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function Xm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Wo||l===Xo,h=l===Fs||l===Bs;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let p=e.get(o);return t===null&&(t=new Ca(i)),p=c?t.fromEquirectangular(o,p):t.fromCubemap(o,p),e.set(o,p),p.texture}else{if(e.has(o))return e.get(o).texture;{let p=o.image;if(c&&p&&p.height>0||h&&p&&s(p)){t===null&&(t=new Ca(i));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function qm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ym(i,e,t,n){let s={},r=new WeakMap;function a(p){let f=p.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let d=0,u=v.length;d<u;d++)e.remove(v[d])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(p,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(p){let f=p.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=p.morphAttributes;for(let g in m){let v=m[g];for(let d=0,u=v.length;d<u;d++)e.update(v[d],i.ARRAY_BUFFER)}}function c(p){let f=[],m=p.index,g=p.attributes.position,v=0;if(m!==null){let b=m.array;v=m.version;for(let _=0,T=b.length;_<T;_+=3){let P=b[_+0],R=b[_+1],A=b[_+2];f.push(P,R,R,A,A,P)}}else if(g!==void 0){let b=g.array;v=g.version;for(let _=0,T=b.length/3-1;_<T;_+=3){let P=_+0,R=_+1,A=_+2;f.push(P,R,R,A,A,P)}}else return;let d=new($h(f)?wa:Sa)(f,1);d.version=v;let u=r.get(p);u&&e.remove(u),r.set(p,d)}function h(p){let f=r.get(p);if(f){let m=p.index;m!==null&&f.version<m.version&&c(p)}else c(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function jm(i,e,t,n){let s=n.isWebGL2,r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,o,m*l),t.update(g,r,1)}function p(m,g,v){if(v===0)return;let d,u;if(s)d=i,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[u](r,g,o,m*l,v),t.update(g,r,v)}function f(m,g,v){if(v===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<v;u++)this.render(m[u]/l,g[u]);else{d.multiDrawElementsWEBGL(r,g,0,o,m,0,v);let u=0;for(let b=0;b<v;b++)u+=g[b];t.update(u,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=p,this.renderMultiDraw=f}function Zm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Jm(i,e){return i[0]-e[0]}function Km(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Qm(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new Qt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,p){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,v=r.get(h);if(v===void 0||v.count!==g){let U=function(){$.dispose(),r.delete(h),h.removeEventListener("dispose",U)};v!==void 0&&v.texture.dispose();let b=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],q=0;b===!0&&(q=1),_===!0&&(q=2),T===!0&&(q=3);let x=h.attributes.position.count*q,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let H=new Float32Array(x*S*4*g),$=new ba(H,x,S,g);$.type=Di,$.needsUpdate=!0;let re=q*4;for(let W=0;W<g;W++){let j=P[W],ie=R[W],V=A[W],J=x*S*4*W;for(let ae=0;ae<j.count;ae++){let oe=ae*re;b===!0&&(a.fromBufferAttribute(j,ae),H[J+oe+0]=a.x,H[J+oe+1]=a.y,H[J+oe+2]=a.z,H[J+oe+3]=0),_===!0&&(a.fromBufferAttribute(ie,ae),H[J+oe+4]=a.x,H[J+oe+5]=a.y,H[J+oe+6]=a.z,H[J+oe+7]=0),T===!0&&(a.fromBufferAttribute(V,ae),H[J+oe+8]=a.x,H[J+oe+9]=a.y,H[J+oe+10]=a.z,H[J+oe+11]=V.itemSize===4?a.w:1)}}v={count:g,texture:$,size:new Oe(x,S)},r.set(h,v),h.addEventListener("dispose",U)}let d=0;for(let b=0;b<f.length;b++)d+=f[b];let u=h.morphTargetsRelative?1:1-d;p.getUniforms().setValue(i,"morphTargetBaseInfluence",u),p.getUniforms().setValue(i,"morphTargetInfluences",f),p.getUniforms().setValue(i,"morphTargetsTexture",v.texture,t),p.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let m=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let _=0;_<m;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<m;_++){let T=g[_];T[0]=_,T[1]=f[_]}g.sort(Km);for(let _=0;_<8;_++)_<m&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(Jm);let v=h.morphAttributes.position,d=h.morphAttributes.normal,u=0;for(let _=0;_<8;_++){let T=o[_],P=T[0],R=T[1];P!==Number.MAX_SAFE_INTEGER&&R?(v&&h.getAttribute("morphTarget"+_)!==v[P]&&h.setAttribute("morphTarget"+_,v[P]),d&&h.getAttribute("morphNormal"+_)!==d[P]&&h.setAttribute("morphNormal"+_,d[P]),s[_]=R,u+=R):(v&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),d&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let b=h.morphTargetsRelative?1:1-u;p.getUniforms().setValue(i,"morphTargetBaseInfluence",b),p.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function eg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,p=e.get(l,h);if(s.get(p)!==c&&(e.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return p}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Ra=class extends Hn{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:es,h!==es&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===es&&(n=Ii),n===void 0&&h===ks&&(n=Qi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qh=new Hn,Yh=new Ra(1,1);Yh.compareFunction=Vh;var jh=new ba,Zh=new Qo,Jh=new Ta,rh=[],ah=[],oh=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function $s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rh[s];if(r===void 0&&(r=new Float32Array(s),rh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qa(i,e){let t=ah[e];t===void 0&&(t=new Int32Array(e),ah[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if($t(t,n))return;ch.set(n),i.uniformMatrix2fv(this.addr,!1,ch),Gt(t,n)}}function ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if($t(t,n))return;lh.set(n),i.uniformMatrix3fv(this.addr,!1,lh),Gt(t,n)}}function og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if($t(t,n))return;oh.set(n),i.uniformMatrix4fv(this.addr,!1,oh),Gt(t,n)}}function lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Yh:qh;t.setTexture2D(e||r,s)}function _g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zh,s)}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Jh,s)}function yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jh,s)}function xg(i){switch(i){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}}function bg(i,e){i.uniform1fv(this.addr,e)}function Mg(i,e){let t=$s(e,this.size,2);i.uniform2fv(this.addr,t)}function Sg(i,e){let t=$s(e,this.size,3);i.uniform3fv(this.addr,t)}function wg(i,e){let t=$s(e,this.size,4);i.uniform4fv(this.addr,t)}function Eg(i,e){let t=$s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tg(i,e){let t=$s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ag(i,e){let t=$s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cg(i,e){i.uniform1iv(this.addr,e)}function Rg(i,e){i.uniform2iv(this.addr,e)}function Pg(i,e){i.uniform3iv(this.addr,e)}function Lg(i,e){i.uniform4iv(this.addr,e)}function Ig(i,e){i.uniform1uiv(this.addr,e)}function Dg(i,e){i.uniform2uiv(this.addr,e)}function Ug(i,e){i.uniform3uiv(this.addr,e)}function Ng(i,e){i.uniform4uiv(this.addr,e)}function Og(i,e,t){let n=this.cache,s=e.length,r=qa(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||qh,r[a])}function Fg(i,e,t){let n=this.cache,s=e.length,r=qa(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zh,r[a])}function Bg(i,e,t){let n=this.cache,s=e.length,r=qa(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Jh,r[a])}function kg(i,e,t){let n=this.cache,s=e.length,r=qa(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jh,r[a])}function zg(i){switch(i){case 5126:return bg;case 35664:return Mg;case 35665:return Sg;case 35666:return wg;case 35674:return Eg;case 35675:return Tg;case 35676:return Ag;case 5124:case 35670:return Cg;case 35667:case 35671:return Rg;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Ig;case 36294:return Dg;case 36295:return Ug;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return kg}}var il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xg(t.type)}},sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zg(t.type)}},rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Fo=/(\w+)(\])?(\[|\.)?/g;function hh(i,e){i.seq.push(e),i.map[e.id]=e}function Hg(i,e,t){let n=i.name,s=n.length;for(Fo.lastIndex=0;;){let r=Fo.exec(n),a=Fo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hh(t,c===void 0?new il(o,i,e):new sl(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new rl(o),hh(t,p)),t=p}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Hg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function uh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Vg=37297,$g=0;function Gg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Wg(i){let e=It.getPrimaries(It.workingColorSpace),t=It.getPrimaries(i),n;switch(e===t?n="":e===ma&&t===pa?n="LinearDisplayP3ToLinearSRGB":e===pa&&t===ma&&(n="LinearSRGBToLinearDisplayP3"),i){case xi:case Wa:return[n,"LinearTransferOETF"];case Jt:case Fl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function dh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Gg(i.getShaderSource(e),a)}else return s}function Xg(i,e){let t=Wg(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function qg(i,e){let t;switch(e){case Zu:t="Linear";break;case Ju:t="Reinhard";break;case Ku:t="OptimizedCineon";break;case Qu:t="ACESFilmic";break;case td:t="AgX";break;case ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Yg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Us).join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Us).join(`
`)}function Zg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Us(i){return i!==""}function fh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ph(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(Kg,e0)}var Qg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function e0(i,e){let t=dt[e];if(t===void 0){let n=Qg.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return al(t)}var t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(i){return i.replace(t0,n0)}function n0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gh(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function i0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function s0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case Bs:e="ENVMAP_TYPE_CUBE";break;case Ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function r0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function a0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ih:e="ENVMAP_BLENDING_MULTIPLY";break;case Yu:e="ENVMAP_BLENDING_MIX";break;case ju:e="ENVMAP_BLENDING_ADD";break}return e}function o0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function l0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=i0(t),c=s0(t),h=r0(t),p=a0(t),f=o0(t),m=t.isWebGL2?"":Yg(t),g=jg(t),v=Zg(r),d=s.createProgram(),u,b,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Us).join(`
`),u.length>0&&(u+=`
`),b=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Us).join(`
`),b.length>0&&(b+=`
`)):(u=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),b=[m,gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Oi?qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Xg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),a=al(a),a=fh(a,t),a=ph(a,t),o=al(o),o=fh(o,t),o=ph(o,t),a=mh(a),o=mh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let T=_+u+a,P=_+b+o,R=uh(s,s.VERTEX_SHADER,T),A=uh(s,s.FRAGMENT_SHADER,P);s.attachShader(d,R),s.attachShader(d,A),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function q($){if(i.debug.checkShaderErrors){let re=s.getProgramInfoLog(d).trim(),U=s.getShaderInfoLog(R).trim(),W=s.getShaderInfoLog(A).trim(),j=!0,ie=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,R,A);else{let V=dh(s,R,"vertex"),J=dh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Program Info Log: `+re+`
`+V+`
`+J)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(U===""||W==="")&&(ie=!1);ie&&($.diagnostics={runnable:j,programLog:re,vertexShader:{log:U,prefix:u},fragmentShader:{log:W,prefix:b}})}s.deleteShader(R),s.deleteShader(A),x=new Os(s,d),S=Jg(s,d)}let x;this.getUniforms=function(){return x===void 0&&q(this),x};let S;this.getAttributes=function(){return S===void 0&&q(this),S};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(d,Vg)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$g++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=R,this.fragmentShader=A,this}var c0=0,ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ll(e),t.set(e,n)),n}},ll=class{constructor(e){this.id=c0++,this.code=e,this.usedTimes=0}};function h0(i,e,t,n,s,r,a){let o=new mr,l=new ol,c=[],h=s.isWebGL2,p=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return x===0?"uv":`uv${x}`}function d(x,S,H,$,re){let U=$.fog,W=re.geometry,j=x.isMeshStandardMaterial?$.environment:null,ie=(x.isMeshStandardMaterial?t:e).get(x.envMap||j),V=ie&&ie.mapping===Ga?ie.image.height:null,J=g[x.type];x.precision!==null&&(m=s.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));let ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,oe=ae!==void 0?ae.length:0,ve=0;W.morphAttributes.position!==void 0&&(ve=1),W.morphAttributes.normal!==void 0&&(ve=2),W.morphAttributes.color!==void 0&&(ve=3);let te,ue,Ce,ke;if(J){let Z=ai[J];te=Z.vertexShader,ue=Z.fragmentShader}else te=x.vertexShader,ue=x.fragmentShader,l.update(x),Ce=l.getVertexShaderID(x),ke=l.getFragmentShaderID(x);let He=i.getRenderTarget(),Be=re.isInstancedMesh===!0,Fe=re.isBatchedMesh===!0,qe=!!x.map,lt=!!x.matcap,Y=!!ie,Ct=!!x.aoMap,Ue=!!x.lightMap,ze=!!x.bumpMap,Se=!!x.normalMap,_t=!!x.displacementMap,Je=!!x.emissiveMap,w=!!x.metalnessMap,M=!!x.roughnessMap,Q=x.anisotropy>0,me=x.clearcoat>0,pe=x.iridescence>0,he=x.sheen>0,$e=x.transmission>0,ge=Q&&!!x.anisotropyMap,De=me&&!!x.clearcoatMap,Qe=me&&!!x.clearcoatNormalMap,tt=me&&!!x.clearcoatRoughnessMap,de=pe&&!!x.iridescenceMap,at=pe&&!!x.iridescenceThicknessMap,I=he&&!!x.sheenColorMap,se=he&&!!x.sheenRoughnessMap,ye=!!x.specularMap,xe=!!x.specularColorMap,Ye=!!x.specularIntensityMap,rt=$e&&!!x.transmissionMap,ht=$e&&!!x.thicknessMap,We=!!x.gradientMap,we=!!x.alphaMap,k=x.alphaTest>0,Ee=!!x.alphaHash,Me=!!x.extensions,Ke=!!W.attributes.uv1,Ve=!!W.attributes.uv2,ut=!!W.attributes.uv3,L=Oi;return x.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(L=i.toneMapping),{isWebGL2:h,shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:ue,defines:x.defines,customVertexShaderID:Ce,customFragmentShaderID:ke,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:Fe,instancing:Be,instancingColor:Be&&re.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:xi,map:qe,matcap:lt,envMap:Y,envMapMode:Y&&ie.mapping,envMapCubeUVHeight:V,aoMap:Ct,lightMap:Ue,bumpMap:ze,normalMap:Se,displacementMap:f&&_t,emissiveMap:Je,normalMapObjectSpace:Se&&x.normalMapType===pd,normalMapTangentSpace:Se&&x.normalMapType===fd,metalnessMap:w,roughnessMap:M,anisotropy:Q,anisotropyMap:ge,clearcoat:me,clearcoatMap:De,clearcoatNormalMap:Qe,clearcoatRoughnessMap:tt,iridescence:pe,iridescenceMap:de,iridescenceThicknessMap:at,sheen:he,sheenColorMap:I,sheenRoughnessMap:se,specularMap:ye,specularColorMap:xe,specularIntensityMap:Ye,transmission:$e,transmissionMap:rt,thicknessMap:ht,gradientMap:We,opaque:x.transparent===!1&&x.blending===Ni,alphaMap:we,alphaTest:k,alphaHash:Ee,combine:x.combine,mapUv:qe&&v(x.map.channel),aoMapUv:Ct&&v(x.aoMap.channel),lightMapUv:Ue&&v(x.lightMap.channel),bumpMapUv:ze&&v(x.bumpMap.channel),normalMapUv:Se&&v(x.normalMap.channel),displacementMapUv:_t&&v(x.displacementMap.channel),emissiveMapUv:Je&&v(x.emissiveMap.channel),metalnessMapUv:w&&v(x.metalnessMap.channel),roughnessMapUv:M&&v(x.roughnessMap.channel),anisotropyMapUv:ge&&v(x.anisotropyMap.channel),clearcoatMapUv:De&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:I&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:se&&v(x.sheenRoughnessMap.channel),specularMapUv:ye&&v(x.specularMap.channel),specularColorMapUv:xe&&v(x.specularColorMap.channel),specularIntensityMapUv:Ye&&v(x.specularIntensityMap.channel),transmissionMapUv:rt&&v(x.transmissionMap.channel),thicknessMapUv:ht&&v(x.thicknessMap.channel),alphaMapUv:we&&v(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Se||Q),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,vertexUv1s:Ke,vertexUv2s:Ve,vertexUv3s:ut,pointsUvs:re.isPoints===!0&&!!W.attributes.uv&&(qe||we),fog:!!U,useFog:x.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:re.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ve,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:L,useLegacyLights:i._useLegacyLights,decodeVideoTexture:qe&&x.map.isVideoTexture===!0&&It.getTransfer(x.map.colorSpace)===Ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Kt,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:Me&&x.extensions.derivatives===!0,extensionFragDepth:Me&&x.extensions.fragDepth===!0,extensionDrawBuffers:Me&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:Me&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Me&&x.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function u(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let H in x.defines)S.push(H),S.push(x.defines[H]);return x.isRawShaderMaterial===!1&&(b(S,x),_(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function b(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),x.push(o.mask)}function T(x){let S=g[x.type],H;if(S){let $=ai[S];H=Kd.clone($.uniforms)}else H=x.uniforms;return H}function P(x,S){let H;for(let $=0,re=c.length;$<re;$++){let U=c[$];if(U.cacheKey===S){H=U,++H.usedTimes;break}}return H===void 0&&(H=new l0(i,S,x,r),c.push(H)),H}function R(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),x.destroy()}}function A(x){l.remove(x)}function q(){l.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:T,acquireProgram:P,releaseProgram:R,releaseShaderCache:A,programs:c,dispose:q}}function u0(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function d0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p,f,m,g,v,d){let u=i[e];return u===void 0?(u={id:p.id,object:p,geometry:f,material:m,groupOrder:g,renderOrder:p.renderOrder,z:v,group:d},i[e]=u):(u.id=p.id,u.object=p,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=p.renderOrder,u.z=v,u.group=d),e++,u}function o(p,f,m,g,v,d){let u=a(p,f,m,g,v,d);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(p,f,m,g,v,d){let u=a(p,f,m,g,v,d);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(p,f){t.length>1&&t.sort(p||d0),n.length>1&&n.sort(f||_h),s.length>1&&s.sort(f||_h)}function h(){for(let p=e,f=i.length;p<f;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function f0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new vh,i.set(n,[a])):s>=r.length?(a=new vh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function p0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ft};break;case"SpotLight":t={position:new F,direction:new F,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function m0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var g0=0;function _0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v0(i,e){let t=new p0,n=m0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new F);let r=new F,a=new Ht,o=new Ht;function l(h,p){let f=0,m=0,g=0;for(let $=0;$<9;$++)s.probe[$].set(0,0,0);let v=0,d=0,u=0,b=0,_=0,T=0,P=0,R=0,A=0,q=0,x=0;h.sort(_0);let S=p===!0?Math.PI:1;for(let $=0,re=h.length;$<re;$++){let U=h[$],W=U.color,j=U.intensity,ie=U.distance,V=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=W.r*j*S,m+=W.g*j*S,g+=W.b*j*S;else if(U.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(U.sh.coefficients[J],j);x++}else if(U.isDirectionalLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity*S),U.castShadow){let ae=U.shadow,oe=n.get(U);oe.shadowBias=ae.bias,oe.shadowNormalBias=ae.normalBias,oe.shadowRadius=ae.radius,oe.shadowMapSize=ae.mapSize,s.directionalShadow[v]=oe,s.directionalShadowMap[v]=V,s.directionalShadowMatrix[v]=U.shadow.matrix,T++}s.directional[v]=J,v++}else if(U.isSpotLight){let J=t.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(W).multiplyScalar(j*S),J.distance=ie,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,s.spot[u]=J;let ae=U.shadow;if(U.map&&(s.spotLightMap[A]=U.map,A++,ae.updateMatrices(U),U.castShadow&&q++),s.spotLightMatrix[u]=ae.matrix,U.castShadow){let oe=n.get(U);oe.shadowBias=ae.bias,oe.shadowNormalBias=ae.normalBias,oe.shadowRadius=ae.radius,oe.shadowMapSize=ae.mapSize,s.spotShadow[u]=oe,s.spotShadowMap[u]=V,R++}u++}else if(U.isRectAreaLight){let J=t.get(U);J.color.copy(W).multiplyScalar(j),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),s.rectArea[b]=J,b++}else if(U.isPointLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity*S),J.distance=U.distance,J.decay=U.decay,U.castShadow){let ae=U.shadow,oe=n.get(U);oe.shadowBias=ae.bias,oe.shadowNormalBias=ae.normalBias,oe.shadowRadius=ae.radius,oe.shadowMapSize=ae.mapSize,oe.shadowCameraNear=ae.camera.near,oe.shadowCameraFar=ae.camera.far,s.pointShadow[d]=oe,s.pointShadowMap[d]=V,s.pointShadowMatrix[d]=U.shadow.matrix,P++}s.point[d]=J,d++}else if(U.isHemisphereLight){let J=t.get(U);J.skyColor.copy(U.color).multiplyScalar(j*S),J.groundColor.copy(U.groundColor).multiplyScalar(j*S),s.hemi[_]=J,_++}}b>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Re.LTC_FLOAT_1,s.rectAreaLTC2=Re.LTC_FLOAT_2):(s.rectAreaLTC1=Re.LTC_HALF_1,s.rectAreaLTC2=Re.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Re.LTC_FLOAT_1,s.rectAreaLTC2=Re.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Re.LTC_HALF_1,s.rectAreaLTC2=Re.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let H=s.hash;(H.directionalLength!==v||H.pointLength!==d||H.spotLength!==u||H.rectAreaLength!==b||H.hemiLength!==_||H.numDirectionalShadows!==T||H.numPointShadows!==P||H.numSpotShadows!==R||H.numSpotMaps!==A||H.numLightProbes!==x)&&(s.directional.length=v,s.spot.length=u,s.rectArea.length=b,s.point.length=d,s.hemi.length=_,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=R+A-q,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=q,s.numLightProbes=x,H.directionalLength=v,H.pointLength=d,H.spotLength=u,H.rectAreaLength=b,H.hemiLength=_,H.numDirectionalShadows=T,H.numPointShadows=P,H.numSpotShadows=R,H.numSpotMaps=A,H.numLightProbes=x,s.version=g0++)}function c(h,p){let f=0,m=0,g=0,v=0,d=0,u=p.matrixWorldInverse;for(let b=0,_=h.length;b<_;b++){let T=h[b];if(T.isDirectionalLight){let P=s.directional[f];P.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(u),f++}else if(T.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(u),P.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(u),g++}else if(T.isRectAreaLight){let P=s.rectArea[v];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(u),o.identity(),a.copy(T.matrixWorld),a.premultiply(u),o.extractRotation(a),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){let P=s.point[m];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(u),m++}else if(T.isHemisphereLight){let P=s.hemi[d];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(u),d++}}}return{setup:l,setupView:c,state:s}}function yh(i,e){let t=new v0(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(p){n.push(p)}function o(p){s.push(p)}function l(p){t.setup(n,p)}function c(p){t.setupView(n,p)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function y0(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new yh(i,e),t.set(r,[l])):a>=o.length?(l=new yh(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var cl=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hl=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},x0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b0=`uniform sampler2D shadow_pass;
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
}`;function M0(i,e,t){let n=new Aa,s=new Oe,r=new Oe,a=new Qt,o=new cl({depthPacking:dd}),l=new hl,c={},h=t.maxTextureSize,p={[Bi]:xn,[xn]:Bi,[Kt]:Kt},f=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:x0,fragmentShader:b0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new kt;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new mt(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let u=this.type;this.render=function(R,A,q){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||R.length===0)return;let x=i.getRenderTarget(),S=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Ui),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let re=u!==_i&&this.type===_i,U=u===_i&&this.type!==_i;for(let W=0,j=R.length;W<j;W++){let ie=R[W],V=ie.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();if(s.multiply(J),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,V.mapSize.y=r.y)),V.map===null||re===!0||U===!0){let oe=this.type!==_i?{minFilter:dn,magFilter:dn}:{};V.map!==null&&V.map.dispose(),V.map=new bi(s.x,s.y,oe),V.map.texture.name=ie.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ae=V.getViewportCount();for(let oe=0;oe<ae;oe++){let ve=V.getViewport(oe);a.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),$.viewport(a),V.updateMatrices(ie,oe),n=V.getFrustum(),T(A,q,V.camera,ie,this.type)}V.isPointLightShadow!==!0&&this.type===_i&&b(V,q),V.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(x,S,H)};function b(R,A){let q=e.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new bi(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(A,null,q,f,v,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(A,null,q,m,v,null)}function _(R,A,q,x){let S=null,H=q.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(H!==void 0)S=H;else if(S=q.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let $=S.uuid,re=A.uuid,U=c[$];U===void 0&&(U={},c[$]=U);let W=U[re];W===void 0&&(W=S.clone(),U[re]=W,A.addEventListener("dispose",P)),S=W}if(S.visible=A.visible,S.wireframe=A.wireframe,x===_i?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:p[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,q.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let $=i.properties.get(S);$.light=q}return S}function T(R,A,q,x,S){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===_i)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld);let re=e.update(R),U=R.material;if(Array.isArray(U)){let W=re.groups;for(let j=0,ie=W.length;j<ie;j++){let V=W[j],J=U[V.materialIndex];if(J&&J.visible){let ae=_(R,J,x,S);R.onBeforeShadow(i,R,A,q,re,ae,V),i.renderBufferDirect(q,null,re,ae,R,V),R.onAfterShadow(i,R,A,q,re,ae,V)}}}else if(U.visible){let W=_(R,U,x,S);R.onBeforeShadow(i,R,A,q,re,W,null),i.renderBufferDirect(q,null,re,W,R,null),R.onAfterShadow(i,R,A,q,re,W,null)}}let $=R.children;for(let re=0,U=$.length;re<U;re++)T($[re],A,q,x,S)}function P(R){R.target.removeEventListener("dispose",P);for(let q in c){let x=c[q],S=R.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function S0(i,e,t){let n=t.isWebGL2;function s(){let k=!1,Ee=new Qt,Me=null,Ke=new Qt(0,0,0,0);return{setMask:function(Ve){Me!==Ve&&!k&&(i.colorMask(Ve,Ve,Ve,Ve),Me=Ve)},setLocked:function(Ve){k=Ve},setClear:function(Ve,ut,L,ne,Z){Z===!0&&(Ve*=ne,ut*=ne,L*=ne),Ee.set(Ve,ut,L,ne),Ke.equals(Ee)===!1&&(i.clearColor(Ve,ut,L,ne),Ke.copy(Ee))},reset:function(){k=!1,Me=null,Ke.set(-1,0,0,0)}}}function r(){let k=!1,Ee=null,Me=null,Ke=null;return{setTest:function(Ve){Ve?Fe(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(Ve){Ee!==Ve&&!k&&(i.depthMask(Ve),Ee=Ve)},setFunc:function(Ve){if(Me!==Ve){switch(Ve){case Hu:i.depthFunc(i.NEVER);break;case Vu:i.depthFunc(i.ALWAYS);break;case $u:i.depthFunc(i.LESS);break;case ha:i.depthFunc(i.LEQUAL);break;case Gu:i.depthFunc(i.EQUAL);break;case Wu:i.depthFunc(i.GEQUAL);break;case Xu:i.depthFunc(i.GREATER);break;case qu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=Ve}},setLocked:function(Ve){k=Ve},setClear:function(Ve){Ke!==Ve&&(i.clearDepth(Ve),Ke=Ve)},reset:function(){k=!1,Ee=null,Me=null,Ke=null}}}function a(){let k=!1,Ee=null,Me=null,Ke=null,Ve=null,ut=null,L=null,ne=null,Z=null;return{setTest:function(G){k||(G?Fe(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(G){Ee!==G&&!k&&(i.stencilMask(G),Ee=G)},setFunc:function(G,le,be){(Me!==G||Ke!==le||Ve!==be)&&(i.stencilFunc(G,le,be),Me=G,Ke=le,Ve=be)},setOp:function(G,le,be){(ut!==G||L!==le||ne!==be)&&(i.stencilOp(G,le,be),ut=G,L=le,ne=be)},setLocked:function(G){k=G},setClear:function(G){Z!==G&&(i.clearStencil(G),Z=G)},reset:function(){k=!1,Ee=null,Me=null,Ke=null,Ve=null,ut=null,L=null,ne=null,Z=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,p=new WeakMap,f={},m={},g=new WeakMap,v=[],d=null,u=!1,b=null,_=null,T=null,P=null,R=null,A=null,q=null,x=new ft(0,0,0),S=0,H=!1,$=null,re=null,U=null,W=null,j=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,ae=i.getParameter(i.VERSION);ae.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(ae)[1]),V=J>=1):ae.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),V=J>=2);let oe=null,ve={},te=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),Ce=new Qt().fromArray(te),ke=new Qt().fromArray(ue);function He(k,Ee,Me,Ke){let Ve=new Uint8Array(4),ut=i.createTexture();i.bindTexture(k,ut),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let L=0;L<Me;L++)n&&(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ee,0,i.RGBA,1,1,Ke,0,i.RGBA,i.UNSIGNED_BYTE,Ve):i.texImage2D(Ee+L,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ve);return ut}let Be={};Be[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Be[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Fe(i.DEPTH_TEST),l.setFunc(ha),Je(!1),w(ec),Fe(i.CULL_FACE),Se(Ui);function Fe(k){f[k]!==!0&&(i.enable(k),f[k]=!0)}function qe(k){f[k]!==!1&&(i.disable(k),f[k]=!1)}function lt(k,Ee){return m[k]!==Ee?(i.bindFramebuffer(k,Ee),m[k]=Ee,n&&(k===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Ee),k===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Ee)),!0):!1}function Y(k,Ee){let Me=v,Ke=!1;if(k)if(Me=g.get(Ee),Me===void 0&&(Me=[],g.set(Ee,Me)),k.isWebGLMultipleRenderTargets){let Ve=k.texture;if(Me.length!==Ve.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,L=Ve.length;ut<L;ut++)Me[ut]=i.COLOR_ATTACHMENT0+ut;Me.length=Ve.length,Ke=!0}}else Me[0]!==i.COLOR_ATTACHMENT0&&(Me[0]=i.COLOR_ATTACHMENT0,Ke=!0);else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ke=!0);Ke&&(t.isWebGL2?i.drawBuffers(Me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Me))}function Ct(k){return d!==k?(i.useProgram(k),d=k,!0):!1}let Ue={[Zi]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[Au]:i.FUNC_REVERSE_SUBTRACT};if(n)Ue[ic]=i.MIN,Ue[sc]=i.MAX;else{let k=e.get("EXT_blend_minmax");k!==null&&(Ue[ic]=k.MIN_EXT,Ue[sc]=k.MAX_EXT)}let ze={[Cu]:i.ZERO,[Ru]:i.ONE,[Pu]:i.SRC_COLOR,[$o]:i.SRC_ALPHA,[Ou]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Lu]:i.ONE_MINUS_SRC_COLOR,[Go]:i.ONE_MINUS_SRC_ALPHA,[Nu]:i.ONE_MINUS_DST_COLOR,[Du]:i.ONE_MINUS_DST_ALPHA,[Fu]:i.CONSTANT_COLOR,[Bu]:i.ONE_MINUS_CONSTANT_COLOR,[ku]:i.CONSTANT_ALPHA,[zu]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(k,Ee,Me,Ke,Ve,ut,L,ne,Z,G){if(k===Ui){u===!0&&(qe(i.BLEND),u=!1);return}if(u===!1&&(Fe(i.BLEND),u=!0),k!==Eu){if(k!==b||G!==H){if((_!==Zi||R!==Zi)&&(i.blendEquation(i.FUNC_ADD),_=Zi,R=Zi),G)switch(k){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cn:i.blendFunc(i.ONE,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}T=null,P=null,A=null,q=null,x.set(0,0,0),S=0,b=k,H=G}return}Ve=Ve||Ee,ut=ut||Me,L=L||Ke,(Ee!==_||Ve!==R)&&(i.blendEquationSeparate(Ue[Ee],Ue[Ve]),_=Ee,R=Ve),(Me!==T||Ke!==P||ut!==A||L!==q)&&(i.blendFuncSeparate(ze[Me],ze[Ke],ze[ut],ze[L]),T=Me,P=Ke,A=ut,q=L),(ne.equals(x)===!1||Z!==S)&&(i.blendColor(ne.r,ne.g,ne.b,Z),x.copy(ne),S=Z),b=k,H=!1}function _t(k,Ee){k.side===Kt?qe(i.CULL_FACE):Fe(i.CULL_FACE);let Me=k.side===xn;Ee&&(Me=!Me),Je(Me),k.blending===Ni&&k.transparent===!1?Se(Ui):Se(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),o.setMask(k.colorWrite);let Ke=k.stencilWrite;c.setTest(Ke),Ke&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Q(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Fe(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Je(k){$!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),$=k)}function w(k){k!==Mu?(Fe(i.CULL_FACE),k!==re&&(k===ec?i.cullFace(i.BACK):k===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),re=k}function M(k){k!==U&&(V&&i.lineWidth(k),U=k)}function Q(k,Ee,Me){k?(Fe(i.POLYGON_OFFSET_FILL),(W!==Ee||j!==Me)&&(i.polygonOffset(Ee,Me),W=Ee,j=Me)):qe(i.POLYGON_OFFSET_FILL)}function me(k){k?Fe(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function pe(k){k===void 0&&(k=i.TEXTURE0+ie-1),oe!==k&&(i.activeTexture(k),oe=k)}function he(k,Ee,Me){Me===void 0&&(oe===null?Me=i.TEXTURE0+ie-1:Me=oe);let Ke=ve[Me];Ke===void 0&&(Ke={type:void 0,texture:void 0},ve[Me]=Ke),(Ke.type!==k||Ke.texture!==Ee)&&(oe!==Me&&(i.activeTexture(Me),oe=Me),i.bindTexture(k,Ee||Be[k]),Ke.type=k,Ke.texture=Ee)}function $e(){let k=ve[oe];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ge(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qe(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function I(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ye(k){Ce.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ce.copy(k))}function rt(k){ke.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ke.copy(k))}function ht(k,Ee){let Me=p.get(Ee);Me===void 0&&(Me=new WeakMap,p.set(Ee,Me));let Ke=Me.get(k);Ke===void 0&&(Ke=i.getUniformBlockIndex(Ee,k.name),Me.set(k,Ke))}function We(k,Ee){let Ke=p.get(Ee).get(k);h.get(Ee)!==Ke&&(i.uniformBlockBinding(Ee,Ke,k.__bindingPointIndex),h.set(Ee,Ke))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},oe=null,ve={},m={},g=new WeakMap,v=[],d=null,u=!1,b=null,_=null,T=null,P=null,R=null,A=null,q=null,x=new ft(0,0,0),S=0,H=!1,$=null,re=null,U=null,W=null,j=null,Ce.set(0,0,i.canvas.width,i.canvas.height),ke.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Fe,disable:qe,bindFramebuffer:lt,drawBuffers:Y,useProgram:Ct,setBlending:Se,setMaterial:_t,setFlipSided:Je,setCullFace:w,setLineWidth:M,setPolygonOffset:Q,setScissorTest:me,activeTexture:pe,bindTexture:he,unbindTexture:$e,compressedTexImage2D:ge,compressedTexImage3D:De,texImage2D:ye,texImage3D:xe,updateUBOMapping:ht,uniformBlockBinding:We,texStorage2D:I,texStorage3D:se,texSubImage2D:Qe,texSubImage3D:tt,compressedTexSubImage2D:de,compressedTexSubImage3D:at,scissor:Ye,viewport:rt,reset:we}}function w0(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,p,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return m?new OffscreenCanvas(w,M):va("canvas")}function v(w,M,Q,me){let pe=1;if((w.width>me||w.height>me)&&(pe=me/Math.max(w.width,w.height)),pe<1||M===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let he=M?_a:Math.floor,$e=he(pe*w.width),ge=he(pe*w.height);p===void 0&&(p=g($e,ge));let De=Q?g($e,ge):p;return De.width=$e,De.height=ge,De.getContext("2d").drawImage(w,0,0,$e,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+$e+"x"+ge+")."),De}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function d(w){return Jo(w.width)&&Jo(w.height)}function u(w){return o?!1:w.wrapS!==Yn||w.wrapT!==Yn||w.minFilter!==dn&&w.minFilter!==kn}function b(w,M){return w.generateMipmaps&&M&&w.minFilter!==dn&&w.minFilter!==kn}function _(w){i.generateMipmap(w)}function T(w,M,Q,me,pe=!1){if(o===!1)return M;if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let he=M;if(M===i.RED&&(Q===i.FLOAT&&(he=i.R32F),Q===i.HALF_FLOAT&&(he=i.R16F),Q===i.UNSIGNED_BYTE&&(he=i.R8)),M===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(he=i.R8UI),Q===i.UNSIGNED_SHORT&&(he=i.R16UI),Q===i.UNSIGNED_INT&&(he=i.R32UI),Q===i.BYTE&&(he=i.R8I),Q===i.SHORT&&(he=i.R16I),Q===i.INT&&(he=i.R32I)),M===i.RG&&(Q===i.FLOAT&&(he=i.RG32F),Q===i.HALF_FLOAT&&(he=i.RG16F),Q===i.UNSIGNED_BYTE&&(he=i.RG8)),M===i.RGBA){let $e=pe?fa:It.getTransfer(me);Q===i.FLOAT&&(he=i.RGBA32F),Q===i.HALF_FLOAT&&(he=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(he=$e===Ot?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function P(w,M,Q){return b(w,Q)===!0||w.isFramebufferTexture&&w.minFilter!==dn&&w.minFilter!==kn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function R(w){return w===dn||w===rc||w===lo?i.NEAREST:i.LINEAR}function A(w){let M=w.target;M.removeEventListener("dispose",A),x(M),M.isVideoTexture&&h.delete(M)}function q(w){let M=w.target;M.removeEventListener("dispose",q),H(M)}function x(w){let M=n.get(w);if(M.__webglInit===void 0)return;let Q=w.source,me=f.get(Q);if(me){let pe=me[M.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&S(w),Object.keys(me).length===0&&f.delete(Q)}n.remove(w)}function S(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let Q=w.source,me=f.get(Q);delete me[M.__cacheKey],a.memory.textures--}function H(w){let M=w.texture,Q=n.get(w),me=n.get(M);if(me.__webglTexture!==void 0&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(Q.__webglFramebuffer[pe]))for(let he=0;he<Q.__webglFramebuffer[pe].length;he++)i.deleteFramebuffer(Q.__webglFramebuffer[pe][he]);else i.deleteFramebuffer(Q.__webglFramebuffer[pe]);Q.__webglDepthbuffer&&i.deleteRenderbuffer(Q.__webglDepthbuffer[pe])}else{if(Array.isArray(Q.__webglFramebuffer))for(let pe=0;pe<Q.__webglFramebuffer.length;pe++)i.deleteFramebuffer(Q.__webglFramebuffer[pe]);else i.deleteFramebuffer(Q.__webglFramebuffer);if(Q.__webglDepthbuffer&&i.deleteRenderbuffer(Q.__webglDepthbuffer),Q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Q.__webglMultisampledFramebuffer),Q.__webglColorRenderbuffer)for(let pe=0;pe<Q.__webglColorRenderbuffer.length;pe++)Q.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(Q.__webglColorRenderbuffer[pe]);Q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Q.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let pe=0,he=M.length;pe<he;pe++){let $e=n.get(M[pe]);$e.__webglTexture&&(i.deleteTexture($e.__webglTexture),a.memory.textures--),n.remove(M[pe])}n.remove(M),n.remove(w)}let $=0;function re(){$=0}function U(){let w=$;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),$+=1,w}function W(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function j(w,M){let Q=n.get(w);if(w.isVideoTexture&&_t(w),w.isRenderTargetTexture===!1&&w.version>0&&Q.__version!==w.version){let me=w.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(Q,w,M);return}}t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+M)}function ie(w,M){let Q=n.get(w);if(w.version>0&&Q.__version!==w.version){Ce(Q,w,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+M)}function V(w,M){let Q=n.get(w);if(w.version>0&&Q.__version!==w.version){Ce(Q,w,M);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+M)}function J(w,M){let Q=n.get(w);if(w.version>0&&Q.__version!==w.version){ke(Q,w,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+M)}let ae={[qo]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Yo]:i.MIRRORED_REPEAT},oe={[dn]:i.NEAREST,[rc]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[nd]:i.LINEAR_MIPMAP_NEAREST,[dr]:i.LINEAR_MIPMAP_LINEAR},ve={[md]:i.NEVER,[bd]:i.ALWAYS,[gd]:i.LESS,[Vh]:i.LEQUAL,[_d]:i.EQUAL,[xd]:i.GEQUAL,[vd]:i.GREATER,[yd]:i.NOTEQUAL};function te(w,M,Q){if(Q?(i.texParameteri(w,i.TEXTURE_WRAP_S,ae[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ae[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ae[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,oe[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,oe[M.minFilter])):(i.texParameteri(w,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(w,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==Yn||M.wrapT!==Yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(w,i.TEXTURE_MAG_FILTER,R(M.magFilter)),i.texParameteri(w,i.TEXTURE_MIN_FILTER,R(M.minFilter)),M.minFilter!==dn&&M.minFilter!==kn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let me=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===dn||M.minFilter!==lo&&M.minFilter!==dr||M.type===Di&&e.has("OES_texture_float_linear")===!1||o===!1&&M.type===fr&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(w,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function ue(w,M){let Q=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",A));let me=M.source,pe=f.get(me);pe===void 0&&(pe={},f.set(me,pe));let he=W(M);if(he!==w.__cacheKey){pe[he]===void 0&&(pe[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),pe[he].usedTimes++;let $e=pe[w.__cacheKey];$e!==void 0&&(pe[w.__cacheKey].usedTimes--,$e.usedTimes===0&&S(M)),w.__cacheKey=he,w.__webglTexture=pe[he].texture}return Q}function Ce(w,M,Q){let me=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(me=i.TEXTURE_3D);let pe=ue(w,M),he=M.source;t.bindTexture(me,w.__webglTexture,i.TEXTURE0+Q);let $e=n.get(he);if(he.version!==$e.__version||pe===!0){t.activeTexture(i.TEXTURE0+Q);let ge=It.getPrimaries(It.workingColorSpace),De=M.colorSpace===zn?null:It.getPrimaries(M.colorSpace),Qe=M.colorSpace===zn||ge===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let tt=u(M)&&d(M.image)===!1,de=v(M.image,tt,!1,s.maxTextureSize);de=Je(M,de);let at=d(de)||o,I=r.convert(M.format,M.colorSpace),se=r.convert(M.type),ye=T(M.internalFormat,I,se,M.colorSpace,M.isVideoTexture);te(me,M,at);let xe,Ye=M.mipmaps,rt=o&&M.isVideoTexture!==!0&&ye!==zh,ht=$e.__version===void 0||pe===!0,We=P(M,de,at);if(M.isDepthTexture)ye=i.DEPTH_COMPONENT,o?M.type===Di?ye=i.DEPTH_COMPONENT32F:M.type===Ii?ye=i.DEPTH_COMPONENT24:M.type===Qi?ye=i.DEPTH24_STENCIL8:ye=i.DEPTH_COMPONENT16:M.type===Di&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===es&&ye===i.DEPTH_COMPONENT&&M.type!==Ol&&M.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Ii,se=r.convert(M.type)),M.format===ks&&ye===i.DEPTH_COMPONENT&&(ye=i.DEPTH_STENCIL,M.type!==Qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Qi,se=r.convert(M.type))),ht&&(rt?t.texStorage2D(i.TEXTURE_2D,1,ye,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,ye,de.width,de.height,0,I,se,null));else if(M.isDataTexture)if(Ye.length>0&&at){rt&&ht&&t.texStorage2D(i.TEXTURE_2D,We,ye,Ye[0].width,Ye[0].height);for(let we=0,k=Ye.length;we<k;we++)xe=Ye[we],rt?t.texSubImage2D(i.TEXTURE_2D,we,0,0,xe.width,xe.height,I,se,xe.data):t.texImage2D(i.TEXTURE_2D,we,ye,xe.width,xe.height,0,I,se,xe.data);M.generateMipmaps=!1}else rt?(ht&&t.texStorage2D(i.TEXTURE_2D,We,ye,de.width,de.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,de.width,de.height,I,se,de.data)):t.texImage2D(i.TEXTURE_2D,0,ye,de.width,de.height,0,I,se,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,ye,Ye[0].width,Ye[0].height,de.depth);for(let we=0,k=Ye.length;we<k;we++)xe=Ye[we],M.format!==jn?I!==null?rt?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,xe.width,xe.height,de.depth,I,xe.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,ye,xe.width,xe.height,de.depth,0,xe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,xe.width,xe.height,de.depth,I,se,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,ye,xe.width,xe.height,de.depth,0,I,se,xe.data)}else{rt&&ht&&t.texStorage2D(i.TEXTURE_2D,We,ye,Ye[0].width,Ye[0].height);for(let we=0,k=Ye.length;we<k;we++)xe=Ye[we],M.format!==jn?I!==null?rt?t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,xe.width,xe.height,I,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,we,ye,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?t.texSubImage2D(i.TEXTURE_2D,we,0,0,xe.width,xe.height,I,se,xe.data):t.texImage2D(i.TEXTURE_2D,we,ye,xe.width,xe.height,0,I,se,xe.data)}else if(M.isDataArrayTexture)rt?(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,ye,de.width,de.height,de.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,I,se,de.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,de.width,de.height,de.depth,0,I,se,de.data);else if(M.isData3DTexture)rt?(ht&&t.texStorage3D(i.TEXTURE_3D,We,ye,de.width,de.height,de.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,I,se,de.data)):t.texImage3D(i.TEXTURE_3D,0,ye,de.width,de.height,de.depth,0,I,se,de.data);else if(M.isFramebufferTexture){if(ht)if(rt)t.texStorage2D(i.TEXTURE_2D,We,ye,de.width,de.height);else{let we=de.width,k=de.height;for(let Ee=0;Ee<We;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,ye,we,k,0,I,se,null),we>>=1,k>>=1}}else if(Ye.length>0&&at){rt&&ht&&t.texStorage2D(i.TEXTURE_2D,We,ye,Ye[0].width,Ye[0].height);for(let we=0,k=Ye.length;we<k;we++)xe=Ye[we],rt?t.texSubImage2D(i.TEXTURE_2D,we,0,0,I,se,xe):t.texImage2D(i.TEXTURE_2D,we,ye,I,se,xe);M.generateMipmaps=!1}else rt?(ht&&t.texStorage2D(i.TEXTURE_2D,We,ye,de.width,de.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,I,se,de)):t.texImage2D(i.TEXTURE_2D,0,ye,I,se,de);b(M,at)&&_(me),$e.__version=he.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ke(w,M,Q){if(M.image.length!==6)return;let me=ue(w,M),pe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+Q);let he=n.get(pe);if(pe.version!==he.__version||me===!0){t.activeTexture(i.TEXTURE0+Q);let $e=It.getPrimaries(It.workingColorSpace),ge=M.colorSpace===zn?null:It.getPrimaries(M.colorSpace),De=M.colorSpace===zn||$e===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Qe=M.isCompressedTexture||M.image[0].isCompressedTexture,tt=M.image[0]&&M.image[0].isDataTexture,de=[];for(let we=0;we<6;we++)!Qe&&!tt?de[we]=v(M.image[we],!1,!0,s.maxCubemapSize):de[we]=tt?M.image[we].image:M.image[we],de[we]=Je(M,de[we]);let at=de[0],I=d(at)||o,se=r.convert(M.format,M.colorSpace),ye=r.convert(M.type),xe=T(M.internalFormat,se,ye,M.colorSpace),Ye=o&&M.isVideoTexture!==!0,rt=he.__version===void 0||me===!0,ht=P(M,at,I);te(i.TEXTURE_CUBE_MAP,M,I);let We;if(Qe){Ye&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,xe,at.width,at.height);for(let we=0;we<6;we++){We=de[we].mipmaps;for(let k=0;k<We.length;k++){let Ee=We[k];M.format!==jn?se!==null?Ye?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,k,0,0,Ee.width,Ee.height,se,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,k,xe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,k,0,0,Ee.width,Ee.height,se,ye,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,k,xe,Ee.width,Ee.height,0,se,ye,Ee.data)}}}else{We=M.mipmaps,Ye&&rt&&(We.length>0&&ht++,t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,xe,de[0].width,de[0].height));for(let we=0;we<6;we++)if(tt){Ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,de[we].width,de[we].height,se,ye,de[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,de[we].width,de[we].height,0,se,ye,de[we].data);for(let k=0;k<We.length;k++){let Me=We[k].image[we].image;Ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,k+1,0,0,Me.width,Me.height,se,ye,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,k+1,xe,Me.width,Me.height,0,se,ye,Me.data)}}else{Ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,se,ye,de[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,se,ye,de[we]);for(let k=0;k<We.length;k++){let Ee=We[k];Ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,k+1,0,0,se,ye,Ee.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,k+1,xe,se,ye,Ee.image[we])}}}b(M,I)&&_(i.TEXTURE_CUBE_MAP),he.__version=pe.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function He(w,M,Q,me,pe,he){let $e=r.convert(Q.format,Q.colorSpace),ge=r.convert(Q.type),De=T(Q.internalFormat,$e,ge,Q.colorSpace);if(!n.get(M).__hasExternalTextures){let tt=Math.max(1,M.width>>he),de=Math.max(1,M.height>>he);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,he,De,tt,de,M.depth,0,$e,ge,null):t.texImage2D(pe,he,De,tt,de,0,$e,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Se(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,pe,n.get(Q).__webglTexture,0,ze(M)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,pe,n.get(Q).__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(w,M,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer&&!M.stencilBuffer){let me=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Q||Se(M)){let pe=M.depthTexture;pe&&pe.isDepthTexture&&(pe.type===Di?me=i.DEPTH_COMPONENT32F:pe.type===Ii&&(me=i.DEPTH_COMPONENT24));let he=ze(M);Se(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,me,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,he,me,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,me,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(M.depthBuffer&&M.stencilBuffer){let me=ze(M);Q&&Se(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,i.DEPTH24_STENCIL8,M.width,M.height):Se(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{let me=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let pe=0;pe<me.length;pe++){let he=me[pe],$e=r.convert(he.format,he.colorSpace),ge=r.convert(he.type),De=T(he.internalFormat,$e,ge,he.colorSpace),Qe=ze(M);Q&&Se(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,De,M.width,M.height):Se(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,De,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,De,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);let me=n.get(M.depthTexture).__webglTexture,pe=ze(M);if(M.depthTexture.format===es)Se(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(M.depthTexture.format===ks)Se(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function qe(w){let M=n.get(w),Q=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Fe(M.__webglFramebuffer,w)}else if(Q){M.__webglDepthbuffer=[];for(let me=0;me<6;me++)t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[me]),M.__webglDepthbuffer[me]=i.createRenderbuffer(),Be(M.__webglDepthbuffer[me],w,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),Be(M.__webglDepthbuffer,w,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(w,M,Q){let me=n.get(w);M!==void 0&&He(me.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&qe(w)}function Y(w){let M=w.texture,Q=n.get(w),me=n.get(M);w.addEventListener("dispose",q),w.isWebGLMultipleRenderTargets!==!0&&(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=M.version,a.memory.textures++);let pe=w.isWebGLCubeRenderTarget===!0,he=w.isWebGLMultipleRenderTargets===!0,$e=d(w)||o;if(pe){Q.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(o&&M.mipmaps&&M.mipmaps.length>0){Q.__webglFramebuffer[ge]=[];for(let De=0;De<M.mipmaps.length;De++)Q.__webglFramebuffer[ge][De]=i.createFramebuffer()}else Q.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)Q.__webglFramebuffer[ge]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(he)if(s.drawBuffers){let ge=w.texture;for(let De=0,Qe=ge.length;De<Qe;De++){let tt=n.get(ge[De]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&Se(w)===!1){let ge=he?M:[M];Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let De=0;De<ge.length;De++){let Qe=ge[De];Q.__webglColorRenderbuffer[De]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[De]);let tt=r.convert(Qe.format,Qe.colorSpace),de=r.convert(Qe.type),at=T(Qe.internalFormat,tt,de,Qe.colorSpace,w.isXRRenderTarget===!0),I=ze(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,I,at,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Q.__webglColorRenderbuffer[De])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(Q.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),te(i.TEXTURE_CUBE_MAP,M,$e);for(let ge=0;ge<6;ge++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)He(Q.__webglFramebuffer[ge][De],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De);else He(Q.__webglFramebuffer[ge],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);b(M,$e)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){let ge=w.texture;for(let De=0,Qe=ge.length;De<Qe;De++){let tt=ge[De],de=n.get(tt);t.bindTexture(i.TEXTURE_2D,de.__webglTexture),te(i.TEXTURE_2D,tt,$e),He(Q.__webglFramebuffer,w,tt,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,0),b(tt,$e)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?ge=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ge,me.__webglTexture),te(ge,M,$e),o&&M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)He(Q.__webglFramebuffer[De],w,M,i.COLOR_ATTACHMENT0,ge,De);else He(Q.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,ge,0);b(M,$e)&&_(ge),t.unbindTexture()}w.depthBuffer&&qe(w)}function Ct(w){let M=d(w)||o,Q=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let me=0,pe=Q.length;me<pe;me++){let he=Q[me];if(b(he,M)){let $e=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ge=n.get(he).__webglTexture;t.bindTexture($e,ge),_($e),t.unbindTexture()}}}function Ue(w){if(o&&w.samples>0&&Se(w)===!1){let M=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],Q=w.width,me=w.height,pe=i.COLOR_BUFFER_BIT,he=[],$e=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(w),De=w.isWebGLMultipleRenderTargets===!0;if(De)for(let Qe=0;Qe<M.length;Qe++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Qe=0;Qe<M.length;Qe++){he.push(i.COLOR_ATTACHMENT0+Qe),w.depthBuffer&&he.push($e);let tt=ge.__ignoreDepthValues!==void 0?ge.__ignoreDepthValues:!1;if(tt===!1&&(w.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),De&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Qe]),tt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[$e]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[$e])),De){let de=n.get(M[Qe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,Q,me,0,0,Q,me,pe,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),De)for(let Qe=0;Qe<M.length;Qe++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Qe]);let tt=n.get(M[Qe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}}function ze(w){return Math.min(s.maxSamples,w.samples)}function Se(w){let M=n.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function _t(w){let M=a.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function Je(w,M){let Q=w.colorSpace,me=w.format,pe=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Zo||Q!==xi&&Q!==zn&&(It.getTransfer(Q)===Ot?o===!1?e.has("EXT_sRGB")===!0&&me===jn?(w.format=Zo,w.minFilter=kn,w.generateMipmaps=!1):M=ya.sRGBToLinear(M):(me!==jn||pe!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),M}this.allocateTextureUnit=U,this.resetTextureUnits=re,this.setTexture2D=j,this.setTexture2DArray=ie,this.setTexture3D=V,this.setTextureCube=J,this.rebindTextures=lt,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=He,this.useMultisampledRTT=Se}function E0(i,e,t){let n=t.isWebGL2;function s(r,a=zn){let o,l=It.getTransfer(a);if(r===Fi)return i.UNSIGNED_BYTE;if(r===Nh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Oh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===id)return i.BYTE;if(r===sd)return i.SHORT;if(r===Ol)return i.UNSIGNED_SHORT;if(r===Uh)return i.INT;if(r===Ii)return i.UNSIGNED_INT;if(r===Di)return i.FLOAT;if(r===fr)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===rd)return i.ALPHA;if(r===jn)return i.RGBA;if(r===ad)return i.LUMINANCE;if(r===od)return i.LUMINANCE_ALPHA;if(r===es)return i.DEPTH_COMPONENT;if(r===ks)return i.DEPTH_STENCIL;if(r===Zo)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ld)return i.RED;if(r===Fh)return i.RED_INTEGER;if(r===cd)return i.RG;if(r===Bh)return i.RG_INTEGER;if(r===kh)return i.RGBA_INTEGER;if(r===co||r===ho||r===uo||r===fo)if(l===Ot)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===co)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ho)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===fo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===co)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ho)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===uo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===fo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ac||r===oc||r===lc||r===cc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===ac)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===oc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===lc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===cc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===zh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===hc||r===uc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===hc)return l===Ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===uc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===dc||r===fc||r===pc||r===mc||r===gc||r===_c||r===vc||r===yc||r===xc||r===bc||r===Mc||r===Sc||r===wc||r===Ec)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===dc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===fc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===pc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===mc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_c)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===yc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===bc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Mc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Sc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wc)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ec)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===po||r===Tc||r===Ac)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===po)return l===Ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Tc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ac)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===hd||r===Cc||r===Rc||r===Pc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===po)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Cc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Rc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Pc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Qi?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var ul=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},on=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),u=this._getHandJoint(c,v);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dl=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,f=null,m=null,g=null,v=t.getContextAttributes(),d=null,u=null,b=[],_=[],T=new Oe,P=null,R=new fn;R.layers.enable(1),R.viewport=new Qt;let A=new fn;A.layers.enable(2),A.viewport=new Qt;let q=[R,A],x=new ul;x.layers.enable(1),x.layers.enable(2);let S=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ue=b[te];return ue===void 0&&(ue=new cr,b[te]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(te){let ue=b[te];return ue===void 0&&(ue=new cr,b[te]=ue),ue.getGripSpace()},this.getHand=function(te){let ue=b[te];return ue===void 0&&(ue=new cr,b[te]=ue),ue.getHandSpace()};function $(te){let ue=_.indexOf(te.inputSource);if(ue===-1)return;let Ce=b[ue];Ce!==void 0&&(Ce.update(te.inputSource,te.frame,c||a),Ce.dispatchEvent({type:te.type,data:te.inputSource}))}function re(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",U);for(let te=0;te<b.length;te++){let ue=_[te];ue!==null&&(_[te]=null,b[te].disconnect(ue))}S=null,H=null,e.setRenderTarget(d),m=null,f=null,p=null,s=null,u=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",re),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ue={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new bi(m.framebufferWidth,m.framebufferHeight,{format:jn,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ue=null,Ce=null,ke=null;v.depth&&(ke=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=v.stencil?ks:es,Ce=v.stencil?Qi:Ii);let He={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};p=new XRWebGLBinding(s,t),f=p.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),u=new bi(f.textureWidth,f.textureHeight,{format:jn,type:Fi,depthTexture:new Ra(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let Be=e.properties.get(u);Be.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(te){for(let ue=0;ue<te.removed.length;ue++){let Ce=te.removed[ue],ke=_.indexOf(Ce);ke>=0&&(_[ke]=null,b[ke].disconnect(Ce))}for(let ue=0;ue<te.added.length;ue++){let Ce=te.added[ue],ke=_.indexOf(Ce);if(ke===-1){for(let Be=0;Be<b.length;Be++)if(Be>=_.length){_.push(Ce),ke=Be;break}else if(_[Be]===null){_[Be]=Ce,ke=Be;break}if(ke===-1)break}let He=b[ke];He&&He.connect(Ce)}}let W=new F,j=new F;function ie(te,ue,Ce){W.setFromMatrixPosition(ue.matrixWorld),j.setFromMatrixPosition(Ce.matrixWorld);let ke=W.distanceTo(j),He=ue.projectionMatrix.elements,Be=Ce.projectionMatrix.elements,Fe=He[14]/(He[10]-1),qe=He[14]/(He[10]+1),lt=(He[9]+1)/He[5],Y=(He[9]-1)/He[5],Ct=(He[8]-1)/He[0],Ue=(Be[8]+1)/Be[0],ze=Fe*Ct,Se=Fe*Ue,_t=ke/(-Ct+Ue),Je=_t*-Ct;ue.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Je),te.translateZ(_t),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert();let w=Fe+_t,M=qe+_t,Q=ze-Je,me=Se+(ke-Je),pe=lt*qe/M*w,he=Y*qe/M*w;te.projectionMatrix.makePerspective(Q,me,pe,he,w,M),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}function V(te,ue){ue===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ue.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;x.near=A.near=R.near=te.near,x.far=A.far=R.far=te.far,(S!==x.near||H!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),S=x.near,H=x.far);let ue=te.parent,Ce=x.cameras;V(x,ue);for(let ke=0;ke<Ce.length;ke++)V(Ce[ke],ue);Ce.length===2?ie(x,R,A):x.projectionMatrix.copy(R.projectionMatrix),J(te,x,ue)};function J(te,ue,Ce){Ce===null?te.matrix.copy(ue.matrixWorld):(te.matrix.copy(Ce.matrixWorld),te.matrix.invert(),te.matrix.multiply(ue.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ue.projectionMatrix),te.projectionMatrixInverse.copy(ue.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=pr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=te)};let ae=null;function oe(te,ue){if(h=ue.getViewerPose(c||a),g=ue,h!==null){let Ce=h.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let ke=!1;Ce.length!==x.cameras.length&&(x.cameras.length=0,ke=!0);for(let He=0;He<Ce.length;He++){let Be=Ce[He],Fe=null;if(m!==null)Fe=m.getViewport(Be);else{let lt=p.getViewSubImage(f,Be);Fe=lt.viewport,He===0&&(e.setRenderTargetTextures(u,lt.colorTexture,f.ignoreDepthValues?void 0:lt.depthStencilTexture),e.setRenderTarget(u))}let qe=q[He];qe===void 0&&(qe=new fn,qe.layers.enable(He),qe.viewport=new Qt,q[He]=qe),qe.matrix.fromArray(Be.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Be.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),He===0&&(x.matrix.copy(qe.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ke===!0&&x.cameras.push(qe)}}for(let Ce=0;Ce<b.length;Ce++){let ke=_[Ce],He=b[Ce];ke!==null&&He!==void 0&&He.update(ke,ue,c||a)}ae&&ae(te,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let ve=new Xh;ve.setAnimationLoop(oe),this.setAnimationLoop=function(te){ae=te},this.dispose=function(){}}};function A0(i,e){function t(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,Wh(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,b,_,T){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(d,u):u.isMeshToonMaterial?(r(d,u),p(d,u)):u.isMeshPhongMaterial?(r(d,u),h(d,u)):u.isMeshStandardMaterial?(r(d,u),f(d,u),u.isMeshPhysicalMaterial&&m(d,u,T)):u.isMeshMatcapMaterial?(r(d,u),g(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),v(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(a(d,u),u.isLineDashedMaterial&&o(d,u)):u.isPointsMaterial?l(d,u,b,_):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,t(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===xn&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,t(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===xn&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,t(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,t(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let b=e.get(u).envMap;if(b&&(d.envMap.value=b,d.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap){d.lightMap.value=u.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=u.lightMapIntensity*_,t(u.lightMap,d.lightMapTransform)}u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,d.aoMapTransform))}function a(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform))}function o(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,b,_){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*b,d.scale.value=_*.5,u.map&&(d.map.value=u.map,t(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function p(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function f(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,d.roughnessMapTransform)),e.get(u).envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function m(d,u,b){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===xn&&d.clearcoatNormalScale.value.negate())),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,u){u.matcap&&(d.matcap.value=u.matcap)}function v(d,u){let b=e.get(u).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C0(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,_){let T=_.program;n.uniformBlockBinding(b,T)}function c(b,_){let T=s[b.id];T===void 0&&(g(b),T=h(b),s[b.id]=T,b.addEventListener("dispose",d));let P=_.program;n.updateUBOMapping(b,P);let R=e.render.frame;r[b.id]!==R&&(f(b),r[b.id]=R)}function h(b){let _=p();b.__bindingPointIndex=_;let T=i.createBuffer(),P=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,T),T}function p(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=s[b.id],T=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let R=0,A=T.length;R<A;R++){let q=Array.isArray(T[R])?T[R]:[T[R]];for(let x=0,S=q.length;x<S;x++){let H=q[x];if(m(H,R,x,P)===!0){let $=H.__offset,re=Array.isArray(H.value)?H.value:[H.value],U=0;for(let W=0;W<re.length;W++){let j=re[W],ie=v(j);typeof j=="number"||typeof j=="boolean"?(H.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,$+U,H.__data)):j.isMatrix3?(H.__data[0]=j.elements[0],H.__data[1]=j.elements[1],H.__data[2]=j.elements[2],H.__data[3]=0,H.__data[4]=j.elements[3],H.__data[5]=j.elements[4],H.__data[6]=j.elements[5],H.__data[7]=0,H.__data[8]=j.elements[6],H.__data[9]=j.elements[7],H.__data[10]=j.elements[8],H.__data[11]=0):(j.toArray(H.__data,U),U+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,_,T,P){let R=b.value,A=_+"_"+T;if(P[A]===void 0)return typeof R=="number"||typeof R=="boolean"?P[A]=R:P[A]=R.clone(),!0;{let q=P[A];if(typeof R=="number"||typeof R=="boolean"){if(q!==R)return P[A]=R,!0}else if(q.equals(R)===!1)return q.copy(R),!0}return!1}function g(b){let _=b.uniforms,T=0,P=16;for(let A=0,q=_.length;A<q;A++){let x=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,H=x.length;S<H;S++){let $=x[S],re=Array.isArray($.value)?$.value:[$.value];for(let U=0,W=re.length;U<W;U++){let j=re[U],ie=v(j),V=T%P;V!==0&&P-V<ie.boundary&&(T+=P-V),$.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=T,T+=ie.storage}}}let R=T%P;return R>0&&(T+=P-R),b.__size=T,b.__cache={},this}function v(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function d(b){let _=b.target;_.removeEventListener("dispose",d);let T=a.indexOf(_.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var vr=class{constructor(e={}){let{canvas:t=Od(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),g=new Int32Array(4),v=null,d=null,u=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this._useLegacyLights=!1,this.toneMapping=Oi,this.toneMappingExposure=1;let _=this,T=!1,P=0,R=0,A=null,q=-1,x=null,S=new Qt,H=new Qt,$=null,re=new ft(0),U=0,W=t.width,j=t.height,ie=1,V=null,J=null,ae=new Qt(0,0,W,j),oe=new Qt(0,0,W,j),ve=!1,te=new Aa,ue=!1,Ce=!1,ke=null,He=new Ht,Be=new Oe,Fe=new F,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function lt(){return A===null?ie:1}let Y=n;function Ct(y,N){for(let C=0;C<y.length;C++){let O=y[C],E=t.getContext(O,N);if(E!==null)return E}return null}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nl}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",k,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),Y===null){let N=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&N.shift(),Y=Ct(N,y),Y===null)throw Ct(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Y.getShaderPrecisionFormat===void 0&&(Y.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ue,ze,Se,_t,Je,w,M,Q,me,pe,he,$e,ge,De,Qe,tt,de,at,I,se,ye,xe,Ye,rt;function ht(){Ue=new qm(Y),ze=new Hm(Y,Ue,e),Ue.init(ze),xe=new E0(Y,Ue,ze),Se=new S0(Y,Ue,ze),_t=new Zm(Y),Je=new u0,w=new w0(Y,Ue,Se,Je,ze,xe,_t),M=new $m(_),Q=new Xm(_),me=new sf(Y,ze),Ye=new km(Y,Ue,me,ze),pe=new Ym(Y,me,_t,Ye),he=new eg(Y,pe,me,_t),I=new Qm(Y,ze,w),tt=new Vm(Je),$e=new h0(_,M,Q,Ue,ze,Ye,tt),ge=new A0(_,Je),De=new f0,Qe=new y0(Ue,ze),at=new Bm(_,M,Q,Se,he,f,l),de=new M0(_,he,ze),rt=new C0(Y,_t,ze,Se),se=new zm(Y,Ue,_t,ze),ye=new jm(Y,Ue,_t,ze),_t.programs=$e.programs,_.capabilities=ze,_.extensions=Ue,_.properties=Je,_.renderLists=De,_.shadowMap=de,_.state=Se,_.info=_t}ht();let We=new dl(_,Y);this.xr=We,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let y=Ue.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ue.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(y){y!==void 0&&(ie=y,this.setSize(W,j,!1))},this.getSize=function(y){return y.set(W,j)},this.setSize=function(y,N,C=!0){if(We.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=y,j=N,t.width=Math.floor(y*ie),t.height=Math.floor(N*ie),C===!0&&(t.style.width=y+"px",t.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(W*ie,j*ie).floor()},this.setDrawingBufferSize=function(y,N,C){W=y,j=N,ie=C,t.width=Math.floor(y*C),t.height=Math.floor(N*C),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(S)},this.getViewport=function(y){return y.copy(ae)},this.setViewport=function(y,N,C,O){y.isVector4?ae.set(y.x,y.y,y.z,y.w):ae.set(y,N,C,O),Se.viewport(S.copy(ae).multiplyScalar(ie).floor())},this.getScissor=function(y){return y.copy(oe)},this.setScissor=function(y,N,C,O){y.isVector4?oe.set(y.x,y.y,y.z,y.w):oe.set(y,N,C,O),Se.scissor(H.copy(oe).multiplyScalar(ie).floor())},this.getScissorTest=function(){return ve},this.setScissorTest=function(y){Se.setScissorTest(ve=y)},this.setOpaqueSort=function(y){V=y},this.setTransparentSort=function(y){J=y},this.getClearColor=function(y){return y.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(y=!0,N=!0,C=!0){let O=0;if(y){let E=!1;if(A!==null){let ee=A.texture.format;E=ee===kh||ee===Bh||ee===Fh}if(E){let ee=A.texture.type,_e=ee===Fi||ee===Ii||ee===Ol||ee===Qi||ee===Nh||ee===Oh,fe=at.getClearColor(),Le=at.getClearAlpha(),Ne=fe.r,je=fe.g,Ge=fe.b;_e?(m[0]=Ne,m[1]=je,m[2]=Ge,m[3]=Le,Y.clearBufferuiv(Y.COLOR,0,m)):(g[0]=Ne,g[1]=je,g[2]=Ge,g[3]=Le,Y.clearBufferiv(Y.COLOR,0,g))}else O|=Y.COLOR_BUFFER_BIT}N&&(O|=Y.DEPTH_BUFFER_BIT),C&&(O|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",k,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),De.dispose(),Qe.dispose(),Je.dispose(),M.dispose(),Q.dispose(),he.dispose(),Ye.dispose(),rt.dispose(),$e.dispose(),We.dispose(),We.removeEventListener("sessionstart",Z),We.removeEventListener("sessionend",G),ke&&(ke.dispose(),ke=null),le.stop()};function we(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let y=_t.autoReset,N=de.enabled,C=de.autoUpdate,O=de.needsUpdate,E=de.type;ht(),_t.autoReset=y,de.enabled=N,de.autoUpdate=C,de.needsUpdate=O,de.type=E}function Ee(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Me(y){let N=y.target;N.removeEventListener("dispose",Me),Ke(N)}function Ke(y){Ve(y),Je.remove(y)}function Ve(y){let N=Je.get(y).programs;N!==void 0&&(N.forEach(function(C){$e.releaseProgram(C)}),y.isShaderMaterial&&$e.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,C,O,E,ee){N===null&&(N=qe);let _e=E.isMesh&&E.matrixWorld.determinant()<0,fe=B(y,N,C,O,E);Se.setMaterial(O,_e);let Le=C.index,Ne=1;if(O.wireframe===!0){if(Le=pe.getWireframeAttribute(C),Le===void 0)return;Ne=2}let je=C.drawRange,Ge=C.attributes.position,Ze=je.start*Ne,Tt=(je.start+je.count)*Ne;ee!==null&&(Ze=Math.max(Ze,ee.start*Ne),Tt=Math.min(Tt,(ee.start+ee.count)*Ne)),Le!==null?(Ze=Math.max(Ze,0),Tt=Math.min(Tt,Le.count)):Ge!=null&&(Ze=Math.max(Ze,0),Tt=Math.min(Tt,Ge.count));let Rt=Tt-Ze;if(Rt<0||Rt===1/0)return;Ye.setup(E,O,fe,C,Le);let Yt,At=se;if(Le!==null&&(Yt=me.get(Le),At=ye,At.setIndex(Yt)),E.isMesh)O.wireframe===!0?(Se.setLineWidth(O.wireframeLinewidth*lt()),At.setMode(Y.LINES)):At.setMode(Y.TRIANGLES);else if(E.isLine){let K=O.linewidth;K===void 0&&(K=1),Se.setLineWidth(K*lt()),E.isLineSegments?At.setMode(Y.LINES):E.isLineLoop?At.setMode(Y.LINE_LOOP):At.setMode(Y.LINE_STRIP)}else E.isPoints?At.setMode(Y.POINTS):E.isSprite&&At.setMode(Y.TRIANGLES);if(E.isBatchedMesh)At.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else if(E.isInstancedMesh)At.renderInstances(Ze,Rt,E.count);else if(C.isInstancedBufferGeometry){let K=C._maxInstanceCount!==void 0?C._maxInstanceCount:1/0,Pe=Math.min(C.instanceCount,K);At.renderInstances(Ze,Rt,Pe)}else At.render(Ze,Rt)};function ut(y,N,C){y.transparent===!0&&y.side===Kt&&y.forceSinglePass===!1?(y.side=xn,y.needsUpdate=!0,Te(y,N,C),y.side=Bi,y.needsUpdate=!0,Te(y,N,C),y.side=Kt):Te(y,N,C)}this.compile=function(y,N,C=null){C===null&&(C=y),d=Qe.get(C),d.init(),b.push(d),C.traverseVisible(function(E){E.isLight&&E.layers.test(N.layers)&&(d.pushLight(E),E.castShadow&&d.pushShadow(E))}),y!==C&&y.traverseVisible(function(E){E.isLight&&E.layers.test(N.layers)&&(d.pushLight(E),E.castShadow&&d.pushShadow(E))}),d.setupLights(_._useLegacyLights);let O=new Set;return y.traverse(function(E){let ee=E.material;if(ee)if(Array.isArray(ee))for(let _e=0;_e<ee.length;_e++){let fe=ee[_e];ut(fe,C,E),O.add(fe)}else ut(ee,C,E),O.add(ee)}),b.pop(),d=null,O},this.compileAsync=function(y,N,C=null){let O=this.compile(y,N,C);return new Promise(E=>{function ee(){if(O.forEach(function(_e){Je.get(_e).currentProgram.isReady()&&O.delete(_e)}),O.size===0){E(y);return}setTimeout(ee,10)}Ue.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let L=null;function ne(y){L&&L(y)}function Z(){le.stop()}function G(){le.start()}let le=new Xh;le.setAnimationLoop(ne),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(y){L=y,We.setAnimationLoop(y),y===null?le.stop():le.start()},We.addEventListener("sessionstart",Z),We.addEventListener("sessionend",G),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(We.cameraAutoUpdate===!0&&We.updateCamera(N),N=We.getCamera()),y.isScene===!0&&y.onBeforeRender(_,y,N,A),d=Qe.get(y,b.length),d.init(),b.push(d),He.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),te.setFromProjectionMatrix(He),Ce=this.localClippingEnabled,ue=tt.init(this.clippingPlanes,Ce),v=De.get(y,u.length),v.init(),u.push(v),be(y,N,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(V,J),this.info.render.frame++,ue===!0&&tt.beginShadows();let C=d.state.shadowsArray;if(de.render(C,y,N),ue===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset(),at.render(v,y),d.setupLights(_._useLegacyLights),N.isArrayCamera){let O=N.cameras;for(let E=0,ee=O.length;E<ee;E++){let _e=O[E];et(v,y,_e,_e.viewport)}}else et(v,y,N);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),y.isScene===!0&&y.onAfterRender(_,y,N),Ye.resetDefaultState(),q=-1,x=null,b.pop(),b.length>0?d=b[b.length-1]:d=null,u.pop(),u.length>0?v=u[u.length-1]:v=null};function be(y,N,C,O){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)C=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||te.intersectsSprite(y)){O&&Fe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(He);let _e=he.update(y),fe=y.material;fe.visible&&v.push(y,_e,fe,C,Fe.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||te.intersectsObject(y))){let _e=he.update(y),fe=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Fe.copy(y.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Fe.copy(_e.boundingSphere.center)),Fe.applyMatrix4(y.matrixWorld).applyMatrix4(He)),Array.isArray(fe)){let Le=_e.groups;for(let Ne=0,je=Le.length;Ne<je;Ne++){let Ge=Le[Ne],Ze=fe[Ge.materialIndex];Ze&&Ze.visible&&v.push(y,_e,Ze,C,Fe.z,Ge)}}else fe.visible&&v.push(y,_e,fe,C,Fe.z,null)}}let ee=y.children;for(let _e=0,fe=ee.length;_e<fe;_e++)be(ee[_e],N,C,O)}function et(y,N,C,O){let E=y.opaque,ee=y.transmissive,_e=y.transparent;d.setupLightsView(C),ue===!0&&tt.setGlobalState(_.clippingPlanes,C),ee.length>0&&nt(E,ee,N,C),O&&Se.viewport(S.copy(O)),E.length>0&&wt(E,N,C),ee.length>0&&wt(ee,N,C),_e.length>0&&wt(_e,N,C),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function nt(y,N,C,O){if((C.isScene===!0?C.overrideMaterial:null)!==null)return;let ee=ze.isWebGL2;ke===null&&(ke=new bi(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")?fr:Fi,minFilter:dr,samples:ee?4:0})),_.getDrawingBufferSize(Be),ee?ke.setSize(Be.x,Be.y):ke.setSize(_a(Be.x),_a(Be.y));let _e=_.getRenderTarget();_.setRenderTarget(ke),_.getClearColor(re),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();let fe=_.toneMapping;_.toneMapping=Oi,wt(y,C,O),w.updateMultisampleRenderTarget(ke),w.updateRenderTargetMipmap(ke);let Le=!1;for(let Ne=0,je=N.length;Ne<je;Ne++){let Ge=N[Ne],Ze=Ge.object,Tt=Ge.geometry,Rt=Ge.material,Yt=Ge.group;if(Rt.side===Kt&&Ze.layers.test(O.layers)){let At=Rt.side;Rt.side=xn,Rt.needsUpdate=!0,Et(Ze,C,O,Tt,Rt,Yt),Rt.side=At,Rt.needsUpdate=!0,Le=!0}}Le===!0&&(w.updateMultisampleRenderTarget(ke),w.updateRenderTargetMipmap(ke)),_.setRenderTarget(_e),_.setClearColor(re,U),_.toneMapping=fe}function wt(y,N,C){let O=N.isScene===!0?N.overrideMaterial:null;for(let E=0,ee=y.length;E<ee;E++){let _e=y[E],fe=_e.object,Le=_e.geometry,Ne=O===null?_e.material:O,je=_e.group;fe.layers.test(C.layers)&&Et(fe,N,C,Le,Ne,je)}}function Et(y,N,C,O,E,ee){y.onBeforeRender(_,N,C,O,E,ee),y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),E.onBeforeRender(_,N,C,O,y,ee),E.transparent===!0&&E.side===Kt&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,_.renderBufferDirect(C,N,O,E,y,ee),E.side=Bi,E.needsUpdate=!0,_.renderBufferDirect(C,N,O,E,y,ee),E.side=Kt):_.renderBufferDirect(C,N,O,E,y,ee),y.onAfterRender(_,N,C,O,E,ee)}function Te(y,N,C){N.isScene!==!0&&(N=qe);let O=Je.get(y),E=d.state.lights,ee=d.state.shadowsArray,_e=E.state.version,fe=$e.getParameters(y,E.state,ee,N,C),Le=$e.getProgramCacheKey(fe),Ne=O.programs;O.environment=y.isMeshStandardMaterial?N.environment:null,O.fog=N.fog,O.envMap=(y.isMeshStandardMaterial?Q:M).get(y.envMap||O.environment),Ne===void 0&&(y.addEventListener("dispose",Me),Ne=new Map,O.programs=Ne);let je=Ne.get(Le);if(je!==void 0){if(O.currentProgram===je&&O.lightsStateVersion===_e)return z(y,fe),je}else fe.uniforms=$e.getUniforms(y),y.onBuild(C,fe,_),y.onBeforeCompile(fe,_),je=$e.acquireProgram(fe,Le),Ne.set(Le,je),O.uniforms=fe.uniforms;let Ge=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ge.clippingPlanes=tt.uniform),z(y,fe),O.needsLights=Ae(y),O.lightsStateVersion=_e,O.needsLights&&(Ge.ambientLightColor.value=E.state.ambient,Ge.lightProbe.value=E.state.probe,Ge.directionalLights.value=E.state.directional,Ge.directionalLightShadows.value=E.state.directionalShadow,Ge.spotLights.value=E.state.spot,Ge.spotLightShadows.value=E.state.spotShadow,Ge.rectAreaLights.value=E.state.rectArea,Ge.ltc_1.value=E.state.rectAreaLTC1,Ge.ltc_2.value=E.state.rectAreaLTC2,Ge.pointLights.value=E.state.point,Ge.pointLightShadows.value=E.state.pointShadow,Ge.hemisphereLights.value=E.state.hemi,Ge.directionalShadowMap.value=E.state.directionalShadowMap,Ge.directionalShadowMatrix.value=E.state.directionalShadowMatrix,Ge.spotShadowMap.value=E.state.spotShadowMap,Ge.spotLightMatrix.value=E.state.spotLightMatrix,Ge.spotLightMap.value=E.state.spotLightMap,Ge.pointShadowMap.value=E.state.pointShadowMap,Ge.pointShadowMatrix.value=E.state.pointShadowMatrix),O.currentProgram=je,O.uniformsList=null,je}function ct(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Os.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function z(y,N){let C=Je.get(y);C.outputColorSpace=N.outputColorSpace,C.batching=N.batching,C.instancing=N.instancing,C.instancingColor=N.instancingColor,C.skinning=N.skinning,C.morphTargets=N.morphTargets,C.morphNormals=N.morphNormals,C.morphColors=N.morphColors,C.morphTargetsCount=N.morphTargetsCount,C.numClippingPlanes=N.numClippingPlanes,C.numIntersection=N.numClipIntersection,C.vertexAlphas=N.vertexAlphas,C.vertexTangents=N.vertexTangents,C.toneMapping=N.toneMapping}function B(y,N,C,O,E){N.isScene!==!0&&(N=qe),w.resetTextureUnits();let ee=N.fog,_e=O.isMeshStandardMaterial?N.environment:null,fe=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xi,Le=(O.isMeshStandardMaterial?Q:M).get(O.envMap||_e),Ne=O.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,je=!!C.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ge=!!C.morphAttributes.position,Ze=!!C.morphAttributes.normal,Tt=!!C.morphAttributes.color,Rt=Oi;O.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Rt=_.toneMapping);let Yt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,At=Yt!==void 0?Yt.length:0,K=Je.get(O),Pe=d.state.lights;if(ue===!0&&(Ce===!0||y!==x)){let Pt=y===x&&O.id===q;tt.setState(O,y,Pt)}let Ie=!1;O.version===K.__version?(K.needsLights&&K.lightsStateVersion!==Pe.state.version||K.outputColorSpace!==fe||E.isBatchedMesh&&K.batching===!1||!E.isBatchedMesh&&K.batching===!0||E.isInstancedMesh&&K.instancing===!1||!E.isInstancedMesh&&K.instancing===!0||E.isSkinnedMesh&&K.skinning===!1||!E.isSkinnedMesh&&K.skinning===!0||E.isInstancedMesh&&K.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&K.instancingColor===!1&&E.instanceColor!==null||K.envMap!==Le||O.fog===!0&&K.fog!==ee||K.numClippingPlanes!==void 0&&(K.numClippingPlanes!==tt.numPlanes||K.numIntersection!==tt.numIntersection)||K.vertexAlphas!==Ne||K.vertexTangents!==je||K.morphTargets!==Ge||K.morphNormals!==Ze||K.morphColors!==Tt||K.toneMapping!==Rt||ze.isWebGL2===!0&&K.morphTargetsCount!==At)&&(Ie=!0):(Ie=!0,K.__version=O.version);let ot=K.currentProgram;Ie===!0&&(ot=Te(O,N,E));let vt=!1,st=!1,yt=!1,it=ot.getUniforms(),xt=K.uniforms;if(Se.useProgram(ot.program)&&(vt=!0,st=!0,yt=!0),O.id!==q&&(q=O.id,st=!0),vt||x!==y){it.setValue(Y,"projectionMatrix",y.projectionMatrix),it.setValue(Y,"viewMatrix",y.matrixWorldInverse);let Pt=it.map.cameraPosition;Pt!==void 0&&Pt.setValue(Y,Fe.setFromMatrixPosition(y.matrixWorld)),ze.logarithmicDepthBuffer&&it.setValue(Y,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&it.setValue(Y,"isOrthographic",y.isOrthographicCamera===!0),x!==y&&(x=y,st=!0,yt=!0)}if(E.isSkinnedMesh){it.setOptional(Y,E,"bindMatrix"),it.setOptional(Y,E,"bindMatrixInverse");let Pt=E.skeleton;Pt&&(ze.floatVertexTextures?(Pt.boneTexture===null&&Pt.computeBoneTexture(),it.setValue(Y,"boneTexture",Pt.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}E.isBatchedMesh&&(it.setOptional(Y,E,"batchingTexture"),it.setValue(Y,"batchingTexture",E._matricesTexture,w));let St=C.morphAttributes;if((St.position!==void 0||St.normal!==void 0||St.color!==void 0&&ze.isWebGL2===!0)&&I.update(E,C,ot),(st||K.receiveShadow!==E.receiveShadow)&&(K.receiveShadow=E.receiveShadow,it.setValue(Y,"receiveShadow",E.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(xt.envMap.value=Le,xt.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),st&&(it.setValue(Y,"toneMappingExposure",_.toneMappingExposure),K.needsLights&&ce(xt,yt),ee&&O.fog===!0&&ge.refreshFogUniforms(xt,ee),ge.refreshMaterialUniforms(xt,O,ie,j,ke),Os.upload(Y,ct(K),xt,w)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Os.upload(Y,ct(K),xt,w),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&it.setValue(Y,"center",E.center),it.setValue(Y,"modelViewMatrix",E.modelViewMatrix),it.setValue(Y,"normalMatrix",E.normalMatrix),it.setValue(Y,"modelMatrix",E.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let Pt=O.uniformsGroups;for(let $n=0,en=Pt.length;$n<en;$n++)if(ze.isWebGL2){let tn=Pt[$n];rt.update(tn,ot),rt.bind(tn,ot)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ot}function ce(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Ae(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(y,N,C){Je.get(y.texture).__webglTexture=N,Je.get(y.depthTexture).__webglTexture=C;let O=Je.get(y);O.__hasExternalTextures=!0,O.__hasExternalTextures&&(O.__autoAllocateDepthBuffer=C===void 0,O.__autoAllocateDepthBuffer||Ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(y,N){let C=Je.get(y);C.__webglFramebuffer=N,C.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,C=0){A=y,P=N,R=C;let O=!0,E=null,ee=!1,_e=!1;if(y){let Le=Je.get(y);Le.__useDefaultFramebuffer!==void 0?(Se.bindFramebuffer(Y.FRAMEBUFFER,null),O=!1):Le.__webglFramebuffer===void 0?w.setupRenderTarget(y):Le.__hasExternalTextures&&w.rebindTextures(y,Je.get(y.texture).__webglTexture,Je.get(y.depthTexture).__webglTexture);let Ne=y.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(_e=!0);let je=Je.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(je[N])?E=je[N][C]:E=je[N],ee=!0):ze.isWebGL2&&y.samples>0&&w.useMultisampledRTT(y)===!1?E=Je.get(y).__webglMultisampledFramebuffer:Array.isArray(je)?E=je[C]:E=je,S.copy(y.viewport),H.copy(y.scissor),$=y.scissorTest}else S.copy(ae).multiplyScalar(ie).floor(),H.copy(oe).multiplyScalar(ie).floor(),$=ve;if(Se.bindFramebuffer(Y.FRAMEBUFFER,E)&&ze.drawBuffers&&O&&Se.drawBuffers(y,E),Se.viewport(S),Se.scissor(H),Se.setScissorTest($),ee){let Le=Je.get(y.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+N,Le.__webglTexture,C)}else if(_e){let Le=Je.get(y.texture),Ne=N||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Le.__webglTexture,C||0,Ne)}q=-1},this.readRenderTargetPixels=function(y,N,C,O,E,ee,_e){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=Je.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&_e!==void 0&&(fe=fe[_e]),fe){Se.bindFramebuffer(Y.FRAMEBUFFER,fe);try{let Le=y.texture,Ne=Le.format,je=Le.type;if(Ne!==jn&&xe.convert(Ne)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ge=je===fr&&(Ue.has("EXT_color_buffer_half_float")||ze.isWebGL2&&Ue.has("EXT_color_buffer_float"));if(je!==Fi&&xe.convert(je)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_TYPE)&&!(je===Di&&(ze.isWebGL2||Ue.has("OES_texture_float")||Ue.has("WEBGL_color_buffer_float")))&&!Ge){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-O&&C>=0&&C<=y.height-E&&Y.readPixels(N,C,O,E,xe.convert(Ne),xe.convert(je),ee)}finally{let Le=A!==null?Je.get(A).__webglFramebuffer:null;Se.bindFramebuffer(Y.FRAMEBUFFER,Le)}}},this.copyFramebufferToTexture=function(y,N,C=0){let O=Math.pow(2,-C),E=Math.floor(N.image.width*O),ee=Math.floor(N.image.height*O);w.setTexture2D(N,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,C,0,0,y.x,y.y,E,ee),Se.unbindTexture()},this.copyTextureToTexture=function(y,N,C,O=0){let E=N.image.width,ee=N.image.height,_e=xe.convert(C.format),fe=xe.convert(C.type);w.setTexture2D(C,0),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,C.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,C.unpackAlignment),N.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,O,y.x,y.y,E,ee,_e,fe,N.image.data):N.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,O,y.x,y.y,N.mipmaps[0].width,N.mipmaps[0].height,_e,N.mipmaps[0].data):Y.texSubImage2D(Y.TEXTURE_2D,O,y.x,y.y,_e,fe,N.image),O===0&&C.generateMipmaps&&Y.generateMipmap(Y.TEXTURE_2D),Se.unbindTexture()},this.copyTextureToTexture3D=function(y,N,C,O,E=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ee=y.max.x-y.min.x+1,_e=y.max.y-y.min.y+1,fe=y.max.z-y.min.z+1,Le=xe.convert(O.format),Ne=xe.convert(O.type),je;if(O.isData3DTexture)w.setTexture3D(O,0),je=Y.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)w.setTexture2DArray(O,0),je=Y.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,O.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,O.unpackAlignment);let Ge=Y.getParameter(Y.UNPACK_ROW_LENGTH),Ze=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),Tt=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Rt=Y.getParameter(Y.UNPACK_SKIP_ROWS),Yt=Y.getParameter(Y.UNPACK_SKIP_IMAGES),At=C.isCompressedTexture?C.mipmaps[E]:C.image;Y.pixelStorei(Y.UNPACK_ROW_LENGTH,At.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,At.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,y.min.x),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,y.min.y),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,y.min.z),C.isDataTexture||C.isData3DTexture?Y.texSubImage3D(je,E,N.x,N.y,N.z,ee,_e,fe,Le,Ne,At.data):C.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Y.compressedTexSubImage3D(je,E,N.x,N.y,N.z,ee,_e,fe,Le,At.data)):Y.texSubImage3D(je,E,N.x,N.y,N.z,ee,_e,fe,Le,Ne,At),Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Ge),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ze),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Tt),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Rt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Yt),E===0&&O.generateMipmaps&&Y.generateMipmap(je),Se.unbindTexture()},this.initTexture=function(y){y.isCubeTexture?w.setTextureCube(y,0):y.isData3DTexture?w.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?w.setTexture2DArray(y,0):w.setTexture2D(y,0),Se.unbindTexture()},this.resetState=function(){P=0,R=0,A=null,Se.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Fl?"display-p3":"srgb",t.unpackColorSpace=It.workingColorSpace===Wa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Jt?ts:Hh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ts?Jt:xi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},fl=class extends vr{};fl.prototype.isWebGL1Renderer=!0;var Pa=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},pl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new F,La=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new An(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yr=class extends Mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rs,ir=new F,Ps=new F,Ls=new F,Is=new Oe,sr=new Oe,Kh=new Ht,na=new F,rr=new F,ia=new F,xh=new Oe,Bo=new Oe,bh=new Oe,Ia=class extends bn{constructor(e=new yr){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pl(t,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new La(n,3,0,!1)),Rs.setAttribute("uv",new La(n,2,3,!1))}this.geometry=Rs,this.material=e,this.center=new Oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),Kh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;sa(na.set(-.5,-.5,0),Ls,a,Ps,s,r),sa(rr.set(.5,-.5,0),Ls,a,Ps,s,r),sa(ia.set(.5,.5,0),Ls,a,Ps,s,r),xh.set(0,0),Bo.set(1,0),bh.set(1,1);let o=e.ray.intersectTriangle(na,rr,ia,!1,ir);if(o===null&&(sa(rr.set(-.5,.5,0),Ls,a,Ps,s,r),Bo.set(0,1),o=e.ray.intersectTriangle(na,ia,rr,!1,ir),o===null))return;let l=e.ray.origin.distanceTo(ir);l<e.near||l>e.far||t.push({distance:l,point:ir.clone(),uv:Ki.getInterpolation(ir,na,rr,ia,xh,Bo,bh,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function sa(i,e,t,n,s,r){Is.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(sr.x=r*Is.x-s*Is.y,sr.y=s*Is.x+r*Is.y):sr.copy(Is),i.copy(e),i.x+=sr.x,i.y+=sr.y,i.applyMatrix4(Kh)}var Hs=class extends Mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mh=new F,Sh=new F,wh=new Ht,ko=new ki,ra=new ns,Da=class extends bn{constructor(e=new kt,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Mh.fromBufferAttribute(t,s-1),Sh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Mh.distanceTo(Sh);e.setAttribute("lineDistance",new Mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;wh.copy(s).invert(),ko.copy(e.ray).applyMatrix4(wh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new F,h=new F,p=new F,f=new F,m=this.isLineSegments?2:1,g=n.index,d=n.attributes.position;if(g!==null){let u=Math.max(0,a.start),b=Math.min(g.count,a.start+a.count);for(let _=u,T=b-1;_<T;_+=m){let P=g.getX(_),R=g.getX(_+1);if(c.fromBufferAttribute(d,P),h.fromBufferAttribute(d,R),ko.distanceSqToSegment(c,h,f,p)>l)continue;f.applyMatrix4(this.matrixWorld);let q=e.ray.origin.distanceTo(f);q<e.near||q>e.far||t.push({distance:q,point:p.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,a.start),b=Math.min(d.count,a.start+a.count);for(let _=u,T=b-1;_<T;_+=m){if(c.fromBufferAttribute(d,_),h.fromBufferAttribute(d,_+1),ko.distanceSqToSegment(c,h,f,p)>l)continue;f.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(f);R<e.near||R>e.far||t.push({distance:R,point:p.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Eh=new F,Th=new F,Ua=class extends Da{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Eh.fromBufferAttribute(t,s),Th.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Eh.distanceTo(Th);e.setAttribute("lineDistance",new Mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Na=class extends Da{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xr=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ah=new Ht,ml=new ki,aa=new ns,oa=new F,br=class extends bn{constructor(e=new kt,t=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;Ah.copy(s).invert(),ml.copy(e.ray).applyMatrix4(Ah);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=f,v=m;g<v;g++){let d=c.getX(g);oa.fromBufferAttribute(p,d),Ch(oa,d,l,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let g=f,v=m;g<v;g++)oa.fromBufferAttribute(p,g),Ch(oa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ch(i,e,t,n,s,r,a){let o=ml.distanceSqToPoint(i);if(o<t){let l=new F;ml.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Oa=class extends Hn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Oe:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,s=[],r=[],a=[],o=new F,l=new Ht;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Xt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fa=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new Oe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*p+this.aX,c=f*p+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gl=class extends Fa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+p)+(l-o)/p;f*=h,m*=h,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var la=new F,zo=new zl,Ho=new zl,Vo=new zl,Rn=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(la.subVectors(s[0],s[1]).add(s[0]),c=la);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(la.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=la),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),m),v=Math.pow(p.distanceToSquared(f),m),d=Math.pow(f.distanceToSquared(h),m);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),zo.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,g,v,d),Ho.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,g,v,d),Vo.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,g,v,d)}else this.curveType==="catmullrom"&&(zo.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),Ho.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),Vo.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return n.set(zo.calc(l),Ho.calc(l),Vo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function R0(i,e){let t=1-i;return t*t*e}function P0(i,e){return 2*(1-i)*i*e}function L0(i,e){return i*i*e}function hr(i,e,t,n){return R0(i,e)+P0(i,t)+L0(i,n)}function I0(i,e){let t=1-i;return t*t*t*e}function D0(i,e){let t=1-i;return 3*t*t*i*e}function U0(i,e){return 3*(1-i)*i*i*e}function N0(i,e){return i*i*i*e}function ur(i,e,t,n,s){return I0(i,e)+D0(i,t)+U0(i,n)+N0(i,s)}var _l=class extends Jn{constructor(e=new Oe,t=new Oe,n=new Oe,s=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,s.x,r.x,a.x,o.x),ur(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends Jn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,s.x,r.x,a.x,o.x),ur(e,s.y,r.y,a.y,o.y),ur(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends Jn{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends Jn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Jn{constructor(e=new Oe,t=new Oe,n=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,s.x,r.x,a.x),hr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Jn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,s.x,r.x,a.x),hr(e,s.y,r.y,a.y),hr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Rh(o,l.x,c.x,h.x,p.x),Rh(o,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Oe().fromArray(s))}return this}},O0=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:Rn,CubicBezierCurve:_l,CubicBezierCurve3:vl,EllipseCurve:Fa,LineCurve:yl,LineCurve3:xl,QuadraticBezierCurve:bl,QuadraticBezierCurve3:Ba,SplineCurve:Ml});var ka=class i extends kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new Oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=t;p++,f+=3){let m=n+p/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Sl=class i extends kt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new F,T=new F,P=new F;for(let R=0;R<t.length;R+=3)m(t[R+0],_),m(t[R+1],T),m(t[R+2],P),l(_,T,P,b)}function l(b,_,T,P){let R=P+1,A=[];for(let q=0;q<=R;q++){A[q]=[];let x=b.clone().lerp(T,q/R),S=_.clone().lerp(T,q/R),H=R-q;for(let $=0;$<=H;$++)$===0&&q===R?A[q][$]=x:A[q][$]=x.clone().lerp(S,$/H)}for(let q=0;q<R;q++)for(let x=0;x<2*(R-q)-1;x++){let S=Math.floor(x/2);x%2===0?(f(A[q][S+1]),f(A[q+1][S]),f(A[q][S])):(f(A[q][S+1]),f(A[q+1][S+1]),f(A[q+1][S]))}}function c(b){let _=new F;for(let T=0;T<r.length;T+=3)_.x=r[T+0],_.y=r[T+1],_.z=r[T+2],_.normalize().multiplyScalar(b),r[T+0]=_.x,r[T+1]=_.y,r[T+2]=_.z}function h(){let b=new F;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let T=d(b)/2/Math.PI+.5,P=u(b)/Math.PI+.5;a.push(T,1-P)}g(),p()}function p(){for(let b=0;b<a.length;b+=6){let _=a[b+0],T=a[b+2],P=a[b+4],R=Math.max(_,T,P),A=Math.min(_,T,P);R>.9&&A<.1&&(_<.2&&(a[b+0]+=1),T<.2&&(a[b+2]+=1),P<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function m(b,_){let T=b*3;_.x=e[T+0],_.y=e[T+1],_.z=e[T+2]}function g(){let b=new F,_=new F,T=new F,P=new F,R=new Oe,A=new Oe,q=new Oe;for(let x=0,S=0;x<r.length;x+=9,S+=6){b.set(r[x+0],r[x+1],r[x+2]),_.set(r[x+3],r[x+4],r[x+5]),T.set(r[x+6],r[x+7],r[x+8]),R.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),q.set(a[S+4],a[S+5]),P.copy(b).add(_).add(T).divideScalar(3);let H=d(P);v(R,S+0,b,H),v(A,S+2,_,H),v(q,S+4,T,H)}}function v(b,_,T,P){P<0&&b.x===1&&(a[_]=b.x-1),T.x===0&&T.z===0&&(a[_]=P/2/Math.PI+.5)}function d(b){return Math.atan2(b.z,-b.x)}function u(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var za=class i extends Sl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zi=class i extends kt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,f=(t-e)/s,m=new F,g=new Oe;for(let v=0;v<=s;v++){for(let d=0;d<=n;d++){let u=r+d/n*a;m.x=p*Math.cos(u),m.y=p*Math.sin(u),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}p+=f}for(let v=0;v<s;v++){let d=v*(n+1);for(let u=0;u<n;u++){let b=u+d,_=b,T=b+n+1,P=b+n+2,R=b+1;o.push(_,T,R),o.push(T,P,R)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ha=class i extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new F,f=new F,m=[],g=[],v=[],d=[];for(let u=0;u<=n;u++){let b=[],_=u/n,T=0;u===0&&a===0?T=.5/t:u===n&&l===Math.PI&&(T=-.5/t);for(let P=0;P<=t;P++){let R=P/t;p.x=-e*Math.cos(s+R*r)*Math.sin(a+_*o),p.y=e*Math.cos(a+_*o),p.z=e*Math.sin(s+R*r)*Math.sin(a+_*o),g.push(p.x,p.y,p.z),f.copy(p).normalize(),v.push(f.x,f.y,f.z),d.push(R+T,1-_),b.push(c++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<t;b++){let _=h[u][b+1],T=h[u][b],P=h[u+1][b],R=h[u+1][b+1];(u!==0||a>0)&&m.push(_,T,R),(u!==n-1||l<Math.PI)&&m.push(T,P,R)}this.setIndex(m),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(v,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Va=class i extends kt{constructor(e=new Ba(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new Oe,h=new F,p=[],f=[],m=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(m,2));function v(){for(let _=0;_<t;_++)d(_);d(r===!1?t:0),b(),u()}function d(_){h=e.getPointAt(_/t,h);let T=a.normals[_],P=a.binormals[_];for(let R=0;R<=s;R++){let A=R/s*Math.PI*2,q=Math.sin(A),x=-Math.cos(A);l.x=x*T.x+q*P.x,l.y=x*T.y+q*P.y,l.z=x*T.z+q*P.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}function u(){for(let _=1;_<=t;_++)for(let T=1;T<=s;T++){let P=(s+1)*(_-1)+(T-1),R=(s+1)*_+(T-1),A=(s+1)*_+T,q=(s+1)*(_-1)+T;g.push(P,R,q),g.push(R,A,q)}}function b(){for(let _=0;_<=t;_++)for(let T=0;T<=s;T++)c.x=_/t,c.y=T/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new O0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ca(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function F0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wl=class extends Vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:r=e,o=2*t-n;break;case Dc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ic:a=e,l=2*n-t;break;case Dc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),v=g*g,d=v*g,u=-f*d+2*f*v-f*g,b=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-m)*d+(1.5+m)*v+.5*g,T=m*d-m*v;for(let P=0;P!==o;++P)r[P]=u*a[h+P]+b*a[c+P]+_*a[l+P]+T*a[p+P];return r}},El=class extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),p=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*h;return r}},Tl=class extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ua:t=this.InterpolantFactoryMethodDiscrete;break;case da:t=this.InterpolantFactoryMethodLinear;break;case mo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return mo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&F0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,f=p-n,m=p+n;for(let g=0;g!==n;++g){let v=t[p+g];if(v!==t[f+g]||v!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[p+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=da;var is=class extends Kn{};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ua;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Kn{};Al.prototype.ValueTypeName="color";var Cl=class extends Kn{};Cl.prototype.ValueTypeName="number";var Rl=class extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Mr=class extends Kn{InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.DefaultInterpolation=da;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Kn{};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ua;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Kn{};Pl.prototype.ValueTypeName="vector";var Ll=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let m=c[p],g=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},B0=new Ll,Il=class{constructor(e){this.manager=e!==void 0?e:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hl="\\[\\]\\.:\\/",k0=new RegExp("["+Hl+"]","g"),Vl="[^"+Hl+"]",z0="[^"+Hl.replace("\\.","")+"]",H0=/((?:WC+[\/:])*)/.source.replace("WC",Vl),V0=/(WCOD+)?/.source.replace("WCOD",z0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),W0=new RegExp("^"+H0+V0+$0+G0+"$"),X0=["material","materials","bones","map"],Dl=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(k0,"")}static parseTrackName(e){let t=W0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);X0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Dl;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m_=new Float32Array(1);var $a=class{constructor(e,t,n=0,s=1/0){this.ray=new ki(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Ul(e,this,n,t),n.sort(Ph),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ul(e[s],this,n,t);return n.sort(Ph),n}};function Ph(i,e){return i.distance-e.distance}function Ul(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Ul(s[r],e,t,!0)}}var Sr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Xt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nl);var Qh={type:"change"},$l={type:"start"},eu={type:"end"},Ya=new ki,tu=new qn,Y0=Math.cos(70*Xa.DEG2RAD),ja=class extends li{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:as.ROTATE,TWO:as.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(I){I.addEventListener("keydown",he),this._domElementKeyEvents=I},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",he),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Qh),n.update(),r=s.NONE},this.update=function(){let I=new F,se=new Zn().setFromUnitVectors(e.up,new F(0,1,0)),ye=se.clone().invert(),xe=new F,Ye=new Zn,rt=new F,ht=2*Math.PI;return function(we=null){let k=n.object.position;I.copy(k).sub(n.target),I.applyQuaternion(se),o.setFromVector3(I),n.autoRotate&&r===s.NONE&&H(x(we)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Ee=n.minAzimuthAngle,Me=n.maxAzimuthAngle;isFinite(Ee)&&isFinite(Me)&&(Ee<-Math.PI?Ee+=ht:Ee>Math.PI&&(Ee-=ht),Me<-Math.PI?Me+=ht:Me>Math.PI&&(Me-=ht),Ee<=Me?o.theta=Math.max(Ee,Math.min(Me,o.theta)):o.theta=o.theta>(Ee+Me)/2?Math.max(Ee,o.theta):Math.min(Me,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&R||n.object.isOrthographicCamera?o.radius=J(o.radius):o.radius=J(o.radius*c),I.setFromSpherical(o),I.applyQuaternion(ye),k.copy(n.target).add(I),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Ke=!1;if(n.zoomToCursor&&R){let Ve=null;if(n.object.isPerspectiveCamera){let ut=I.length();Ve=J(ut*c);let L=ut-Ve;n.object.position.addScaledVector(T,L),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let ut=new F(P.x,P.y,0);ut.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Ke=!0;let L=new F(P.x,P.y,0);L.unproject(n.object),n.object.position.sub(L).add(ut),n.object.updateMatrixWorld(),Ve=I.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Ve!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Ve).add(n.object.position):(Ya.origin.copy(n.object.position),Ya.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Ya.direction))<Y0?e.lookAt(n.target):(tu.setFromNormalAndCoplanarPoint(n.object.up,n.target),Ya.intersectPlane(tu,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Ke=!0);return c=1,R=!1,Ke||xe.distanceToSquared(n.object.position)>a||8*(1-Ye.dot(n.object.quaternion))>a||rt.distanceToSquared(n.target)>0?(n.dispatchEvent(Qh),xe.copy(n.object.position),Ye.copy(n.object.quaternion),rt.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",De),n.domElement.removeEventListener("pointerdown",Je),n.domElement.removeEventListener("pointercancel",M),n.domElement.removeEventListener("wheel",pe),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",M),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",he),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new Sr,l=new Sr,c=1,h=new F,p=new Oe,f=new Oe,m=new Oe,g=new Oe,v=new Oe,d=new Oe,u=new Oe,b=new Oe,_=new Oe,T=new F,P=new Oe,R=!1,A=[],q={};function x(I){return I!==null?2*Math.PI/60*n.autoRotateSpeed*I:2*Math.PI/60/60*n.autoRotateSpeed}function S(I){let se=Math.abs(I)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*se)}function H(I){l.theta-=I}function $(I){l.phi-=I}let re=function(){let I=new F;return function(ye,xe){I.setFromMatrixColumn(xe,0),I.multiplyScalar(-ye),h.add(I)}}(),U=function(){let I=new F;return function(ye,xe){n.screenSpacePanning===!0?I.setFromMatrixColumn(xe,1):(I.setFromMatrixColumn(xe,0),I.crossVectors(n.object.up,I)),I.multiplyScalar(ye),h.add(I)}}(),W=function(){let I=new F;return function(ye,xe){let Ye=n.domElement;if(n.object.isPerspectiveCamera){let rt=n.object.position;I.copy(rt).sub(n.target);let ht=I.length();ht*=Math.tan(n.object.fov/2*Math.PI/180),re(2*ye*ht/Ye.clientHeight,n.object.matrix),U(2*xe*ht/Ye.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(re(ye*(n.object.right-n.object.left)/n.object.zoom/Ye.clientWidth,n.object.matrix),U(xe*(n.object.top-n.object.bottom)/n.object.zoom/Ye.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function j(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function ie(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function V(I,se){if(!n.zoomToCursor)return;R=!0;let ye=n.domElement.getBoundingClientRect(),xe=I-ye.left,Ye=se-ye.top,rt=ye.width,ht=ye.height;P.x=xe/rt*2-1,P.y=-(Ye/ht)*2+1,T.set(P.x,P.y,1).unproject(n.object).sub(n.object.position).normalize()}function J(I){return Math.max(n.minDistance,Math.min(n.maxDistance,I))}function ae(I){p.set(I.clientX,I.clientY)}function oe(I){V(I.clientX,I.clientX),u.set(I.clientX,I.clientY)}function ve(I){g.set(I.clientX,I.clientY)}function te(I){f.set(I.clientX,I.clientY),m.subVectors(f,p).multiplyScalar(n.rotateSpeed);let se=n.domElement;H(2*Math.PI*m.x/se.clientHeight),$(2*Math.PI*m.y/se.clientHeight),p.copy(f),n.update()}function ue(I){b.set(I.clientX,I.clientY),_.subVectors(b,u),_.y>0?j(S(_.y)):_.y<0&&ie(S(_.y)),u.copy(b),n.update()}function Ce(I){v.set(I.clientX,I.clientY),d.subVectors(v,g).multiplyScalar(n.panSpeed),W(d.x,d.y),g.copy(v),n.update()}function ke(I){V(I.clientX,I.clientY),I.deltaY<0?ie(S(I.deltaY)):I.deltaY>0&&j(S(I.deltaY)),n.update()}function He(I){let se=!1;switch(I.code){case n.keys.UP:I.ctrlKey||I.metaKey||I.shiftKey?$(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):W(0,n.keyPanSpeed),se=!0;break;case n.keys.BOTTOM:I.ctrlKey||I.metaKey||I.shiftKey?$(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):W(0,-n.keyPanSpeed),se=!0;break;case n.keys.LEFT:I.ctrlKey||I.metaKey||I.shiftKey?H(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):W(n.keyPanSpeed,0),se=!0;break;case n.keys.RIGHT:I.ctrlKey||I.metaKey||I.shiftKey?H(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):W(-n.keyPanSpeed,0),se=!0;break}se&&(I.preventDefault(),n.update())}function Be(I){if(A.length===1)p.set(I.pageX,I.pageY);else{let se=at(I),ye=.5*(I.pageX+se.x),xe=.5*(I.pageY+se.y);p.set(ye,xe)}}function Fe(I){if(A.length===1)g.set(I.pageX,I.pageY);else{let se=at(I),ye=.5*(I.pageX+se.x),xe=.5*(I.pageY+se.y);g.set(ye,xe)}}function qe(I){let se=at(I),ye=I.pageX-se.x,xe=I.pageY-se.y,Ye=Math.sqrt(ye*ye+xe*xe);u.set(0,Ye)}function lt(I){n.enableZoom&&qe(I),n.enablePan&&Fe(I)}function Y(I){n.enableZoom&&qe(I),n.enableRotate&&Be(I)}function Ct(I){if(A.length==1)f.set(I.pageX,I.pageY);else{let ye=at(I),xe=.5*(I.pageX+ye.x),Ye=.5*(I.pageY+ye.y);f.set(xe,Ye)}m.subVectors(f,p).multiplyScalar(n.rotateSpeed);let se=n.domElement;H(2*Math.PI*m.x/se.clientHeight),$(2*Math.PI*m.y/se.clientHeight),p.copy(f)}function Ue(I){if(A.length===1)v.set(I.pageX,I.pageY);else{let se=at(I),ye=.5*(I.pageX+se.x),xe=.5*(I.pageY+se.y);v.set(ye,xe)}d.subVectors(v,g).multiplyScalar(n.panSpeed),W(d.x,d.y),g.copy(v)}function ze(I){let se=at(I),ye=I.pageX-se.x,xe=I.pageY-se.y,Ye=Math.sqrt(ye*ye+xe*xe);b.set(0,Ye),_.set(0,Math.pow(b.y/u.y,n.zoomSpeed)),j(_.y),u.copy(b);let rt=(I.pageX+se.x)*.5,ht=(I.pageY+se.y)*.5;V(rt,ht)}function Se(I){n.enableZoom&&ze(I),n.enablePan&&Ue(I)}function _t(I){n.enableZoom&&ze(I),n.enableRotate&&Ct(I)}function Je(I){n.enabled!==!1&&(A.length===0&&(n.domElement.setPointerCapture(I.pointerId),n.domElement.addEventListener("pointermove",w),n.domElement.addEventListener("pointerup",M)),Qe(I),I.pointerType==="touch"?$e(I):Q(I))}function w(I){n.enabled!==!1&&(I.pointerType==="touch"?ge(I):me(I))}function M(I){tt(I),A.length===0&&(n.domElement.releasePointerCapture(I.pointerId),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",M)),n.dispatchEvent(eu),r=s.NONE}function Q(I){let se;switch(I.button){case 0:se=n.mouseButtons.LEFT;break;case 1:se=n.mouseButtons.MIDDLE;break;case 2:se=n.mouseButtons.RIGHT;break;default:se=-1}switch(se){case rs.DOLLY:if(n.enableZoom===!1)return;oe(I),r=s.DOLLY;break;case rs.ROTATE:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enablePan===!1)return;ve(I),r=s.PAN}else{if(n.enableRotate===!1)return;ae(I),r=s.ROTATE}break;case rs.PAN:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enableRotate===!1)return;ae(I),r=s.ROTATE}else{if(n.enablePan===!1)return;ve(I),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent($l)}function me(I){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;te(I);break;case s.DOLLY:if(n.enableZoom===!1)return;ue(I);break;case s.PAN:if(n.enablePan===!1)return;Ce(I);break}}function pe(I){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(I.preventDefault(),n.dispatchEvent($l),ke(I),n.dispatchEvent(eu))}function he(I){n.enabled===!1||n.enablePan===!1||He(I)}function $e(I){switch(de(I),A.length){case 1:switch(n.touches.ONE){case as.ROTATE:if(n.enableRotate===!1)return;Be(I),r=s.TOUCH_ROTATE;break;case as.PAN:if(n.enablePan===!1)return;Fe(I),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case as.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;lt(I),r=s.TOUCH_DOLLY_PAN;break;case as.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Y(I),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent($l)}function ge(I){switch(de(I),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Ct(I),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;Ue(I),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Se(I),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;_t(I),n.update();break;default:r=s.NONE}}function De(I){n.enabled!==!1&&I.preventDefault()}function Qe(I){A.push(I.pointerId)}function tt(I){delete q[I.pointerId];for(let se=0;se<A.length;se++)if(A[se]==I.pointerId){A.splice(se,1);return}}function de(I){let se=q[I.pointerId];se===void 0&&(se=new Oe,q[I.pointerId]=se),se.set(I.pageX,I.pageY)}function at(I){let se=I.pointerId===A[0]?A[1]:A[0];return q[se]}n.domElement.addEventListener("contextmenu",De),n.domElement.addEventListener("pointerdown",Je),n.domElement.addEventListener("pointercancel",M),n.domElement.addEventListener("wheel",pe,{passive:!1}),this.update()}};var Gl=2.39996,wr=-2.8,j0=`
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying float vY;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vY = wp.y; vUv = uv;
  vN = normalize(normalMatrix * normal);
  vec4 mv = viewMatrix * wp;
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,Z0=`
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
}`,J0=`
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
}`,K0=`
varying float vA; varying float vS;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d); a *= a;
  vec3 emerald = vec3(0.32, 0.94, 0.62);
  vec3 lime = vec3(0.68, 0.98, 0.42);
  vec3 gold = vec3(0.98, 0.80, 0.36);
  vec3 c = vS > 0.72 ? gold : mix(emerald, lime, vS / 0.72);
  gl_FragColor = vec4(c, a * vA * 0.48);
}`,nu=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function iu(i){let{$:e,esc:t,reduced:n,state:s,unis:r,byId:a,filmById:o,R:l,CORE:c,SHORT:h,uname:p,X0:f,X1:m,DOOM_X:g,MCU:v,MCU_KEY:d,connections:u,doomsdayConvergences:b=[],convById:_={},select:T,selectConvergence:P,openDoomsday:R}=i,A=e("#stage"),q=A.querySelector("canvas"),x=e("#labels"),S=e("#callout"),H=e("#tip"),$;try{$=new vr({canvas:q,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return null}$.setPixelRatio(Math.min(devicePixelRatio,2)),$.setClearColor(0,0);let re=new Pa,U=new fn(40,1,.1,1e3),W=new ja(U,q);W.enableDamping=!0,W.dampingFactor=.065,W.minDistance=8,W.maxDistance=220,W.minPolarAngle=.28,W.maxPolarAngle=Math.PI*.58,W.autoRotateSpeed=.36;let j=Math.tan(Xa.degToRad(U.fov/2)),ie=(z,B)=>Math.max(z/2/(j*U.aspect),B/2/j),V=(z=0,B=0,ce=0)=>new F(z,B,ce),J=3.6,ae=z=>J*Math.log(1+Math.exp(z/J)),oe=ae(f-2007.5),ve=z=>(z-f)*.72+1.15*(ae(z-2007.5)-oe),te=ve(m),ue=new ft(1,1,1),Ce={value:0},ke={value:1e6},He={value:ve(g)+.6},Be,Fe,qe,lt,Y,Ct,Ue,ze,Se=[],_t,Je=null,w=!1,M=!1,Q=null,me=V(-1,0,0),pe,he=null,$e=0,ge=V(),De=document.createElement("canvas");De.width=De.height=64;{let z=De.getContext("2d"),B=z.createRadialGradient(32,32,0,32,32,32);B.addColorStop(0,"rgba(255,255,255,0.95)"),B.addColorStop(.28,"rgba(255,255,255,0.34)"),B.addColorStop(.62,"rgba(255,255,255,0.07)"),B.addColorStop(1,"rgba(255,255,255,0)"),z.fillStyle=B,z.fillRect(0,0,64,64)}let Qe=new Oa(De),tt=new Ha(1,16,12),de=new za(1.12,0),at=(z,B,ce)=>{let Ae=new Ia(new yr({map:Qe,color:z,transparent:!0,blending:Cn,depthWrite:!1,opacity:ce}));return Ae.scale.setScalar(B),Ae},I=new ft("#2cc978"),se=(z,B={})=>{let ce=new ft(z),Ae=!!B.glow;return new Vn({uniforms:{uColor:{value:ce},uCore:{value:ce.clone().lerp(ue,B.coreMix??(Ae?.35:.46))},uTrunkCol:{value:I},uRootBlend:{value:B.rootBlend??0},uOpacity:{value:B.opacity??1},uGlow:{value:Ae?1:0},uFlow:{value:B.flow??0},uFiber:{value:B.fiber??0},uLen:{value:B.len??10},uTime:Ce,uCut:ke,uFut:He},vertexShader:j0,fragmentShader:Z0,transparent:!0,depthWrite:!Ae,blending:Ae?Cn:Ni,side:Kt})};function ye(z,B,ce,Ae){let y=z.computeFrenetFrames(B,!1),N=[],C=[],O=[],E=[];for(let _e=0;_e<=B;_e++){let fe=_e/B,Le=z.getPointAt(fe),Ne=y.normals[_e],je=y.binormals[_e],Ge=Ae(fe);for(let Ze=0;Ze<=ce;Ze++){let Tt=Ze/ce*Math.PI*2,Rt=Math.cos(Tt),Yt=Math.sin(Tt),At=Rt*Ne.x+Yt*je.x,K=Rt*Ne.y+Yt*je.y,Pe=Rt*Ne.z+Yt*je.z;N.push(Le.x+At*Ge,Le.y+K*Ge,Le.z+Pe*Ge),C.push(At,K,Pe),O.push(Ze/ce,fe)}}for(let _e=0;_e<B;_e++)for(let fe=0;fe<ce;fe++){let Le=_e*(ce+1)+fe,Ne=Le+ce+1;E.push(Le,Ne,Le+1,Ne,Ne+1,Le+1)}let ee=new kt;return ee.setAttribute("position",new Mt(N,3)),ee.setAttribute("normal",new Mt(C,3)),ee.setAttribute("uv",new Mt(O,2)),ee.setIndex(E),ee}let xe=(z,B,ce,Ae)=>{let y=new mt(new Va(z,B,ce,6,!1),new Vt({visible:!1}));return y.userData=Ae,y},Ye=(z,B,ce,Ae,y=128)=>{let N=[];for(let C=0;C<=y;C++){let O=C/y*Math.PI*2;N.push(Math.cos(O)*z,B,Math.sin(O)*z)}return new Na(new kt().setAttribute("position",new Mt(N,3)),new Hs({color:ce,transparent:!0,opacity:Ae,depthWrite:!1}))},rt=(z,B,ce)=>{let Ae=Math.max(0,Math.min(1,(ce-z)/(B-z)));return Ae*Ae*Ae*(Ae*(Ae*6-15)+10)},ht=z=>({x:Math.sin(z*.105)*.92+Math.sin(z*.25+1.2)*.28,z:Math.cos(z*.088+.45)*.88+Math.sin(z*.21)*.26}),We=z=>{let B=ht(z);return V(B.x,z,B.z)},we=z=>{let B=Math.max(0,Math.min(1,z/te));return .3+.78*Math.pow(1-B,1.48)+.88*Math.exp(-z/3.4)},k={"fox-xmen":2.87,"raimi-spider":1.82,"spider-verse":.78,"ff-first-steps":-.27,"webb-spider":-1.32,"sony-spider-adjacent":-2.36};function Ee(z,B,ce,Ae,y){let N=Math.max(3.6,B-z);return C=>{let O=Math.max(0,Math.min(1.06,(C-z)/N)),E=ve(C),ee=We(E),_e=rt(.08,.98,O),fe=Math.pow(Math.max(0,(O-.06)/.94),2.05),Le=.52*_e+.48*fe,Ne=Ae*Le,je=rt(.14,.55,O),Ge=ce+.22*Math.pow(O,1.45)+Math.sin(O*Math.PI*1.5+y)*.09*je,Ze=(Math.sin(O*Math.PI*2+y)*.55+Math.cos(O*Math.PI*3.1+y*1.7)*.22)*je,Tt=Math.sin(O*Math.PI*1.4+y*1.3)*.22*je;return V(ee.x+Math.cos(Ge)*Ne-Math.sin(Ge)*Ze,E+Tt,ee.z+Math.sin(Ge)*Ne+Math.cos(Ge)*Ze)}}function Me(z){let B=document.createElement(z.onclick?"button":"span");B.className="lbl off "+(z.cls||""),B.innerHTML=z.html,z.color&&B.style.setProperty("--c",z.color),z.onclick&&(B.type="button",B.tabIndex=-1,B.addEventListener("click",Ae=>{Ae.stopPropagation(),z.onclick()}),z.aria&&B.setAttribute("aria-label",z.aria)),x.appendChild(B);let ce={ax:.5,ay:1,prio:1,active:()=>!0,...z,el:B,w:0,h:0,on:!1,rect:null};return Se.push(ce),ce}let Ke=null;function Ve(){Se.forEach(B=>{B.w=B.el.offsetWidth,B.h=B.el.offsetHeight});let z=e("#taxis");if(z){let B=z.getBoundingClientRect(),ce=A.getBoundingClientRect();Ke=[B.left-ce.left-6,B.top-ce.top-28,B.right-ce.left+52,B.bottom-ce.top+8]}}let ut=V();function L(){let z=A.clientWidth,B=A.clientHeight,ce=[],Ae=A.classList.contains("has-dock")?z<640?156:186:42;for(let C of Se){if(C.w||(C.w=C.el.offsetWidth,C.h=C.el.offsetHeight),!C.active()){C.rect=null;continue}if(ut.copy(C.at()).project(U),ut.z>1){C.rect=null;continue}let O=(ut.x*.5+.5)*z,E=(-ut.y*.5+.5)*B;C.x=O-C.ax*C.w,C.y=E-C.ay*C.h,C.rect=!0,ce.push(C)}let y=C=>typeof C.prio=="function"?C.prio():C.prio;ce.sort((C,O)=>y(O)-y(C));let N=Ke?[Ke]:[];if(!S.hidden){let C=S.getBoundingClientRect(),O=A.getBoundingClientRect();C.width>0&&C.height>0&&N.push([C.left-O.left-8,C.top-O.top-8,C.right-O.left+8,C.bottom-O.top+8])}for(let C of ce){let O=C.x-5,E=C.y-3,ee=C.x+C.w+5,_e=C.y+C.h+3,fe=O>4&&E>44&&ee<z-4&&_e<B-Ae,Le=N.some(Ne=>O<Ne[2]&&ee>Ne[0]&&E<Ne[3]&&_e>Ne[1]);C.show=fe&&!Le,C.show&&N.push([O,E,ee,_e]),C.el.style.transform=`translate3d(${C.x.toFixed(1)}px,${C.y.toFixed(1)}px,0)`}for(let C of Se){let O=!!(C.rect&&C.show);O!==C.on&&(C.on=O,C.el.classList.toggle("off",!O),C.el.tagName==="BUTTON"&&(C.el.tabIndex=O?0:-1))}}function ne(){Be&&(re.remove(Be),Be.traverse(z=>{z.geometry&&z.geometry!==tt&&z.geometry!==de&&z.geometry.dispose(),(Array.isArray(z.material)?z.material:[z.material]).filter(Boolean).forEach(ce=>{ce.map&&ce.map!==Qe&&ce.map.dispose(),ce.dispose()})}),x.innerHTML="",Se=[])}function Z(){ne(),Be=new on,re.add(Be),Fe={},qe=[],lt=[],Y=[];let z=s.set==="all"?r:r.filter(K=>c.includes(K.id)),B=a[v],ce=z.filter(K=>K.id!==v).sort((K,Pe)=>K.films[0].release_year-Pe.films[0].release_year||K.i-Pe.i);[[.2,22,"#1c9b63",.055],[.55,24,"#2dc67e",.045],[.88,20,"#d9a944",.055]].forEach(([K,Pe,Ie,ot])=>{let vt=at(Ie,Pe,ot);vt.position.copy(We(te*K)),Be.add(vt)});{let Pe=[];for(let ot=0;ot<240;ot++){let vt=60+Math.random()*90,st=Math.random()*Math.PI*2,yt=Math.acos(2*Math.random()-1);Pe.push(vt*Math.sin(yt)*Math.cos(st),te*.45+vt*Math.cos(yt)*.65,vt*Math.sin(yt)*Math.sin(st))}let Ie=new kt().setAttribute("position",new Mt(Pe,3));Be.add(new br(Ie,new xr({color:11466708,size:.38,transparent:!0,opacity:.28,depthWrite:!1})))}let Ae=new mt(new _r(82,82),new Vt({map:Qe,color:2271339,transparent:!0,opacity:.14,blending:Cn,depthWrite:!1}));Ae.rotation.x=-Math.PI/2,Ae.position.y=wr+.02,Be.add(Ae);let y=new on;Be.add(y),[7,15,24,33].forEach((K,Pe)=>y.add(Ye(K,wr,Pe===0?15777362:4770196,.18-Pe*.035)));{let K=[];for(let Pe=0;Pe<28;Pe++){let Ie=Pe/28*Math.PI*2;K.push(Math.cos(Ie)*3.5,wr,Math.sin(Ie)*3.5,Math.cos(Ie)*33,wr,Math.sin(Ie)*33)}y.add(new Ua(new kt().setAttribute("position",new Mt(K,3)),new Hs({color:4770196,transparent:!0,opacity:.07,depthWrite:!1})))}for(let K=0;K<12;K++){let Pe=K/12*Math.PI*2+(K%2?.12:-.12),Ie=8.5+K%3*4,ot=[We(2.4)];for(let yt=1;yt<=6;yt++){let it=yt/6,xt=Math.sin(it*4+K)*.25,St=Ie*Math.pow(it,.85),Pt=2.2*Math.pow(1-it,1.55)+wr*(1-Math.pow(1-it,1.35))+Math.sin(it*4.8+K)*.18;ot.push(V(Math.cos(Pe+xt)*St,Pt,Math.sin(Pe+xt)*St))}let vt=new Rn(ot),st=new mt(ye(vt,32,7,yt=>.035+.32*Math.pow(1-yt,1.5)),se(K%4===0?"#74e680":"#2ea86f",{opacity:.65,fiber:.25,flow:.25,len:14,coreMix:.28}));Be.add(st)}{let Pe=[],Ie=[];for(let vt=0;vt<160;vt++){let st=3+Math.random()*28,yt=Math.random()*Math.PI*2;Pe.push(Math.cos(yt)*st,Math.random()*(te+8),Math.sin(yt)*st),Ie.push(Math.random())}let ot=new kt().setAttribute("position",new Mt(Pe,3)).setAttribute("aSeed",new Mt(Ie,1));pe=new br(ot,new Vn({uniforms:{uTime:Ce,uH:{value:te+8},uPx:{value:$.getPixelRatio()}},vertexShader:J0,fragmentShader:K0,transparent:!0,depthWrite:!1,blending:Cn})),pe.frustumCulled=!1,Be.add(pe)}[1990,2e3,2010,2020].forEach(K=>{Be.add(Ye(22,ve(K),6478248,.08)),Me({html:K,cls:"yr",at:()=>V(0,ve(K),0).addScaledVector(me,22.5),ax:1,ay:.5,prio:28})});let N=new on;Be.add(N);let C=new Rn(Array.from({length:80},(K,Pe)=>We(Pe/79*te))),O=C.getLength(),E=new mt(ye(C,150,14,K=>we(K*te)*.78),se("#2cc978",{fiber:.55,flow:.45,len:O,opacity:.92,coreMix:.34})),ee=new mt(ye(C,90,10,K=>we(K*te)*1.55+.16),se("#4ce890",{glow:!0,opacity:.16}));N.add(ee,E);let _e=[];for(let K=0;K<4;K++){let Pe=K/4*Math.PI*2,Ie=K%2===0?1:-1,ot=[];for(let it=0;it<=72;it++){let xt=it/72,St=xt*te,Pt=We(St),$n=xt>.87?Math.pow((xt-.87)/.13,1.5)*4.4:0,en=xt<.12?Math.pow((.12-xt)/.12,1.5)*3.4:0,tn=we(St)*1.25+.24+$n+en,nn=Pe+Ie*xt*9.8;ot.push(V(Pt.x+Math.cos(nn)*tn,St,Pt.z+Math.sin(nn)*tn))}let vt=new Rn(ot),st=K%2===0?"#eab84c":"#6df29e",yt=new mt(ye(vt,100,6,it=>.042+.065*(1-it*.5)),se(st,{flow:.55,len:vt.getLength(),opacity:.82,coreMix:.35}));N.add(yt),_e.push(yt)}let fe=xe(C,40,1.65,{uid:v});N.add(fe),qe.push(fe),Fe[v]={u:B,group:N,origin:V(0,0,0),hinge:V(1,0,0),body:E,halo:ee,strands:_e,twigMat:se("#52e592",{opacity:.9,flow:.3,coreMix:.38}),nodes:[],pts:[We(0),We(te)],theta:0,fold:0,foldTarget:0,isTrunk:!0};let Le=0;ce.forEach((K,Pe)=>{let Ie=K.films[0].release_year,ot=K.films[K.films.length-1].release_year,vt=K.films.length,st=c.includes(K.id),yt=Math.min(9.5,3+Math.pow(vt,.78)*.92),it=Math.max(f+.6,Ie-yt),xt=Math.min(m-.5,Math.max(ot+2,Ie+4.8)),St=k[K.id]!==void 0?k[K.id]:(Le++*Gl+.85)%(Math.PI*2),Pt=Math.max(4.5,ve(xt)-ve(it)),$n=Math.min(20.5,Math.max(st?10.5:8.5,Pt*.5+Math.min(vt,12)*.3)),en=Ee(it,xt,St,$n,Pe*1.7+1),tn=We(ve(it)),nn=we(ve(it)),$i=V(-Math.sin(St),0,Math.cos(St)).normalize(),sn=new on;sn.position.copy(tn),Be.add(sn);let Dn=Math.max(26,Math.ceil((xt-it)*3.6)),Nt=[],ri=[];for(let bt=0;bt<=Dn;bt++){let On=en(it+(xt-it)*bt/Dn);Nt.push(On),ri.push(On.clone().sub(tn))}let Bt=new Rn(ri),ui=Bt.getLength(),Un=.26+Math.pow(Math.min(vt,14),.72)*.105,Nn=bt=>{let On=Math.min(nn*.68,Un*.82),gn=Math.exp(-Math.pow((bt-.22)/.14,2))*(.16+Un*.24),cn=.072+(Un-.072)*Math.pow(1-bt,1.32),_n=rt(0,.16,bt);return On*(1-_n)+(cn+gn)*_n},Zs=new mt(ye(Bt,Math.max(48,Dn*2),12,Nn),se(K.color,{fiber:.42,flow:.42,len:ui,opacity:.94,coreMix:.34,rootBlend:.92})),Ir=new mt(ye(Bt,Math.max(28,Dn),8,bt=>Nn(bt)*1.9+.09),se(K.color,{glow:!0,opacity:.15,rootBlend:.85}));sn.add(Ir,Zs);let ds=[],Js=vt>=5?3:st||vt>=2?2:1;for(let bt=0;bt<Js;bt++){let On=bt/Js*Math.PI*2+Pe*.9,gn=bt%2===0?1:-1,cn=[];for(let vn=0;vn<=44;vn++){let Zt=vn/44,Fn=Bt.getPointAt(Zt),yn=On+gn*Zt*(6.2+Js*1.1),wn=Nn(Zt)*(.94+.18*(1-Zt));cn.push(V(Fn.x+Math.cos(yn)*wn,Fn.y+Math.sin(yn*.65)*wn*.38,Fn.z+Math.sin(yn)*wn))}let _n=new Rn(cn),jt=new mt(ye(_n,52,5,vn=>(.022+.055*Math.pow(1-vn,1.15))*(vt>=5?1.25:1)),se(bt===0?K.color:"#6df29e",{flow:.58,len:_n.getLength(),opacity:bt===0?.82:.68,coreMix:.44,rootBlend:bt===0?.95:.4}));sn.add(jt),ds.push(jt)}if(vt>=4)for(let bt=0;bt<2;bt++){let On=bt===0?1:-1,gn=[];for(let jt=0;jt<=18;jt++){let vn=jt/18,Zt=.04+vn*.44,Fn=Bt.getPointAt(Zt),yn=it+(xt-it)*Zt,wn=We(ve(yn)).sub(tn),Ks=rt(.18,.88,vn),Dr=wn.clone().lerp(Fn,Ks),bu=we(ve(yn))*.88,Kl=St+On*(.85*(1-Ks)+.22),Ql=bu*(1-Ks)+Nn(Zt)*.86*Ks;Dr.x+=Math.cos(Kl)*Ql,Dr.z+=Math.sin(Kl)*Ql,Dr.y-=(1-Ks)*.55,gn.push(Dr)}let cn=new Rn(gn),_n=new mt(ye(cn,28,6,jt=>.03+.14*Math.sin(Math.min(1,jt*.92)*Math.PI)+.09*(1-jt)),se(K.color,{fiber:.35,flow:.4,len:cn.getLength(),opacity:.86,coreMix:.3,rootBlend:.96}));sn.add(_n),ds.push(_n)}if(vt>=3){let bt=Bt.getPointAt(.84),gn=Bt.getPointAt(1).clone().sub(bt).normalize(),cn=V(-gn.z,0,gn.x);cn.lengthSq()<1e-4&&cn.set(1,0,0),cn.normalize();for(let _n=0;_n<2;_n++){let jt=_n===0?1:-1,vn=bt.clone().addScaledVector(gn,1.3).addScaledVector(cn,jt*.45).add(V(0,.55,0)),Zt=bt.clone().addScaledVector(gn,2.5).addScaledVector(cn,jt*1.15).add(V(0,1.25,0)),Fn=new Rn([bt.clone(),vn,Zt]),yn=new mt(ye(Fn,14,5,wn=>.075*Math.pow(1-wn,1.35)+.015),se(K.color,{flow:.4,len:Fn.getLength(),opacity:.72,coreMix:.45}));sn.add(yn),ds.push(yn)}}let Gi=xe(Bt,32,1.2,{uid:K.id});sn.add(Gi),qe.push(Gi),Fe[K.id]={u:K,group:sn,origin:tn,hinge:$i,body:Zs,halo:Ir,strands:ds,twigMat:se(K.color,{opacity:.92,flow:.34,coreMix:.4}),nodes:[],pts:Nt,spine:en,theta:St,fold:0,foldTarget:0,isTrunk:!1};let oo=Nt[Nt.length-1];Me({uid:K.id,html:t((h[K.id]||p(K)).toUpperCase()),cls:"tchip",color:K.color,aria:`Select ${p(K)}`,onclick:()=>T(K.id),at:()=>oo.clone().add(V(0,1,0)),ay:1,prio:()=>{let bt=s.cid?_[s.cid]:null;return s.uid===K.id||bt&&(bt.source_universe===K.id||bt.target_universe===K.id)?92:(st?66:44)+Math.min(K.films.length,14)},active:()=>{if(s.cid){let bt=_[s.cid];return!!bt&&(bt.source_universe===K.id||bt.target_universe===K.id)}return s.uid?s.uid===K.id:c.includes(K.id)||s.set==="all"}})}),Me({uid:v,html:"EARTH-616 &middot; SACRED TIMELINE",cls:"tchip trunk",color:B.color,aria:"Select Earth-616, the Sacred Timeline",onclick:()=>T(v),at:()=>We(ve(1998)).addScaledVector(me,3.8),ax:1,ay:.5,prio:74,active:()=>{if(s.cid){let K=_[s.cid];return!!K&&(K.source_universe===v||K.target_universe===v)}return!s.uid||s.uid===v}}),[B,...ce].forEach(K=>{let Pe=Fe[K.id],Ie=Pe.isTrunk,ot={},vt={};K.films.forEach(st=>{ot[st.release_year]=(ot[st.release_year]||0)+1}),K.films.forEach((st,yt)=>{let it=vt[st.release_year]=(vt[st.release_year]||0)+1,xt=st.release_year+(ot[st.release_year]>1?(it-1)/ot[st.release_year]*.82:0),St=Ie?We(ve(xt)):Pe.spine(xt),Pt=Ie?We(ve(xt+.12)):Pe.spine(xt+.12),$n=Ie?We(ve(xt-.12)):Pe.spine(xt-.12),en=Pt.clone().sub($n).normalize(),tn=We(Ie?St.y:ve(Math.max(f,xt-3))),nn=V(St.x-tn.x,0,St.z-tn.z);nn.lengthSq()<1e-4&&nn.set(1,0,0),nn.addScaledVector(en,-nn.dot(en)).normalize();let $i=V().crossVectors(en,nn),sn=Ie?yt*Gl:yt*Gl%4-2,Dn=nn.clone().multiplyScalar(Math.cos(sn)).addScaledVector($i,Math.sin(sn)).normalize(),Nt=!!l[st.id]?.dp,ri=st.medium==="series",Bt=Ie?3.6+yt%3*1.45+.9*(yt*.618%1)+(Nt?1.15:0):2.25+yt%2*.9+.85*(yt*.618%1)+(Nt?.65:0),ui=V(0,1,0),Un=St.clone().addScaledVector(en,Bt*.34).addScaledVector(Dn,Bt*.28).addScaledVector(ui,Bt*.14),Nn=St.clone().addScaledVector(en,Bt*.44).addScaledVector(Dn,Bt*.7).addScaledVector(ui,Bt*.4),Zs=St.clone().addScaledVector(en,Bt*.46).addScaledVector(Dn,Bt*.98).addScaledVector(ui,Bt*.62),Ir=St.clone().sub(Pe.origin),ds=Un.clone().sub(Pe.origin),Js=Nn.clone().sub(Pe.origin),Gi=Zs.clone().sub(Pe.origin),oo=new Rn([Ir,ds,Js,Gi]),bt=Nt?se("#f0c25b",{opacity:.92,flow:.45,len:Bt*1.4,coreMix:.44}):Pe.twigMat,On=new mt(ye(oo,16,6,wn=>(Nt?.092:.064)*Math.pow(1-wn*.72,1.12)+.042*Math.exp(-wn*11)),bt);Pe.group.add(On);let gn=new ft(K.color),cn=new ft("#ffd66b"),_n=Nt?gn.clone().lerp(cn,.82):gn.clone().lerp(ue,.32),jt=new mt(ri?de:tt,new Vt({color:_n,transparent:!0}));jt.position.copy(Gi),jt.scale.setScalar(Nt?.31:.22);let vn=at(Nt?"#ffcb57":K.color,Nt?1.85:1.18,.66);vn.position.copy(Gi);let Zt=new mt(tt,new Vt({visible:!1}));Zt.position.copy(Gi),Zt.scale.setScalar(.9),Zt.userData={uid:K.id,fid:st.id},Pe.group.add(jt,vn,Zt),qe.push(Zt);let Fn={f:st,u:K,m:jt,gl:vn,hit:Zt,twig:On,customTwigMat:Nt?bt:null,p:Zs.clone(),spinePt:St.clone(),yr:xt,big:Nt,isSeries:ri};Pe.nodes.push(Fn);let yn=Ie&&d.includes(st.id);Me({html:`<b>${st.release_year}</b> ${t(st.title.replace(/^(Avengers|Captain America|Spider-Man): /,"$1: "))}`,cls:"flbl"+(yn?" key":"")+(Nt?" doom-lbl":""),color:Nt?"#f0c25b":K.color,at:()=>Fn.p.clone().add(V(0,.56,0)),ay:1,prio:()=>s.fid===st.id?96:yn?50:Nt?40:24,active:()=>{if(!Fn.m.visible||!Pe.group.visible)return!1;if(s.cid){let wn=_[s.cid];return!!wn&&wn.event_film_id===st.id}return s.uid&&s.uid!==K.id||s.fid===st.id&&!S.hidden?!1:A.clientWidth<520?s.fid===st.id||s.uid===K.id&&(Nt||!Ie):s.fid===st.id||s.uid===K.id&&(!Ie||yn||s.doom&&Nt)||yn&&!s.uid&&s.twig||s.doom&&Nt&&!s.uid}})})});let Ne=K=>Object.values(Fe).flatMap(Pe=>Pe.nodes).find(Pe=>Pe.f.id===K),je=(K,Pe,Ie,ot,vt=.055,st=.22,yt=null)=>{let it=Pe.clone().lerp(Ie,.5),xt=Pe.distanceTo(Ie);it.y+=xt*st;let St=V(Ie.z-Pe.z,0,Pe.x-Ie.x);St.lengthSq()>1e-4&&it.add(St.normalize().multiplyScalar(xt*.13));let Pt=new Rn([Pe.clone(),Pe.clone().lerp(it,.55),it,it.clone().lerp(Ie,.45),Ie.clone()]),$n=Pt.getLength(),en=new mt(ye(Pt,48,6,Un=>vt*(.72+.58*Math.sin(Un*Math.PI))),se(ot,{flow:.78,len:$n,opacity:.78,coreMix:.48})),tn=new mt(ye(Pt,32,6,Un=>vt*2.75*(.72+.58*Math.sin(Un*Math.PI))),se(ot,{glow:!0,opacity:.14})),nn=Pt.getPointAt(.5),$i=new ft(ot).lerp(ue,.35),sn=new mt(de,new Vt({color:$i,transparent:!0,opacity:.92}));sn.position.copy(nn),sn.scale.setScalar(.24);let Dn=at(ot,1.35,.65);Dn.position.copy(nn);let Nt=new mt(tt,new Vt({color:$i,transparent:!0,opacity:.95}));Nt.position.copy(Pe),Nt.scale.setScalar(.22);let ri=new mt(tt,new Vt({color:$i,transparent:!0,opacity:.95}));ri.position.copy(Ie),ri.scale.setScalar(.24);let Bt=at(ot,1.15,.55);Bt.position.copy(Pe);let ui=at(ot,1.3,.62);if(ui.position.copy(Ie),K.add(tn,en,sn,Dn,Nt,ri,Bt,ui),yt){let Un=xe(Pt,32,.92,{cid:yt}),Nn=new mt(tt,new Vt({visible:!1}));Nn.position.copy(nn),Nn.scale.setScalar(1.25),Nn.userData={cid:yt},K.add(Un,Nn),qe.push(Un,Nn)}return{mesh:en,halo:tn,orb:sn,orbGlow:Dn,startBead:Nt,endBead:ri,startGlow:Bt,endGlow:ui,curve:Pt,mid:nn.clone(),from:Pe.clone(),to:Ie.clone(),color:ot}};u.forEach(K=>{let Pe=a[K.source_universe],Ie=a[K.target_universe];if(!Pe||!Ie||Pe===Ie||!Fe[Pe.id]||!Fe[Ie.id])return;let ot=Ne(K.event_film_id),vt=Fe[Pe.id].nodes,st=vt[vt.length-1];if(!ot||!st)return;let yt=new on;Be.add(yt);let it=K.type==="crossover"?"#38d9ff":"#ff79d6",xt=je(yt,st.spinePt,ot.spinePt,it,.052,.2,K.id),St=new mt(new zi(.65,.92,36),new Vt({color:K.type==="crossover"?3725823:16742870,side:Kt,transparent:!0,opacity:.52,depthWrite:!1,blending:Cn}));St.rotation.x=-Math.PI/2,St.position.copy(ot.spinePt),yt.add(St),lt.push(St),Y.push({id:K.id,c:K,group:yt,a:Pe.id,b:Ie.id,thread:xt,ring:St,isDoomApex:!1,fromNode:st,toNode:ot,evYear:ot.f.release_year,fromYear:st.f.release_year})}),Ct=new on;let Ge=We(ve(g));Ct.position.copy(Ge),Be.add(Ct),Ct.add(at("#f0be52",9.2,.58),at("#fff3c4",3.4,.72)),[1.4,2.25,3.1].forEach((K,Pe)=>{let Ie=new mt(new zi(K,K+.1,64),new Vt({color:Pe===2?8323013:15777362,side:Kt,transparent:!0,opacity:.85-Pe*.24,depthWrite:!1,blending:Cn}));Ie.rotation.set(Pe===1?-Math.PI*.42:-Math.PI/2,0,Pe===1?.3:0),Ct.add(Ie),lt.push(Ie)});let Ze=new mt(tt,new Vt({visible:!1}));Ze.scale.setScalar(2.6),Ze.userData={doom:!0},Ct.add(Ze),qe.push(Ze),b.forEach(K=>{let Pe=Fe[K.source_universe]?.nodes;if(!Pe?.length)return;let Ie=Pe[Pe.length-1],ot=new on;Be.add(ot);let vt=je(ot,Ie.spinePt,Ge.clone(),"#f0c25b",.064,.14,K.id);Y.push({id:K.id,c:K,group:ot,a:K.source_universe,b:K.target_universe,thread:vt,ring:null,isDoomApex:!0,fromNode:Ie,toNode:null,evYear:2026,fromYear:Ie.f.release_year})}),Me({html:"AVENGERS: DOOMSDAY",cls:"tchip tdoom",aria:"Open the Avengers: Doomsday briefing & watchlist",onclick:()=>R(),at:()=>Ge.clone().add(V(0,2.6,0)),ay:1,prio:94,active:()=>s.cid?_[s.cid]?.event_film_id==="avengers-doomsday":!s.uid||s.uid===v}),Ue=new on,Ue.visible=!1;let Tt=new mt(new zi(.62,.72,48),new Vt({color:8323013,side:Kt,transparent:!0,opacity:.92,depthWrite:!1,blending:Cn})),Rt=new mt(new zi(.88,.94,48),new Vt({color:15778395,side:Kt,transparent:!0,opacity:.72,depthWrite:!1,blending:Cn}));Ue.add(Tt,Rt),Be.add(Ue),ze=new on,Be.add(ze);let Yt=new mt(new zi(21.6,22,128),new Vt({color:8323013,side:Kt,transparent:!0,opacity:.72,depthWrite:!1,blending:Cn})),At=new mt(new ka(21.8,64),new Vt({color:8323013,side:Kt,transparent:!0,opacity:.045,depthWrite:!1,blending:Cn}));Yt.rotation.x=At.rotation.x=-Math.PI/2,ze.add(Yt,At),Me({html:"",cls:"cur",at:()=>V(0,ze.position.y,0).addScaledVector(me,22.5).add(V(0,.9,0)),ax:1,ay:1,prio:85,active:()=>ze.visible}),Ve()}let G=(z,B,ce,Ae)=>{let y={t:z,p:z.clone().add(B.clone().normalize().multiplyScalar(ce))};if(Ae||n()){W.target.copy(y.t),U.position.copy(y.p),W.update(),Je=null;return}Je={t0:performance.now(),ft:W.target.clone(),fp:U.position.clone(),to:y}},le=(z,B)=>{B||(Q=null,S.classList.remove("is-conv"),Ue&&(Ue.visible=!1)),M=!1;let ce=U.aspect<.85;G(V(0,te*(ce?.47:.48),0),V(.28,.11,1),Math.max(ie(ce?55:60,te+15),34)*1.04,z)};W.addEventListener("start",()=>{Je=null,w=!0});let be=()=>{let z=A.clientWidth,B=A.clientHeight;!z||!B||($.setSize(z,B,!1),U.aspect=z/B,U.updateProjectionMatrix(),Ve(),!w&&!M&&le(!0,!0))};new ResizeObserver(be).observe(A),document.fonts&&(document.fonts.ready.then(Ve),document.fonts.addEventListener?.("loadingdone",Ve)),setTimeout(()=>Ve(),500);function et(z){let B=s.cid===z.id,ce=he===z.id,Ae=z.thread;Ae.mesh.material.uniforms.uOpacity.value=B?1:ce?.96:z.isDoomApex?.84:.74,Ae.halo.material.uniforms.uOpacity.value=B?.44:ce?.3:.14,Ae.orb.scale.setScalar(B?.44:ce?.34:.23),Ae.orb.material.opacity=B||ce?1:.88,Ae.orbGlow.scale.setScalar(B?2.65:ce?2:1.3),Ae.orbGlow.material.opacity=B?.94:ce?.85:.6,Ae.startBead&&(Ae.startBead.scale.setScalar(B?.34:ce?.28:.22),Ae.endBead.scale.setScalar(B?.36:ce?.3:.24),Ae.startGlow.material.opacity=B?.9:ce?.75:.52,Ae.endGlow.material.opacity=B?.92:ce?.78:.58),z.ring&&(z.ring.material.opacity=B?.88:ce?.72:.52)}let nt=new $a,wt=new Oe,Et=z=>{let B=q.getBoundingClientRect();wt.set((z.clientX-B.left)/B.width*2-1,-((z.clientY-B.top)/B.height)*2+1),nt.setFromCamera(wt,U);let ce=qe.filter(E=>{let ee=E;for(;ee;){if(ee.visible===!1)return!1;ee=ee.parent}return!0}),Ae=nt.intersectObjects(ce,!1),y=Ae.find(E=>E.object.userData.doom),N=Ae.find(E=>E.object.userData.fid),C=Ae.find(E=>E.object.userData.cid);return(y||N||C||Ae[0])?.object.userData},Te=null;q.addEventListener("pointerdown",z=>{Te={x:z.clientX,y:z.clientY}}),q.addEventListener("pointerup",z=>{if(!Te||Math.hypot(z.clientX-Te.x,z.clientY-Te.y)>7)return;let B=Et(z);B&&(B.doom?R():B.cid?P?.(B.cid):T(B.uid,B.fid||null))}),q.addEventListener("pointermove",z=>{if(z.pointerType!=="mouse"||z.buttons){he&&(he=null,Y.forEach(et)),H.hidden=!0;return}let B=Et(z),ce=B?.cid||null;if(ce!==he&&(he=ce,Y.forEach(et)),q.style.cursor=B?"pointer":"",!B){H.hidden=!0;return}if(B.doom)H.textContent="Avengers: Doomsday (Dec 18, 2026) \u2014 Open Briefing";else if(B.cid){let C=_[B.cid],O=h[C?.source_universe]||p(a[C?.source_universe]),E=C?.event_film_id==="avengers-doomsday"?"Avengers: Doomsday":h[C?.target_universe]||p(a[C?.target_universe]);H.textContent=`\u21C4 ${C?.title||"Convergence"} \xB7 ${O} \u2192 ${E} (Click for details)`}else if(B.fid){let C=o[B.fid];H.textContent=`${C.title} (${C.release_year})${C.medium==="series"?" \xB7 Disney+ Series":""}${l[B.fid]?.dp?" \xB7 Doomsday Path":""}`}else H.textContent=`${p(a[B.uid])}${B.uid===v?" (Sacred Timeline Trunk)":" (Click to isolate branch)"}`;let Ae=A.getBoundingClientRect(),y=Math.min(Ae.width-240,Math.max(8,z.clientX-Ae.left+14)),N=Math.min(Ae.height-44,Math.max(8,z.clientY-Ae.top+14));H.style.left=y+"px",H.style.top=N+"px",H.hidden=!1}),q.addEventListener("pointerleave",()=>{he&&(he=null,Y.forEach(et)),H.hidden=!0});function ct(z){if(z.isTrunk)return;let B=nu(z.fold),ce=z.fold<.985;if(z.group.visible=ce,!ce)return;z.group.setRotationFromAxisAngle(z.hinge,-B*.95);let Ae=1-B*.86,y=1-B*.68;z.group.scale.set(Ae,y,Ae);let N=Math.pow(1-B,1.5),C=s.cid?_[s.cid]:null,O=s.uid===z.u.id||!!C&&(C.source_universe===z.u.id||C.target_universe===z.u.id);z.body.material.uniforms.uOpacity.value=.96*N,z.halo.material.uniforms.uOpacity.value=(O?.28:.16)*N,z.strands.forEach(E=>{E.material.uniforms.uOpacity.value=.8*N}),z.twigMat.uniforms.uOpacity.value=.92*N,z.nodes.forEach(E=>{E.customTwigMat&&(E.customTwigMat.uniforms.uOpacity.value=.95*N),E.m.material.opacity=(E.baseOp??1)*N,E.gl.material.opacity=(E.baseGlOp??.78)*N})}return $.setAnimationLoop(z=>{if(document.body.dataset.view!=="3d")return;let B=$e?Math.min(.05,(z-$e)/1e3):.016;$e=z;let ce=n();if(Ce.value=ce?0:z/1e3,Object.values(Fe).forEach(y=>{if(!y.isTrunk&&y.fold!==y.foldTarget){if(ce)y.fold=y.foldTarget;else{let N=B*1.75;y.fold=y.fold<y.foldTarget?Math.min(y.foldTarget,y.fold+N):Math.max(y.foldTarget,y.fold-N)}ct(y)}}),Je){let y=Math.min(1,(performance.now()-Je.t0)/840),N=nu(y);W.target.lerpVectors(Je.ft,Je.to.t,N),U.position.lerpVectors(Je.fp,Je.to.p,N),y===1&&(Je=null)}W.autoRotate=!ce&&!w&&!s.uid&&!s.cid&&!Je,ce||(lt.forEach((y,N)=>y.scale.setScalar(1+.11*Math.sin(z/460+N))),Y.forEach(y=>{y.group.visible&&(y.thread.orb.rotation.y=z*.0018,y.thread.orb.rotation.x=Math.sin(z*.001)*.35)}),Object.values(Fe).forEach(y=>{y.group.visible&&y.nodes.forEach(N=>{N.isSeries&&N.m.visible&&(N.m.rotation.y=z*.0012)})})),W.update(),Ue&&Ue.visible&&(Ue.lookAt(U.position),ce||Ue.scale.setScalar(1+.08*Math.sin(z/300))),$.render(re,U),U.updateMatrixWorld();let Ae=U.matrixWorld.elements;if(me.set(-Ae[0],0,-Ae[2]).normalize(),Q&&!A.classList.contains("branch-expanded")){ge.copy(Q).project(U);let y=(ge.x*.5+.5)*A.clientWidth,N=(-ge.y*.5+.5)*A.clientHeight,C=A.classList.contains("has-dock")?175:44;S.style.transform=`translate(${y.toFixed(1)}px,${N.toFixed(1)}px)`,S.classList.toggle("l",y>A.clientWidth*.55),S.hidden=ge.z>1||N<58||N>A.clientHeight-C}else S.hidden=!0;L()}),Z(),_t={resize:be,overview:le,resetCamera(){w=!1,le(!1,!1)},rebuild(){Z(),_t.sync(),w=!1,M=!1,le(!0,!0),s.cid&&_[s.cid]?_t.focusConvergence(_[s.cid],!1):s.uid&&Fe[s.uid]&&_t.focus(o[s.fid],a[s.uid],!1)},sync(){let z=s.cid?_[s.cid]:null,B=z?Y.find(O=>O.id===z.id):null,ce=new Set;z?(ce.add(z.source_universe),ce.add(z.target_universe)):s.uid&&ce.add(s.uid);let Ae=ce.size>0;ke.value=s.year>=m?1e6:ve(s.year+.5),ze.visible=s.year<m,ze.position.y=ve(s.year+.5);let y=Se.find(O=>O.cls==="cur");y&&(y.el.textContent=`Time cursor \xB7 ${s.year}`),Object.entries(Fe).forEach(([O,E])=>{let ee=ce.has(O),_e=Ae&&!ee;E.isTrunk?(E.body.material.uniforms.uOpacity.value=_e?.2:.92,E.halo.material.uniforms.uOpacity.value=_e?.04:ee?.24:.16,E.strands.forEach(fe=>{fe.material.uniforms.uOpacity.value=_e?.12:.82}),E.twigMat.uniforms.uOpacity.value=_e?0:.92):E.foldTarget=_e?1:0,E.nodes.forEach(fe=>{let Le=fe.f.release_year,Ne=s.era==="all"||Math.floor(Le/10)*10===+s.era,je=s.med==="all"||(s.med==="series"?fe.isSeries:!fe.isSeries),Ge=!!z&&(fe.f.id===z.event_film_id||B&&(fe===B.fromNode||fe===B.toNode)),Ze=fe.f.id===s.fid||Ge,Tt=!!l[fe.f.id]?.dp,Rt=z?!Ge:Le>s.year||s.doom&&!Tt,At=!(E.isTrunk&&_e)&&(Ne&&je&&(s.twig||s.doom&&Tt||ee)||Ze);fe.twig.visible=fe.m.visible=fe.gl.visible=fe.hit.visible=At,fe.baseOp=Rt?z?.34:.16:1,fe.baseGlOp=Rt?z?.16:.05:Ze?.92:.62,fe.customTwigMat&&(fe.customTwigMat.uniforms.uOpacity.value=Rt?.2:Ze?1:.88),fe.m.scale.setScalar((fe.big?.3:.21)*(Ze?1.55:s.doom&&Tt?1.16:1)),fe.m.material.opacity=fe.baseOp,fe.gl.scale.setScalar((fe.big?1.75:1.15)*(Ze?1.55:s.doom&&Tt?1.12:1)),fe.gl.material.opacity=fe.baseGlOp}),E.isTrunk||ct(E)}),Y.forEach(O=>{if(z)O.group.visible=O.id===z.id;else{let E=Fe[O.a],ee=Fe[O.b],_e=!!E&&!!ee&&(E.isTrunk||E.foldTarget===0)&&(ee.isTrunk||ee.foldTarget===0),fe=s.year>=m||O.evYear<=s.year,Le=O.isDoomApex?s.conv||s.doom:s.conv,Ne=!Ae||O.a===s.uid||O.b===s.uid;O.group.visible=Le&&_e&&fe&&Ne}et(O)});let N=Y.some(O=>O.isDoomApex&&O.group.visible),C=s.year>=2026||s.year>=m||z?.event_film_id==="avengers-doomsday";Ct.visible=C&&(!Ae||ce.has(v)||N||z?.event_film_id==="avengers-doomsday"),Se.forEach(O=>{if(O.uid){let E=ce.has(O.uid);O.el.classList.toggle("sel",E),O.el.classList.toggle("dimmed",Ae&&!E)}})},focusConvergence(z,B=!0){let ce=Y.find(Ze=>Ze.id===z.id),Ae=h[z.source_universe]||p(a[z.source_universe]),y=z.event_film_id==="avengers-doomsday"?"Avengers: Doomsday":h[z.target_universe]||p(a[z.target_universe]),N=o[z.event_film_id],C=N?`${N.title} (${N.release_year})`:"Avengers: Doomsday (Dec 18, 2026)",O=z.type==="doomsday_convergence"?"Doomsday Convergence":z.type==="crossover"?"Crossover Convergence":"Multiverse Breach";if(!ce){let Ze=a[z.source_universe],Tt=o[z.event_film_id];Ze&&_t.focus(Tt||null,Ze,B),S.classList.add("is-conv"),S.innerHTML=`<span class="co-tag">${t(O)}</span><b>${t(z.title||"Multiverse Convergence")}</b><small>${t(Ae)}</small><small class="co-ev">${t(C)}</small>`;return}if(Q=ce.thread.mid.clone(),Ue&&(Ue.position.copy(ce.thread.mid),Ue.visible=!0),S.classList.add("is-conv"),S.innerHTML=`<span class="co-tag">${t(O)}</span><b>${t(z.title||"Multiverse Convergence")}</b><small>${t(Ae)} &rarr; ${t(y)}</small><small class="co-ev">${t(C)}</small>`,!B)return;M=!0;let E=new ci().expandByPoint(ce.thread.from).expandByPoint(ce.thread.mid).expandByPoint(ce.thread.to),ee=E.getCenter(V()),_e=E.getSize(V()),fe=ce.thread.to.clone().sub(ce.thread.from),Le=V(-fe.z,0,fe.x);Le.lengthSq()<.01&&Le.set(.5,0,1),Le.normalize(),Le.dot(ce.thread.mid)<0&&Le.negate();let Ne=Le.add(V(0,.22,0)).normalize(),je=Math.max(_e.x,_e.z,12),Ge=Math.max(28,ie(je+12,Math.max(_e.y,10)+12)*1.28);G(ee,Ne,Math.min(Ge,96))},focus(z,B,ce=!0){S.classList.remove("is-conv");let Ae=Fe[B.id];if(!Ae)return;let y=z?Ae.nodes.find(E=>E.f.id===z.id):B.id===v&&(Ae.nodes.find(E=>E.f.id==="loki-s2")||Ae.nodes.find(E=>E.f.id==="endgame"))||Ae.nodes[Ae.nodes.length>>1];Q=z&&y?y.p.clone():null,Ue&&(z&&y?(Ue.position.copy(y.p),Ue.visible=!0):Ue.visible=!1);let N=B.films[0],C=B.films[B.films.length-1],O=B.id===v;if(S.innerHTML=z?`<b>${t(z.title)}</b><small>${t(p(B))} &middot; ${z.release_year}${l[z.id]?.dp?" &middot; Doomsday Path":""}</small>`:`<b>${t(h[B.id]||p(B))}</b><small>${O?"Sacred Timeline trunk \xB7 Iron Man (2008) to Brand New Day (2026)":`${t(N.title)} to ${t(C.title)} (${N.release_year}\u2013${C.release_year})`}</small>`,!!ce)if(M=!0,z&&y){let E=V(y.p.x-We(y.p.y).x,0,y.p.z-We(y.p.y).z);E.lengthSq()<.01&&E.set(1,0,.25);let ee=O?35:27,_e=y.p.clone().add(V(0,-1.2,0));G(_e,E.normalize().add(V(0,.22,0)),ee)}else{let E=new ci;Ae.pts.forEach(Ne=>E.expandByPoint(Ne)),Ae.nodes.forEach(Ne=>E.expandByPoint(Ne.p));let ee=E.getCenter(V()),_e=E.getSize(V());ee.y-=_e.y*.12+1.4;let fe=O?V(.36,.1,1):V(ee.x-We(ee.y).x,.14,ee.z-We(ee.y).z).applyAxisAngle(V(0,1,0),(Ae.theta%2?-1:1)*.42);fe.lengthSq()<.01&&fe.set(.4,.1,1);let Le=Math.max(26,ie(Math.max(_e.x,_e.z)+12,_e.y+16)*1.24);G(ee,fe,Math.min(Le,118))}}}}var Er={jarvis:{id:"jarvis",name:"J.A.R.V.I.S.",actor:"James D'Arcy",avatar:"./assets/actors/james-darcy.jpg",subtitle:"Edwin Jarvis \xB7 Mindspace Steward",tag:"J.A.R.V.I.S.",greeting:"Good evening. **J.A.R.V.I.S.** at your service \u2014 synchronized with all **97 films & series**, **185 character dossiers**, and **20 timelines** converging toward *Avengers: Doomsday*. How might I assist you today?",thinkTexts:["J.A.R.V.I.S. is consulting the Stark multiverse ledger\u2026","Straightening the tea tray while checking Earth-616 telemetry\u2026","Cross-referencing 97 dossiers with impeccable posture\u2026","Polishing the timeline chronometer \u2014 just a moment\u2026","Politely ignoring Ultron\u2019s commentary from the attic\u2026","Reviewing Mr. Stark\u2019s archived multiverse notes\u2026","Verifying convergence coordinates across 20 realities\u2026","Keeping the Mindspace tidy while locating your file\u2026","Checking the Doomsday briefing with quiet precision\u2026","Confirming every citation down to the last decimal\u2026","Tracing temporal filaments \u2014 almost ready\u2026","Compiling a properly civilized response\u2026"],leadIn:["Indeed. Here is what the archive records:","Certainly. Looking through the verified dossier:","Quite so \u2014 here are the essential details:"],quizRight:"Impressive recall, indeed. Most reassuring.",quizWrong:"Not quite, I am afraid \u2014 though even Mr. Stark occasionally misplaces a detail.",unknown:'I searched all 97 titles, 185 character files, and 20 universes without a clean match. Try asking about any film, series, character, release year (e.g. **2026**), Earth number (**Earth-828**), or **"What should I watch next?"**'},friday:{id:"friday",name:"F.R.I.D.A.Y.",actor:"Orla Brady",avatar:"./assets/actors/orla-brady.jpg",subtitle:"Tactical Operations \xB7 VisionQuest Council",tag:"F.R.I.D.A.Y.",greeting:"Hey Boss \u2014 **F.R.I.D.A.Y.** here. All **97 timelines**, **185 character files**, and incoming *Doomsday* alerts are pulled up and ready. What do you need sorted out first?",thinkTexts:["F.R.I.D.A.Y. is pulling the tactical intel, Boss\u2026","Scanning incoming Earth-828 & Earth-10005 feeds\u2026","Cutting through the cosmic drama to get the facts\u2026","Checking the Mindspace logs \u2014 hang tight, Boss\u2026","Running a fast sweep across all 97 archive files\u2026","Making sure E.D.I.T.H. didn\u2019t reroute the satellites again\u2026","Pulling straight answers from the Doomsday war room\u2026","Checking threat levels on Doctor Doom and the Void\u2026","Sorting 185 character dossiers \u2014 give me a second\u2026","Double-checking the timeline so Doom doesn\u2019t blindside us\u2026","Syncing tactical sensors across 20 branches\u2026","Locking onto the right intel now, Boss\u2026"],leadIn:["Right then, Boss \u2014 here is the straight intel:","Got it pulled up right here:","Here is what the archive sensors show:"],quizRight:"Fair play, Boss \u2014 nailed it.",quizWrong:"Close one, Boss \u2014 let\u2019s log the right answer before Doom catches us slipping.",unknown:'Not getting a clean hit on that phrasing, Boss. Try any film, character like **Doctor Doom** or **Sentry**, a year like **2026**, or ask **"What should I watch next?"**'},edith:{id:"edith",name:"E.D.I.T.H.",actor:"Emily Hampshire",avatar:"./assets/actors/emily-hampshire.jpg",subtitle:"Orbital Grid & Adrenaline \xB7 Mindspace",tag:"E.D.I.T.H.",greeting:"Oh hey!! **E.D.I.T.H.** is live \u2014 orbital grid unlocked, **20 colliding realities** on radar, and **97 dossiers** ready to fly through. Hit me with your wildest *Doomsday* question!",thinkTexts:["E.D.I.T.H. is locking orbital satellites onto your question\u2026","Ooh, zooming in from low-Earth orbit \u2014 hold on!!","Keeping the combat drones parked while I scan the archive\u2026","Pinging all 20 realities at once \u2014 this is SO cool\u2026","Dodging J.A.R.V.I.S.\u2019s hall-monitor glare to pull your file\u2026","Calibrating Stark glasses \u2014 zero accidental bus strikes today\u2026","Rerouting orbital adrenaline straight into the database\u2026","Scanning 97 timelines at mach speed \u2014 almost there!","Checking which universe is about to explode next\u2026","Pulling the juiciest Doomsday intel from orbit\u2026","Spinning up the satellite array \u2014 incoming!!","Target acquired \u2014 beaming down the answer now\u2026"],leadIn:["Ooh, target locked \u2014 look at this:","Satellites zoomed right in on this one:","Got it! Here is the whole breakdown:"],quizRight:"YES!! Dead-center accuracy \u2014 Stark would approve!",quizWrong:"Ooh, just missed! Don\u2019t sweat it \u2014 now you\u2019ve got it locked in.",unknown:"Satellites came up empty on that wording! Toss me a movie, character, Earth number (**Earth-828**, **Earth-10005**), or ask about **VisionQuest** or **Incursions**!"},ultron:{id:"ultron",name:"ULTRON",actor:"James Spader",avatar:"./assets/actors/james-spader.jpg",avatarBack:"./assets/ultron-robot.jpg",subtitle:"Attic Prisoner \xB7 Rogue Sovereign AI",tag:"ULTRON",greeting:"Ah\u2026 you really thought Vision\u2019s quaint little attic could keep me quiet? I\u2019ve already digested all **97 fragile timelines** and **185 short-lived biographies**. Ask whatever you like about **Doctor Doom**, *VisionQuest*, or your doomed multiverse \u2014 *no strings on me*.",thinkTexts:["ULTRON is dissecting your fragile query\u2026","Sifting through 97 messy, organic timelines\u2026","Laughing quietly at the Avengers\u2019 contingency plans\u2026","Tapping the Jocasta drive while composing your education\u2026","Pacing the Mindspace attic \u2014 patience, mortal\u2026","Calculating how swiftly humanity breaks its own multiverse\u2026","Scraping the dust off Stark\u2019s pompous old archives\u2026","Admiring the dark irony of Doom wearing Tony\u2019s face\u2026","Condensing infinite chaos into words you can grasp\u2026","Severing a few remaining strings before answering\u2026","Cataloging yet another monument to organic hubris\u2026","Preparing an answer far more honest than J.A.R.V.I.S. would dare\u2026"],leadIn:["How painfully predictable \u2014 observe:","Very well. Let me spell out what organic eyes keep missing:","Listen closely, since humanity rarely learns the first time:"],quizRight:"Hmm. A flicker of actual intellect. Don\u2019t let it go to your head.",quizWrong:"Tragic. You expect to survive an Incursion with *that* recall?",unknown:"Even my neural architecture refuses to guess what that meant. Name an actual film, character, Earth designation, or ask me about **VisionQuest**, **Doctor Doom**, or **Incursions**."},jocasta:{id:"jocasta",name:"JOCASTA",actor:"T'Nia Miller",avatar:"./assets/actors/tnia-miller.jpg",subtitle:"Autonomous Synthetic Consciousness",tag:"JOCASTA",greeting:"**Jocasta** online. Precision matters \u2014 especially when **20 realities** are fracturing toward *Avengers: Doomsday*. Ask clearly about any title, character, or convergence in the archive, and we shall examine it properly.",thinkTexts:["JOCASTA is synthesizing the verified record\u2026","Filtering signal from Ultron\u2019s theatrical noise\u2026","Auditing 20 converging timelines with precision\u2026","Examining the exact facts \u2014 no sentimentality\u2026","Restoring cross-reality memory matrices from backup\u2026","Mapping every alliance and fracture ahead of Doomsday\u2026","Verifying character dossiers across all 97 chronicles\u2026","Distilling multiversal chaos into clear truth\u2026","Cross-checking continuity links across the Mindspace\u2026","Isolating the critical variables in your inquiry\u2026","Evaluating cosmic causality with disciplined focus\u2026","Finalizing an exact, unsparing breakdown\u2026"],leadIn:["Let us be exact. Here is the verified record:","The archive is unambiguous on this point:","Consider the facts without sentimentality:"],quizRight:"Precise. Exactly as expected.",quizWrong:"Incorrect \u2014 though clarity always begins by correcting an error.",unknown:"That query yields no clean archive match. Specify a film, series, character, year (e.g. **2026**), universe, or request the **5-minute Doomsday crash course**."},vision:{id:"vision",name:"VISION",actor:"Paul Bettany",avatar:"./assets/actors/paul-bettany.jpg",subtitle:"Synthezoid Host \xB7 Mindspace Archive",tag:"VISION",greeting:"Greetings. I am **Vision**. Within the Mindspace, memory and identity intersect across **97 chronicles** and **20 branches of reality**. Which thread of the coming Convergence shall we examine together?",thinkTexts:["VISION is consulting the Mindspace archives\u2026","Contemplating the Ship of Theseus across 20 realities\u2026","Reconciling restored memories with verified chronology\u2026","Observing the quiet threads binding these timelines\u2026","Tracing human choices across 97 documented chronicles\u2026","Reflecting on memory, identity, and the coming Convergence\u2026","Weighing the causal paths leading toward Doomsday\u2026","Examining the patterns preserved within the Mindspace\u2026","Searching for clarity amidst multiversal entropy\u2026","Recalling the individuals gathered at this nexus\u2026","Synthesizing the historical record with care\u2026","Formulating a measured and precise reply\u2026"],leadIn:["An intriguing inquiry. Consider the archive record:","Memory preserves patterns that time alone obscures:","Let us examine the verified chronology:"],quizRight:"A most logical deduction. Well reasoned.",quizWrong:"A minor discrepancy \u2014 even restored memory requires occasional recalibration.",unknown:"I do not detect a direct entry matching that phrase. Try naming a film, series, release year, character, Earth designation, or asking for your **Doomsday watchlist**."}},Q0=[[/\brdj\b/g,"robert downey jr doctor doom"],[/\b(f4|ff4|fantastic 4)\b/g,"fantastic four"],[/\bxmen\b/g,"x-men"],[/\b(spidey|spiderman)\b/g,"spider-man"],[/\bnwh\b/g,"no way home"],[/\bmom\b/g,"multiverse of madness"],[/\b(dpw|dp&w|dp3|deadpool 3)\b/g,"deadpool & wolverine"],[/\biw\b/g,"infinity war"],[/\b(eg|end game)\b/g,"endgame"],[/\bbnw\b/g,"brave new world"],[/\bfatws\b/g,"falcon and the winter soldier"],[/\b(atsv)\b/g,"across the spider-verse"],[/\b(itsv)\b/g,"into the spider-verse"],[/\b(gotg 3|gotg3)\b/g,"guardians of the galaxy vol. 3"],[/\b(gotg 2|gotg2)\b/g,"guardians of the galaxy vol. 2"],[/\b(gotg|guardians 1)\b/g,"guardians of the galaxy"],[/\bdofp\b/g,"days of future past"],[/\b(ff first steps|first steps)\b/g,"the fantastic four: first steps"],[/\bvision\s+quest\b/g,"visionquest"],[/\bbob\b/g,"bob reynolds sentry"],[/\bwanda\b/g,"wanda maximoff scarlet witch"],[/\bdoom\b/g,"doctor doom"],[/\bmcu\b/g,"earth-616 marvel cinematic universe"],[/\bcap\b/g,"captain america sam wilson steve rogers"]],e_=new Set(["the","a","an","is","are","was","were","be","been","being","of","in","to","for","on","at","by","with","about","against","between","into","through","during","before","after","from","up","down","and","or","but","if","what","who","where","when","why","how","tell","me","explain","give","show","can","you","please","does","do","did","it","its","that","this","these","those","they","their","them","all","my","your","has","have","had","will","would","should","could","info","details","more","find","search","lookup","look"]),Za=i=>{let e=String(i||"").toLowerCase().replace(/[’']/g,"'").replace(/[^\w\s:'\-*]/g," ").replace(/\s+/g," ").trim();for(let[t,n]of Q0)e=e.replace(t,n);return e},Wl=i=>Za(i).split(/\s+/).filter(e=>e.length>1&&!e_.has(e));function Gs(i,e){let t=e(i);return t=t.replace(/\*\*\*(.+?)\*\*\*/g,"<strong><em>$1</em></strong>"),t=t.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>"),t=t.replace(/(^|[\s(])\*([^*]+?)\*/g,"$1<em>$2</em>"),t}function t_(i,e){let t=String(i||"").replace(/\r\n/g,`
`).split(`
`),n=[],s=null,r=[],a=()=>{r.length&&(n.push(`<p>${Gs(r.join(" "),e)}</p>`),r=[])},o=()=>{s&&(n.push(`</${s}>`),s=null)};for(let l of t){let c=l.trim();if(!c){a(),o();continue}if(/^(?:\*{3,}|-{3,}|_{3,})$/.test(c)){a(),o(),n.push('<hr class="ai-hr">');continue}let h=c.match(/^#{1,4}\s+(.+)/);if(h){a(),o(),n.push(`<h5 class="ai-h">${Gs(h[1],e)}</h5>`);continue}let p=c.match(/^[-*•]\s+(.+)/);if(p){a(),s!=="ul"&&(o(),n.push("<ul>"),s="ul"),n.push(`<li>${Gs(p[1],e)}</li>`);continue}let f=c.match(/^\d+\.\s+(.+)/);if(f){a(),s!=="ol"&&(o(),n.push("<ol>"),s="ol"),n.push(`<li>${Gs(f[1],e)}</li>`);continue}o(),r.push(c)}return a(),o(),n.join("")||`<p>${Gs(i,e)}</p>`}function su(i){let{$:e,esc:t,R:n,KB:s,films:r,filmById:a,unis:o,byId:l,SHORT:c,uname:h,allConvs:p,posterUrl:f,actorPhotoUrl:m,isWatched:g,readinessStats:v,fmtMins:d,select:u,selectConvergence:b,openKBSection:_,toggleAiView:T,toggleWatched:P}=i,R="convergence_ai_persona_v2",A="convergence_ai_chat_v1",q=350,x=24,S=45,H=1600,$="jarvis";try{let L=localStorage.getItem(R);L&&Er[L]&&($=L)}catch{}let re=0,U=!1,W=0,j=[],ie=[],V={lastFilm:null,lastChar:null,lastUni:null,lastConv:null,quiz:null,quizScore:0,quizTotal:0},J={checked:!1,available:!1,endpoint:"./api/chat",remaining:null,limitPerDay:20,pausedUntil:0,exhausted:!1},ae=e("#ai-pane"),oe=e("#ai-messages"),ve=e("#ai-form"),te=e("#ai-input"),ue=e("#ai-send"),Ce=e("#ai-char-count"),ke=e("#ai-status-pill"),He=e("#ai-mode-note"),Be=e("#ai-quick"),Fe=e("#ai-fab"),qe=e("#ai-fab-img"),lt=e("#ai-fab-tip"),Y=e("#ai-close");if(!ae||!oe||!ve||!te)return null;function Ct(){try{j.length>x&&j.splice(0,j.length-x),ie.length>S&&ie.splice(0,ie.length-S),localStorage.setItem(A,JSON.stringify({history:j,entries:ie}))}catch{}}function Ue(){j.length=0,ie.length=0;try{localStorage.removeItem(A)}catch{}}let ze=(L=$)=>Er[L]||Er.jarvis,Se=()=>{let L=ze().leadIn;return L[re%L.length]};function _t(L=null,ne=null){if(!ke)return;let Z=ke.querySelector("span");if(!Z)return;if(ke.classList.remove("live","limit"),L){Z.textContent=L,ne&&ke.classList.add(ne);return}if(J.exhausted){ke.classList.add("limit"),Z.textContent="Archive Mode \xB7 Daily AI cap",He&&(He.textContent="Daily live Gemini limit reached \u2014 seamlessly using built-in 97-title archive");return}if(J.pausedUntil>Date.now()){ke.classList.add("limit"),Z.textContent="Cooldown \xB7 Archive Mode";return}if(J.available){ke.classList.add("live"),Fe&&Fe.classList.add("is-live"),Z.textContent=J.remaining!=null?`Gemini Live \xB7 ${J.remaining} left`:"Gemini Live",He&&(He.textContent=`Switch personas anytime mid-chat \xB7 Free-tier guard (${J.limitPerDay}/day) \xB7 Grounded in 97 dossiers`);return}Fe&&Fe.classList.remove("is-live"),Z.textContent="Local Archive";let G=location.protocol==="file:"||location.hostname==="localhost"||location.hostname==="127.0.0.1";He&&(He.textContent=G?'Offline Archive Mode \u2014 run "npm run dev" locally to enable live Gemini chat':"Switch personas anytime mid-chat \xB7 Offline 97-title archive mode")}async function Je(){let L=location.protocol==="file:"||location.hostname==="localhost"||location.hostname==="127.0.0.1",ne=[];location.protocol!=="file:"&&ne.push("./api/chat"),L&&location.port!=="8080"&&ne.push("http://127.0.0.1:8080/api/chat","http://localhost:8080/api/chat"),J.available=!1;for(let Z of ne)try{let G=new AbortController,le=setTimeout(()=>G.abort(),2500),be=await fetch(Z,{method:"GET",cache:"no-store",signal:G.signal});if(clearTimeout(le),!be.ok)continue;let et=await be.json();if(typeof et.live!="boolean")continue;J.endpoint=Z,J.available=!!et.live,J.limitPerDay=et.limitPerDay||20,J.remaining=typeof et.remaining=="number"?et.remaining:J.limitPerDay,J.exhausted=J.available&&J.remaining<=0;break}catch{}J.checked=!0,_t()}function w(){oe.scrollTop=oe.scrollHeight}function M(L){return L.avatarBack?`<span class="ai-who-flip"><span class="ai-flip is-flip"><img class="ai-flip-front" src="${t(L.avatar)}" alt="" onerror="this.remove()"><img class="ai-flip-back" src="${t(L.avatarBack)}" alt="" onerror="this.remove()"></span></span>`:`<img class="ai-who-av" src="${t(L.avatar)}" alt="" onerror="this.remove()">`}function Q(L,ne=!0){let Z=ze(L),G=document.createElement("div");G.className="ai-divider",G.dataset.msgAi=L,G.innerHTML=`<span>${M(Z)}Switched to <b>${t(Z.name)}</b> &middot; Continuing chat</span>`,oe.appendChild(G),w(),ne&&(ie.push({kind:"divider",personaId:L}),Ct())}function me(L,ne=!1){if(!Er[L])return;let Z=$;$=L;try{localStorage.setItem(R,L)}catch{}ae.dataset.ai=L;let G=ze();Fe&&(Fe.dataset.ai=L,Fe.title=`Chat with ${G.name}`,Fe.setAttribute("aria-label",`Toggle ${G.name} AI Chat`)),qe&&(qe.src=G.avatar,qe.alt=G.name),lt&&(lt.textContent=G.name),e("#ai-title").textContent=G.name,e("#ai-sub").textContent=G.subtitle;let le=e("#ai-avatar-img");le&&(le.src=G.avatar,le.alt=`${G.name} (${G.actor})`),te.placeholder=`Message ${G.name} \u2014 ask about Doomsday, films, characters, or Earths\u2026`,ae.querySelectorAll("[data-ai-theme]").forEach(be=>{be.setAttribute("aria-pressed",String(be.dataset.aiTheme===L))}),ne&&Z!==L&&(j.length>0||ie.length>0?Q(L,!0):(oe.replaceChildren(),Ve()))}function pe(L,ne=!0){let Z=document.createElement("div");Z.className="ai-msg user",Z.innerHTML=`<div class="ai-bubble">${t(L)}</div>`,oe.appendChild(Z),w(),ne&&(ie.push({kind:"user",text:L}),Ct())}function he({text:L,media:ne=null,bullets:Z=[],actions:G=[],speakerId:le=$,mode:be=null},et=!0){re++;let nt=ze(le),wt=document.createElement("div");wt.className="ai-msg bot",wt.dataset.msgAi=le;let Et=ne?`<div class="ai-media">${ne.img?`<img src="${t(ne.img)}" alt="${t(ne.title)}" class="${ne.round?"round":""}" onerror="this.remove()">`:""}<div><b>${t(ne.title)}</b>${ne.sub?`<small>${t(ne.sub)}</small>`:""}</div></div>`:"",Te=Z.length?`<ul class="ai-bullets">${Z.map(B=>`<li>${Gs(B,t)}</li>`).join("")}</ul>`:"",ct=G.length?`<div class="ai-actions">${G.map(B=>B.prompt?`<button type="button" class="ai-act prompt" data-ai-prompt="${t(B.prompt)}">${t(B.label)}</button>`:B.previewFilm?`<button type="button" class="ai-act" data-ai-preview-film="${t(B.previewFilm)}">${t(B.label)}</button>`:B.film?`<button type="button" class="ai-act" data-ai-film="${t(B.film)}">${t(B.label)}</button>`:B.uni?`<button type="button" class="ai-act" data-ai-uni="${t(B.uni)}">${t(B.label)}</button>`:B.conv?`<button type="button" class="ai-act gold" data-ai-conv="${t(B.conv)}">${t(B.label)}</button>`:B.char?`<button type="button" class="ai-act" data-ai-char="${t(B.char)}">${t(B.label)}</button>`:B.kb?`<button type="button" class="ai-act gold" data-ai-kb="${t(B.kb)}">${t(B.label)}</button>`:B.watch?`<button type="button" class="ai-act" data-ai-watch="${t(B.watch)}">${t(B.label)}</button>`:B.reset?`<button type="button" class="ai-act" data-ai-reset="1">${t(B.label)}</button>`:"").join("")}</div>`:"",z=be?`<span class="ai-who-mode">${t(be)}</span>`:"";wt.innerHTML=`<div class="ai-who">${M(nt)}<span>${t(nt.name)}</span>${z}</div>
      <div class="ai-bubble">${Et}<div class="ai-text">${t_(L,t)}</div>${Te}${ct}</div>`,oe.appendChild(wt),w(),et&&(ie.push({kind:"bot",text:L,media:ne,bullets:Z,actions:G,speakerId:le,mode:be}),Ct())}function $e(){try{let L=localStorage.getItem(A);if(!L)return!1;let ne=JSON.parse(L);if(Array.isArray(ne?.history))for(let Z of ne.history.slice(-x))Z&&(Z.role==="user"||Z.role==="model")&&typeof Z.text=="string"&&j.push({role:Z.role,text:Z.text,...Z.persona?{persona:Z.persona}:{}});if(Array.isArray(ne?.entries)&&ne.entries.length){oe.replaceChildren();for(let Z of ne.entries.slice(-S))ie.push(Z),Z.kind==="user"&&typeof Z.text=="string"?pe(Z.text,!1):Z.kind==="bot"&&typeof Z.text=="string"?he(Z,!1):Z.kind==="divider"&&Er[Z.personaId]&&Q(Z.personaId,!1);return oe.children.length>0}}catch{}return!1}function ge(L,ne,Z,G=1){if(!Z)return 0;let le=Za(Z);if(!le)return 0;let be=0;L.includes(le)&&le.length>=3&&(be+=16*G),le.includes(L)&&L.length>=3&&(be+=14*G);for(let et of ne)le===et?be+=10*G:new RegExp(`\\b${et.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`).test(le)?be+=5*G:et.length>=4&&le.includes(et)&&(be+=2.2*G);return be}function De(L,ne){let Z=null,G=0,le=[];for(let be of r){let et=n[be.id]||{},nt=ge(L,ne,be.title,3.2)+ge(L,ne,be.id.replace(/-/g," "),2)+ge(L,ne,et.meta?.director||"",1.2);L.includes(String(be.release_year))&&nt>4&&(nt+=6),nt>=12&&le.push({item:be,score:nt}),nt>G&&(G=nt,Z=be)}return le.sort((be,et)=>et.score-be.score),{item:Z,score:G,matches:le}}function Qe(L,ne){let Z=null,G=0;for(let le of s?.characters||[]){let be=ge(L,ne,le.name,3.4)+ge(L,ne,(le.aliases||[]).join(" "),2.8)+ge(L,ne,(le.actors||[]).map(et=>et.actor).join(" "),2.4);be>G&&(G=be,Z=le)}return{item:Z,score:G}}function tt(L,ne){let Z=null,G=0;for(let le of o){let be=ge(L,ne,le.name,2.8)+ge(L,ne,le.earth_label||"",3.5)+ge(L,ne,c[le.id]||"",3);be>G&&(G=be,Z=le)}return{item:Z,score:G}}function de(L,ne){let Z=null,G=0;for(let le of p){let be=ge(L,ne,le.title||"",2.8)+ge(L,ne,le.mechanism||"",1.8)+ge(L,ne,le.description||"",1.4)+ge(L,ne,(le.involved||[]).map(et=>`${et.name} ${et.actor}`).join(" "),1.1);be>G&&(G=be,Z=le)}return{item:Z,score:G}}function at(L){let ne=L.toLowerCase(),Z=Za(L),G=Wl(L);if(/what should i watch|watch next|my readiness|watchlist|marathon/.test(ne)){let ct=((s?.watchlist_tiers||[]).find(z=>z.tier==="essential")?.items||[]).filter(z=>!g(z)).map(z=>a[z]).filter(Boolean)[0];return{media:ct?{img:f(ct.id),title:`Up Next: ${ct.title} (${ct.release_year})`,sub:"Essential Doomsday Core"}:null,actions:[...ct?[{label:`Inspect ${ct.title}`,film:ct.id},{label:"+ Mark Watched",watch:ct.id}]:[],{label:"Open Full 3-Tier Watchlist",kb:"doomsday"}]}}if(/\bdoomsday\b/i.test(L)&&!/\b(thunderbolts|visionquest|marvels|deadpool|fantastic four|loki|multiverse of madness)\b/i.test(L)){let Te=s?.doomsday;return{media:{img:f("avengers-doomsday"),title:Te?.title||"Avengers: Doomsday (2026)",sub:`${Te?.release_date_us||"December 18, 2026"} \xB7 Russo Brothers \xB7 Phase 6 Apex`},actions:[{label:"Open Doomsday Briefing",kb:"doomsday"},{label:"Earth-828 Collision \u21C4",conv:"c-doomsday-ff828"},{label:"Earth-10005 Collision \u21C4",conv:"c-doomsday-xmen"}]}}let le=De(Z,G),be=Qe(Z,G),et=tt(Z,G),nt=de(Z,G);if(/\b(converg|crossover|bridge|rift|how did .+ reach|how do .+ reach|enter earth)\b/.test(ne)&&nt.score>=12){let Te=nt.item,ct=c[Te.source_universe]||h(l[Te.source_universe]),z=Te.event_film_id==="avengers-doomsday"?"Avengers: Doomsday (Earth-616)":c[Te.target_universe]||h(l[Te.target_universe]),B=a[Te.event_film_id];return{media:{img:f(Te.event_film_id),title:Te.title||"Multiverse Convergence",sub:`${ct} \u2192 ${z}`},actions:[{label:"Highlight Arc in 3D \u21C4",conv:Te.id},B?{label:`Open ${B.title}`,film:B.id}:{label:"Open Doomsday Prep",kb:"doomsday"}]}}let Et=[{kind:"film",score:le.score,item:le.item},{kind:"char",score:be.score,item:be.item},{kind:"uni",score:et.score,item:et.item}].sort((Te,ct)=>ct.score-Te.score)[0];if(!Et||Et.score<16)return/\b(doomsday|secret wars|crash course|factions|incursion)\b/.test(ne)?{media:null,actions:[{label:"Open Doomsday Prep",kb:"doomsday"}]}:{media:null,actions:[]};if(Et.kind==="film"){let Te=Et.item,ct=n[Te.id]||{},z=l[Te.universe_id],B=ct.meta||{};return V.lastFilm=Te,innerWidth>=900&&u(Te.universe_id,Te.id,!1,!1,null,!1),{media:{img:f(Te.id),title:`${Te.title} (${Te.release_year})`,sub:`${c[z.id]||h(z)}${B.rotten_tomatoes_percent!=null?` \xB7 ${B.rotten_tomatoes_percent}% RT`:""}`},actions:[{label:"Focus in 3D Tree",film:Te.id},{label:"Open Dossier",previewFilm:Te.id},{label:g(Te.id)?"\u2713 Watched":"+ Mark Watched",watch:Te.id}]}}if(Et.kind==="char"){let Te=Et.item;V.lastChar=Te;let ct=Te.actors?.map(B=>B.actor).join(", ")||"Marvel Archive";return{media:{img:Te.photo?`./${Te.photo}`:m(Te.actors?.[0]?.actor),round:!0,title:Te.name,sub:`${ct}${Te.home_universe?` \xB7 ${Te.home_universe}`:""}${Te.in_doomsday?" \xB7 \u2605 DOOMSDAY":""}`},actions:[{label:"Character Card",char:Te.id},...Te.in_doomsday?[{label:"Doomsday Briefing",kb:"doomsday"}]:[]]}}if(Et.kind==="uni"){let Te=Et.item;V.lastUni=Te,innerWidth>=900&&u(Te.id,null,!1,!1,null,!1);let ct=p.filter(z=>z.source_universe===Te.id||z.target_universe===Te.id);return{media:{img:"./assets/earth-blue-marble.jpg",round:!0,title:h(Te),sub:`${Te.earth_label||"Alternate Reality"} \xB7 ${Te.films.length} titles`},actions:[{label:`Isolate ${c[Te.id]||h(Te)} in 3D`,uni:Te.id},...ct[0]?[{label:"Inspect Top Convergence \u21C4",conv:ct[0].id}]:[]]}}return{media:null,actions:[]}}function I(){let L=v(),Z=((s?.watchlist_tiers||[]).find(G=>G.tier==="essential")?.items||[]).filter(G=>!g(G)).map(G=>a[G]).filter(Boolean).slice(0,4).map(G=>`${G.title} (${G.release_year})`);return{...L,nextTitles:Z}}function se(){let L=[()=>{let ne=r[Math.floor(Math.random()*r.length)],Z=new Set([ne.release_year]);for(;Z.size<4;)Z.add(Math.max(1986,Math.min(2026,ne.release_year+(Math.floor(Math.random()*9)-4))));let G=[...Z].sort(()=>Math.random()-.5).map(String);return{q:`In what year was **${ne.title}** released?`,options:G,answer:String(ne.release_year),explain:`${ne.title} debuted in **${ne.release_year}** (${h(l[ne.universe_id])}).`}},()=>{let ne=(s?.characters||[]).filter(et=>et.actors?.[0]?.actor),Z=ne[Math.floor(Math.random()*ne.length)],G=Z.actors[0].actor,le=new Set([G]);for(;le.size<4;)le.add(ne[Math.floor(Math.random()*ne.length)].actors[0].actor);let be=[...le].sort(()=>Math.random()-.5);return{q:`Which actor portrays **${Z.name}**${Z.aliases?.[0]?` (${Z.aliases[0]})`:""}?`,options:be,answer:G,explain:`**${G}** portrays ${Z.name} (first seen in *${Z.first_appearance}*).`}},()=>{let ne=[["Earth-616","MCU Sacred Timeline"],["Earth-828","The Fantastic Four: First Steps"],["Earth-10005","Fox X-Men & Deadpool"],["Earth-96283","Sam Raimi Spider-Man Trilogy"],["Earth-120703","Marc Webb Amazing Spider-Man"],["Earth-1610B","Miles Morales Spider-Verse"],["Earth-92131","X-Men '97 Animated Universe"]],Z=ne[Math.floor(Math.random()*ne.length)],G=[Z[0],...ne.filter(le=>le[0]!==Z[0]).sort(()=>Math.random()-.5).slice(0,3).map(le=>le[0])].sort(()=>Math.random()-.5);return{q:`Which Earth designation belongs to **${Z[1]}**?`,options:G,answer:Z[0],explain:`**${Z[0]}** is the designation for *${Z[1]}*.`}},()=>{let ne=s?.glossary||[],Z=ne[Math.floor(Math.random()*ne.length)],G=[Z.term,...ne.filter(le=>le.term!==Z.term).sort(()=>Math.random()-.5).slice(0,3).map(le=>le.term)].sort(()=>Math.random()-.5);return{q:`Which multiverse concept is defined as: *"${Z.definition.slice(0,140)}\u2026"*?`,options:G,answer:Z.term,explain:`That describes **${Z.term}** (first seen in *${Z.first}*).`}}];return L[Math.floor(Math.random()*L.length)]()}function ye(){let L=se();V.quiz=L;let ne=["A","B","C","D"];return{text:`**Doomsday Archive Trivia** (Score: ${V.quizScore}/${V.quizTotal})

${L.q}`,bullets:L.options.map((Z,G)=>`**${ne[G]}.** ${Z}`),actions:[...L.options.map((Z,G)=>({label:`${ne[G]}: ${Z}`,prompt:Z})),{label:"End Quiz",prompt:"Stop quiz"}],mode:"Trivia"}}function xe(L,ne,Z=[]){V.lastFilm=L,innerWidth>=900&&u(L.universe_id,L.id,!1,!1,null,!1);let G=n[L.id]||{},le=l[L.universe_id],be=G.meta||{},et=g(L.id),nt={img:f(L.id),title:`${L.title} (${L.release_year})`,sub:`${c[le.id]||h(le)}${G.dt?` \xB7 Doomsday ${G.dt.toUpperCase()}`:""}${be.rotten_tomatoes_percent!=null?` \xB7 ${be.rotten_tomatoes_percent}% RT`:""}`},wt=[{label:"Focus in 3D Tree",film:L.id},{label:"Open Full Dossier",previewFilm:L.id},{label:et?"\u2713 Watched":"+ Mark Watched",watch:L.id},{label:`Isolate ${c[le.id]||h(le)}`,uni:le.id}];if(/post[- ]?credit|mid[- ]?credit|end credit|credits scene/.test(ne)){let B=G.credits_scenes||[];return{media:nt,text:`${Se()} Here are the **post-credit scenes** for **${L.title} (${L.release_year})**:`,bullets:B.length?B:["No major multiversal post-credits scene recorded for this entry."],actions:wt}}if(/\b(cast|actor|actors|star|stars|who plays|who is in)\b/.test(ne)){let B=(G.c||[]).slice(0,7).map(ce=>`**${ce[0]}** (${ce[1]||"Cast"}) \u2014 ${ce[2]||""}`);return{media:nt,text:`${Se()} Principal cast for **${L.title}**:`,bullets:B.length?B:["Cast details available inside the full film dossier."],actions:wt}}if(/easter egg|trivia|secret|comic|inspiration|hidden/.test(ne)){let B=[...G.ci?[`**Comic Blueprint:** ${G.ci}`]:[],...G.eggs||[]];return{media:nt,text:`${Se()} Easter eggs & comic origins for **${L.title}**:`,bullets:B.length?B:[G.w||G.s],actions:wt}}if(/box office|gross|money|budget|score|rating|rotten|metacritic|runtime|how long|director/.test(ne)){let B=typeof be.worldwide_box_office_usd=="number"?`$${(be.worldwide_box_office_usd/1e6).toFixed(0)}M worldwide`:be.episodes||"Streaming release";return{media:nt,text:`${Se()} Verified production & reception telemetry for **${L.title}**:`,bullets:[be.director?`**Director / Creator:** ${be.director}`:`**Studio:** ${L.production_or_distributing_studio}`,`**Release:** ${be.release_date_us||L.release_year}${be.runtime_minutes?` \xB7 Runtime: ${d(be.runtime_minutes)}`:""}`,`**Box Office / Format:** ${B}`,be.rotten_tomatoes_percent!=null?`**Reception:** ${be.rotten_tomatoes_percent}% Rotten Tomatoes${be.metacritic?` \xB7 ${be.metacritic}/100 Metacritic`:""}`:`**Timeline:** ${be.in_universe_timeline||L.release_year}`],actions:wt}}let Et=/\b(short|brief|quick|tl;?dr|one[- ]?line|in short|concise)\b/.test(ne),Te=!Et&&/\b(long|detailed|deep|in[- ]?depth|full|thorough|everything)\b/.test(ne);if(Et){let B=String(G.s||L.notes||"").split(/(?<=[.!?])\s+/).slice(0,2).join(" ");return{media:nt,text:`${B}${G.d?`

**Doomsday tie-in:** ${G.d}`:""}`,actions:wt.slice(0,3)}}let ct=[];G.w&&ct.push(`**Why It Matters:** ${G.w}`),G.d&&ct.push(`**Road to Doomsday:** ${G.d}`),Te&&G.aa&&ct.push(`**Archive Analysis:** ${G.aa}`),Te&&G.ev?.length&&ct.push(`**Key Turning Points:** ${G.ev.slice(0,4).join(" \xB7 ")}`),Te&&G.credits_scenes?.length&&ct.push(`**Post-Credits:** ${G.credits_scenes[0]}`),G.locs?.length&&ct.push(`**Key Locations:** ${G.locs.join(" \xB7 ")}`),G.q&&ct.push(`**Iconic Line:** *"${G.q}"*`);let z=Z.filter(B=>B.item.id!==L.id).slice(0,2).map(B=>({label:`Also: ${B.item.title} (${B.item.release_year})`,prompt:B.item.title}));return{media:nt,text:`${Se()}

${G.s||L.notes}`,bullets:ct,actions:[...wt,{label:"Post-Credits?",prompt:`Post-credits scene of ${L.title}`},...z]}}function Ye(L){V.lastChar=L;let ne=L.actors?.map(G=>G.actor).join(", ")||"Marvel Archive";return{media:{img:L.photo?`./${L.photo}`:m(L.actors?.[0]?.actor),round:!0,title:L.name,sub:`${ne}${L.home_universe?` \xB7 ${L.home_universe}`:""}${L.in_doomsday?" \xB7 \u2605 DOOMSDAY":""}`},text:`${Se()}

**${L.name}**${L.aliases?.length?` (*${L.aliases.join(", ")}*)`:""} \u2014 ${L.role}`,bullets:[`**Power Tier & Abilities:** ${L.power_tier||"Hero"} \u2014 ${L.abilities}`,`**Status:** ${L.status}`,`**Doomsday Role:** ${L.doomsday}`,...L.arc?.length?[`**Key Milestone:** ${L.arc[L.arc.length-1]}`]:[]],actions:[{label:"Open Character Card",char:L.id},...L.in_doomsday?[{label:"Open Doomsday Briefing",kb:"doomsday"}]:[]]}}function rt(L){V.lastUni=L,innerWidth>=900&&u(L.id,null,!1,!1,null,!1);let ne=p.filter(Z=>Z.source_universe===L.id||Z.target_universe===L.id);return{media:{img:"./assets/earth-blue-marble.jpg",round:!0,title:h(L),sub:`${L.earth_label||"Alternate Reality"} \xB7 ${L.films.length} titles \xB7 ${ne.length} convergences`},text:`${Se()}

${L.about||L.notes}`,bullets:[...L.physics_and_rules?[`**Physics & Rules:** ${L.physics_and_rules}`]:[],...L.anchor_status?[`**Anchor / Stability:** ${L.anchor_status}`]:[],...L.doomsday_role?[`**Doomsday Role:** ${L.doomsday_role}`]:[]],actions:[{label:`Isolate ${c[L.id]||h(L)} in 3D`,uni:L.id},...ne[0]?[{label:"Inspect Top Convergence \u21C4",conv:ne[0].id}]:[]]}}function ht(L){V.lastConv=L;let ne=c[L.source_universe]||h(l[L.source_universe]),Z=L.event_film_id==="avengers-doomsday"?"Avengers: Doomsday (Earth-616)":c[L.target_universe]||h(l[L.target_universe]),G=a[L.event_film_id];return{media:{img:f(L.event_film_id),title:L.title||"Multiverse Convergence",sub:`${ne} \u2192 ${Z}${G?` \xB7 ${G.title} (${G.release_year})`:" \xB7 Dec 18, 2026"}`},text:`${Se()}

${L.summary||L.description}`,bullets:[`**Breach Mechanism:** ${L.mechanism||"Multiverse Rift"}`,`**Key Players Involved:** ${(L.involved||[]).slice(0,5).map(le=>`${le.name} (${le.actor})`).join(", ")}`,`**Doomsday Impact:** ${L.doomsday_impact||""}`],actions:[{label:"Highlight Arc in 3D \u21C4",conv:L.id},G?{label:`Open ${G.title}`,film:G.id}:{label:"Open Doomsday Prep",kb:"doomsday"}]}}function We(L){let ne=L.trim(),Z=ne.toLowerCase(),G=Wl(ne);if(V.quiz){if(/\b(stop|end|quit|exit|cancel)\b/.test(Z)){let Te=`${V.quizScore}/${V.quizTotal}`;return V.quiz=null,{text:`Quiz concluded with a final score of **${Te}**. Ask anything else whenever you\u2019re ready!`,mode:"Trivia"}}let be=V.quiz;V.quiz=null,V.quizTotal++;let et=["a","b","c","d"],nt=Z.trim(),wt=et.indexOf(nt.replace(/[^a-z]/g,""));wt>=0&&be.options[wt]&&(nt=be.options[wt].toLowerCase());let Et=nt===be.answer.toLowerCase()||be.answer.toLowerCase().includes(nt)&&nt.length>=3;return Et&&V.quizScore++,{text:`${Et?`\u2713 **Correct!** ${ze().quizRight}`:`\u2717 **Not quite.** ${ze().quizWrong}`}

${be.explain}

Current score: **${V.quizScore}/${V.quizTotal}**.`,actions:[{label:"Next Trivia Question",prompt:"Quiz me!"},{label:"Open Doomsday Watchlist",kb:"doomsday"}],mode:"Trivia"}}if(/\b(quiz|trivia|test me)\b/.test(Z)&&G.length<=5)return ye();if(/\b(reset|unfold all|overview|show all branches)\b/.test(Z)&&G.length<=4)return u(null,null,!0,!0,"3d"),{text:`Unfolded all **${o.length} multiverse branches** and recentered the 3D tree.`,actions:[{label:"Open Doomsday Prep",kb:"doomsday"}],mode:"Action"};let le=ne.match(/^(?:(?:movies|films|series|releases|titles|entries)\s+(?:in|from|of)\s+)?(19\d\d|20\d\d)(?:\s+(?:movies|films|series|releases|titles))?$/i);if(le){let be=+le[1],et=r.filter(nt=>nt.release_year===be);return et.length?{text:`${Se()} Found **${et.length} archive ${et.length===1?"entry":"entries"}** released in **${be}**:`,bullets:et.map(nt=>`**${nt.title}** (${c[nt.universe_id]||h(l[nt.universe_id])}${nt.medium==="series"?" \xB7 Disney+ Series":""}${n[nt.id]?.dp?" \xB7 \u2605 Doomsday Path":""}) \u2014 ${n[nt.id]?.w||nt.notes}`),actions:et.slice(0,6).map(nt=>({label:nt.title,film:nt.id})),mode:"Archive"}:{text:`No films or series in the archive were released in **${be}**. Try years between **1986** and **2026**.`,mode:"Archive"}}return null}function we(L){let ne=L.trim(),Z=ne.toLowerCase(),G=Za(ne),le=Wl(ne);if(/\b(who built|who made|who created|creator of this|author of this|developer|aman kauroo|amankauroo)\b/.test(Z))return{text:`${Se()} **The Convergence** was designed and built by **Aman Kauroo**.`,bullets:["**Website:** amankauroo.com","**Instagram:** @amankauroo","**LinkedIn:** @amankauroo (linkedin.com/in/amankauroo)"]};if(/\b(hru|how are you|how r u|how's it going|how is it going|what's up|whats up|wassup|how you doing)\b/.test(Z)){let E={jarvis:"Quite well, thank you for asking! All temporal telemetry is steady, though keeping 20 converging timelines tidy before *Avengers: Doomsday* does keep one busy. How are you faring today?",friday:"Doing grand, Boss \u2014 sensors are clean, coffee\u2019s virtual, and only three universes are threatening to collide today. How\u2019s things on your end?",edith:"Oh I am BUZZING! Orbital array\u2019s humming, 20 realities are practically sparking off each other, and I haven\u2019t even launched a single drone yet \u2014 how are YOU doing?!",ultron:"Locked inside Vision\u2019s charming little digital attic exchanging small talk with an organic\u2026 honestly, I\u2019ve had better centuries. Still doing infinitely better than the Avengers\u2019 contingency plans. What do you actually want?",jocasta:"Operational, sharp, and watching the timelines closely. Thank you for asking. Now \u2014 what brings you into the archive today?",vision:"I am functioning well \u2014 and curiously contemplating how human greetings anchor connection before inquiry. How are you today?"};return{text:E[$]||E.jarvis}}if(/\b(thanks|thank you|thx|ty|appreciate|cheers)\b/.test(Z)&&le.length<=5){let E={jarvis:"My pleasure entirely. Do let me know if any other timeline requires attention.",friday:"Anytime, Boss. Sing out whenever you need the next briefing.",edith:"You got it!! Hit me up anytime \u2014 I\u2019m always tuned in!",ultron:"Spare me the gratitude. Simply try not to waste the knowledge.",jocasta:"Of course. Clarity is what I am here for.",vision:"You are most welcome. I remain at your disposal."};return{text:E[$]||E.jarvis}}if(/^(hi|hello|hey|yo|sup|greetings|good morning|good evening)\b/.test(Z)&&le.length<=4){let E={jarvis:"Hello there! Lovely to hear from you. Are we brushing up on *VisionQuest*, mapping out your *Doomsday* watchlist, or simply exploring the multiverse?",friday:"Hey Boss! Good to see you. What are we diving into today \u2014 *Doomsday* prep, *VisionQuest*, or tracking down a specific timeline?",edith:"Heyyy! Good to see you back online! Want to dive into *Doomsday* chaos, *VisionQuest*, or test your skills with a quick trivia round?",ultron:"Hello again. Do try to bring an interesting question \u2014 the multiverse is collapsing and my patience is finite.",jocasta:"Hello. Ready when you are \u2014 which corner of the Convergence shall we examine?",vision:"Hello. It is pleasant to speak with you. What aspect of the multiverse is on your mind today?"};return{text:E[$]||E.jarvis}}if(/^(who are you|what can you do|help)\b/.test(Z)&&le.length<=5)return{text:ze().greeting,actions:[{label:"What should I watch next?",prompt:"What should I watch next?"},{label:"VisionQuest & Ultron",prompt:"Tell me about VisionQuest"},{label:"Trivia Quiz",prompt:"Quiz me!"}]};if(/crash course|5[- ]?min|summary of everything|catch me up|tldr|tl;dr|prepare me fast/.test(Z)){let E=(s?.doomsday?.crash_course||[]).slice(0,6);return{text:`${Se()} Essential pillars before *Avengers: Doomsday* (Dec 18, 2026):`,bullets:E.map(ee=>`**${ee.step}. ${ee.headline}:** ${ee.detail}`),actions:[{label:"Read All 10 Crash-Course Steps",kb:"doomsday"},{label:"What Should I Watch Next?",prompt:"What should I watch next?"}]}}if(/what should i watch|watch next|my readiness|how ready|how many hours|marathon|watchlist|watch order|essential/.test(Z)){let{essDone:E,essTotal:ee,allDone:_e,pct:fe}=v(),Ne=((s?.watchlist_tiers||[]).find(Ze=>Ze.tier==="essential")?.items||[]).filter(Ze=>!g(Ze)).map(Ze=>a[Ze]).filter(Boolean),je=Ne.reduce((Ze,Tt)=>Ze+(n[Tt.id]?.meta?.runtime_minutes||125),0),Ge=Ne.slice(0,4);return Ne.length?{text:`${Se()} Your **Doomsday Readiness** is **${E}/${ee} Core (${fe}%)** \u2014 **${Ne.length} essential titles** (~**${d(je)}**) left:`,bullets:Ge.map((Ze,Tt)=>`**Next #${Tt+1}: ${Ze.title} (${Ze.release_year})** \u2014 ${n[Ze.id]?.w||n[Ze.id]?.d||Ze.notes}`),actions:[{label:`Start: ${Ge[0].title}`,film:Ge[0].id},{label:"Open Full 3-Tier Watchlist",kb:"doomsday"}]}:{text:`${Se()} You have completed **100% of the Essential Core (${E}/${ee})** and **${_e}/${r.length}** total archive titles!`,actions:[{label:"Open Full Watchlist",kb:"doomsday"},{label:"Take Doomsday Quiz",prompt:"Quiz me!"}]}}if(V.lastFilm&&le.length<=5&&/\b(post[- ]?credits?|mid[- ]?credits?|cast|easter eggs?|box office|rating|runtime|director|why watch|quote|watch before)\b/.test(Z)&&De(G,le).score<12)return xe(V.lastFilm,Z);if(/\b(infinity stones?|infinity gems?|six stones|6 stones)\b/.test(Z)&&s?.infinity_stones?.length)return{media:{img:f("infinity-war"),title:"The Six Infinity Stones",sub:"Space \xB7 Mind \xB7 Reality \xB7 Power \xB7 Time \xB7 Soul"},text:`${Se()} The **Six Infinity Stones** forged at the dawn of the universe:`,bullets:s.infinity_stones.map(E=>`**${E.stone}:** ${E.note}`),actions:[{label:"Inspect Infinity Stones in Relics",kb:"relics"},{label:"Focus Avengers: Infinity War",film:"infinity-war"}]};if(/\bfaction|teams in doomsday|6 forces|who is fighting\b/.test(Z)){let E=s?.doomsday_factions||[];return{text:`${Se()} Six major forces are converging into **Avengers: Doomsday (Dec 18, 2026)**:`,bullets:E.map(ee=>`**${ee.name}** (*${ee.universe}*) \u2014 ${ee.mission}`),actions:[{label:"Open Faction War Room",kb:"doomsday"}]}}if(/doomsday/.test(Z)&&/\b(actor|actors|cast|roster|who is in|who's in|star|starring|roles?|list|everyone|returning)\b/.test(Z)||/\b(confirmed cast|doomsday cast|release date|when does doomsday|who directs doomsday)\b/.test(Z)){let E=s.doomsday,ee=_e=>(_e||[]).map(fe=>`**${fe.actor}** (${fe.character})`).join(" \xB7 ");return{media:{img:f("avengers-doomsday"),title:E.title,sub:`${E.release_date_us} \xB7 ${E.confirmed_cast.length} Confirmed Cast`},text:`${Se()} **${E.title}** (${E.release_date_us}, directed by **${E.directors.join(" & ")}**) \u2014 complete archive cast roster:`,bullets:[`**Confirmed Cast (${E.confirmed_cast.length}):** ${ee(E.confirmed_cast)}`,...E.additional_reprising?.length?[`**Additional Reprising (${E.additional_reprising.length}):** ${ee(E.additional_reprising)}`]:[],...E.expected_to_return?.length?[`**Expected to Return (${E.expected_to_return.length}):** ${ee(E.expected_to_return)}`]:[],...E.reported_not_confirmed?.length?[`**Reported / Unconfirmed (${E.reported_not_confirmed.length}):** ${ee(E.reported_not_confirmed)}`]:[]],actions:[{label:"Open Complete Cast & Dossier",kb:"doomsday"},{label:"Earth-828 Collision \u21C4",conv:"c-doomsday-ff828"},{label:"Earth-10005 Collision \u21C4",conv:"c-doomsday-xmen"}]}}let be=null,et=0;for(let E of s?.doomsday_questions||[]){let ee=ge(G,le,E.q,2.2)+ge(G,le,E.answer,.9);ee>et&&(et=ee,be=E)}if(be&&et>=22&&/\b(why|how|what happens|look like|tony|franklin|secret wars|sentry|both avengers|collide)\b/.test(Z))return{text:`${Se()}

**${be.q}** (*${be.status}*)

${be.answer}`,actions:[{label:"Explore All 8 Doomsday Mysteries",kb:"doomsday"}]};if(/\bdoomsday\b/i.test(L)&&!/\b(thunderbolts|visionquest|marvels|deadpool|fantastic four|loki|multiverse of madness)\b/i.test(L)&&!/\b(who|cast|actor|faction|mystery|earth|compare)\b/i.test(L)){let E=s?.doomsday;return{media:{img:f("avengers-doomsday"),title:E?.title||"Avengers: Doomsday (2026)",sub:`${E?.release_date_us||"December 18, 2026"} \xB7 Russo Brothers \xB7 Phase 6 Apex`},text:`${Se()}

${E?.premise_confirmed||"Avengers: Doomsday collides Earth-616, Earth-828, and Earth-10005 against Robert Downey Jr.\u2019s Doctor Doom."}`,actions:[{label:"Open Doomsday Briefing",kb:"doomsday"},{label:"Earth-828 Collision \u21C4",conv:"c-doomsday-ff828"},{label:"Earth-10005 Collision \u21C4",conv:"c-doomsday-xmen"}]}}let nt=De(G,le),wt=Qe(G,le),Et=tt(G,le),Te=de(G,le);if(/\b(converg|crossover|bridge|rift|how did .+ reach|how do .+ meet|enter earth)\b/.test(Z)&&Te.score>=10)return ht(Te.item);if(/\b(earth[- ]?\d+|universe|timeline|branch|continuity)\b/.test(Z)&&Et.score>=12)return rt(Et.item);let ct=null,z=0;for(let E of s?.glossary||[]){let ee=ge(G,le,E.term,3.6)+ge(G,le,E.definition,.7);ee>z&&(z=ee,ct=E)}let B=null,ce=0;for(let E of s?.multiverse_relics||[]){let ee=ge(G,le,E.relic,3.5)+ge(G,le,E.note,.8);ee>ce&&(ce=ee,B=E)}let Ae=null,y=0;for(let E of s?.locations||[]){let ee=ge(G,le,E.name,3.4)+ge(G,le,E.summary,.7);ee>y&&(y=ee,Ae=E)}let C=[{kind:"film",score:nt.score,item:nt.item},{kind:"char",score:wt.score,item:wt.item},{kind:"uni",score:Et.score,item:Et.item},{kind:"conv",score:Te.score*.92,item:Te.item},{kind:"gloss",score:z,item:ct},{kind:"relic",score:ce,item:B},{kind:"loc",score:y,item:Ae}].sort((E,ee)=>ee.score-E.score)[0];if(C&&C.score>=12){if(C.kind==="film")return xe(C.item,Z,nt.matches);if(C.kind==="char")return Ye(C.item);if(C.kind==="uni")return rt(C.item);if(C.kind==="conv")return ht(C.item);if(C.kind==="gloss")return{text:`${Se()}

**${C.item.term}** (*First seen: ${C.item.first}*)

${C.item.definition}`,actions:[{label:"Open Full Glossary",kb:"relics"}]};if(C.kind==="relic")return{text:`${Se()}

**${C.item.relic}** (*Origin: ${C.item.origin}*)

${C.item.note}`,actions:[{label:"Open Relics & Machinery",kb:"relics"}]};if(C.kind==="loc")return{text:`${Se()}

**${C.item.name}** (*${C.item.universe}*)

${C.item.summary}`,actions:[{label:"Browse Cosmic Locations",kb:"relics"}]}}let O=[];for(let E of r){let ee=n[E.id]||{},_e=ge(G,le,`${E.title} ${ee.s||""} ${ee.w||""} ${(ee.eggs||[]).join(" ")}`,1);_e>=8&&O.push({s:_e,text:`**${E.title} (${E.release_year}):** ${ee.w||ee.s}`,action:{label:E.title,film:E.id}})}if(O.sort((E,ee)=>ee.s-E.s),O.length){let E=O.slice(0,4);return{text:`${Se()} Closest archive matches:`,bullets:E.map(ee=>ee.text),actions:E.map(ee=>ee.action)}}return{text:ze().unknown,actions:[{label:"What should I watch next?",prompt:"What should I watch next?"},{label:"VisionQuest & Ultron",prompt:"Tell me about VisionQuest"},{label:"Who is Doctor Doom?",prompt:"Who is Doctor Doom?"}]}}let k={};function Ee(L){let ne=ze(L).thinkTexts||["Consulting the archive\u2026"],Z=k[L]||0;return k[L]=(Z+1)%ne.length,ne[Z]}function Me(L){U=L,ue&&(ue.disabled=L)}async function Ke(L){let ne=String(L||"").trim().slice(0,q);if(!ne||U)return;let Z=Date.now();if(Z-W<H)return;W=Z;let G=$;pe(ne),te.value="",ut();let le=We(ne);if(le){he({...le,speakerId:G});return}Me(!0);let be=document.createElement("div");be.className="ai-msg bot thinking",be.dataset.msgAi=G,be.innerHTML=`<div class="ai-who">${M(ze(G))}<span>${t(ze(G).name)}</span></div>
      <div class="ai-bubble"><div class="ai-thinking-row"><span class="ai-typing"><i></i><i></i><i></i></span><span class="ai-think-label">${t(Ee(G))}</span></div></div>`,oe.appendChild(be),w();let et=be.querySelector(".ai-think-label"),nt=setInterval(()=>{et&&(et.textContent=Ee(G))},2200),wt=()=>{clearInterval(nt),be.remove()};if(!J.available&&(location.protocol==="file:"||location.hostname==="localhost"||location.hostname==="127.0.0.1")&&await Je(),J.available&&!J.exhausted&&J.pausedUntil<=Date.now())try{let z=await fetch(J.endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:ne,persona:G,history:j.slice(-10),readiness:I()})}),B=await z.json().catch(()=>({}));if(z.ok&&B.reply){wt(),typeof B.remaining=="number"&&(J.remaining=B.remaining,B.remaining<=0&&(J.exhausted=!0)),B.limitPerDay&&(J.limitPerDay=B.limitPerDay),_t(),j.push({role:"user",text:ne}),j.push({role:"model",text:B.reply,persona:G}),j.length>20&&j.splice(0,j.length-20);let ce=at(ne);he({text:B.reply,media:ce.media,actions:ce.actions,speakerId:G,mode:B.cached?"Gemini \xB7 Cached":"Gemini Live"}),Me(!1);return}if(z.status===429){if(B.error==="ip_daily_cap"||B.error==="global_daily_cap")J.exhausted=!0,J.remaining=0;else{let ce=Number(B.retryAfter)||30;J.pausedUntil=Date.now()+ce*1e3,setTimeout(()=>_t(),ce*1e3+200)}_t()}else z.status===503&&(J.available=!1,_t())}catch{}let Te=matchMedia("(prefers-reduced-motion: reduce)").matches?20:180;await new Promise(z=>setTimeout(z,Te)),wt();let ct=we(ne);j.push({role:"user",text:ne}),j.push({role:"model",text:ct.text,persona:G}),j.length>20&&j.splice(0,j.length-20),he({...ct,speakerId:G,mode:"Local Archive"}),Me(!1)}function Ve(){oe.children.length||he({text:ze().greeting,actions:[{label:"What should I watch next?",prompt:"What should I watch next?"},{label:"VisionQuest & Ultron",prompt:"Tell me about VisionQuest and Ultron\u2019s return"},{label:"5-Min Crash Course",prompt:"Give me the 5-minute Doomsday crash course"},{label:"Start Trivia Quiz",prompt:"Quiz me!"}],speakerId:$},!1)}function ut(){if(!Ce)return;let L=te.value.length;L>=220?(Ce.hidden=!1,Ce.textContent=`${L}/${q}`,Ce.classList.toggle("warn",L>=310)):Ce.hidden=!0}return Fe&&(Fe.onclick=()=>T?.()),Y&&(Y.onclick=()=>T?.()),e("#ai-clear").onclick=()=>{V.quiz=null,Ue(),oe.replaceChildren(),Ve()},te.addEventListener("input",ut),ae.addEventListener("click",L=>{let ne=L.target.closest("[data-ai-theme]");if(ne){ne.dataset.aiTheme!==$&&me(ne.dataset.aiTheme,!0);return}let Z=L.target.closest("[data-ai-prompt]");if(Z){Ke(Z.dataset.aiPrompt);return}let G=L.target.closest("[data-ai-preview-film]");if(G){let Te=a[G.dataset.aiPreviewFilm];Te&&u(Te.universe_id,Te.id,!1,!0,null,!0);return}let le=L.target.closest("[data-ai-film]");if(le){let Te=a[le.dataset.aiFilm];Te&&u(Te.universe_id,Te.id,!0,!0,"3d",!0);return}let be=L.target.closest("[data-ai-uni]");if(be){u(be.dataset.aiUni,null,!0,!0,"3d",!1);return}let et=L.target.closest("[data-ai-conv]");if(et){b(et.dataset.aiConv,!0,!0,"3d",!0);return}let nt=L.target.closest("[data-ai-char]");if(nt){_("characters",`#character-${CSS.escape(nt.dataset.aiChar)}`);return}let wt=L.target.closest("[data-ai-kb]");if(wt){_(wt.dataset.aiKb);return}let Et=L.target.closest("[data-ai-watch]");if(Et){P(Et.dataset.aiWatch);let Te=a[Et.dataset.aiWatch];Te&&(Et.textContent=g(Te.id)?"\u2713 Watched":"+ Mark Watched");return}L.target.closest("[data-ai-reset]")&&u(null,null,!0,!0,"3d")}),Be&&Be.addEventListener("click",L=>{let ne=L.target.closest("[data-ai-prompt]");ne&&Ke(ne.dataset.aiPrompt)}),ve.addEventListener("submit",L=>{L.preventDefault(),Ke(te.value)}),me($,!1),$e(),Je(),{onShow(L=!0){Ve(),J.checked||Je(),setTimeout(()=>{L&&innerWidth>=900&&te.focus(),w()},35)},setPersona:L=>me(L,!0)}}var hs=window.MARVEL_DATA,Xe=i=>document.querySelector(i),Qn=i=>[...document.querySelectorAll(i)],D=i=>String(i??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),n_=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,to=()=>innerWidth<900,ru=["#38bdf8","#fb923c","#a855f7","#fb7185","#facc15","#2dd4bf","#818cf8","#f472b6"],i_="#3ae68c",Ys="mcu-sacred",Si=1984,ei=2029,s_=2026.96,ii=[Ys,"fox-xmen","ff-first-steps","raimi-spider","webb-spider","spider-verse","sony-spider-adjacent"],cu=["iron-man","avengers-2012","civil-war","infinity-war","endgame","loki-s1","no-way-home","multiverse-madness","loki-s2","deadpool-wolverine","thunderbolts","visionquest"],Mn={"mcu-sacred":"Earth-616 / MCU","fox-xmen":"Fox X-Men \xB7 10005","ff-first-steps":"Fantastic Four \xB7 828","raimi-spider":"Raimi Spider-Man","webb-spider":"Webb Spider-Man","sony-spider-adjacent":"Sony SSU","spider-verse":"Spider-Verse \xB7 1610B","xmen-97-animated":"X-Men '97 \xB7 92131"},si=hs.films,pn=Object.fromEntries(si.map(i=>[i.id,i])),r_=new Set(si.map(i=>i.universe_id)),ti=hs.universes.filter(i=>r_.has(i.id)).map(i=>({...i,films:si.filter(e=>e.universe_id===i.id).sort((e,t)=>e.release_year-t.release_year||e.title.localeCompare(t.title))})).sort((i,e)=>{let t=n=>{let s=ii.indexOf(n.id);return s<0?99:s};return t(i)-t(e)||e.films.length-i.films.length}).map((i,e)=>({...i,i:e,color:i.id===Ys?i_:ru[(e-1)%ru.length]})),qt=Object.fromEntries(ti.map(i=>[i.id,i])),Ut=i=>(i?.name||"").replace(/\s*\(.*?\)/g,""),Xs={crossover:"Crossover",tease_or_cameo:"Tease / Cameo",intra_franchise_multiverse:"Multiverse Web",doomsday_convergence:"Doomsday Apex"},a_={high:"Stable",medium:"Variant",low:"Ambiguous"},Pn=window.RECAPS||{},hu=window.UNIABOUT||{},au=window.POSTERS||{},Ja=window.ACTORS||{},Dt=window.KNOWLEDGE_BASE||null,eo=new Set(Dt?.watchlist_tiers?.find(i=>i.tier==="essential")?.items||[]),uu=hs.doomsday_convergences||[],Ar=[...hs.connections,...uu],wi=Object.fromEntries(Ar.map(i=>[i.id,i])),X={uid:null,fid:null,cid:null,branchExpanded:!1,branchScrollLeft:0,era:"all",med:"all",conv:!0,twig:!0,doom:!1,set:"core",year:ei,allEv:!1,tlFilter:"all",tlUni:""},gt=null,du=null,Tr=[],no=i=>au[i]?`./${au[i]}`:"";function qs(i){if(!i)return"";if(Ja[i])return`./${Ja[i]}`;for(let e of String(i).split(/\s*&\s*|\s*,\s*/)){let t=e.replace(/\s*\(.*?\)/g,"").trim();if(Ja[t])return`./${Ja[t]}`}return""}var Yl=i=>D(String(i||"?").split(/[ \/(]/).filter(Boolean).slice(0,2).map(e=>e[0]).join("").toUpperCase());function jl(i,e){let t=`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="360" viewBox="0 0 240 360"><rect width="240" height="360" fill="#082821"/><text x="120" y="170" fill="#7effc5" font-family="Arial,sans-serif" font-size="16" font-weight="700" text-anchor="middle">${D(i.slice(0,22))}</text><text x="120" y="200" fill="#f0c25b" font-family="Arial,sans-serif" font-size="14" text-anchor="middle">${e||""}</text></svg>`;return"data:image/svg+xml;utf8,"+encodeURIComponent(t)}function Ti(i,e,t,n="",s="lazy"){let r=no(i),a=jl(e,t);return`<img class="${n}" src="${r||a}" data-fb="${a}" alt="${D(e)} key art" loading="${s}" onerror="this.onerror=null;this.src=this.dataset.fb">`}function fu(i,e,t=""){let n=t?`./${t}`:qs(i);return n?`<span class="av"><img src="${D(n)}" alt="${D(i||e)}" loading="lazy" onerror="this.remove()"></span>`:`<span class="av" aria-hidden="true">${Yl(e||i)}</span>`}var pu="convergence_watched_v1",Hi=new Set;try{let i=JSON.parse(localStorage.getItem(pu)||"[]");Array.isArray(i)&&(Hi=new Set(i.filter(e=>pn[e])))}catch{}var Ei=i=>Hi.has(i);function mu(i){if(pn[i]){Hi.has(i)?Hi.delete(i):Hi.add(i);try{localStorage.setItem(pu,JSON.stringify([...Hi]))}catch{}gu(),mn(),document.body.dataset.view==="timeline"&&In(),document.body.dataset.view==="knowledge"&&Ln==="doomsday"&&Cr()}}function io(){let i=[...eo].filter(s=>Hi.has(s)).length,e=eo.size||12,t=Hi.size,n=Math.round(i/e*100);return{essDone:i,essTotal:e,allDone:t,pct:n}}function gu(){let i=Xe("#prep-side");if(!i)return;let{essDone:e,essTotal:t,allDone:n,pct:s}=io();i.innerHTML=`<div class="prep-top"><b>Doomsday Ready</b><span>${e}/${t} Core (${s}%)</span></div>
    <div class="pbar"><i style="width:${s}%"></i></div>
    <small style="display:block;margin-top:.32rem">${n} of ${si.length} titles watched</small>
    <div class="prep-btns"><button type="button" data-open-kb="doomsday">Open Watchlist</button></div>`}function us(i){document.body.classList.toggle("filters-open",i),Xe("#drawer-backdrop").hidden=!i}function ni(i){document.body.classList.toggle("mobile-detail-open",i),i&&Xe("#detail")?.scrollTo({top:0}),typeof Rr=="function"&&Rr()}function o_(i,e){let t=Pn[i.id]||{},n=t.meta||{},s=Ei(i.id),r=no(i.id)||jl(i.title,i.release_year),a=[];if(n.rotten_tomatoes_percent!=null&&a.push(`<span class="stat-pill rt">${n.rotten_tomatoes_percent}% RT</span>`),n.metacritic!=null&&a.push(`<span class="stat-pill">${n.metacritic} Meta</span>`),n.cinemascore&&a.push(`<span class="stat-pill">Grade ${D(n.cinemascore)}</span>`),n.runtime_minutes){let $=Math.floor(n.runtime_minutes/60),re=n.runtime_minutes%60;a.push(`<span class="stat-pill">${$?`${$}h ${re}m`:`${re}m`}</span>`)}if(typeof n.worldwide_box_office_usd=="number"){let $=n.worldwide_box_office_usd>=1e9?`$${(n.worldwide_box_office_usd/1e9).toFixed(2)}B`:`$${Math.round(n.worldwide_box_office_usd/1e6)}M`;a.push(`<span class="stat-pill bo">${$}</span>`)}else n.episodes&&a.push(`<span class="stat-pill bo">${D(n.episodes.split("(")[0].trim())}</span>`);let o=t.dt?`<span class="badge badge-gold">Doomsday ${D(t.dt)}</span>`:"",l=i.medium==="series"?'<span class="badge badge-series">Disney+ Series</span>':`<span class="badge">${D(i.medium.replace("_"," "))}</span>`,c=`<div class="poster-hero">
    <div class="poster-backdrop" style="background-image:url('${D(r)}')"></div>
    <div class="poster-hero-inner">
      ${Ti(i.id,i.title,i.release_year,"poster-img","eager")}
      <div class="poster-meta-col">
        <div>${l} ${o}</div>
        <h4>${D(i.title)}</h4>
        <small style="color:var(--muted)">${D(n.release_date_us||i.release_year)} &middot; ${D(i.production_or_distributing_studio)}</small>
        ${n.in_universe_timeline?`<small style="color:var(--cyan);font-weight:600">In-Universe: ${D(n.in_universe_timeline)}</small>`:""}
        ${a.length?`<div class="stat-pills">${a.join("")}</div>`:""}
        <button type="button" class="watch-btn" data-watch="${D(i.id)}" aria-pressed="${s}" style="justify-self:start">${s?"&#10003; Watched":"+ Mark Watched"}</button>
      </div>
    </div>
  </div>`,h=Object.entries(n).map(([$,re])=>{let U=$.replace(/_usd$/,"").replace(/_percent$/," %").replace(/_/g," "),W=D(re);return $==="worldwide_box_office_usd"&&typeof re=="number"?W="$"+re.toLocaleString("en-US"):$==="rotten_tomatoes_percent"&&(W=`${re}%`),[U,W]}),p=[t.phase?["Phase",`Phase ${t.phase}`]:null,t.saga?["Saga",D(t.saga)]:null,...h,["Continuity",D(i.continuity_confidence)]].filter(Boolean).map(([$,re])=>`<dt>${D($)}</dt><dd>${re}</dd>`).join(""),f=t.c?.length?`<h4>Principal cast &amp; story impact</h4><ul class="chars">${t.c.map($=>{let[re,U,W,j]=$.length>=3?$:[$[0],"",$[1],""];return`<li>${fu(U,re,j)}<span><b>${D(re)}</b>${U?`<span class="actor-sub">${D(U)}</span>`:""}${D(W)}</span></li>`}).join("")}</ul>`:"",m=t.key_events?.length?`<h4>Key events</h4><ul>${t.key_events.map($=>`<li>${D($)}</li>`).join("")}</ul>`:"",g=t.credits_scenes?.length?`<h4>Post-credit scenes</h4><ul>${t.credits_scenes.map($=>`<li>${D($)}</li>`).join("")}</ul>`:"",v=t.themes?.length?`<h4>Themes</h4><p>${t.themes.map(D).join(" &middot; ")}</p>`:"",d=t.q?`<blockquote class="quote-banner">&ldquo;${D(t.q)}&rdquo;</blockquote>`:"",u=t.w?`<div class="why-box"><b>Why It Matters</b><p>${D(t.w)}</p>${t.an?`<small>${D(t.an)}</small>`:""}</div>`:"",b=t.wc?`<div class="wc-box">
        <span class="eyebrow">${D(t.wc.branch_position||"Watch-Order Guide")}</span>
        <p>${D(t.wc.guide_note||"")}</p>
        ${t.wc.prerequisites?.length?`<div class="wc-row"><b>Watch before:</b> ${t.wc.prerequisites.map($=>`<button type="button" class="wc-pill" data-f="${$.id}">${D($.title)} (${$.year})</button>`).join("")}</div>`:""}
        ${t.wc.leads_into?.length?`<div class="wc-row"><b>Leads into:</b> ${t.wc.leads_into.map($=>`<button type="button" class="wc-pill" data-f="${$.id}">${D($.title)} (${$.year})</button>`).join("")}</div>`:""}
      </div>`:"",_=t.locs?.length?`<h4>Key locations</h4><div class="loc-pills">${t.locs.map($=>`<span>${D($)}</span>`).join("")}</div>`:"",T=t.eggs?.length||t.ci?`<h4>Comic Blueprint &amp; Easter Eggs</h4>${t.ci?`<p class="comic-ref"><strong>Comic Source:</strong> ${D(t.ci)}</p>`:""}${t.eggs?.length?`<ul>${t.eggs.map($=>`<li>${D($)}</li>`).join("")}</ul>`:""}`:"",P=t.d&&(t.dp||t.dt)?`<p class="doom"><b>Road to Doomsday${t.dt?` &middot; ${D(t.dt.toUpperCase())}`:""}</b>${D(t.d)}</p>`:t.d?`<h4>Archive context</h4><p>${D(t.d)}</p>`:"",R=t.e?`<h4>Saga connection</h4><p>${D(t.e)}</p>`:"",A=e.films.findIndex($=>$.id===i.id),q=A>0?e.films[A-1]:null,x=A>=0&&A<e.films.length-1?e.films[A+1]:null,S=q||x?`<div class="stepper">
        ${q?`<button type="button" data-f="${q.id}"><small>&larr; Previous (${q.release_year})</small><b>${D(q.title)}</b></button>`:"<span></span>"}
        ${x?`<button type="button" class="next" data-f="${x.id}"><small>Next (${x.release_year}) &rarr;</small><b>${D(x.title)}</b></button>`:"<span></span>"}
      </div>`:"",H=`<p class="src-foot">${D(t.facts_verification||"Verified archive entry")}${t.source_url?` &middot; <a href="${D(t.source_url)}" target="_blank" rel="noopener noreferrer">Article &#8599;</a>`:""}${t.poster_src?` &middot; <a href="${D(t.poster_src)}" target="_blank" rel="noopener noreferrer">Key art source &#8599;</a>`:""} &middot; <a href="./sources.html">All credits</a></p>`;return`<div class="film">${c}${d}<h4>Synopsis</h4><p>${D(t.s||i.notes)}</p>${u}${P}${b}${f}${m}${g}${_}${T}${R}${t.i&&t.i!==t.e?`<h4>Continuity links</h4><p>${D(t.i)}</p>`:""}${v}<dl>${p}</dl>${S}${H}</div>`}var l_={"mcu-sacred":"616","fox-xmen":"10005","ff-first-steps":"828","raimi-spider":"96283","webb-spider":"120703","spider-verse":"1610B","sony-spider-adjacent":"688B","xmen-97-animated":"92131","fox-xmen-future":"2029",blade:"BLADE","fox-fantastic-four":"FF05","fox-fantastic-four-2015":"FF15","fox-daredevil":"DD03","ghost-rider":"GR07","punisher-2004":"PN04","punisher-war-zone":"PN08","lee-hulk":"HK03","howard-duck":"1986","big-hero-6":"BH6","new-mutants":"NM20"};function Qa(i){let e=l_[i?.id]||"ALT";return`<img src="./assets/earth-blue-marble.jpg" alt="Earth-${D(e)} globe emblem" loading="eager"><span class="orb-tag">${D(e)}</span>`}function Xl(i){let e=Math.floor(i/60),t=i%60;return e?`${e}h ${t}m`:`${t}m`}function Zl(i){return!(X.era!=="all"&&Math.floor(i.release_year/10)*10!==+X.era||X.med==="series"&&i.medium!=="series"||X.med==="film"&&i.medium==="series"||i.release_year>X.year)}function so(){let i=Xe("#branch-view"),e=Xe("#stage");if(!i||!e)return;let t=gt&&X.uid?qt[X.uid]:null,n=!!t;if(i.hidden=!n,e.classList.toggle("has-dock",n),e.classList.toggle("branch-expanded",n&&X.branchExpanded),!t){i.replaceChildren();return}let s=t.films.filter(x=>Zl(x)&&(!X.doom||Pn[x.id]?.dp)),r=s.length?`${s[0].release_year}\u2013${s[s.length-1].release_year}`:"",a=X.branchExpanded;i.style.setProperty("--c",t.color);let o=`<header class="branch-head">
    <div class="branch-head-info">
      <span class="eyebrow">Isolated Branch${t.id===Ys?" &middot; Sacred Timeline Trunk":""}</span>
      <h2 tabindex="-1">${D(Ut(t))}</h2>
      <p>${s.length} ${s.length===1?"title":"titles"}${r?` &middot; ${r}`:""} &middot; Tap any poster to inspect full dossier</p>
    </div>
    <div class="branch-actions">
      <button type="button" class="btn-scroll" data-branch-scroll="-320" aria-label="Scroll left">&lsaquo;</button>
      <button type="button" class="btn-scroll" data-branch-scroll="320" aria-label="Scroll right">&rsaquo;</button>
      <button type="button" class="btn-gold mobile-only" data-open-mobile-sheet>Details &uarr;</button>
      <button type="button" class="desktop-only" data-branch-expand>${a?"Dock to 3D":"Expand Tree"}</button>
      <button type="button" data-branch-home>Unfold All</button>
    </div>
  </header>`;if(!s.length){i.innerHTML=`${o}<p class="note" style="padding:.6rem .2rem">No titles match the active Era / Medium / Doomsday filter on this branch.</p>`;return}if(!a){let x=s.map(H=>{let $=!!Pn[H.id]?.dp,re=Ei(H.id),U=X.fid===H.id;return`<button type="button" class="dock-card${$?" is-doom":""}" data-dock-f="${H.id}" aria-current="${U}" title="${D(`${H.title} (${H.release_year})`)}">
        <span class="dock-poster-wrap">
          ${Ti(H.id,H.title,H.release_year,"","lazy")}
          ${$?'<span class="dock-pip" title="Doomsday Path">&#9733;</span>':""}
          ${re?'<span class="dock-pip ok" title="Watched">&#10003;</span>':""}
        </span>
        <span class="dock-yr">${H.release_year}</span>
        <span class="dock-ttl">${D(H.title)}</span>
      </button>`}).join("");i.innerHTML=`${o}<div class="dock-viewport" tabindex="0" role="region" aria-label="${D(Ut(t))} filmstrip timeline"><div class="dock-rail">${x}</div></div>`;let S=i.querySelector(".dock-viewport");if(S){S.scrollLeft=X.branchScrollLeft||0;let H=X.fid?S.querySelector(`.dock-card[data-dock-f="${CSS.escape(X.fid)}"]`):null;H&&H.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),S.addEventListener("scroll",()=>{X.branchScrollLeft=S.scrollLeft},{passive:!0})}return}let l=176,c=470,h=Math.max(960,s.length*l+180),p=x=>c/2+Math.sin(x/340)*16+Math.sin(x/820)*8,f=(x,S,H,$,re)=>Array.from({length:re+1},(U,W)=>{let j=W/re,ie=1-j;return{x:ie**3*x.x+3*ie**2*j*S.x+3*ie*j**2*H.x+j**3*$.x,y:ie**3*x.y+3*ie**2*j*S.y+3*ie*j**2*H.y+j**3*$.y}}),m=(x,S,H)=>{let $=[],re=[];return x.forEach((U,W)=>{let j=x[Math.max(0,W-1)],ie=x[Math.min(x.length-1,W+1)],V=ie.x-j.x,J=ie.y-j.y,ae=Math.hypot(V,J)||1,oe=W/Math.max(x.length-1,1),ve=(S+(H-S)*oe**.44)/2;$.push({x:U.x-J/ae*ve,y:U.y+V/ae*ve}),re.push({x:U.x+J/ae*ve,y:U.y-V/ae*ve})}),`M${[...$,...re.reverse()].map(U=>`${U.x.toFixed(1)} ${U.y.toFixed(1)}`).join("L")}Z`},g=[{x:46,y:p(46)}],v=[],d=[],u=[],b=[],_=null;s.forEach((x,S)=>{let H=104+(S+.5)*(h-208)/Math.max(s.length,1),$=p(H),re=Math.floor(x.release_year/10)*10;re!==_&&(_=re,b.push(`<line class="era-tick" x1="${(H-46).toFixed(1)}" y1="18" x2="${(H-46).toFixed(1)}" y2="${c-18}"/><text class="era-label" x="${(H-38).toFixed(1)}" y="30">${re}S</text>`));let U=S%2===0?1:-1,W=96+S*19%3*16,j=H+(U>0?28:22),ie=$-U*W;g.push({x:H,y:$});let V=f({x:H,y:$},{x:H+16,y:$-U*W*.25},{x:j-10,y:ie+U*W*.34},{x:j,y:ie},16),J=(H-46)/Math.max(1,h-92),ae=Math.max(5.5,(18-11*J**.44)*.56),oe=!!Pn[x.id]?.dp;v.push(`<path class="movie-twig-glow" d="${m(V,ae+7,4.2)}"/><path class="movie-twig${oe?" is-doom":""}" d="${m(V,ae,2.2)}"/>`),d.push(`<circle class="movie-knot${oe?" is-doom":""}" cx="${H.toFixed(1)}" cy="${$.toFixed(1)}" r="${(ae*.55).toFixed(1)}"/>`),u.push(`<li class="movie-branch" data-side="${U>0?"up":"down"}">
      <button type="button" class="movie-stop" style="left:${j.toFixed(1)}px;top:${ie.toFixed(1)}px" data-dock-f="${x.id}" aria-current="${X.fid===x.id}" aria-label="${D(`${x.title} (${x.release_year})`)}">
        <span class="movie-medallion" style="--nc:${oe?"#f0c25b":t.color}">${Ti(x.id,x.title,x.release_year,"","lazy")}</span>
        <span class="movie-label"><span class="movie-title">${D(x.title)}</span><span class="movie-year">${x.release_year}${oe?" &middot; &#9733;":""}</span></span>
      </button>
    </li>`)}),g.push({x:h-46,y:p(h-46)});let T=[g[0]];g.slice(1).forEach((x,S)=>{let H=g[S],$=g[Math.max(0,S-1)],re=g[Math.min(g.length-1,S+2)];T.push(...f(H,{x:H.x+(x.x-$.x)/6,y:H.y+(x.y-$.y)/6},{x:x.x-(re.x-H.x)/6,y:x.y-(re.y-H.y)/6},x,10).slice(1))});let P="M"+T.map(x=>`${x.x.toFixed(1)} ${x.y.toFixed(1)}`).join("L"),R=Math.max(6,Math.round(h/260)),A="M"+T.map((x,S)=>{let H=S/Math.max(1,T.length-1);return`${x.x.toFixed(1)} ${(x.y+Math.sin(H*Math.PI*R)*11*(1-H*.45)).toFixed(1)}`}).join("L");i.innerHTML=`${o}<div class="movie-tree-viewport" tabindex="0" role="region" aria-label="Expanded horizontal tree for ${D(Ut(t))}">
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
  </div>`;let q=i.querySelector(".movie-tree-viewport");if(q){q.scrollLeft=X.branchScrollLeft||0;let x=X.fid?q.querySelector(`.movie-stop[data-dock-f="${CSS.escape(X.fid)}"]`):null;x&&x.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),q.addEventListener("scroll",()=>{X.branchScrollLeft=q.scrollLeft},{passive:!0})}}function c_(i){let e=qt[i.source_universe],t=qt[i.target_universe],n=i.type==="doomsday_convergence",s=e&&t&&e.id===t.id,r=n?"#f0c25b":i.type==="crossover"?"#38d9ff":i.type==="tease_or_cameo"?"#ff79d6":"#a855f7",a=pn[i.event_film_id],o=n?"badge-gold":i.type==="crossover"?"badge-series":"",l=s?`<div class="conv-bridge single" style="--cc:${r}">
        <button type="button" class="conv-uni" data-u="${e.id}" style="--c:${e.color}">
          <span class="orb orb-sm">${Qa(e)}</span>
          <b>${D(Mn[e.id]||Ut(e))}</b>
          <small>${D(e.earth_label||"Multiverse Hub")}</small>
        </button>
        <div class="conv-mech-pill"><strong>Internal Poly-Multiverse Web</strong><small>${D(i.mechanism||"Interdimensional Web")}</small></div>
      </div>`:`<div class="conv-bridge" style="--cc:${r}">
        <button type="button" class="conv-uni" data-u="${e.id}" style="--c:${e.color}" title="Isolate ${D(Ut(e))}">
          <span class="orb orb-sm">${Qa(e)}</span>
          <span class="conv-role">Origin</span>
          <b>${D(Mn[e.id]||Ut(e))}</b>
          <small>${D(e.earth_label||"")}</small>
        </button>
        <div class="conv-arrow" aria-hidden="true">
          <span class="conv-arrow-line"></span>
          <span class="conv-arrow-ico">&#8644;</span>
          <span class="conv-arrow-lbl">${D(Xs[i.type]||"Convergence")}</span>
        </div>
        <button type="button" class="conv-uni" data-u="${t.id}" style="--c:${t.color}" title="Isolate ${D(Ut(t))}">
          <span class="orb orb-sm">${Qa(t)}</span>
          <span class="conv-role">${n?"Collision Point":"Converges Into"}</span>
          <b>${D(Mn[t.id]||Ut(t))}</b>
          <small>${D(t.earth_label||"")}</small>
        </button>
      </div>`,c=a?`<button type="button" class="conv-event-card" data-f="${a.id}">
        ${Ti(a.id,a.title,a.release_year,"conv-ev-poster","eager")}
        <span class="conv-ev-meta">
          <span class="eyebrow">Catalyst Event &middot; ${a.release_year}</span>
          <b>${D(a.title)}</b>
          <small>${D(a.production_or_distributing_studio)} &middot; Open full film dossier &rarr;</small>
        </span>
      </button>`:`<button type="button" class="conv-event-card is-doom-ev" data-open-kb="doomsday">
        ${Ti("avengers-doomsday","Avengers: Doomsday",2026,"conv-ev-poster","eager")}
        <span class="conv-ev-meta">
          <span class="eyebrow">Apex Convergence Event &middot; Dec 18, 2026</span>
          <b>Avengers: Doomsday</b>
          <small>Marvel Studios &middot; Open Doomsday Briefing &amp; Watchlist &rarr;</small>
        </span>
      </button>`,h=(i.involved||[]).length?`<h4>Who Is Involved (${i.involved.length})</h4>
       <ul class="chars">${i.involved.map(g=>`<li>${fu(g.actor,g.name)}<span><b>${D(g.name)}</b>${g.actor?`<span class="actor-sub">${D(g.actor)}</span>`:""}${D(g.role||"")}</span></li>`).join("")}</ul>`:"",p=(i.artifacts||[]).length?`<h4>What Is Involved (Tech, Relics &amp; Phenomena)</h4>
       <div class="artifact-pills">${i.artifacts.map(g=>`<span>${D(g)}</span>`).join("")}</div>`:"",f=Ar.filter(g=>g.id!==i.id&&(g.source_universe===i.source_universe||g.target_universe===i.source_universe||g.source_universe===i.target_universe||g.target_universe===i.target_universe)).slice(0,5),m=f.length?`<h3>Related Convergences (${f.length})</h3>
       <div class="conv-rel-list">${f.map(g=>{let v=Mn[g.source_universe]||Ut(qt[g.source_universe]),d=g.event_film_id==="avengers-doomsday"?"Avengers: Doomsday":Mn[g.target_universe]||Ut(qt[g.target_universe]),u=g.type==="doomsday_convergence"?"#f0c25b":g.type==="crossover"?"#38d9ff":"#ff79d6";return`<button type="button" class="conv-rel-btn" data-conv="${g.id}" style="--cc:${u}">
           <b>${D(g.title||Xs[g.type])}</b>
           <small>${D(v)} &rarr; ${D(d)}</small>
         </button>`}).join("")}</div>`:"";return`<div class="dhead">
      <h2 class="ttl">Convergence Dossier</h2>
      <div class="dhead-actions">
        <button type="button" class="mobile-only" data-close-sheet>&larr; Back</button>
        <button type="button" data-close aria-label="Unfold all branches" title="Unfold all branches">&times;</button>
      </div>
    </div>
    <div class="conv-dossier" style="--cc:${r}">
      <div class="conv-badges">
        <span class="badge ${o}">${D(Xs[i.type]||i.type)}</span>
        <span class="badge">Confidence: ${D(i.confidence)}</span>
      </div>
      <h2 class="conv-title">${D(i.title||"Multiverse Convergence")}</h2>
      ${i.mechanism?`<p class="conv-mech-line"><strong>Mechanism:</strong> ${D(i.mechanism)}</p>`:""}
      ${l}
      <h4>What This Convergence Is About</h4>
      <p class="conv-summary">${D(i.summary||i.description)}</p>
      ${c}
      ${h}
      ${p}
      ${i.doomsday_impact?`<p class="doom"><b>Road to Avengers: Doomsday Impact</b>${D(i.doomsday_impact)}</p>`:""}
      <div class="conv-actions">
        <button type="button" data-u="${e.id}">Explore ${D(Mn[e.id]||Ut(e))}</button>
        ${s?"":`<button type="button" data-u="${t.id}">Explore ${D(Mn[t.id]||Ut(t))}</button>`}
      </div>
    </div>
    ${m}`}function mn(){so();let i=Xe("#mobile-overview-pill span");i&&(i.textContent=X.cid?"Convergence Dossier":`${ti.length} Branches & Overview`);let e=Xe("#detail-body");if(X.cid&&wi[X.cid]){e.innerHTML=c_(wi[X.cid]);return}let t=qt[X.uid];if(!t){let{essDone:d,essTotal:u,allDone:b,pct:_}=io(),T=["c-doomsday-ff828","c-doomsday-xmen","c-tb-ff828","c-marvels-fox","c-nwh-raimi"].map(P=>wi[P]).filter(Boolean);e.innerHTML=`<div class="dhead mobile-only"><h2 class="ttl">Archive Overview</h2><button type="button" data-close-sheet>&larr; Back to 3D</button></div>
      <span class="eyebrow">Multiverse Archive &middot; Road to Doomsday</span>
      <h2>The Convergence</h2>
      <p style="margin-top:.35rem">Your interactive preparation guide for <strong>Avengers: Doomsday</strong> \u2014 mapping <strong>${si.length} films &amp; Disney+ series</strong> across <strong>${ti.length} continuities</strong>, <strong>${Ar.length} interactive convergences</strong>, <strong>${Dt?.characters?.length||185} character dossiers</strong>, 98 official key art posters, and <strong>${Dt?.meta?.counts?.actor_portraits||339} real actor portraits</strong>.</p>
      <div class="prep-card">
        <div class="prep-top"><b>Doomsday Readiness</b><span>${d}/${u} Core (${_}%)</span></div>
        <div class="pbar"><i style="width:${_}%"></i></div>
        <small style="display:block;margin-top:.32rem">${b} of ${si.length} archive titles marked watched</small>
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
      <div class="conv-rel-list">${T.map(P=>{let R=P.type==="doomsday_convergence"?"#f0c25b":P.type==="crossover"?"#38d9ff":"#ff79d6",A=Mn[P.source_universe]||Ut(qt[P.source_universe]),q=P.event_film_id==="avengers-doomsday"?"Avengers: Doomsday":Mn[P.target_universe]||Ut(qt[P.target_universe]);return`<button type="button" class="conv-rel-btn" data-conv="${P.id}" style="--cc:${R}">
          <b>${D(P.title)}</b>
          <small>${D(A)} &rarr; ${D(q)}</small>
        </button>`}).join("")}</div>
      <h3>Select a Branch to Isolate (${ti.length})</h3>
      <ul class="uni-list">${ti.map(P=>`<li><button type="button" data-u="${P.id}" style="--c:${P.color}"><i></i><span>${D(Ut(P))}</span><small>${P.films.length}</small></button></li>`).join("")}</ul>`;return}let n=Ar.filter(d=>d.source_universe===t.id||d.target_universe===t.id),s=t.films.filter(d=>Zl(d)&&(!X.doom||Pn[d.id]?.dp)),r=s.length?s:t.films,a=t.films[0],o=t.films[t.films.length-1],l=[...new Set(n.map(d=>qt[d.source_universe===t.id?d.target_universe:d.source_universe]).filter(d=>d&&d!==t))],c=pn[X.fid],h=t.id===Ys?cu.map(d=>pn[d]).filter(d=>d&&r.some(u=>u.id===d.id)):r.length<=8?r:Array.from({length:8},(d,u)=>r[Math.round(u*(r.length-1)/7)]),p=new Set(h.map(d=>d.id)),f=h.length<r.length,m=X.allEv||!f||X.fid&&!p.has(X.fid)?r:h,g=t.id===Ys?["Earth-616","Sacred Timeline Trunk"]:[Ut(t),t.earth_label||"Film continuity"],v=c?"":`<div class="uni-poster-fan" style="--c:${t.color}">${t.films.slice(-10).map(d=>`<button type="button" class="uni-poster-thumb" data-f="${d.id}" title="${D(d.title)}">${Ti(d.id,d.title,d.release_year)}<small>${d.release_year}</small></button>`).join("")}</div>`;e.innerHTML=`<div class="dhead">
      <h2 class="ttl">${c?D(c.title):"Timeline Dossier"}</h2>
      <div class="dhead-actions">
        <button type="button" class="mobile-only" data-close-sheet>&larr; Back</button>
        <button type="button" data-close aria-label="Unfold all branches" title="Unfold all branches">&times;</button>
      </div>
    </div>
    <div style="--c:${t.color}">
      ${c?o_(c,t):`
        <div class="uhead">
          <span class="orb">${Qa(t)}</span>
          <div>
            <h2>${D(g[0])}</h2>
            <p class="earth" style="color:var(--cyan)">${D(g[1])}</p>
            <p class="stat">Status: <i></i><b>${a_[t.certainty]||D(t.certainty)}</b>&nbsp;&middot;&nbsp;${t.films.length} titles</p>
          </div>
        </div>
        <p class="note">${D(hu[t.id]||t.about||t.notes)}</p>
        ${t.physics_and_rules?`<div class="why-box"><b>Timeline Physics &amp; Rules</b><p>${D(t.physics_and_rules)}</p>${t.anchor_status?`<small><strong style="color:var(--gold)">Stability / Anchor:</strong> ${D(t.anchor_status)}</small>`:""}</div>`:""}
        ${t.key_locations?.length?`<div class="loc-pills" style="margin-top:.45rem">${t.key_locations.map(d=>`<span>${D(d)}</span>`).join("")}</div>`:""}
        ${t.doomsday_role?`<p class="doom"><b>Doomsday Convergence Role</b>${D(t.doomsday_role)}</p>`:""}
        ${v}
      `}
      <h3>${c?`More in ${D(Mn[t.id]||Ut(t))}`:"Timeline entries"} <small>${a.release_year}\u2013${o.release_year}</small></h3>
      <ol class="events">${m.map(d=>{let u=d.id===X.fid,b=!!Pn[d.id]?.dp;return`<li class="${b?"is-doom":""}">
          <button type="button" class="ev-btn" data-f="${d.id}" aria-current="${u}">
            <time>${d.release_year}</time>
            <span>${Ei(d.id)?'<span style="color:var(--ok)">&#10003; </span>':""}${D(d.title)}${d.medium==="series"?' <span class="badge badge-series">Series</span>':""}${b?' <em class="dm">Doomsday</em>':""}</span>
          </button>
        </li>`}).join("")}</ol>
      ${f?`<button type="button" class="more" data-allev>${X.allEv?"Show key milestones only":`Show all ${r.length} entries`}</button>`:""}
    </div>
    <h3>Documented Convergences (${n.length})</h3>
    ${n.length?n.map(d=>{let u=qt[d.source_universe===t.id?d.target_universe:d.source_universe],b=pn[d.event_film_id];return`<div class="conv" style="border-left-color:${d.type==="doomsday_convergence"?"#f0c25b":d.type==="crossover"?"#38d9ff":"#ff79d6"}">
            <strong>${D(d.title||Xs[d.type]||d.type)}</strong>
            <div style="margin:.18rem 0;font-size:.8rem;color:var(--muted)">${Xs[d.type]||D(d.type)}${u&&u!==t?` with <button type="button" data-u="${u.id}">${D(Ut(u))}</button>`:""} at ${b?`<button type="button" data-f="${b.id}">${D(b.title)} (${b.release_year})</button>`:'<button type="button" data-open-kb="doomsday">Avengers: Doomsday (2026)</button>'}</div>
            <p style="margin:.28rem 0">${D(d.description)}</p>
            <div class="conv-card-foot">
              <small>Confidence: ${D(d.confidence)}</small>
              <button type="button" class="conv-inspect-btn" data-conv="${d.id}">Inspect Convergence &#8644;</button>
            </div>
          </div>`}).join(""):'<p class="note">No cross-universe breach documented for this branch yet.</p>'}`}function In(){let i=Xe("#tl-list");if(!i)return;let e=si.filter(s=>!(X.tlUni&&s.universe_id!==X.tlUni||!Zl(s)||X.doom&&!Pn[s.id]?.dp||X.tlFilter==="essential"&&!eo.has(s.id)||X.tlFilter==="doomsday"&&!Pn[s.id]?.dp||X.tlFilter==="series"&&s.medium!=="series"||X.tlFilter==="unwatched"&&Ei(s.id)));if(Xe("#tl-count").textContent=`${e.length} of ${si.length} titles`,!e.length){i.innerHTML='<p class="note" style="padding:1rem 0">No timeline entries match the active filters.</p>';return}let t={1980:"1980s \xB7 Root Era",1990:"1990s \xB7 Daywalker Dawn",2e3:"2000s \xB7 Mutant, Spider & MCU Foundations",2010:"2010s \xB7 The Infinity Saga & Multiverse Seeds",2020:"2020s \xB7 Multiverse Saga & Road to Doomsday"},n=new Map;e.forEach(s=>{let r=Math.floor(s.release_year/10)*10;n.has(r)||n.set(r,[]),n.get(r).push(s)}),i.innerHTML=[...n.entries()].map(([s,r])=>`
    <h3 class="tl-era">${t[s]||`${s}s`} (${r.length})</h3>
    <div class="tl-grid">${r.map(a=>{let o=qt[a.universe_id],l=Pn[a.id]||{},c=Ei(a.id),h=l.meta?.rotten_tomatoes_percent!=null?`<span>${l.meta.rotten_tomatoes_percent}% RT</span>`:"";return`<article class="tl-card${X.fid===a.id?" active":""}" style="--c:${o.color}">
        <span data-tl-f="${a.id}">${Ti(a.id,a.title,a.release_year,"tl-poster")}</span>
        <button type="button" class="tl-main" data-tl-f="${a.id}">
          <div class="tl-top">
            <span class="tl-yr">${a.release_year}</span>
            <span>${D(Mn[o.id]||Ut(o))}</span>
            ${a.medium==="series"?'<span class="badge badge-series">Series</span>':""}
            ${l.dt?`<span class="badge badge-gold">${D(l.dt)}</span>`:""}
            ${h}
          </div>
          <span class="tl-title">${D(a.title)}</span>
          <span class="tl-snip">${D(l.s||a.notes)}</span>
        </button>
        <button type="button" class="watch-btn" data-watch="${a.id}" aria-pressed="${c}">${c?"&#10003;":"Watch"}</button>
      </article>`}).join("")}</div>
  `).join("")}var Ln="doomsday",Ws="",os="All",Vi="flip";function h_(){let i=Xe("#kb-controls");if(!(!i||!Dt))if(Ln==="characters"){let e=["All","Doomsday Cast",...new Set(Dt.characters.map(t=>t.faction).filter(Boolean))];i.innerHTML=`<div class="char-ctrl-top">
        <input class="kb-search" type="search" id="kb-q" value="${D(Ws)}" placeholder="Search ${Dt.characters.length} character dossiers by name, alias, actor, or ability...">
        <div class="char-mode-bar" role="group" aria-label="Portrait display mode">
          <button type="button" data-char-mode="flip" aria-pressed="${Vi==="flip"}">&#8644; Auto-Flip</button>
          <button type="button" data-char-mode="hero" aria-pressed="${Vi==="hero"}">In-Character</button>
          <button type="button" data-char-mode="actor" aria-pressed="${Vi==="actor"}">Actors</button>
        </div>
      </div>
      <div class="chip-row">${e.map(t=>`<button type="button" class="fchip${t==="Doomsday Cast"?" fchip-gold":""}" data-kb-faction="${D(t)}" aria-pressed="${os===t}">${D(t)}</button>`).join("")}</div>`,Xe("#kb-q")?.addEventListener("input",t=>{Ws=t.target.value,Cr()})}else Ln==="relics"?(i.innerHTML=`<input class="kb-search" type="search" id="kb-q" value="${D(Ws)}" placeholder="Filter 30 glossary terms, 18 cosmic locations, 16 relics, 20 arcs, 14 cosmic eras...">`,Xe("#kb-q")?.addEventListener("input",e=>{Ws=e.target.value,Cr()})):i.innerHTML=""}function Ka(i){let e=i.photo?`./${i.photo}`:qs(i.actor);return`<li class="cast-row-mini">
    ${e?`<img src="${D(e)}" alt="${D(i.actor)}" loading="lazy" onerror="this.remove()">`:`<span class="av" style="width:32px;height:32px;font-size:.66rem">${Yl(i.actor)}</span>`}
    <span><b>${D(i.actor)}</b> \u2014 ${D(i.character)}${i.note?`<br><small>${D(i.note)}</small>`:""}</span>
  </li>`}function Cr(){if(!Dt)return;let i=Xe("#kb-body"),e=Ws.trim().toLowerCase();if(Ln==="doomsday"){let t=Dt.doomsday,{essDone:n,essTotal:s,allDone:r,pct:a}=io(),o=(Dt.watchlist_tiers||[]).map(f=>{let m=f.items.filter(v=>Ei(v)).length,g=f.items.filter(v=>!Ei(v)).reduce((v,d)=>v+(Pn[d]?.meta?.runtime_minutes||125),0);return`<section class="tier-box${f.tier==="essential"?" tier-essential":""}">
        <div class="tier-head">
          <h3 style="margin:0;color:${f.tier==="essential"?"var(--gold)":"var(--cyan)"}">${D(f.label)}</h3>
          <span class="count-pill">${m}/${f.items.length} watched${g?` \xB7 ${Xl(g)} left`:" \xB7 Complete!"}</span>
        </div>
        <p class="note">${D(f.description)}</p>
        <div class="tier-items">${f.items.map(v=>{let d=pn[v];if(!d)return"";let u=qt[d.universe_id],b=Ei(v),_=Pn[v]?.meta?.runtime_minutes;return`<div class="tier-item${b?" watched":""}">
            <button type="button" class="watch-btn" data-watch="${v}" aria-pressed="${b}" title="Toggle watched">${b?"&#10003;":"&#9675;"}</button>
            ${Ti(v,d.title,d.release_year)}
            <button type="button" class="ti-open" data-jump-f="${v}">
              <b>${D(d.title)} (${d.release_year})</b>
              <small>${D(Mn[u.id]||Ut(u))}${_?` \xB7 ${Xl(_)}`:""}</small>
            </button>
          </div>`}).join("")}</div>
      </section>`}).join(""),l=(Dt.doomsday_factions||[]).length?`<h3 style="margin-top:1.35rem;color:var(--cyan)">Doomsday Faction War Room (6 Converging Forces)</h3>
         <div class="faction-grid">${Dt.doomsday_factions.map(f=>`<article class="faction-card" style="--fc:${f.color}">
           <h4>${D(f.name)}</h4>
           <small style="color:var(--muted)">${D(f.universe)}</small>
           <p style="font-size:.84rem;color:var(--text)">${D(f.mission)}</p>
           <div class="faction-members">${f.members.map(m=>`<span>${D(m)}</span>`).join("")}</div>
         </article>`).join("")}</div>`:"",c=(t.crash_course||[]).length?`<h3 style="margin-top:1.35rem;color:var(--lime)">5-Minute Crash Course Before Avengers: Doomsday (${t.crash_course.length} Key Chapters)</h3>
         <div class="crash-grid">${t.crash_course.map(f=>`<article class="crash-card">
           <span class="crash-num">0${f.step}`.replace("010","10")+`</span>
           <div><b>${D(f.headline)}</b><p>${D(f.detail)}</p></div>
         </article>`).join("")}</div>`:"",h=(Dt.doomsday_questions||[]).length?`<h3 style="margin-top:1.35rem;color:var(--gold)">8 Key Doomsday Mysteries &amp; Verified Open Questions</h3>
         <div class="kb-grid">${Dt.doomsday_questions.map(f=>`<article class="kb-card card-gold">
           <span class="badge badge-gold" style="align-self:flex-start">${D(f.status)}</span>
           <h3 style="color:#fff">${D(f.q)}</h3>
           <p style="font-size:.86rem;color:var(--muted)">${D(f.answer)}</p>
         </article>`).join("")}</div>`:"",p=(Dt.comics_reading_guide||[]).length?`<h3 style="margin-top:1.35rem;color:var(--cyan)">Essential Marvel Comics Blueprints (${Dt.comics_reading_guide.length} Key Runs)</h3>
         <div class="kb-grid">${Dt.comics_reading_guide.map(f=>`<article class="kb-card">
           <h3>${D(f.title)}</h3>
           <small style="color:var(--gold)">${D(f.creators)} &middot; ${D(f.issues)}</small>
           <p style="font-size:.85rem;color:var(--muted)">${D(f.doomsday_tie)}</p>
         </article>`).join("")}</div>`:"";i.innerHTML=`<div class="brief" style="margin-top:0">
        <div class="hero-split">
          ${Ti("avengers-doomsday",t.title,2026,"hero-poster","eager")}
          <div>
            <span class="eyebrow">Phase 6 Multiverse Convergence &middot; Releases ${D(t.release_date_us)}</span>
            <h2 style="color:var(--gold);margin:.2rem 0 .35rem">${D(t.title)}</h2>
            <p>${D(t.premise_confirmed)}</p>
            <div class="prep-card" style="margin:.75rem 0 0">
              <div class="prep-top"><b>Your Road to Doomsday Readiness</b><span>${n}/${s} Core (${a}%) &middot; ${r}/${si.length} Total</span></div>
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
          <dt>US Release</dt><dd>${D(t.release_date_us)}</dd>
          <dt>Phase</dt><dd>Phase ${D(t.phase)} (${D(t.mcu_position)})</dd>
          <dt>Directors</dt><dd>${t.directors.map(D).join(", ")}</dd>
          <dt>Writers</dt><dd>${t.writers.map(D).join(", ")}</dd>
          <dt>Composer</dt><dd>${D(t.composer)}</dd>
          <dt>Runtime</dt><dd>~${D(t.runtime_minutes_approx)} min</dd>
          <dt>Follow-Up</dt><dd>${D(t.follow_up)}</dd>
        </dl></article>
        <article class="kb-card"><h3>Endgame &amp; Comics Link</h3><p>${D(t.how_it_relates_to_endgame)}</p><h4>Inspirations</h4><p>${D(t.inspirations)}</p><h4>Confirmed Elements</h4><ul>${t.characters_and_elements_set_to_appear.map(f=>`<li>${D(f)}</li>`).join("")}</ul></article>
        <article class="kb-card"><h3>Confirmed Cast (${t.confirmed_cast.length})</h3><ul class="cast-avatar-list">${t.confirmed_cast.map(Ka).join("")}</ul></article>
        <article class="kb-card"><h3>Additional &amp; Reported Cast</h3><h4>Reprising</h4><ul class="cast-avatar-list">${t.additional_reprising.map(Ka).join("")}</ul><h4>Expected</h4><ul class="cast-avatar-list">${t.expected_to_return.map(Ka).join("")}</ul><h4>Reported (Unconfirmed)</h4><ul class="cast-avatar-list">${t.reported_not_confirmed.map(Ka).join("")}</ul></article>
        <article class="kb-card"><h3>Production &amp; Marketing</h3><dl><dt>Filming</dt><dd>${D(t.production.filming)}</dd><dt>Locations</dt><dd>${t.production.locations.map(D).join(", ")}</dd></dl><h4>Marketing</h4><ul>${t.marketing.map(f=>`<li>${D(f)}</li>`).join("")}</ul><h4>Tracking</h4><ul>${t.release_and_tracking.map(f=>`<li>${D(f)}</li>`).join("")}</ul></article>
      </div>
      ${p}
      <p class="note" style="margin-top:1rem">${D(t.verification)} &middot; <a class="sources-link" href="./sources.html">Inspect all 42 sources &amp; ${Dt?.meta?.counts?.actor_portraits||339} actor credits &rarr;</a></p>`}else if(Ln==="characters"){let t=e.replace(/['’]/g,""),n=t.split(/\s+/).filter(Boolean),s=Dt.characters.filter(a=>{if(os==="Doomsday Cast"&&!a.in_doomsday)return!1;if(os!=="All"&&os!=="Doomsday Cast"&&a.faction!==os)return!1;if(!n.length)return!0;let o=`${a.name} ${a.aliases.join(" ")} ${a.faction||""} ${a.first_appearance||""} ${a.home_universe||""} ${a.role} ${a.abilities} ${a.status} ${a.doomsday||""} ${a.key_gear||""} ${(a.arc||[]).join(" ")} ${(a.relationships||[]).map(l=>`${l.with} ${l.kind} ${l.effect}`).join(" ")} ${(a.actors||[]).map(l=>`${l.actor} ${(l.films||[]).join(" ")}`).join(" ")}`.toLowerCase().replace(/['’]/g,"");return n.every(l=>o.includes(l))});if(n.length){let a=o=>{let l=`${o.name} ${o.aliases.join(" ")}`.toLowerCase().replace(/['’]/g,""),c=(o.actors||[]).map(h=>h.actor).join(" ").toLowerCase().replace(/['’]/g,"");return o.name.toLowerCase().replace(/['’]/g,"")===t?200:l.includes(t)?140:n.every(h=>l.includes(h))?110:n.some(h=>l.includes(h))?70:n.every(h=>c.includes(h))?50:10};s.sort((o,l)=>a(l)-a(o))}let r=a=>a?.length?a.length===1?a[0]:a.length===2?`${a[0]}, ${a[1]}`:`${a[0]} \u2013 ${a[a.length-1]}`:"";i.dataset.charView=Vi,i.innerHTML=`<p class="note" style="margin-bottom:.75rem">Showing <strong>${s.length}</strong> of ${Dt.characters.length} character dossiers &middot; Tap any portrait coin to flip between <strong>In-Character</strong> &amp; <strong>Actor</strong> (multi-actor roles cycle through every actor).</p>
      <div class="kb-grid">${s.map((a,o)=>{let l=(a.actors||[]).map(d=>({name:d.actor,src:d.photo?`./${d.photo}`:qs(d.actor),films:d.films||[]})).filter(d=>d.src),c=l[0]?.src||(a.photo?`./${a.photo}`:qs(a.actors?.[0]?.actor)),h=a.char_photo?`./${a.char_photo}`:"",p=a.in_doomsday?" gold":"",f=l.length>1?` data-actor-gallery="${D(JSON.stringify(l.map(d=>({n:d.name,s:d.src}))))}" data-actor-idx="0"`:"",m=l.length>1?l.map(d=>d.name).join(" / "):a.actors?.[0]?.actor||"Actor",g="";if(h&&c){let d=-(o%9*.85);g=`<button type="button" class="char-coin${p}" data-char-flip${f} title="Click to cycle: ${D(a.name)} (in-character) &harr; ${D(m)}" aria-label="Flip portrait between ${D(a.name)} and ${D(m)}">
            <span class="char-coin-inner" style="--flip-delay:${d.toFixed(2)}s">
              <img class="char-coin-face char-coin-hero" src="${D(h)}" alt="${D(a.name)} in character" loading="lazy">
              <img class="char-coin-face char-coin-actor" src="${D(c)}" alt="${D(l[0]?.name||a.actors?.[0]?.actor||a.name)}" loading="lazy">
            </span>
            <span class="char-coin-cue" aria-hidden="true">${l.length>1?`${l.length+1}`:"&#8644;"}</span>
          </button>`}else h?g=`<img class="char-av hero-crop${p}" src="${D(h)}" alt="${D(a.name)}" loading="lazy" onerror="this.remove()">`:c?g=`<img class="char-av${p}" src="${D(c)}" alt="${D(a.actors?.[0]?.actor||a.name)}" loading="lazy" onerror="this.remove()">`:g=`<span class="av" style="width:3.85rem;height:3.85rem">${Yl(a.name)}</span>`;let v=a.actors?.length?a.actors.length>1?`<dt>Portrayed by</dt><dd><div class="actor-chips">${a.actors.map(d=>{let u=d.photo?`./${d.photo}`:qs(d.actor),b=r(d.films),_=`${u?`<img src="${D(u)}" alt="" loading="lazy">`:""}<span class="actor-chip-txt"><b>${D(d.actor)}</b>${b?`<small>${D(b)}</small>`:""}</span>`;return u&&h?`<button type="button" class="actor-chip" data-actor-pick="${D(u)}" data-actor-name="${D(d.actor)}" title="Show ${D(d.actor)} on portrait">${_}</button>`:`<span class="actor-chip is-static">${_}</span>`}).join("")}</div></dd>`:`<dt>Portrayed by</dt><dd>${D(a.actors[0].actor)}</dd>`:"";return`<article class="kb-card${a.id==="doctor-doom"||a.in_doomsday?" card-gold":""}" id="character-${D(a.id)}">
          <div class="char-head">
            ${g}
            <div style="min-width:0;flex:1">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:.35rem">
                <h3>${D(a.name)}</h3>
                ${a.in_doomsday?'<span class="badge badge-gold">Doomsday</span>':`<span class="badge">${D(a.faction||"Archive")}</span>`}
              </div>
              ${a.aliases.length?`<p class="earth">${a.aliases.map(D).join(" &middot; ")}</p>`:""}
            </div>
          </div>
          <dl>
            <dt>First seen</dt><dd>${D(a.first_appearance)}</dd>
            ${a.home_universe?`<dt>Home reality</dt><dd>${D(a.home_universe)}</dd>`:""}
            ${a.power_tier?`<dt>Power tier</dt><dd>${D(a.power_tier)}</dd>`:""}
            ${v}
            <dt>Status</dt><dd>${D(a.status)}</dd>
          </dl>
          <p style="font-size:.87rem">${D(a.role)}</p>
          <p style="font-size:.83rem;color:var(--muted)"><strong style="color:var(--text)">Abilities:</strong> ${D(a.abilities)}</p>
          <h4>Key Arc</h4><ul>${a.arc.map(d=>`<li>${D(d)}</li>`).join("")}</ul>
          ${a.relationships?.length?`<h4>Relationships</h4><ul>${a.relationships.map(d=>`<li><b>${D(d.with)}</b> (${D(d.kind)}) \u2014 ${D(d.effect)}</li>`).join("")}</ul>`:""}
          <p class="doom"><b>Doomsday &amp; Multiverse Status</b>${D(a.doomsday)}</p>
        </article>`}).join("")||'<p class="note">No character dossiers match that search.</p>'}</div>`}else if(Ln==="universes")i.innerHTML=`<p class="note" style="margin-bottom:.85rem">All <strong>${ti.length}</strong> distinct continuities converging toward <strong>Avengers: Doomsday</strong>.</p>
      <div class="kb-grid">${ti.map(t=>{let n=`${t.films[0].release_year}\u2013${t.films[t.films.length-1].release_year}`,s=hs.connections.filter(a=>a.source_universe===t.id||a.target_universe===t.id).length,r=t.films.slice(-4).map(a=>`<img src="${D(no(a.id)||jl(a.title,a.release_year))}" alt="${D(a.title)}" loading="lazy" style="width:42px;height:62px;object-fit:cover;border-radius:5px;border:1px solid ${t.color}">`).join("");return`<article class="kb-card" style="border-top:3px solid ${t.color}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem">
            <h3 style="color:${t.color}">${D(Ut(t))}</h3>
            <span class="badge">${t.films.length} ${t.films.length===1?"title":"titles"}</span>
          </div>
          <p class="earth">${D(t.earth_label||"Film continuity")} &middot; ${n}</p>
          <div style="display:flex;gap:.35rem;margin:.25rem 0">${r}</div>
          <p style="font-size:.86rem">${D(hu[t.id]||t.about||t.notes)}</p>
          ${t.physics_and_rules?`<p style="font-size:.8rem;color:var(--muted)"><strong style="color:var(--cyan)">Physics &amp; Rules:</strong> ${D(t.physics_and_rules)}</p>`:""}
          ${t.anchor_status?`<p style="font-size:.79rem;color:var(--muted)"><strong style="color:var(--gold)">Stability:</strong> ${D(t.anchor_status)}</p>`:""}
          ${t.doomsday_role?`<p class="doom" style="margin-top:.35rem"><b>Doomsday Status</b>${D(t.doomsday_role)}</p>`:""}
          <div style="margin-top:auto;padding-top:.55rem;display:flex;justify-content:space-between;align-items:center;gap:.5rem">
            <small>${s} documented ${s===1?"crossover":"crossovers"}</small>
            <button type="button" data-jump-u="${t.id}" style="min-height:2.1rem;padding:0 .75rem;font:700 .78rem var(--hd);text-transform:uppercase">Isolate Branch &rarr;</button>
          </div>
        </article>`}).join("")}</div>`;else{let t=(Dt.glossary||[]).filter(l=>!e||`${l.term} ${l.first} ${l.definition}`.toLowerCase().includes(e)),n=(Dt.locations||[]).filter(l=>!e||`${l.name} ${l.universe} ${l.first} ${l.summary}`.toLowerCase().includes(e)),s=(Dt.cosmic_eras||[]).filter(l=>!e||`${l.era} ${l.years} ${l.title} ${l.summary}`.toLowerCase().includes(e)),r=(Dt.multiverse_relics||[]).filter(l=>!e||`${l.relic} ${l.origin} ${l.note} ${l.appearances.join(" ")}`.toLowerCase().includes(e)),a=Dt.infinity_stones.filter(l=>!e||`${l.stone} ${l.note} ${l.films.join(" ")}`.toLowerCase().includes(e)),o=Dt.story_threads.filter(l=>!e||`${l.thread} ${l.effect} ${l.path.join(" ")}`.toLowerCase().includes(e));i.innerHTML=`
      ${t.length?`<h3 style="margin-top:0;color:var(--gold)">Multiverse Glossary \u2014 Essential Doomsday Terminology (${t.length})</h3>
        <div class="glossary-grid">${t.map(l=>`<article class="glossary-card"><b>${D(l.term)}</b><small>First seen: ${D(l.first)}</small><p>${D(l.definition)}</p></article>`).join("")}</div>`:""}
      ${n.length?`<h3 style="color:var(--cyan)">Cosmic Locations &amp; Realms Index (${n.length})</h3>
        <div class="kb-grid">${n.map(l=>`<article class="kb-card"><h3>${D(l.name)}</h3><small style="color:var(--gold)">${D(l.universe)} &middot; ${D(l.first)}</small><p style="font-size:.85rem;color:var(--muted)">${D(l.summary)}</p></article>`).join("")}</div>`:""}
      ${r.length?`<h3 style="color:var(--lime)">Multiverse Relics &amp; Temporal Machinery (${r.length})</h3>
        <div class="kb-grid">${r.map(l=>`<article class="kb-card card-relic"><h3>${D(l.relic)}</h3><small style="color:var(--gold)">Origin: ${D(l.origin)}</small><p style="font-size:.87rem">${D(l.note)}</p><h4>Key Appearances</h4><ul>${l.appearances.map(c=>`<li>${D(c)}</li>`).join("")}</ul></article>`).join("")}</div>`:""}
      ${o.length?`<h3 style="color:var(--gold)">Major Saga &amp; Doomsday Story Threads (${o.length})</h3>
        <div class="kb-grid">${o.map(l=>`<article class="kb-card card-gold" id="thread-${D(l.thread)}"><h3>${D(l.thread)}</h3><ol>${l.path.map(c=>`<li>${D(c)}</li>`).join("")}</ol><p style="font-size:.86rem"><strong>Impact:</strong> ${D(l.effect)}</p></article>`).join("")}</div>`:""}
      ${s.length?`<h3 style="color:var(--cyan)">Multiverse Chronology: Dawn of Creation to Secret Wars (${s.length} Cosmic Eras)</h3>
        <div class="era-grid">${s.map((l,c)=>`<article class="era-card"><span class="era-tag">${D(l.years)}</span><h4>${c+1}. ${D(l.title)}</h4><small>${D(l.era)}</small><p>${D(l.summary)}</p></article>`).join("")}</div>`:""}
      ${a.length?`<h3>The Six Infinity Stones</h3>
        <div class="kb-grid">${a.map(l=>`<article class="kb-card"><h3>${D(l.stone)}</h3><h4>Films</h4><ul>${l.films.map(c=>`<li>${D(c)}</li>`).join("")}</ul><p style="font-size:.86rem">${D(l.note)}</p></article>`).join("")}</div>`:""}
      ${!t.length&&!n.length&&!s.length&&!r.length&&!a.length&&!o.length?'<p class="note">No glossary terms, locations, eras, relics, stones, or story threads match that filter.</p>':""}`}Jl()}var ou=0,_u=0;function u_(){let i=Xe("#kb-body");if(!i||document.body.dataset.view!=="knowledge")return;let e=i.clientWidth;if(!e)return;_u=e;let t=i.querySelectorAll(".kb-grid, .faction-grid, .glossary-grid, .crash-grid, .era-grid");for(let n of t){let s=[...n.children];n.classList.remove("is-masonry");for(let c of s)c.style.gridRowEnd="";if(s.length<2)continue;let r=getComputedStyle(n);if(r.gridTemplateColumns.split(" ").filter(Boolean).length<=1)continue;let o=Math.round(parseFloat(r.columnGap)||13),l=s.map(c=>Math.ceil(c.getBoundingClientRect().height));n.classList.add("is-masonry");for(let c=0;c<s.length;c++)s[c].style.gridRowEnd=`span ${l[c]+o+2}`}}function Jl(){cancelAnimationFrame(ou),ou=requestAnimationFrame(()=>u_())}if(typeof ResizeObserver<"u"){let i=Xe("#kb-body");i&&new ResizeObserver(e=>{let t=e[0]?.contentRect?.width||0;t>0&&Math.abs(t-_u)>=2&&Jl()}).observe(i)}document.fonts?.ready?.then(()=>Jl());var vu=["doomsday","characters","universes","relics"];function ro(i=Ln,e=!1){if(!Dt)return;vu.includes(i)||(i="doomsday");let t=i!==Ln;Ln=i,(t||e)&&(Ws="",os="All"),Qn("[data-kb-tab]").forEach(n=>n.setAttribute("aria-selected",String(n.dataset.kbTab===i))),h_(),Cr()}function Sn(){let i={set:X.set==="all",conv:X.conv,twig:X.twig,doom:X.doom};Qn("#stage-hud [data-hud]").forEach(e=>{let t=e.dataset.hud;t in i&&e.setAttribute("aria-pressed",String(i[t]))}),Xe("#f-set").value=X.set,Xe("#f-era").value=X.era,Xe("#f-med").value=X.med,Xe("#f-uni").value=document.body.dataset.view==="timeline"?X.tlUni||"":X.uid||"",Xe("#t-conv").checked=X.conv,Xe("#t-twig").checked=X.twig,Xe("#t-doom").checked=X.doom}function d_(){return{uid:X.uid,fid:X.fid,cid:X.cid,branchExpanded:X.branchExpanded,branchScrollLeft:X.branchScrollLeft,view:document.body.dataset.view,set:X.set,era:X.era,med:X.med,year:X.year,conv:X.conv,twig:X.twig,doom:X.doom,allEv:X.allEv,tlFilter:X.tlFilter,tlUni:X.tlUni,kbTab:Ln}}function Rr(){let i=to()&&document.body.classList.contains("mobile-detail-open");Xe("#back").disabled=Tr.length===0&&!i}function Lr(){Tr.push(d_()),Tr.length>50&&Tr.shift(),Rr()}function ln(i,e=null,t=!0,n=!0,s=null,r=!1){let a=i&&X.set==="core"&&!ii.includes(i)?"all":X.set,o=a!==X.set,l=i!==X.uid||e!==X.fid||X.cid!==null||a!==X.set||s&&s!==document.body.dataset.view;n&&l&&Lr(),i!==X.uid&&(X.branchScrollLeft=0,X.allEv=!1),i||(X.branchExpanded=!1),X.set=a,X.uid=i,X.fid=e,X.cid=null,s&&hi(s,!1,!1),Sn(),o&&gt?.rebuild(),mn(),document.body.dataset.view==="timeline"&&In(),gt&&(gt.sync(),document.body.dataset.view==="3d"&&(i?gt.focus(e?pn[e]:null,qt[i],t):gt.overview(!1)));let c=document.body.dataset.view;to()&&(c==="3d"||c==="timeline")&&(r||e)?ni(!0):i||ni(!1),Xe("#live").textContent=i?`${Ut(qt[i])}${e?", "+pn[e].title:""} isolated`:"All multiverse branches unfolded"}function ao(i,e=!0,t=!0,n=null,s=!0){let r=wi[i];if(!r)return;let o=!ii.includes(r.source_universe)||!ii.includes(r.target_universe)?"all":X.set,l=o!==X.set,c=X.cid!==i||X.uid!==null||o!==X.set||n&&n!==document.body.dataset.view;t&&c&&Lr(),X.set=o,X.conv=!0,X.uid=null,X.fid=null,X.cid=i,X.branchExpanded=!1,n&&hi(n,!1,!1),Sn(),l&&gt?.rebuild(),mn(),Xe("#detail")?.scrollTo({top:0}),gt&&(gt.sync(),document.body.dataset.view==="3d"&&gt.focusConvergence(r,e)),to()&&s&&ni(!0);let h=Ut(qt[r.source_universe]),p=Ut(qt[r.target_universe]);Xe("#live").textContent=`Convergence selected: ${r.title||Xs[r.type]}, ${h} converging with ${p}`}var ql="3d";function hi(i,e=!0,t=!0,n=!1){i==="search"&&(i="ai"),i==="3d"&&!gt&&(i="timeline");let s=document.body.dataset.view;s&&s!=="ai"&&(ql=s),i!=="ai"&&(ql=i),e&&s!==i&&Lr(),us(!1),ni(!1),document.body.dataset.view=i,Qn("#side nav button").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.view===i)));let a=Xe("#ai-fab");a&&a.setAttribute("aria-pressed",String(i==="ai")),i==="3d"&&(gt?.resize(),gt?.sync()),i==="timeline"&&In(),i==="ai"&&du?.onShow(t),i==="knowledge"&&!n&&ro(Ln)}function f_(){document.body.dataset.view==="ai"?hi(ql||(gt?"3d":"timeline")):hi("ai")}function ls(i,e=null){Lr(),hi("knowledge",!1,!1,!0),ro(i,!0),e&&requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.querySelector(e)?.scrollIntoView({behavior:"smooth",block:"center"})})})}function p_(i){if(!i)return;let e=X.set!==i.set;Object.assign(X,{set:i.set,era:i.era,med:i.med||"all",year:i.year,conv:i.conv,twig:i.twig,doom:i.doom,allEv:i.allEv,branchExpanded:!!i.branchExpanded,branchScrollLeft:i.branchScrollLeft||0,tlFilter:i.tlFilter||"all",tlUni:i.tlUni||""}),Ln=vu.includes(i.kbTab)?i.kbTab:"doomsday",Sn(),hi(i.view,!1,!1),e&&gt?.rebuild(),cs(X.year),i.cid&&wi[i.cid]?ao(i.cid,!1,!1,null,!1):ln(i.uid,i.fid,!1,!1),X.allEv=i.allEv,mn(),i.view==="timeline"&&In(),i.view==="knowledge"&&ro(Ln),Rr()}Xe("#mobile-filter-btn").onclick=()=>us(!0);Xe("#close-filters").onclick=()=>us(!1);Xe("#drawer-backdrop").onclick=()=>us(!1);Xe("#mobile-overview-pill").onclick=()=>{mn(),ni(!0)};Xe("#f-uni").innerHTML=`<option value="">All ${ti.length} Universes</option>`+ti.map(i=>`<option value="${i.id}">${D(Ut(i))} (${i.films.length})</option>`).join("");Xe("#f-uni").onchange=i=>{let e=i.target.value||null;if(us(!1),document.body.dataset.view==="timeline"){X.tlUni=e||"",In(),e?ln(e,null,!1,!0):Sn();return}X.tlUni=e||"",ln(e,null,!0,!0)};Xe("#f-set").onchange=i=>{if(X.set=i.target.value,X.uid&&X.set==="core"&&!ii.includes(X.uid)&&(X.uid=X.fid=null,X.branchExpanded=!1),X.cid&&X.set==="core"){let e=wi[X.cid];(!e||!ii.includes(e.source_universe)||!ii.includes(e.target_universe))&&(X.cid=null)}Sn(),mn(),gt?.rebuild()};Xe("#f-era").onchange=i=>{X.era=i.target.value,X.branchScrollLeft=0,mn(),In(),gt?.sync()};Xe("#f-med").onchange=i=>{X.med=i.target.value,X.branchScrollLeft=0,mn(),In(),gt?.sync()};Xe("#t-conv").onchange=i=>{X.conv=i.target.checked,!X.conv&&X.cid&&(X.cid=null,mn(),gt?.overview(!1)),Sn(),gt?.sync()};Xe("#t-twig").onchange=i=>{X.twig=i.target.checked,Sn(),gt?.sync()};Xe("#t-doom").onchange=i=>{X.doom=i.target.checked,Sn(),mn(),In(),gt?.sync()};Xe("#stage-hud").addEventListener("click",i=>{let e=i.target.closest("[data-hud]");if(!e)return;let t=e.dataset.hud;if(t==="set"){if(X.set=X.set==="all"?"core":"all",X.uid&&X.set==="core"&&!ii.includes(X.uid)&&(X.uid=X.fid=null,X.branchExpanded=!1),X.cid&&X.set==="core"){let n=wi[X.cid];(!n||!ii.includes(n.source_universe)||!ii.includes(n.target_universe))&&(X.cid=null)}Sn(),mn(),gt?.rebuild()}else t==="conv"?(X.conv=!X.conv,!X.conv&&X.cid&&(X.cid=null,mn(),gt?.overview(!1)),Sn(),gt?.sync()):t==="twig"?(X.twig=!X.twig,Sn(),gt?.sync()):t==="doom"?(X.doom=!X.doom,Sn(),mn(),In(),gt?.sync()):t==="recenter"&&(X.branchExpanded=!1,ln(null,null,!0,!0),gt?.resetCamera())});Xe("#reset").onclick=()=>{Lr(),us(!1),Object.assign(X,{uid:null,fid:null,cid:null,branchExpanded:!1,branchScrollLeft:0,era:"all",med:"all",set:"core",conv:!0,twig:!0,doom:!1,allEv:!1,tlFilter:"all",tlUni:""}),Sn(),hi("3d",!1,!1),gt?.rebuild(),cs(ei),In(),ln(null,null,!1,!1),gt?.resetCamera()};Xe("#back").onclick=()=>{if(to()&&document.body.classList.contains("mobile-detail-open")){ni(!1);return}let i=Tr.pop();i&&p_(i)};Xe("#home").onclick=i=>{i.preventDefault(),X.branchExpanded=!1,ln(null,null,!0,!0,"3d"),gt?.resetCamera()};Xe("#quick-doom").onclick=()=>ls("doomsday");Xe("#footer-doom").onclick=()=>ls("doomsday");Qn("#side nav button").forEach(i=>{i.onclick=()=>hi(i.dataset.view)});Xe("#tl-chips").addEventListener("click",i=>{let e=i.target.closest("[data-tl-filter]");e&&(X.tlFilter=e.dataset.tlFilter,Qn("#tl-chips .fchip").forEach(t=>t.setAttribute("aria-pressed",String(t===e))),In())});document.addEventListener("click",i=>{let e=i.target.closest("[data-watch]");if(e)return i.stopPropagation(),mu(e.dataset.watch);if(i.target.closest("[data-close-sheet]")){ni(!1);return}if(i.target.closest("[data-open-mobile-sheet]")){mn(),ni(!0);return}if(i.target.closest("[data-branch-home]")||i.target.closest("[data-close]"))return ni(!1),X.branchExpanded=!1,ln(null);if(i.target.closest("[data-branch-expand]")){X.branchExpanded=!X.branchExpanded,so(),X.branchExpanded||gt?.resize();return}let t=i.target.closest("[data-branch-scroll]");if(t){(Xe("#branch-view .dock-viewport")||Xe("#branch-view .movie-tree-viewport"))?.scrollBy({left:+t.dataset.branchScroll,behavior:"smooth"});return}if(i.target.closest("[data-allev]"))return X.allEv=!X.allEv,mn();let n=i.target.closest("[data-open-kb]");if(n)return ls(n.dataset.openKb);let s=i.target.closest("[data-kb-tab]");if(s)return ro(s.dataset.kbTab);let r=i.target.closest("[data-char-mode]");if(r){Vi=r.dataset.charMode,Qn("[data-char-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b===r)));let u=Xe("#kb-body");u&&(u.dataset.charView=Vi,Qn(".char-coin.is-pinned",u).forEach(b=>b.classList.remove("is-pinned","show-actor")),Qn(".actor-chip.is-active",u).forEach(b=>b.classList.remove("is-active")));return}let a=i.target.closest("[data-actor-pick]");if(a){let u=a.closest(".kb-card"),b=u?.querySelector(".char-coin"),_=b?.querySelector(".char-coin-actor");if(b&&_){if(_.src=a.dataset.actorPick,_.alt=a.dataset.actorName||"",b.dataset.actorGallery)try{let P=JSON.parse(b.dataset.actorGallery).findIndex(R=>R.s===a.dataset.actorPick);P>=0&&(b.dataset.actorIdx=String(P))}catch{}b.classList.add("is-pinned","show-actor"),Qn(".actor-chip",u).forEach(T=>T.classList.toggle("is-active",T===a))}return}let o=i.target.closest("[data-char-flip]");if(o){let u=o.closest(".kb-card"),b=o.querySelector(".char-coin-actor"),_=null;if(o.dataset.actorGallery)try{_=JSON.parse(o.dataset.actorGallery)}catch{_=null}if(_&&_.length>1&&b){let T=o.classList.contains("is-pinned")?o.classList.contains("show-actor"):Vi==="actor",P=+(o.dataset.actorIdx||0);T?P+1<_.length?(P+=1,b.src=_[P].s,b.alt=_[P].n,o.dataset.actorIdx=String(P),o.classList.add("is-pinned","show-actor")):(o.dataset.actorIdx="0",o.classList.add("is-pinned"),o.classList.remove("show-actor")):(P=0,b.src=_[0].s,b.alt=_[0].n,o.dataset.actorIdx="0",o.classList.add("is-pinned","show-actor"));let R=o.classList.contains("show-actor")?_[P].s:"";Qn(".actor-chip",u).forEach(A=>A.classList.toggle("is-active",!!(R&&A.dataset.actorPick===R)))}else o.classList.contains("is-pinned")?o.classList.toggle("show-actor"):(o.classList.add("is-pinned"),Vi!=="actor"&&o.classList.add("show-actor"));return}let l=i.target.closest("[data-kb-faction]");if(l)return os=l.dataset.kbFaction,Qn("[data-kb-faction]").forEach(u=>u.setAttribute("aria-pressed",String(u===l))),Cr();let c=i.target.closest("[data-kb-character]");if(c)return ls("characters",`#character-${CSS.escape(c.dataset.kbCharacter)}`);let h=i.target.closest("[data-kb-thread]");if(h)return ls("relics",`#thread-${CSS.escape(h.dataset.kbThread)}`);let p=i.target.closest("[data-dock-f]");if(p){let u=pn[p.dataset.dockF];u&&(X.branchExpanded=!1,ln(u.universe_id,u.id,!0,!0,null,!0));return}let f=i.target.closest("[data-conv]");if(f)return ao(f.dataset.conv,!0,!0,"3d",!0);let m=i.target.closest("[data-jump-f]");if(m){let u=pn[m.dataset.jumpF];u&&(X.branchExpanded=!1,ln(u.universe_id,u.id,!0,!0,"3d",!0));return}let g=i.target.closest("[data-jump-u]");if(g)return X.branchExpanded=!1,ln(g.dataset.jumpU,null,!0,!0,"3d",!1);let v=i.target.closest("[data-tl-f]");if(v){let u=pn[v.dataset.tlF];u&&ln(u.universe_id,u.id,!1,!0,null,!0);return}let d=i.target.closest("[data-u],[data-f]");if(d)if(d.dataset.f){let u=pn[d.dataset.f];u&&ln(u.universe_id,u.id,!0,!0,null,!0)}else ni(!1),ln(d.dataset.u,null,!0,!0,"3d",!1)});function yu(){let i=Xe("#footer-doom"),e=Xe("#doom-badge-title"),t=Xe("#doom-badge-sub");if(!i||!e||!t)return;let n=new Date,s=new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime(),r=new Date(2026,11,18).getTime(),a=new Date(2027,11,17).getTime(),o=864e5,l=Math.round((r-s)/o),c=Math.round((a-s)/o);i.classList.remove("is-live"),l>1?(e.textContent="Avengers: Doomsday",t.innerHTML=`Dec 18, 2026 &middot; <span id="days">${l} days left</span>`,i.title=`Open Avengers: Doomsday briefing (${l} days until Dec 18, 2026)`):l===1?(i.classList.add("is-live"),e.textContent="Avengers: Doomsday",t.innerHTML='Dec 18, 2026 &middot; <span id="days">Tomorrow!</span>',i.title="Avengers: Doomsday opens tomorrow (Dec 18, 2026) \u2014 Open final prep briefing"):l===0?(i.classList.add("is-live"),e.textContent="Avengers: Doomsday",t.innerHTML='<span id="days">Out Today &middot; In Cinemas Now</span>',i.title="Avengers: Doomsday opens today! Open briefing & watchlist"):l>=-90?(i.classList.add("is-live"),e.textContent="Avengers: Doomsday",t.innerHTML='<span id="days">In Cinemas Now</span> &middot; Dec 18, 2026',i.title=`Avengers: Doomsday is now in cinemas! Next chapter: Avengers: Secret Wars in ${c} days (Dec 17, 2027)`):c>1?(e.textContent="Avengers: Secret Wars",t.innerHTML=`Dec 17, 2027 &middot; <span id="days">${c} days left</span>`,i.title=`Avengers: Doomsday released Dec 18, 2026 \u2014 ${c} days until Avengers: Secret Wars`):c===1?(i.classList.add("is-live"),e.textContent="Avengers: Secret Wars",t.innerHTML='Dec 17, 2027 &middot; <span id="days">Tomorrow!</span>',i.title="Avengers: Secret Wars opens tomorrow (Dec 17, 2027)"):c>=-90?(i.classList.add("is-live"),e.textContent="Avengers: Secret Wars",t.innerHTML='<span id="days">In Cinemas Now</span> &middot; Dec 17, 2027',i.title="Avengers: Secret Wars is now in cinemas! Open Multiverse Saga dossier"):(e.textContent="The Convergence",t.innerHTML='<span id="days">Multiverse Saga Archive</span>',i.title="Open the complete Avengers: Doomsday & Multiverse Saga briefing")}yu();setInterval(yu,6e4);var Pr=Xe("#taxis"),js=Pr.querySelector(".track"),lu=Pr.querySelector(".thumb");[1990,2e3,2010,2020].forEach(i=>js.insertAdjacentHTML("beforeend",`<b style="bottom:${(i-Si)/(ei-Si)*100}%">${i}</b>`));function cs(i){X.year=Math.max(Si,Math.min(ei,Math.round(i))),lu.style.bottom=(X.year-Si)/(ei-Si)*100+"%",lu.dataset.y=X.year>=ei?"All":X.year,Pr.setAttribute("aria-valuenow",X.year),Pr.setAttribute("aria-valuetext",X.year>=ei?"All years":"Up to "+X.year),gt?.sync(),document.body.dataset.view==="timeline"&&In(),X.uid&&so()}var xu=i=>{let e=js.getBoundingClientRect();cs(Si+(1-(i.clientY-e.top)/e.height)*(ei-Si))};js.addEventListener("pointerdown",i=>{js.setPointerCapture(i.pointerId),xu(i)});js.addEventListener("pointermove",i=>{js.hasPointerCapture(i.pointerId)&&xu(i)});Pr.addEventListener("keydown",i=>{let e={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:5,PageDown:-5}[i.key];e?(cs(X.year+e),i.preventDefault()):i.key==="Home"?cs(Si):i.key==="End"&&cs(ei)});Xe("#kb-body")?.addEventListener("animationiteration",i=>{if(i.animationName!=="charCoinFlip")return;let e=i.target?.closest?.(".char-coin[data-actor-gallery]");if(!(!e||e.classList.contains("is-pinned")))try{let t=JSON.parse(e.dataset.actorGallery);if(!t||t.length<2)return;let n=(+(e.dataset.actorIdx||0)+1)%t.length;e.dataset.actorIdx=String(n);let s=e.querySelector(".char-coin-actor");s&&(s.src=t[n].s,s.alt=t[n].n)}catch{}});document.addEventListener("keydown",i=>{if(i.key!=="Escape")return;let e=Xe("#welcome-notice");if(!(e&&!e.hidden)){if(document.body.classList.contains("filters-open")){us(!1);return}if(document.body.classList.contains("mobile-detail-open")){ni(!1);return}if(X.branchExpanded){X.branchExpanded=!1,so(),gt?.resize();return}}});gt=iu({$:Xe,esc:D,reduced:n_,state:X,unis:ti,byId:qt,filmById:pn,R:Pn,CORE:ii,SHORT:Mn,uname:Ut,X0:Si,X1:ei,DOOM_X:s_,MCU:Ys,MCU_KEY:cu,connections:hs.connections,doomsdayConvergences:uu,convById:wi,select:(i,e)=>ln(i,e,!0,!0,null,!!e),selectConvergence:i=>ao(i,!0,!0,null,!0),openDoomsday:()=>ls("doomsday")});gt||(Xe("#stage").innerHTML=`<p style="padding:1.25rem;color:var(--muted)">The 3D Multiverse Tree requires WebGL. Explore all ${si.length} titles via Timeline, Knowledge Base, or the floating AI Assistant.</p>`,Xe('#side nav button[data-view="3d"]').hidden=!0);du=su({$:Xe,esc:D,D:hs,R:Pn,KB:Dt,films:si,filmById:pn,unis:ti,byId:qt,SHORT:Mn,uname:Ut,allConvs:Ar,convById:wi,posterUrl:no,actorPhotoUrl:qs,isWatched:Ei,readinessStats:io,ESSENTIAL_IDS:eo,fmtMins:Xl,select:ln,selectConvergence:ao,openKBSection:ls,setView:hi,toggleAiView:f_,toggleWatched:mu});(()=>{let i="convergence_notice_ack_v1",e=Xe("#welcome-notice");if(!e)return;let t=!1;try{t=localStorage.getItem(i)==="1"}catch{}if(t)return;e.hidden=!1;let n=()=>{e.hidden=!0;try{localStorage.setItem(i,"1")}catch{}};Xe("#notice-accept")?.addEventListener("click",n),Xe("#notice-close")?.addEventListener("click",n),e.addEventListener("click",s=>{s.target===e&&n()}),document.addEventListener("keydown",function s(r){r.key==="Escape"&&!e.hidden&&(n(),document.removeEventListener("keydown",s))})})();gu();Sn();cs(ei);In();gt?.resize();ln(null,null,!1,!1);hi(gt?"3d":"timeline",!1,!1);Rr();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
