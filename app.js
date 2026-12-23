(()=>{var zt=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Ip=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var yu,tn,rr,ny,vu=zt(()=>{yu=(i,e)=>Array.from({length:i},(t,n)=>e(n)).join(""),tn=(i,e,t,n)=>`<circle cx="${i}" cy="${e}" r="${t}" fill="${n}"/>`,rr=(i,e,t,n="#ffe298")=>`<path transform="translate(${i} ${e}) scale(${t/10})" fill="${n}" d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10"/>`,ny=['<rect x="13" y="32" width="114" height="76" rx="6" fill="#ffe3af"/><path d="M15 35L70 81L125 35M15 106L58 69M125 106L83 69" fill="none" stroke="#cf8751"/>'+tn(70,74,15,"#b53730")+rr(70,74,10),'<path d="M36 69C28 10 90 -3 108 45C140 129 45 145 36 69" fill="#ecb060"/><path d="M36 82L14 54M112 78L129 52M55 114L45 129H37M89 113L99 129H108M64 77Q74 96 85 76" fill="none"/>'+tn(56,57,4,"#341f22")+tn(88,57,4,"#341f22"),tn(70,107,13,"#e88732")+tn(70,24,14,"#ffd679")+'<path fill="#ffd068" d="M23 102Q35 91 36 60C37 18 102 18 104 60Q105 91 117 102Z"/><path d="M30 91H110" stroke="#bf592b"/>'+rr(60,59,13,"#fff6cf"),tn(66,70,49,"#bb4245")+'<path d="M36 33Q94 57 82 115M46 27Q105 51 92 110M22 87Q33 61 57 50M28 99Q38 76 67 63M72 32Q106 87 121 117L136 122" fill="none" stroke="#ffb185"/>','<path d="M10 38H130V60Q111 70 130 80V102H10V80Q29 70 10 60Z" fill="#ffcc78"/><path d="M95 40V100" stroke-dasharray="5 6"/>'+rr(57,70,24,"#bd4433"),'<path fill="none" stroke="#ffefd0" stroke-width="10" d="M100 54Q146 46 115 88L98 94"/><path d="M20 46H106V94Q103 118 63 118Q23 118 20 94Z" fill="#b93737"/><ellipse cx="63" cy="46" rx="43" ry="10" fill="#5a2c26" stroke="#fff2db"/><path d="M46 29Q33 19 46 7M77 30Q66 16 79 7" fill="none" stroke="#ffeed6"/>'+rr(64,82,15),'<rect x="12" y="42" width="116" height="72" rx="10" fill="#2c504f"/><path d="M48 42L55 24H89L97 42" fill="#f9d596"/>'+tn(70,78,30,"#ffe6ae")+tn(70,78,22,"#17293b")+tn(63,69,6,"#fff5da")+tn(113,55,5,"#ec4438"),'<path d="M70 117Q35 117 25 76Q57 81 70 110Q83 69 115 69Q114 108 70 117M70 117V60" fill="#70ac6a" stroke="#428059"/><path d="M70 77Q32 75 36 15L56 31L70 8L84 31L104 15Q110 75 70 77" fill="#ff7365"/>','<rect x="25" y="36" width="90" height="84" rx="16" fill="#268177"/><rect x="20" y="29" width="100" height="20" rx="6" fill="#e25944"/>'+tn(70,22,9,"#ffc16d")+tn(70,81,27,"#dd9046")+yu(6,i=>tn(70+16*Math.sin(i*1.5),81+14*Math.cos(i*1.5),3,"#60343a")),'<path fill="#e35a39" d="M24 78H116V118H24Z"/><path d="M20 78H120M23 108H117" stroke="#ffdc7a" stroke-width="6"/><path d="M56 55V21L99 12V48" fill="none" stroke="#ffcc79" stroke-width="7"/>'+tn(47,56,11,"#fbd67a")+tn(90,49,11,"#fbd67a"),'<path d="M51 34Q70 -12 89 34M42 40H98V110H42Z" fill="#ffb646"/><path d="M25 44L47 22H93L115 44ZM24 120L37 103H103L116 120Z" fill="#36605b"/>'+rr(70,73,27,"#fff8c2"),'<rect x="46" y="24" width="48" height="24" rx="5" fill="none" stroke="#ffe1a3" stroke-width="8"/><rect x="10" y="40" width="120" height="76" rx="10" fill="#c16737"/><path d="M34 42V115M105 42V115" stroke="#713028" stroke-width="9"/>'+rr(72,72,22),'<path d="M20 54H120V120H20Z" fill="#c8323a"/><path d="M70 47C-24 -9 54 -11 70 47C85 -11 164 -9 70 47" fill="none" stroke="#ffda75" stroke-width="10"/><rect x="12" y="39" width="116" height="24" fill="#ff6550"/><path d="M70 39V120" stroke="#ffd46c" stroke-width="17"/>']});function Su(i){return{n:i,count:i===4?1:i===12?2:0,slots:i===4?[1,1,0,1,1]:i===8?[0,1,2,0]:i===12?[0,0,1,0,1,0,0]:[],deck:Mu([2,3,10,2,3,10]),mail:Mu([0,1,2,1,0]),up:[],a:0,zone:.38,hot:1,done:!1,hint:"",lit:-1}}var Mu,bu=zt(()=>{vu();Mu=i=>{for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i}});function Tu(i){let e=document.createElement("canvas");e.width=680,e.height=200;let t=e.getContext("2d");return t.fillStyle=["#123537","#7b2831","#173251"][i%3],t.strokeStyle="#efb668",t.lineWidth=10,t.beginPath(),t.roundRect(7,7,666,186,32),t.fill(),t.stroke(),t.fillStyle="#ffdf94",t.textBaseline="middle",t.textAlign="center",t.font="bold 106px Georgia",t.fillText(ua(i),135,107),t.fillRect(215,45,3,110),t.fillStyle="#fff3cf",t.font='bold 72px "Microsoft JhengHei",sans-serif',t.fillText(Li[i][0],407,105,344),e}function wu(i,e){let t=null;function n(){Pi||(Pi=document.createElement("iframe"),Pi.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:0;z-index:99999;background:#102638;pointer-events:auto;display:none",Pi.src="cabins.html?room=1&warm=1",document.body.append(Pi))}function r(a){t===Pi?(t.style.display="none",t.contentWindow.sleepRoom?.()):t?.remove(),t=null,i(),window.focus(),Number.isInteger(a)&&Li[a]&&e(a)}window.addEventListener("message",a=>{t&&a.source===t.contentWindow&&a.origin===location.origin&&Number.isInteger(a.data?.leave)&&r(a.data.leave)});function s(a){t||(i(),Number.isInteger(a)?(n(),t=Pi,t.title=Li[a][0],t.dataset.number=String(a+1),t.style.display="block",t.contentWindow.enterRoom?.(a),t.focus()):(t=document.createElement("dialog"),t.className="houses",t.style.cssText="position:fixed;inset:0;margin:auto;width:min(92vw,440px);max-height:92dvh;overflow:auto;pointer-events:auto;padding:22px;border-radius:18px;background:#122537fa;color:#ffedcb;border:1px solid #edae64;text-align:center;touch-action:pan-y",t.innerHTML='<h2 style="font:22px serif;margin:0 0 10px">\u516B\u9593\u56DE\u61B6\u5C0F\u5C4B</h2><p style="font-size:14px">\u9078\u4E00\u9593\u8D70\u5230\u9580\u524D\uFF0C\u518D\u9EDE\u9580\u9032\u53BB\u3002</p>',[...Li,["\u56DE\u5230\u96EA\u591C"]].forEach(([c],l)=>{let h=document.createElement("button");h.style.cssText="display:inline-block;position:static;width:47%;margin:5px 1%;border:1px solid #ffdb8a55;border-radius:12px;background:#ffffff0d;color:inherit;padding:14px 0;font:15px serif;pointer-events:auto;touch-action:pan-y",h.textContent=(l<8?ua(l)+" ":"")+c,h.onclick=()=>r(l),t.append(h)}),document.body.append(t),t.oncancel=c=>{c.preventDefault(),r()},t.showModal()))}return{open:s,warm:n,prepare:a=>Pi?.contentWindow.prepareRoom?.(a),get active(){return!!t}}}var ua,Li,Pi,Eu=zt(()=>{ua=i=>String(i+1).padStart(2,"0"),Li=[["\u99AC\u9234\u85AF\u756B\u5BA4"],["\u8056\u8A95\u6A39\u5DE5\u574A"],["\u9650\u52D5\u5496\u5561\u9928"],["\u9B3C\u81C9\u8036\u8A95\u57CE"],["\u5C0F\u96EA\u9577\u6905"],["\u51AC\u65E5\u82B1\u5E02"],["\u7D81\u82B1\u96FB\u5F71\u9662"],["\u672A\u4F86\u76F8\u9928"]];Pi=null});function _i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Up(i,e){return(i%e+e)%e}function bc(i,e,t){return(1-t)*i+t*e}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function bh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){let i=fs("canvas");return i.style.display="block",i}function ds(i){i in Cu||(Cu[i]=!0,console.warn(i))}function Xf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Pp(){let i={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ct&&(r.r=yi(r.r),r.g=yi(r.g),r.b=yi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(r.r=as(r.r),r.g=as(r.g),r.b=as(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Kn?fo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fr]:{primaries:e,whitePoint:n,transfer:fo,toXYZ:Ru,fromXYZ:Iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Ru,fromXYZ:Iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Cc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){or.fromArray(i,s);let a=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),c=e.dot(or),l=t.dot(or),h=n.dot(or);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Xp(i,e,t,n,r,s,o,a){let c;if(e.side===kt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===vi,a),c===null)return null;Ea.copy(a),Ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ea);return l<t.near||l>t.far?null:{distance:l,point:Ea.clone(),object:i}}function Aa(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Sa),i.getVertexPosition(c,ba),i.getVertexPosition(l,Ta);let h=Xp(i,e,t,n,Sa,ba,Ta,Vu);if(h){let u=new F;xi.getBarycoord(Vu,Sa,ba,Ta,u),r&&(h.uv=xi.getInterpolatedAttribute(r,a,c,l,u,new Se)),s&&(h.uv1=xi.getInterpolatedAttribute(s,a,c,l,u,new Se)),o&&(h.normal=xi.getInterpolatedAttribute(o,a,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};xi.getNormal(Sa,ba,Ta,d.normal),h.face=d,h.barycoord=u}return h}function wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=wr(i[t]);for(let r in n)e[r]=n[r]}return e}function qp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}function Ia(i,e,t,n,r,s){rs.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(ro.x=s*rs.x-r*rs.y,ro.y=r*rs.x+s*rs.y):ro.copy(rs),i.copy(e),i.x+=ro.x,i.y+=ro.y,i.applyMatrix4(Zf)}function $u(i,e,t,n,r,s,o){let a=eh.distanceSqToPoint(i);if(a<t){let c=new F;eh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function wh(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}function Ju(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function em(i,e){let t=1-i;return t*t*e}function tm(i,e){return 2*(1-i)*i*e}function nm(i,e){return i*i*e}function co(i,e,t,n){return em(i,e)+tm(i,t)+nm(i,n)}function im(i,e){let t=1-i;return t*t*t*e}function rm(i,e){let t=1-i;return 3*t*t*i*e}function sm(i,e){return 3*(1-i)*i*i*e}function om(i,e){return i*i*i*e}function ho(i,e,t,n,r){return im(i,e)+rm(i,t)+sm(i,n)+om(i,r)}function am(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=$f(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=fm(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<r;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ro(s,o,t,a,c,l,0),o}function $f(i,e,t,n,r){let s;if(r===bm(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Ku(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Ku(o/n|0,i[o],i[o+1],s);return s&&bs(s,s.next)&&(Uo(s),s=s.next),s}function gr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(bs(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ro(i,e,t,n,r,s,o){if(!i)return;!o&&s&&xm(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?cm(i,n,r,s):lm(i)){e.push(c.i,i.i,l.i),Uo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=hm(gr(i),e),Ro(i,e,t,n,r,s,2)):o===2&&um(i,e,t,n,r,s):Ro(gr(i),e,t,n,r,s,1);break}}}function lm(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(r,s,o),u=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&lo(r,a,s,c,o,l,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cm(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Rt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),x=Math.max(a,c,l),m=Math.max(h,u,d),p=nh(f,g,e,t,n),T=nh(x,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=T;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&lo(a,h,c,u,l,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&lo(a,h,c,u,l,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&lo(a,h,c,u,l,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=T;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&lo(a,h,c,u,l,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function hm(i,e){let t=i;do{let n=t.prev,r=t.next.next;!bs(n,r)&&Kf(n,t,t.next,r)&&Io(n,r)&&Io(r,n)&&(e.push(n.i,t.i,r.i),Uo(t),Uo(t.next),t=i=r),t=t.next}while(t!==i);return gr(t)}function um(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vm(o,a)){let c=Qf(o,a);o=gr(o,o.next),c=gr(c,c.next),Ro(o,e,t,n,r,s,0),Ro(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function fm(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=$f(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(ym(l))}r.sort(dm);for(let s=0;s<r.length;s++)t=pm(r[s],t);return t}function dm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function pm(i,e){let t=mm(i,e);if(!t)return e;let n=Qf(t,i);return gr(n,n.next),gr(t,t.next)}function mm(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(bs(i,t))return t;do{if(bs(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Jf(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Io(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&gm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function gm(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function xm(i,e,t,n){let r=i;do r.z===0&&(r.z=nh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,_m(r)}function _m(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function nh(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ym(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Jf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function lo(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Jf(i,e,t,n,r,s,o,a)}function vm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Mm(i,e)&&(Io(i,e)&&Io(e,i)&&Sm(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||bs(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function bs(i,e){return i.x===e.x&&i.y===e.y}function Kf(i,e,t,n){let r=Ba(Rt(i,e,t)),s=Ba(Rt(i,e,n)),o=Ba(Rt(t,n,i)),a=Ba(Rt(t,n,e));return!!(r!==s&&o!==a||r===0&&Fa(i,t,e)||s===0&&Fa(i,n,e)||o===0&&Fa(t,i,n)||a===0&&Fa(t,e,n))}function Fa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ba(i){return i>0?1:i<0?-1:0}function Mm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Kf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Io(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function Sm(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qf(i,e){let t=ih(i.i,i.x,i.y),n=ih(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ku(i,e,t,n){let r=ih(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bm(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}function Qu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ju(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Tm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}function Oa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rf(i,e){return i.distance-e.distance}function lh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)lh(s[o],e,t,!0)}}function Ch(i,e,t,n){let r=Dm(n);switch(t){case _h:return i*e;case Rl:return i*e/r.components*r.byteLength;case Il:return i*e/r.components*r.byteLength;case vh:return i*e*2/r.components*r.byteLength;case Ul:return i*e*2/r.components*r.byteLength;case yh:return i*e*3/r.components*r.byteLength;case On:return i*e*4/r.components*r.byteLength;case Pl:return i*e*4/r.components*r.byteLength;case zo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Fl:return Math.max(i,16)*Math.max(e,8)/4;case Ll:case Nl:return Math.max(i,8)*Math.max(e,8)/2;case Bl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ec:case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ic:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sc:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dm(i){switch(i){case $n:case ph:return{byteLength:1,components:1};case As:case mh:case Cs:return{byteLength:2,components:1};case Al:case Cl:return{byteLength:2,components:4};case Yi:case El:case Jn:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var sf,ch,of,hh,af,oi,vi,kt,Jt,Ei,hr,Ai,uh,fh,pl,Vi,lf,cf,hf,uf,ff,Es,df,pf,Va,cs,mf,gf,xf,_f,yf,vf,Mf,Sf,bf,ml,gl,xl,ur,_l,yl,vl,Ml,Sl,Tf,wf,Ci,Ef,Af,Cf,Rf,If,Uf,Pf,dh,br,Tr,bl,Tl,Bo,hs,ki,Ga,dn,Lf,Oo,Yn,wl,qi,$n,ph,mh,As,El,Yi,Jn,Cs,Al,Cl,Rs,gh,xh,_h,yh,On,us,Is,Rl,Il,vh,Ul,Pl,zo,ko,Vo,Go,Ll,Dl,Nl,Fl,Bl,Ol,zl,kl,Vl,Gl,Hl,Wl,Xl,ql,Yl,Zl,$l,Jl,Kl,Ql,jl,ec,tc,nc,ic,rc,sc,oc,uo,Ha,za,Jc,Kc,Qc,Df,Nf,Ho,Ff,Kn,Bt,fr,fo,ct,cr,jc,Bf,Of,zf,Mh,kf,Vf,Gf,Hf,Wa,Sh,qn,po,Mi,nn,Sc,Xa,Se,Zn,F,Tc,Au,Xe,wc,Cu,Ru,Iu,it,Hr,qa,Lp,ps,Dp,Ac,on,It,Ya,ii,mo,Za,ri,fi,Hn,fa,Wr,Xr,qr,Di,Ni,sr,js,da,pa,or,Np,eo,Rc,Si,di,Ic,ma,Fi,Uc,ga,Pc,ms,ft,Yr,Wn,Fp,Bp,Bi,xa,Mn,Uu,Pu,pn,gs,Op,Lu,Zr,pi,_a,to,zp,kp,Du,Nu,Fu,Bu,Vp,$r,Lc,Dt,Xn,mi,Dc,gi,Jr,Kr,Ou,Nc,Fc,Bc,Oc,zc,kc,xi,qf,Oi,ya,Ve,rn,Gp,Dn,bt,Ft,va,Hp,Kt,go,xo,et,Wp,Pn,Gc,Qr,Sn,no,$t,pt,zu,ar,Ma,ku,Sa,ba,Ta,Hc,wa,Vu,Ea,ot,Nn,Yf,Yp,Zp,Qt,_o,zi,Gu,Hu,sn,jr,es,$a,yo,Ja,Lt,$p,xs,dr,bi,hn,mn,si,ts,io,ns,is,rs,ro,Zf,Ca,so,Ra,Wu,Wc,Xu,Ti,Ka,_s,ss,qu,Ua,Yu,Jp,oo,ao,pr,Xc,Kp,Qp,Ln,lr,jp,Pa,ys,mr,Zu,eh,La,Da,wi,bn,vo,Mo,gn,So,Qa,Tn,vs,ja,Na,qc,Yc,Zc,wn,bo,el,To,Ms,wo,Eo,Ao,th,tl,Co,Ss,rh,ls,xr,Fn,Po,an,Lo,Bn,Gi,Do,nl,il,Ts,_r,rl,sl,ol,En,Hi,al,ll,cl,No,Wi,hl,ka,ul,jf,ws,os,fl,yr,Fo,vr,$c,ef,tf,sh,Mr,oh,Xi,dl,Eh,Em,Ah,Am,Cm,Rm,Im,Um,Pm,Lm,ah,St,hy,nf,Sr,Rh=zt(()=>{sf=0,ch=1,of=2,hh=1,af=2,oi=3,vi=0,kt=1,Jt=2,Ei=0,hr=1,Ai=2,uh=3,fh=4,pl=5,Vi=100,lf=101,cf=102,hf=103,uf=104,ff=200,Es=201,df=202,pf=203,Va=204,cs=205,mf=206,gf=207,xf=208,_f=209,yf=210,vf=211,Mf=212,Sf=213,bf=214,ml=0,gl=1,xl=2,ur=3,_l=4,yl=5,vl=6,Ml=7,Sl=0,Tf=1,wf=2,Ci=0,Ef=1,Af=2,Cf=3,Rf=4,If=5,Uf=6,Pf=7,dh=300,br=301,Tr=302,bl=303,Tl=304,Bo=306,hs=1e3,ki=1001,Ga=1002,dn=1003,Lf=1004,Oo=1005,Yn=1006,wl=1007,qi=1008,$n=1009,ph=1010,mh=1011,As=1012,El=1013,Yi=1014,Jn=1015,Cs=1016,Al=1017,Cl=1018,Rs=1020,gh=35902,xh=35899,_h=1021,yh=1022,On=1023,us=1026,Is=1027,Rl=1028,Il=1029,vh=1030,Ul=1031,Pl=1033,zo=33776,ko=33777,Vo=33778,Go=33779,Ll=35840,Dl=35841,Nl=35842,Fl=35843,Bl=36196,Ol=37492,zl=37496,kl=37808,Vl=37809,Gl=37810,Hl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,$l=37817,Jl=37818,Kl=37819,Ql=37820,jl=37821,ec=36492,tc=36494,nc=36495,ic=36283,rc=36284,sc=36285,oc=36286,uo=2300,Ha=2301,za=2302,Jc=2400,Kc=2401,Qc=2402,Df=3200,Nf=3201,Ho=0,Ff=1,Kn="",Bt="srgb",fr="srgb-linear",fo="linear",ct="srgb",cr=7680,jc=519,Bf=512,Of=513,zf=514,Mh=515,kf=516,Vf=517,Gf=518,Hf=519,Wa=35044,Sh="300 es",qn=2e3,po=2001,Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sc=Math.PI/180,Xa=180/Math.PI;Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,T=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),A=Math.atan2(E,p*T);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let _=a*T;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),d=c(n/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Au.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new F,Au=new Zn,Xe=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=r[0],m=r[3],p=r[6],T=r[1],v=r[4],_=r[7],E=r[2],A=r[5],P=r[8];return s[0]=o*x+a*T+c*E,s[3]=o*m+a*v+c*A,s[6]=o*p+a*_+c*P,s[1]=l*x+h*T+u*E,s[4]=l*m+h*v+u*A,s[7]=l*p+h*_+u*P,s[2]=d*x+f*T+g*E,s[5]=d*m+f*v+g*A,s[8]=d*p+f*_+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=t*u+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*l-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=d*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wc.makeScale(e,t)),this}rotate(e){return this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wc=new Xe;Cu={};Ru=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it=Pp();qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hr===void 0&&(Hr=fs("canvas")),Hr.width=e.width,Hr.height=e.height;let r=Hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=yi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lp=0,ps=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ec(r[o].image)):s.push(Ec(r[o]))}else s=Ec(r);n.url=s}return t||(e.images[this.uuid]=n),n}};Dp=0,Ac=new F,on=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ki,r=ki,s=Yn,o=qi,a=On,c=$n,l=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=_i(),this.name="",this.source=new ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hs:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case Ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hs:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case Ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=dh;on.DEFAULT_ANISOTROPY=1;It=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(f+1)/2,E=(p+1)/2,A=(h+d)/4,P=(u+x)/4,U=(g+m)/4;return v>_&&v>E?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=A/n,s=P/n):_>E?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=A/r,s=U/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=P/s,r=U/s),this.set(n,r,s,t),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new on(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ps(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mo=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Za=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ri=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(s,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),da.subVectors(this.max,js),Wr.subVectors(e.a,js),Xr.subVectors(e.b,js),qr.subVectors(e.c,js),Di.subVectors(Xr,Wr),Ni.subVectors(qr,Xr),sr.subVectors(Wr,qr);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-sr.z,sr.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,sr.z,0,-sr.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-sr.y,sr.x,0];return!Cc(t,Wr,Xr,qr,da)||(t=[1,0,0,0,1,0,0,0,1],!Cc(t,Wr,Xr,qr,da))?!1:(pa.crossVectors(Di,Ni),t=[pa.x,pa.y,pa.z],Cc(t,Wr,Xr,qr,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new F,new F,new F,new F,new F,new F,new F,new F],Hn=new F,fa=new ri,Wr=new F,Xr=new F,qr=new F,Di=new F,Ni=new F,sr=new F,js=new F,da=new F,pa=new F,or=new F;Np=new ri,eo=new F,Rc=new F,Si=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Np.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(eo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(Rc)),this.expandByPoint(eo.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},di=new F,Ic=new F,ma=new F,Fi=new F,Uc=new F,ga=new F,Pc=new F,ms=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ic.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(Ic);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ma),a=Fi.dot(this.direction),c=-Fi.dot(ma),l=Fi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ic).addScaledVector(ma,d),f}intersectSphere(e,t){di.subVectors(e.center,this.origin);let n=di.dot(this.direction),r=di.dot(di)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,r,s){Uc.subVectors(t,e),ga.subVectors(n,e),Pc.crossVectors(Uc,ga);let o=this.direction.dot(Pc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,e);let c=a*this.direction.dot(ga.crossVectors(Fi,ga));if(c<0)return null;let l=a*this.direction.dot(Uc.cross(Fi));if(l<0||c+l>o)return null;let h=-a*Fi.dot(Pc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,r,s,o,a,c,l,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,u,d,f,g,x,m)}set(e,t,n,r,s,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Yr.setFromMatrixColumn(e,0).length(),s=1/Yr.setFromMatrixColumn(e,1).length(),o=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fp,e,Bp)}lookAt(e,t,n){let r=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Bi.crossVectors(n,Mn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Bi.crossVectors(n,Mn)),Bi.normalize(),xa.crossVectors(Mn,Bi),r[0]=Bi.x,r[4]=xa.x,r[8]=Mn.x,r[1]=Bi.y,r[5]=xa.y,r[9]=Mn.y,r[2]=Bi.z,r[6]=xa.z,r[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],T=n[3],v=n[7],_=n[11],E=n[15],A=r[0],P=r[4],U=r[8],M=r[12],S=r[1],D=r[5],k=r[9],Y=r[13],ne=r[2],O=r[6],V=r[10],Z=r[14],L=r[3],j=r[7],q=r[11],ce=r[15];return s[0]=o*A+a*S+c*ne+l*L,s[4]=o*P+a*D+c*O+l*j,s[8]=o*U+a*k+c*V+l*q,s[12]=o*M+a*Y+c*Z+l*ce,s[1]=h*A+u*S+d*ne+f*L,s[5]=h*P+u*D+d*O+f*j,s[9]=h*U+u*k+d*V+f*q,s[13]=h*M+u*Y+d*Z+f*ce,s[2]=g*A+x*S+m*ne+p*L,s[6]=g*P+x*D+m*O+p*j,s[10]=g*U+x*k+m*V+p*q,s[14]=g*M+x*Y+m*Z+p*ce,s[3]=T*A+v*S+_*ne+E*L,s[7]=T*P+v*D+_*O+E*j,s[11]=T*U+v*k+_*V+E*q,s[15]=T*M+v*Y+_*Z+E*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*a*d+n*l*d+r*a*f-n*c*f)+x*(+t*c*f-t*l*d+s*o*d-r*o*f+r*l*h-s*c*h)+m*(+t*l*u-t*a*f-s*o*u+n*o*f+s*a*h-n*l*h)+p*(-r*a*h-t*c*u+t*a*d+r*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],T=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,v=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,_=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,E=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,A=t*T+n*v+r*_+s*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=T*P,e[1]=(x*d*s-u*m*s-x*r*f+n*m*f+u*r*p-n*d*p)*P,e[2]=(a*m*s-x*c*s+x*r*l-n*m*l-a*r*p+n*c*p)*P,e[3]=(u*c*s-a*d*s-u*r*l+n*d*l+a*r*f-n*c*f)*P,e[4]=v*P,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*P,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*P,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*f+t*c*f)*P,e[8]=_*P,e[9]=(g*u*s-h*x*s-g*n*f+t*x*f+h*n*p-t*u*p)*P,e[10]=(o*x*s-g*a*s+g*n*l-t*x*l-o*n*p+t*a*p)*P,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*f-t*a*f)*P,e[12]=E*P,e[13]=(h*x*r-g*u*r+g*n*d-t*x*d-h*n*m+t*u*m)*P,e[14]=(g*a*r-o*x*r-g*n*c+t*x*c+o*n*m-t*a*m)*P,e[15]=(o*u*r-h*a*r+h*n*c-t*u*c-o*n*d+t*a*d)*P,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,T=c*l,v=c*h,_=c*u,E=n.x,A=n.y,P=n.z;return r[0]=(1-(x+p))*E,r[1]=(f+_)*E,r[2]=(g-v)*E,r[3]=0,r[4]=(f-_)*A,r[5]=(1-(d+p))*A,r[6]=(m+T)*A,r[7]=0,r[8]=(g+v)*P,r[9]=(m-T)*P,r[10]=(1-(d+x))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Yr.set(r[0],r[1],r[2]).length(),o=Yr.set(r[4],r[5],r[6]).length(),a=Yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Wn.copy(this);let l=1/s,h=1/o,u=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=qn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===qn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===po)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=qn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===qn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===po)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yr=new F,Wn=new ft,Fp=new F(0,0,0),Bp=new F(1,1,1),Bi=new F,xa=new F,Mn=new F,Uu=new ft,Pu=new Zn,pn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Op=0,Lu=new F,Zr=new Zn,pi=new ft,_a=new F,to=new F,zp=new F,kp=new Zn,Du=new F(1,0,0),Nu=new F(0,1,0),Fu=new F(0,0,1),Bu={type:"added"},Vp={type:"removed"},$r={type:"childadded",child:null},Lc={type:"childremoved",child:null},Dt=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new pn,n=new Zn,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Xe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(Du,e)}rotateY(e){return this.rotateOnAxis(Nu,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return Lu.copy(e).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Du,e)}translateY(e){return this.translateOnAxis(Nu,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_a.copy(e):_a.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(to,_a,this.up):pi.lookAt(_a,to,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),Zr.setFromRotationMatrix(pi),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bu),$r.child=e,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vp),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bu),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,kp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Dt.DEFAULT_UP=new F(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Xn=new F,mi=new F,Dc=new F,gi=new F,Jr=new F,Kr=new F,Ou=new F,Nc=new F,Fc=new F,Bc=new F,Oc=new It,zc=new It,kc=new It,xi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Xn.subVectors(e,t),r.cross(Xn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Xn.subVectors(r,t),mi.subVectors(n,t),Dc.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(mi),c=Xn.dot(Dc),l=mi.dot(mi),h=mi.dot(Dc),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Oc.setScalar(0),zc.setScalar(0),kc.setScalar(0),Oc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,n),kc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Oc,s.x),o.addScaledVector(zc,s.y),o.addScaledVector(kc,s.z),o}static isFrontFacing(e,t,n,r){return Xn.subVectors(n,t),mi.subVectors(e,t),Xn.cross(mi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Jr.subVectors(r,n),Kr.subVectors(s,n),Nc.subVectors(e,n);let c=Jr.dot(Nc),l=Kr.dot(Nc);if(c<=0&&l<=0)return t.copy(n);Fc.subVectors(e,r);let h=Jr.dot(Fc),u=Kr.dot(Fc);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Jr,o);Bc.subVectors(e,s);let f=Jr.dot(Bc),g=Kr.dot(Bc);if(g>=0&&f<=g)return t.copy(s);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Kr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ou.subVectors(s,r),a=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(Ou,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Jr,o).addScaledVector(Kr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},ya={h:0,s:0,l:0};Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=Up(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Vc(o,s,e+1/3),this.g=Vc(o,s,e),this.b=Vc(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=qf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return it.workingToColorSpace(rn.copy(this),e),Math.round(je(rn.r*255,0,255))*65536+Math.round(je(rn.g*255,0,255))*256+Math.round(je(rn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(rn.copy(this),t);let n=rn.r,r=rn.g,s=rn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Bt){it.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,r=rn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(ya);let n=bc(Oi.h,ya.h,t),r=bc(Oi.s,ya.s,t),s=bc(Oi.l,ya.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ve;Ve.NAMES=qf;Gp=0,Dn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=hr,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=cs,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==cs&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bt=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ft=new F,va=new Se,Hp=0,Kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wa,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wa&&(e.usage=this.usage),e}},go=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xo=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},et=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wp=0,Pn=new ft,Gc=new Dt,Qr=new F,Sn=new ri,no=new ri,$t=new F,pt=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bh(e)?xo:go)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return Gc.lookAt(e),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];no.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Sn.min,no.min),Sn.expandByPoint($t),$t.addVectors(Sn.max,no.max),Sn.expandByPoint($t)):(Sn.expandByPoint(no.min),Sn.expandByPoint(no.max))}Sn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)$t.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared($t));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$t.fromBufferAttribute(a,l),c&&(Qr.fromBufferAttribute(e,l),$t.add(Qr)),r=Math.max(r,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new F,c[U]=new F;let l=new F,h=new F,u=new F,d=new Se,f=new Se,g=new Se,x=new F,m=new F;function p(U,M,S){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,U),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),a[U].add(x),a[M].add(x),a[S].add(x),c[U].add(m),c[M].add(m),c[S].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let U=0,M=T.length;U<M;++U){let S=T[U],D=S.start,k=S.count;for(let Y=D,ne=D+k;Y<ne;Y+=3)p(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let v=new F,_=new F,E=new F,A=new F;function P(U){E.fromBufferAttribute(r,U),A.copy(E);let M=a[U];v.copy(M),v.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(A,M);let D=_.dot(c[U])<0?-1:1;o.setXYZW(U,v.x,v.y,v.z,D)}for(let U=0,M=T.length;U<M;++U){let S=T[U],D=S.start,k=S.count;for(let Y=D,ne=D+k;Y<ne;Y+=3)P(e.getX(Y+0)),P(e.getX(Y+1)),P(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zu=new ft,ar=new ms,Ma=new Si,ku=new F,Sa=new F,ba=new F,Ta=new F,Hc=new F,wa=new F,Vu=new F,Ea=new F,ot=class extends Dt{constructor(e=new pt,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){wa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Hc.fromBufferAttribute(u,e),o?wa.addScaledVector(Hc,h):wa.addScaledVector(Hc.sub(t),h))}t.add(wa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),ar.copy(e.ray).recast(e.near),!(Ma.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Ma,ku)===null||ar.origin.distanceToSquared(ku)>(e.far-e.near)**2))&&(zu.copy(s).invert(),ar.copy(e.ray).applyMatrix4(zu),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=T,E=v;_<E;_+=3){let A=a.getX(_),P=a.getX(_+1),U=a.getX(_+2);r=Aa(this,p,e,n,l,h,u,A,P,U),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let T=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);r=Aa(this,o,e,n,l,h,u,T,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=T,E=v;_<E;_+=3){let A=_,P=_+1,U=_+2;r=Aa(this,p,e,n,l,h,u,A,P,U),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let T=m,v=m+1,_=m+2;r=Aa(this,o,e,n,l,h,u,T,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};Nn=class i extends pt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function g(x,m,p,T,v,_,E,A,P,U,M){let S=_/P,D=E/U,k=_/2,Y=E/2,ne=A/2,O=P+1,V=U+1,Z=0,L=0,j=new F;for(let q=0;q<V;q++){let ce=q*D-Y;for(let Ae=0;Ae<O;Ae++){let Re=Ae*S-k;j[x]=Re*T,j[m]=ce*v,j[p]=ne,l.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=A>0?1:-1,h.push(j.x,j.y,j.z),u.push(Ae/P),u.push(1-q/U),Z+=1}}for(let q=0;q<U;q++)for(let ce=0;ce<P;ce++){let Ae=d+ce+O*q,Re=d+ce+O*(q+1),Ie=d+(ce+1)+O*(q+1),Le=d+(ce+1)+O*q;c.push(Ae,Re,Le),c.push(Re,Ie,Le),L+=6}a.addGroup(f,L,M),f+=L,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Yf={clone:wr,merge:ln},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_o=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new F,Gu=new Se,Hu=new Se,sn=class extends _o{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Gu,Hu),t.subVectors(Hu,Gu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jr=-90,es=1,$a=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sn(jr,es,e,t);r.layers=this.layers,this.add(r);let s=new sn(jr,es,e,t);s.layers=this.layers,this.add(s);let o=new sn(jr,es,e,t);o.layers=this.layers,this.add(o);let a=new sn(jr,es,e,t);a.layers=this.layers,this.add(a);let c=new sn(jr,es,e,t);c.layers=this.layers,this.add(c);let l=new sn(jr,es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},yo=class extends on{constructor(e=[],t=br,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ja=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Nn(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Ei});s.uniforms.tEquirect.value=t;let o=new ot(r,s),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=Yn),new $a(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Lt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($p)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dr=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wa,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new F,mn=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},si=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},io=new F,ns=new F,is=new F,rs=new Se,ro=new Se,Zf=new ft,Ca=new F,so=new F,Ra=new F,Wu=new Se,Wc=new Se,Xu=new Se,Ti=class extends Dt{constructor(e=new si){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bi(t,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new mn(n,3,0,!1)),ts.setAttribute("uv",new mn(n,2,3,!1))}this.geometry=ts,this.material=e,this.center=new Se(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),Zf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Ia(Ca.set(-.5,-.5,0),is,o,ns,r,s),Ia(so.set(.5,-.5,0),is,o,ns,r,s),Ia(Ra.set(.5,.5,0),is,o,ns,r,s),Wu.set(0,0),Wc.set(1,0),Xu.set(1,1);let a=e.ray.intersectTriangle(Ca,so,Ra,!1,io);if(a===null&&(Ia(so.set(-.5,.5,0),is,o,ns,r,s),Wc.set(0,1),a=e.ray.intersectTriangle(Ca,Ra,so,!1,io),a===null))return;let c=e.ray.origin.distanceTo(io);c<e.near||c>e.far||t.push({distance:c,point:io.clone(),uv:xi.getInterpolation(io,Ca,so,Ra,Wu,Wc,Xu,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Ka=class extends on{constructor(e=null,t=1,n=1,r,s,o,a,c,l=dn,h=dn,u,d){super(null,o,a,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_s=class extends Kt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new ft,qu=new ft,Ua=[],Yu=new ri,Jp=new ft,oo=new ot,ao=new Si,pr=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Jp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Yu.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(Yu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),ao.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),e.ray.intersectsSphere(ao)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ss),qu.multiplyMatrices(n,ss),oo.matrixWorld=qu,oo.raycast(e,Ua);for(let o=0,a=Ua.length;o<a;o++){let c=Ua[o];c.instanceId=s,c.object=this,t.push(c)}Ua.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(r*this.count),r,this.count,Rl,Jn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xc=new F,Kp=new F,Qp=new Xe,Ln=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Xc.subVectors(n,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qp.getNormalMatrix(e),r=this.coplanarPoint(Xc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},lr=new Si,jp=new Se(.5,.5),Pa=new F,ys=class{constructor(e=new Ln,t=new Ln,n=new Ln,r=new Ln,s=new Ln,o=new Ln){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],T=s[12],v=s[13],_=s[14],E=s[15];if(r[0].setComponents(l-o,f-h,p-g,E-T).normalize(),r[1].setComponents(l+o,f+h,p+g,E+T).normalize(),r[2].setComponents(l+a,f+u,p+x,E+v).normalize(),r[3].setComponents(l-a,f-u,p-x,E-v).normalize(),n)r[4].setComponents(c,d,m,_).normalize(),r[5].setComponents(l-c,f-d,p-m,E-_).normalize();else if(r[4].setComponents(l-c,f-d,p-m,E-_).normalize(),t===qn)r[5].setComponents(l+c,f+d,p+m,E+_).normalize();else if(t===po)r[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);let t=jp.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Pa.x=r.normal.x>0?e.max.x:e.min.x,Pa.y=r.normal.y>0?e.max.y:e.min.y,Pa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mr=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zu=new ft,eh=new ms,La=new Si,Da=new F,wi=class extends Dt{constructor(e=new pt,t=new mr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),La.radius+=s,e.ray.intersectsSphere(La)===!1)return;Zu.copy(r).invert(),eh.copy(e.ray).applyMatrix4(Zu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);Da.fromBufferAttribute(u,m),$u(Da,m,c,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Da.fromBufferAttribute(u,g),$u(Da,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};bn=class extends on{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},vo=class extends on{constructor(e,t,n=Yi,r,s,o,a=dn,c=dn,l,h=us,u=1){if(h!==us&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mo=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gn=class i extends pt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;T(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function T(){let _=new F,E=new F,A=0,P=(t-e)/n;for(let U=0;U<=s;U++){let M=[],S=U/s,D=S*(t-e)+e;for(let k=0;k<=r;k++){let Y=k/r,ne=Y*c+a,O=Math.sin(ne),V=Math.cos(ne);E.x=D*O,E.y=-S*n+m,E.z=D*V,u.push(E.x,E.y,E.z),_.set(O,P,V).normalize(),d.push(_.x,_.y,_.z),f.push(Y,1-S),M.push(g++)}x.push(M)}for(let U=0;U<r;U++)for(let M=0;M<s;M++){let S=x[M][U],D=x[M+1][U],k=x[M+1][U+1],Y=x[M][U+1];(e>0||M!==0)&&(h.push(S,D,Y),A+=3),(t>0||M!==s-1)&&(h.push(D,k,Y),A+=3)}l.addGroup(p,A,0),p+=A}function v(_){let E=g,A=new Se,P=new F,U=0,M=_===!0?e:t,S=_===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let D=g;for(let k=0;k<=r;k++){let ne=k/r*c+a,O=Math.cos(ne),V=Math.sin(ne);P.x=M*V,P.y=m*S,P.z=M*O,u.push(P.x,P.y,P.z),d.push(0,S,0),A.x=O*.5+.5,A.y=V*.5*S+.5,f.push(A.x,A.y),g++}for(let k=0;k<r;k++){let Y=E+k,ne=D+k;_===!0?h.push(ne,ne+1,Y):h.push(ne+1,ne,Y),U+=3}l.addGroup(p,U,_===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},So=class i extends gn{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qa=class i extends pt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let v=new F,_=new F,E=new F;for(let A=0;A<t.length;A+=3)f(t[A+0],v),f(t[A+1],_),f(t[A+2],E),c(v,_,E,T)}function c(T,v,_,E){let A=E+1,P=[];for(let U=0;U<=A;U++){P[U]=[];let M=T.clone().lerp(_,U/A),S=v.clone().lerp(_,U/A),D=A-U;for(let k=0;k<=D;k++)k===0&&U===A?P[U][k]=M:P[U][k]=M.clone().lerp(S,k/D)}for(let U=0;U<A;U++)for(let M=0;M<2*(A-U)-1;M++){let S=Math.floor(M/2);M%2===0?(d(P[U][S+1]),d(P[U+1][S]),d(P[U][S])):(d(P[U][S+1]),d(P[U+1][S+1]),d(P[U+1][S]))}}function l(T){let v=new F;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(T),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){let T=new F;for(let v=0;v<s.length;v+=3){T.x=s[v+0],T.y=s[v+1],T.z=s[v+2];let _=m(T)/2/Math.PI+.5,E=p(T)/Math.PI+.5;o.push(_,1-E)}g(),u()}function u(){for(let T=0;T<o.length;T+=6){let v=o[T+0],_=o[T+2],E=o[T+4],A=Math.max(v,_,E),P=Math.min(v,_,E);A>.9&&P<.1&&(v<.2&&(o[T+0]+=1),_<.2&&(o[T+2]+=1),E<.2&&(o[T+4]+=1))}}function d(T){s.push(T.x,T.y,T.z)}function f(T,v){let _=T*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let T=new F,v=new F,_=new F,E=new F,A=new Se,P=new Se,U=new Se;for(let M=0,S=0;M<s.length;M+=9,S+=6){T.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),A.set(o[S+0],o[S+1]),P.set(o[S+2],o[S+3]),U.set(o[S+4],o[S+5]),E.copy(T).add(v).add(_).divideScalar(3);let D=m(E);x(A,S+0,T,D),x(P,S+2,v,D),x(U,S+4,_,D)}}function x(T,v,_,E){E<0&&T.x===1&&(o[v]=T.x-1),_.x===0&&_.z===0&&(o[v]=E/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],d=n[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Se:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],s=[],o=[],a=new F,c=new ft;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(je(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vs=class extends Tn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Se){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ja=class extends vs{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};Na=new F,qc=new wh,Yc=new wh,Zc=new wh,wn=class extends Tn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Na.subVectors(r[0],r[1]).add(r[0]),l=Na);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Na.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Na),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),qc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Yc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Zc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Yc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Zc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(qc.calc(c),Yc.calc(c),Zc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};bo=class extends Tn{constructor(e=new Se,t=new Se,n=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Se){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ho(e,r.x,s.x,o.x,a.x),ho(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends Tn{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ho(e,r.x,s.x,o.x,a.x),ho(e,r.y,s.y,o.y,a.y),ho(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},To=class extends Tn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends Tn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends Tn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(co(e,r.x,s.x,o.x),co(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends Tn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(co(e,r.x,s.x,o.x),co(e,r.y,s.y,o.y),co(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Ju(a,c.x,l.x,h.x,u.x),Ju(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},th=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:wn,CubicBezierCurve:bo,CubicBezierCurve3:el,EllipseCurve:vs,LineCurve:To,LineCurve3:Ms,QuadraticBezierCurve:wo,QuadraticBezierCurve3:Eo,SplineCurve:Ao}),tl=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new th[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new th[r.type]().fromJSON(r))}return this}},Co=class extends tl{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new To(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new wo(this.currentPoint.clone(),new Se(e,t),new Se(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new bo(this.currentPoint.clone(),new Se(e,t),new Se(n,r),new Se(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ao(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new vs(e,t,n,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ss=class extends Co{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Co().fromJSON(r))}return this}};rh=class{static triangulate(e,t,n=2){return am(e,t,n)}},ls=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Qu(e),ju(n,e);let o=e.length;t.forEach(Qu);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,ju(n,t[c]);let a=rh.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};xr=class i extends Qa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fn=class i extends pt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let T=p*d-o;for(let v=0;v<l;v++){let _=v*u-s;g.push(_,-T,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<a;T++){let v=T+l*p,_=T+l*(p+1),E=T+1+l*(p+1),A=T+1+l*p;f.push(v,_,A),f.push(_,E,A)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Po=class i extends pt{constructor(e=new Ss([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(s,3)),this.setAttribute("uv",new et(o,2));function l(h){let u=r.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;ls.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let T=g[m];ls.isClockWise(T)===!0&&(g[m]=T.reverse())}let x=ls.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let T=g[m];f=f.concat(T)}for(let m=0,p=f.length;m<p;m++){let T=f[m];r.push(T.x,T.y,0),s.push(0,0,1),o.push(T.x,T.y)}for(let m=0,p=x.length;m<p;m++){let T=x[m],v=T[0]+u,_=T[1]+u,E=T[2]+u;n.push(v,_,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Tm(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};an=class i extends pt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new F,d=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let T=[],v=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let A=E/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(r+A*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+_,1-v),T.push(l++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<t;T++){let v=h[p][T+1],_=h[p][T],E=h[p+1][T],A=h[p+1][T+1];(p!==0||o>0)&&f.push(v,_,A),(p!==n-1||c<Math.PI)&&f.push(_,E,A)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Lo=class i extends pt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new F,u=new F,d=new F;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){let x=g/r*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,T=(r+1)*f+g;o.push(x,m,T),o.push(m,p,T)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Bn=class i extends pt{constructor(e=new Eo(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new Se,h=new F,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),T(),p()}function m(v){h=e.getPointAt(v/t,h);let _=o.normals[v],E=o.binormals[v];for(let A=0;A<=r;A++){let P=A/r*Math.PI*2,U=Math.sin(P),M=-Math.cos(P);c.x=M*_.x+U*E.x,c.y=M*_.y+U*E.y,c.z=M*_.z+U*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=r;_++){let E=(r+1)*(v-1)+(_-1),A=(r+1)*v+(_-1),P=(r+1)*v+_,U=(r+1)*(v-1)+_;g.push(E,A,U),g.push(A,P,U)}}function T(){for(let v=0;v<=t;v++)for(let _=0;_<=r;_++)l.x=v/t,l.y=_/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new th[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Gi=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Do=class extends Dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nl=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ts=class extends Dn{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ve(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}};_r=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rl=class extends _r{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kc:s=e,a=2*t-n;break;case Qc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kc:o=e,c=2*n-t;break;case Qc:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,T=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let E=0;E!==a;++E)s[E]=p*o[h+E]+T*o[l+E]+v*o[c+E]+_*o[u+E];return s}},sl=class extends _r{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},ol=class extends _r{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oa(t,this.TimeBufferType),this.values=Oa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oa(e.times,Array),values:Oa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case uo:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&wm(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===za,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ha;Hi=class extends En{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=uo;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;al=class extends En{constructor(e,t,n,r){super(e,t,n,r)}};al.prototype.ValueTypeName="color";ll=class extends En{constructor(e,t,n,r){super(e,t,n,r)}};ll.prototype.ValueTypeName="number";cl=class extends _r{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Zn.slerpFlat(s,0,o,l-a,o,l,c);return s}},No=class extends En{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;Wi=class extends En{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=uo;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;hl=class extends En{constructor(e,t,n,r){super(e,t,n,r)}};hl.prototype.ValueTypeName="vector";ka={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ul=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},jf=new ul,ws=class{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ws.DEFAULT_MATERIAL_NAME="__DEFAULT";os=new WeakMap,fl=class extends ws{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ka.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=os.get(o);u===void 0&&(u=[],os.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=fs("img");function c(){h(),t&&t(this);let u=os.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}os.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),ka.remove(`image:${e}`);let d=os.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}os.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ka.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}},yr=class extends ws{constructor(e){super(e)}load(e,t,n,r){let s=new on,o=new fl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Fo=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},vr=class extends Fo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$c=new ft,ef=new F,tf=new F,sh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(ef),tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tf),t.updateMatrixWorld(),$c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($c,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mr=class extends _o{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends sh{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends Fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Eh="\\[\\]\\.:\\/",Em=new RegExp("["+Eh+"]","g"),Ah="[^"+Eh+"]",Am="[^"+Eh.replace("\\.","")+"]",Cm=/((?:WC+[\/:])*)/.source.replace("WC",Ah),Rm=/(WCOD+)?/.source.replace("WCOD",Am),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),Pm=new RegExp("^"+Cm+Rm+Im+Um+"$"),Lm=["material","materials","bones","map"],ah=class{constructor(e,t,n){let r=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(e){let t=Pm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Lm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=ah;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];hy=new Float32Array(1),nf=new ft,Sr=class{constructor(e,t,n=0,r=1/0){this.ray=new ms(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nf),this}intersectObject(e,t=!0,n=[]){return lh(e,this,n,t),n.sort(rf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)lh(e[r],this,n,t);return n.sort(rf),n}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function bd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function zm(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function vx(i,e,t,n,r,s,o){let a=new Ve(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,E=g(v);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===Bo)?(h===void 0&&(h=new ot(new Nn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:wr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Er.copy(_.backgroundRotation),Er.x*=-1,Er.y*=-1,Er.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(Er)),h.material.toneMapped=it.getTransfer(E.colorSpace)!==ct,(u!==E||d!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ot(new Fn(2,2),new Qt({name:"BackgroundMaterial",uniforms:wr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=it.getTransfer(E.colorSpace)!==ct,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(ac,Th(i)),n.buffers.color.setClear(ac.r,ac.g,ac.b,_,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:T}}function Mx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(S,D,k,Y,ne){let O=!1,V=u(Y,k,D);s!==V&&(s=V,l(s.object)),O=f(S,Y,k,ne),O&&g(S,Y,k,ne),ne!==null&&e.update(ne,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(S,D,k,Y),ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,D,k){let Y=k.wireframe===!0,ne=n[S.id];ne===void 0&&(ne={},n[S.id]=ne);let O=ne[D.id];O===void 0&&(O={},ne[D.id]=O);let V=O[Y];return V===void 0&&(V=d(c()),O[Y]=V),V}function d(S){let D=[],k=[],Y=[];for(let ne=0;ne<t;ne++)D[ne]=0,k[ne]=0,Y[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:Y,object:S,attributes:{},index:null}}function f(S,D,k,Y){let ne=s.attributes,O=D.attributes,V=0,Z=k.getAttributes();for(let L in Z)if(Z[L].location>=0){let q=ne[L],ce=O[L];if(ce===void 0&&(L==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),L==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),q===void 0||q.attribute!==ce||ce&&q.data!==ce.data)return!0;V++}return s.attributesNum!==V||s.index!==Y}function g(S,D,k,Y){let ne={},O=D.attributes,V=0,Z=k.getAttributes();for(let L in Z)if(Z[L].location>=0){let q=O[L];q===void 0&&(L==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),L==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));let ce={};ce.attribute=q,q&&q.data&&(ce.data=q.data),ne[L]=ce,V++}s.attributes=ne,s.attributesNum=V,s.index=Y}function x(){let S=s.newAttributes;for(let D=0,k=S.length;D<k;D++)S[D]=0}function m(S){p(S,0)}function p(S,D){let k=s.newAttributes,Y=s.enabledAttributes,ne=s.attributeDivisors;k[S]=1,Y[S]===0&&(i.enableVertexAttribArray(S),Y[S]=1),ne[S]!==D&&(i.vertexAttribDivisor(S,D),ne[S]=D)}function T(){let S=s.newAttributes,D=s.enabledAttributes;for(let k=0,Y=D.length;k<Y;k++)D[k]!==S[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function v(S,D,k,Y,ne,O,V){V===!0?i.vertexAttribIPointer(S,D,k,ne,O):i.vertexAttribPointer(S,D,k,Y,ne,O)}function _(S,D,k,Y){x();let ne=Y.attributes,O=k.getAttributes(),V=D.defaultAttributeValues;for(let Z in O){let L=O[Z];if(L.location>=0){let j=ne[Z];if(j===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),j!==void 0){let q=j.normalized,ce=j.itemSize,Ae=e.get(j);if(Ae===void 0)continue;let Re=Ae.buffer,Ie=Ae.type,Le=Ae.bytesPerElement,ee=Ie===i.INT||Ie===i.UNSIGNED_INT||j.gpuType===El;if(j.isInterleavedBufferAttribute){let se=j.data,ye=se.stride,me=j.offset;if(se.isInstancedInterleavedBuffer){for(let pe=0;pe<L.locationSize;pe++)p(L.location+pe,se.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let pe=0;pe<L.locationSize;pe++)m(L.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let pe=0;pe<L.locationSize;pe++)v(L.location+pe,ce/L.locationSize,Ie,q,ye*Le,(me+ce/L.locationSize*pe)*Le,ee)}else{if(j.isInstancedBufferAttribute){for(let se=0;se<L.locationSize;se++)p(L.location+se,j.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let se=0;se<L.locationSize;se++)m(L.location+se);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let se=0;se<L.locationSize;se++)v(L.location+se,ce/L.locationSize,Ie,q,ce*Le,ce/L.locationSize*se*Le,ee)}}else if(V!==void 0){let q=V[Z];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(L.location,q);break;case 3:i.vertexAttrib3fv(L.location,q);break;case 4:i.vertexAttrib4fv(L.location,q);break;default:i.vertexAttrib1fv(L.location,q)}}}}T()}function E(){U();for(let S in n){let D=n[S];for(let k in D){let Y=D[k];for(let ne in Y)h(Y[ne].object),delete Y[ne];delete D[k]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let k in D){let Y=D[k];for(let ne in Y)h(Y[ne].object),delete Y[ne];delete D[k]}delete n[S.id]}function P(S){for(let D in n){let k=n[D];if(k[S.id]===void 0)continue;let Y=k[S.id];for(let ne in Y)h(Y[ne].object),delete Y[ne];delete k[S.id]}}function U(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:U,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function Sx(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function bx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(P){return!(P!==On&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let U=P===Cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==$n&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Jn&&!U)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:A}}function Tx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Ln,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let T=s?0:n,v=T*4,_=p.clippingState||null;c.value=_,_=h(g,d,v,f);for(let E=0;E!==v;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(T,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function wx(i){let e=new WeakMap;function t(o,a){return a===bl?o.mapping=br:a===Tl&&(o.mapping=Tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bl||a===Tl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ja(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function Ax(i){let e=[],t=[],n=[],r=i,s=i-Ps+1+ed.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Ps?c=ed[o-i+Ps-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,T=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){let P=A%3*2/3-1,U=A>2?0:-1,M=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];T.set(M,x*g*A),v.set(d,m*g*A);let S=[A,A,A,A,A,A];_.set(S,p*g*A)}let E=new pt;E.setAttribute("position",new Kt(T,x)),E.setAttribute("uv",new Kt(v,m)),E.setAttribute("faceIndex",new Kt(_,p)),e.push(E),r>Ps&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function id(i,e,t){let n=new ii(i,e,t);return n.texture.mapping=Bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Cx(i,e,t){let n=new Float32Array(Rr),r=new F(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function rd(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function sd(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Wh(){return`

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
	`}function Rx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===bl||c===Tl,h=c===br||c===Tr;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new hc(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new hc(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ix(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ds("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Ux(i,e,t,n){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let T=f.array;x=f.version;for(let v=0,_=T.length;v<_;v+=3){let E=T[v+0],A=T[v+1],P=T[v+2];d.push(E,A,A,P,P,E)}}else if(g!==void 0){let T=g.array;x=g.version;for(let v=0,_=T.length/3-1;v<_;v+=3){let E=v+0,A=v+1,P=v+2;d.push(E,A,A,P,P,E)}}else return;let m=new(bh(d)?xo:go)(d,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Px(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*x[T];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Lx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Dx(i,e,t){let n=new WeakMap,r=new It;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*E*4*u),P=new mo(A,_,E,u);P.type=Jn,P.needsUpdate=!0;let U=v*4;for(let S=0;S<u;S++){let D=m[S],k=p[S],Y=T[S],ne=_*E*4*S;for(let O=0;O<D.count;O++){let V=O*U;f===!0&&(r.fromBufferAttribute(D,O),A[ne+V+0]=r.x,A[ne+V+1]=r.y,A[ne+V+2]=r.z,A[ne+V+3]=0),g===!0&&(r.fromBufferAttribute(k,O),A[ne+V+4]=r.x,A[ne+V+5]=r.y,A[ne+V+6]=r.z,A[ne+V+7]=0),x===!0&&(r.fromBufferAttribute(Y,O),A[ne+V+8]=r.x,A[ne+V+9]=r.y,A[ne+V+10]=r.z,A[ne+V+11]=Y.itemSize===4?r.w:1)}}d={count:u,texture:P,size:new Se(_,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Nx(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}function Ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ad[r];if(s===void 0&&(s=new Float32Array(r),ad[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uc(i,e){let t=ld[e];t===void 0&&(t=new Int32Array(e),ld[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),Gt(t,n)}}function Vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),Gt(t,n)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;cd.set(n),i.uniformMatrix4fv(this.addr,!1,cd),Gt(t,n)}}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function Yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function Kx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(od.compareFunction=Mh,s=od):s=Td,t.setTexture2D(e||s,r)}function Qx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ed,r)}function jx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ad,r)}function e_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||wd,r)}function t_(i){switch(i){case 5126:return Fx;case 35664:return Bx;case 35665:return Ox;case 35666:return zx;case 35674:return kx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return $x;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return e_}}function n_(i,e){i.uniform1fv(this.addr,e)}function i_(i,e){let t=Ns(e,this.size,2);i.uniform2fv(this.addr,t)}function r_(i,e){let t=Ns(e,this.size,3);i.uniform3fv(this.addr,t)}function s_(i,e){let t=Ns(e,this.size,4);i.uniform4fv(this.addr,t)}function o_(i,e){let t=Ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function a_(i,e){let t=Ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function l_(i,e){let t=Ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function c_(i,e){i.uniform1iv(this.addr,e)}function h_(i,e){i.uniform2iv(this.addr,e)}function u_(i,e){i.uniform3iv(this.addr,e)}function f_(i,e){i.uniform4iv(this.addr,e)}function d_(i,e){i.uniform1uiv(this.addr,e)}function p_(i,e){i.uniform2uiv(this.addr,e)}function m_(i,e){i.uniform3uiv(this.addr,e)}function g_(i,e){i.uniform4uiv(this.addr,e)}function x_(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Td,s[o])}function __(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ed,s[o])}function y_(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ad,s[o])}function v_(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||wd,s[o])}function M_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return r_;case 35666:return s_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return v_}}function fd(i,e){i.seq.push(e),i.map[e.id]=e}function S_(i,e,t){let n=i.name,r=n.length;for(Nh.lastIndex=0;;){let s=Nh.exec(n),o=Nh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){fd(t,l===void 0?new Fh(a,i,e):new Bh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Oh(a),fd(t,u)),t=u}}}function dd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function w_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function E_(i){it._getMatrix(pd,it.workingColorSpace,i);let e=`mat3( ${pd.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case fo:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function md(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+w_(i.getShaderSource(e),a)}else return s}function A_(i,e){let t=E_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C_(i,e){let t;switch(e){case Ef:t="Linear";break;case Af:t="Reinhard";break;case Cf:t="Cineon";break;case Rf:t="ACESFilmic";break;case Uf:t="AgX";break;case Pf:t="Neutral";break;case If:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function R_(){it.getLuminanceCoefficients(cc);let i=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function U_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function P_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wo(i){return i!==""}function gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function zh(i){return i.replace(L_,N_)}function N_(i,e){let t=$e[e];if(t===void 0){let n=D_.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}function _d(i){return i.replace(F_,B_)}function B_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function O_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===af?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function z_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case br:case Tr:e="ENVMAP_TYPE_CUBE";break;case Bo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function k_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Tr&&(e="ENVMAP_MODE_REFRACTION"),e}function V_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sl:e="ENVMAP_BLENDING_MULTIPLY";break;case Tf:e="ENVMAP_BLENDING_MIX";break;case wf:e="ENVMAP_BLENDING_ADD";break}return e}function G_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function H_(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=O_(t),l=z_(t),h=k_(t),u=V_(t),d=G_(t),f=I_(t),g=U_(s),x=r.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),p.length>0&&(p+=`
`)):(m=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),p=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?$e.tonemapping_pars_fragment:"",t.toneMapping!==Ci?C_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,A_("linearToOutputTexel",t.outputColorSpace),R_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=zh(o),o=gd(o,t),o=xd(o,t),a=zh(a),a=gd(a,t),a=xd(a,t),o=_d(o),a=_d(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=T+m+o,_=T+p+a,E=dd(r,r.VERTEX_SHADER,v),A=dd(r,r.FRAGMENT_SHADER,_);r.attachShader(x,E),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function P(D){if(i.debug.checkShaderErrors){let k=r.getProgramInfoLog(x)||"",Y=r.getShaderInfoLog(E)||"",ne=r.getShaderInfoLog(A)||"",O=k.trim(),V=Y.trim(),Z=ne.trim(),L=!0,j=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,A);else{let q=md(r,E,"vertex"),ce=md(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+q+`
`+ce)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||Z==="")&&(j=!1);j&&(D.diagnostics={runnable:L,programLog:O,vertexShader:{log:V,prefix:m},fragmentShader:{log:Z,prefix:p}})}r.deleteShader(E),r.deleteShader(A),U=new Ls(r,x),M=P_(r,x)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,b_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}function X_(i,e,t,n,r,s,o){let a=new gs,c=new kh,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,D,k,Y){let ne=k.fog,O=Y.geometry,V=M.isMeshStandardMaterial?k.environment:null,Z=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),L=Z&&Z.mapping===Bo?Z.image.height:null,j=g[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ce=q!==void 0?q.length:0,Ae=0;O.morphAttributes.position!==void 0&&(Ae=1),O.morphAttributes.normal!==void 0&&(Ae=2),O.morphAttributes.color!==void 0&&(Ae=3);let Re,Ie,Le,ee;if(j){let Ge=ai[j];Re=Ge.vertexShader,Ie=Ge.fragmentShader}else Re=M.vertexShader,Ie=M.fragmentShader,c.update(M),Le=c.getVertexShaderID(M),ee=c.getFragmentShaderID(M);let se=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),me=Y.isInstancedMesh===!0,pe=Y.isBatchedMesh===!0,Oe=!!M.map,Je=!!M.matcap,I=!!Z,Ke=!!M.aoMap,Ne=!!M.lightMap,Ue=!!M.bumpMap,ve=!!M.normalMap,Ye=!!M.displacementMap,Te=!!M.emissiveMap,Fe=!!M.metalnessMap,_t=!!M.roughnessMap,yt=M.anisotropy>0,C=M.clearcoat>0,y=M.dispersion>0,W=M.iridescence>0,le=M.sheen>0,he=M.transmission>0,ae=yt&&!!M.anisotropyMap,De=C&&!!M.clearcoatMap,_e=C&&!!M.clearcoatNormalMap,w=C&&!!M.clearcoatRoughnessMap,N=W&&!!M.iridescenceMap,B=W&&!!M.iridescenceThicknessMap,z=le&&!!M.sheenColorMap,$=le&&!!M.sheenRoughnessMap,K=!!M.specularMap,X=!!M.specularColorMap,ue=!!M.specularIntensityMap,R=he&&!!M.transmissionMap,J=he&&!!M.thicknessMap,oe=!!M.gradientMap,fe=!!M.alphaMap,re=M.alphaTest>0,Q=!!M.alphaHash,xe=!!M.extensions,we=Ci;M.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(we=i.toneMapping);let Ze={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:Re,fragmentShader:Ie,defines:M.defines,customVertexShaderID:Le,customFragmentShaderID:ee,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:pe,batchingColor:pe&&Y._colorsTexture!==null,instancing:me,instancingColor:me&&Y.instanceColor!==null,instancingMorph:me&&Y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:fr,alphaToCoverage:!!M.alphaToCoverage,map:Oe,matcap:Je,envMap:I,envMapMode:I&&Z.mapping,envMapCubeUVHeight:L,aoMap:Ke,lightMap:Ne,bumpMap:Ue,normalMap:ve,displacementMap:d&&Ye,emissiveMap:Te,normalMapObjectSpace:ve&&M.normalMapType===Ff,normalMapTangentSpace:ve&&M.normalMapType===Ho,metalnessMap:Fe,roughnessMap:_t,anisotropy:yt,anisotropyMap:ae,clearcoat:C,clearcoatMap:De,clearcoatNormalMap:_e,clearcoatRoughnessMap:w,dispersion:y,iridescence:W,iridescenceMap:N,iridescenceThicknessMap:B,sheen:le,sheenColorMap:z,sheenRoughnessMap:$,specularMap:K,specularColorMap:X,specularIntensityMap:ue,transmission:he,transmissionMap:R,thicknessMap:J,gradientMap:oe,opaque:M.transparent===!1&&M.blending===hr&&M.alphaToCoverage===!1,alphaMap:fe,alphaTest:re,alphaHash:Q,combine:M.combine,mapUv:Oe&&x(M.map.channel),aoMapUv:Ke&&x(M.aoMap.channel),lightMapUv:Ne&&x(M.lightMap.channel),bumpMapUv:Ue&&x(M.bumpMap.channel),normalMapUv:ve&&x(M.normalMap.channel),displacementMapUv:Ye&&x(M.displacementMap.channel),emissiveMapUv:Te&&x(M.emissiveMap.channel),metalnessMapUv:Fe&&x(M.metalnessMap.channel),roughnessMapUv:_t&&x(M.roughnessMap.channel),anisotropyMapUv:ae&&x(M.anisotropyMap.channel),clearcoatMapUv:De&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:w&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:N&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:B&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:z&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:$&&x(M.sheenRoughnessMap.channel),specularMapUv:K&&x(M.specularMap.channel),specularColorMapUv:X&&x(M.specularColorMap.channel),specularIntensityMapUv:ue&&x(M.specularIntensityMap.channel),transmissionMapUv:R&&x(M.transmissionMap.channel),thicknessMapUv:J&&x(M.thicknessMap.channel),alphaMapUv:fe&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ve||yt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!O.attributes.uv&&(Oe||fe),fog:!!ne,useFog:M.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:Y.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ae,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:Oe&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===ct,decodeVideoTextureEmissive:Te&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Jt,flipSided:M.side===kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:xe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&M.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)S.push(D),S.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(T(S,M),v(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function T(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let S=g[M.type],D;if(S){let k=ai[S];D=Yf.clone(k.uniforms)}else D=M.uniforms;return D}function E(M,S){let D;for(let k=0,Y=h.length;k<Y;k++){let ne=h[k];if(ne.cacheKey===S){D=ne,++D.usedTimes;break}}return D===void 0&&(D=new H_(i,S,M,s),h.push(D)),D}function A(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function P(M){c.remove(M)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:U}}function q_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Y_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Md(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Y_),n.length>1&&n.sort(d||vd),r.length>1&&r.sort(d||vd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Z_(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Md,i.set(n,[o])):r>=s.length?(o=new Md,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ve};break;case"SpotLight":t={position:new F,direction:new F,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function J_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Q_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function j_(i){let e=new $_,t=J_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let r=new F,s=new ft,o=new ft;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,T=0,v=0,_=0,E=0,A=0,P=0;l.sort(Q_);for(let M=0,S=l.length;M<S;M++){let D=l[M],k=D.color,Y=D.intensity,ne=D.distance,O=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*Y,u+=k.g*Y,d+=k.b*Y;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],Y);P++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,L=t.get(D);L.shadowIntensity=Z.intensity,L.shadowBias=Z.bias,L.shadowNormalBias=Z.normalBias,L.shadowRadius=Z.radius,L.shadowMapSize=Z.mapSize,n.directionalShadow[f]=L,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=D.shadow.matrix,T++}n.directional[f]=V,f++}else if(D.isSpotLight){let V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(k).multiplyScalar(Y),V.distance=ne,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[x]=V;let Z=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,Z.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[x]=Z.matrix,D.castShadow){let L=t.get(D);L.shadowIntensity=Z.intensity,L.shadowBias=Z.bias,L.shadowNormalBias=Z.normalBias,L.shadowRadius=Z.radius,L.shadowMapSize=Z.mapSize,n.spotShadow[x]=L,n.spotShadowMap[x]=O,_++}x++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(k).multiplyScalar(Y),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=V,m++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let Z=D.shadow,L=t.get(D);L.shadowIntensity=Z.intensity,L.shadowBias=Z.bias,L.shadowNormalBias=Z.normalBias,L.shadowRadius=Z.radius,L.shadowMapSize=Z.mapSize,L.shadowCameraNear=Z.camera.near,L.shadowCameraFar=Z.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=V,g++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(Y),V.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==T||U.numPointShadows!==v||U.numSpotShadows!==_||U.numSpotMaps!==E||U.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,U.directionalLength=f,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=T,U.numPointShadows=v,U.numSpotShadows=_,U.numSpotMaps=E,U.numLightProbes=P,n.version=K_++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,T=l.length;p<T;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Sd(i){let e=new j_(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function e1(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Sd(i),e.set(r,[a])):s>=o.length?(a=new Sd(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function i1(i,e,t){let n=new ys,r=new Se,s=new Se,o=new It,a=new nl({depthPacking:Nf}),c=new il,l={},h=t.maxTextureSize,u={[vi]:kt,[kt]:vi,[Jt]:Jt},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:t1,fragmentShader:n1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ot(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hh;let p=this.type;this.render=function(A,P,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ei),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Y=p!==oi&&this.type===oi,ne=p===oi&&this.type!==oi;for(let O=0,V=A.length;O<V;O++){let Z=A[O],L=Z.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);let j=L.getFrameExtents();if(r.multiply(j),s.copy(L.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/j.x),r.x=s.x*j.x,L.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/j.y),r.y=s.y*j.y,L.mapSize.y=s.y)),L.map===null||Y===!0||ne===!0){let ce=this.type!==oi?{minFilter:dn,magFilter:dn}:{};L.map!==null&&L.map.dispose(),L.map=new ii(r.x,r.y,ce),L.map.texture.name=Z.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let q=L.getViewportCount();for(let ce=0;ce<q;ce++){let Ae=L.getViewport(ce);o.set(s.x*Ae.x,s.y*Ae.y,s.x*Ae.z,s.y*Ae.w),k.viewport(o),L.updateMatrices(Z,ce),n=L.getFrustum(),_(P,U,L.camera,Z,this.type)}L.isPointLightShadow!==!0&&this.type===oi&&T(L,U),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,D)};function T(A,P){let U=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ii(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,U,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,U,f,x,null)}function v(A,P,U,M){let S=null,D=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=U.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let k=S.uuid,Y=P.uuid,ne=l[k];ne===void 0&&(ne={},l[k]=ne);let O=ne[Y];O===void 0&&(O=S.clone(),ne[Y]=O,P.addEventListener("dispose",E)),S=O}if(S.visible=P.visible,S.wireframe=P.wireframe,M===oi?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=i.properties.get(S);k.light=U}return S}function _(A,P,U,M,S){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===oi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let Y=e.update(A),ne=A.material;if(Array.isArray(ne)){let O=Y.groups;for(let V=0,Z=O.length;V<Z;V++){let L=O[V],j=ne[L.materialIndex];if(j&&j.visible){let q=v(A,j,M,S);A.onBeforeShadow(i,A,P,U,Y,q,L),i.renderBufferDirect(U,null,Y,q,A,L),A.onAfterShadow(i,A,P,U,Y,q,L)}}}else if(ne.visible){let O=v(A,ne,M,S);A.onBeforeShadow(i,A,P,U,Y,O,null),i.renderBufferDirect(U,null,Y,O,A,null),A.onAfterShadow(i,A,P,U,Y,O,null)}}let k=A.children;for(let Y=0,ne=k.length;Y<ne;Y++)_(k[Y],P,U,M,S)}function E(A){A.target.removeEventListener("dispose",E);for(let U in l){let M=l[U],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function s1(i,e){function t(){let R=!1,J=new It,oe=null,fe=new It(0,0,0,0);return{setMask:function(re){oe!==re&&!R&&(i.colorMask(re,re,re,re),oe=re)},setLocked:function(re){R=re},setClear:function(re,Q,xe,we,Ze){Ze===!0&&(re*=we,Q*=we,xe*=we),J.set(re,Q,xe,we),fe.equals(J)===!1&&(i.clearColor(re,Q,xe,we),fe.copy(J))},reset:function(){R=!1,oe=null,fe.set(-1,0,0,0)}}}function n(){let R=!1,J=!1,oe=null,fe=null,re=null;return{setReversed:function(Q){if(J!==Q){let xe=e.get("EXT_clip_control");Q?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),J=Q;let we=re;re=null,this.setClear(we)}},getReversed:function(){return J},setTest:function(Q){Q?se(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(Q){oe!==Q&&!R&&(i.depthMask(Q),oe=Q)},setFunc:function(Q){if(J&&(Q=r1[Q]),fe!==Q){switch(Q){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Q}},setLocked:function(Q){R=Q},setClear:function(Q){re!==Q&&(J&&(Q=1-Q),i.clearDepth(Q),re=Q)},reset:function(){R=!1,oe=null,fe=null,re=null,J=!1}}}function r(){let R=!1,J=null,oe=null,fe=null,re=null,Q=null,xe=null,we=null,Ze=null;return{setTest:function(Ge){R||(Ge?se(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Ge){J!==Ge&&!R&&(i.stencilMask(Ge),J=Ge)},setFunc:function(Ge,Yt,Zt){(oe!==Ge||fe!==Yt||re!==Zt)&&(i.stencilFunc(Ge,Yt,Zt),oe=Ge,fe=Yt,re=Zt)},setOp:function(Ge,Yt,Zt){(Q!==Ge||xe!==Yt||we!==Zt)&&(i.stencilOp(Ge,Yt,Zt),Q=Ge,xe=Yt,we=Zt)},setLocked:function(Ge){R=Ge},setClear:function(Ge){Ze!==Ge&&(i.clearStencil(Ge),Ze=Ge)},reset:function(){R=!1,J=null,oe=null,fe=null,re=null,Q=null,xe=null,we=null,Ze=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,v=null,_=null,E=null,A=null,P=new Ve(0,0,0),U=0,M=!1,S=null,D=null,k=null,Y=null,ne=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(L)[1]),V=Z>=1):L.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),V=Z>=2);let j=null,q={},ce=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),Re=new It().fromArray(ce),Ie=new It().fromArray(Ae);function Le(R,J,oe,fe){let re=new Uint8Array(4),Q=i.createTexture();i.bindTexture(R,Q),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<oe;xe++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(J+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return Q}let ee={};ee[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(ur),Ue(!1),ve(ch),se(i.CULL_FACE),Ke(Ei);function se(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function ye(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function me(R,J){return u[R]!==J?(i.bindFramebuffer(R,J),u[R]=J,R===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=J),R===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=J),!0):!1}function pe(R,J){let oe=f,fe=!1;if(R){oe=d.get(J),oe===void 0&&(oe=[],d.set(J,oe));let re=R.textures;if(oe.length!==re.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,xe=re.length;Q<xe;Q++)oe[Q]=i.COLOR_ATTACHMENT0+Q;oe.length=re.length,fe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,fe=!0);fe&&i.drawBuffers(oe)}function Oe(R){return g!==R?(i.useProgram(R),g=R,!0):!1}let Je={[Vi]:i.FUNC_ADD,[lf]:i.FUNC_SUBTRACT,[cf]:i.FUNC_REVERSE_SUBTRACT};Je[hf]=i.MIN,Je[uf]=i.MAX;let I={[ff]:i.ZERO,[Es]:i.ONE,[df]:i.SRC_COLOR,[Va]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[xf]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[cs]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[vf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ke(R,J,oe,fe,re,Q,xe,we,Ze,Ge){if(R===Ei){x===!0&&(ye(i.BLEND),x=!1);return}if(x===!1&&(se(i.BLEND),x=!0),R!==pl){if(R!==m||Ge!==M){if((p!==Vi||_!==Vi)&&(i.blendEquation(i.FUNC_ADD),p=Vi,_=Vi),Ge)switch(R){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}T=null,v=null,E=null,A=null,P.set(0,0,0),U=0,m=R,M=Ge}return}re=re||J,Q=Q||oe,xe=xe||fe,(J!==p||re!==_)&&(i.blendEquationSeparate(Je[J],Je[re]),p=J,_=re),(oe!==T||fe!==v||Q!==E||xe!==A)&&(i.blendFuncSeparate(I[oe],I[fe],I[Q],I[xe]),T=oe,v=fe,E=Q,A=xe),(we.equals(P)===!1||Ze!==U)&&(i.blendColor(we.r,we.g,we.b,Ze),P.copy(we),U=Ze),m=R,M=!1}function Ne(R,J){R.side===Jt?ye(i.CULL_FACE):se(i.CULL_FACE);let oe=R.side===kt;J&&(oe=!oe),Ue(oe),R.blending===hr&&R.transparent===!1?Ke(Ei):Ke(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),s.setMask(R.colorWrite);let fe=R.stencilWrite;a.setTest(fe),fe&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Te(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(R){S!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),S=R)}function ve(R){R!==sf?(se(i.CULL_FACE),R!==D&&(R===ch?i.cullFace(i.BACK):R===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),D=R}function Ye(R){R!==k&&(V&&i.lineWidth(R),k=R)}function Te(R,J,oe){R?(se(i.POLYGON_OFFSET_FILL),(Y!==J||ne!==oe)&&(i.polygonOffset(J,oe),Y=J,ne=oe)):ye(i.POLYGON_OFFSET_FILL)}function Fe(R){R?se(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function _t(R){R===void 0&&(R=i.TEXTURE0+O-1),j!==R&&(i.activeTexture(R),j=R)}function yt(R,J,oe){oe===void 0&&(j===null?oe=i.TEXTURE0+O-1:oe=j);let fe=q[oe];fe===void 0&&(fe={type:void 0,texture:void 0},q[oe]=fe),(fe.type!==R||fe.texture!==J)&&(j!==oe&&(i.activeTexture(oe),j=oe),i.bindTexture(R,J||ee[R]),fe.type=R,fe.texture=J)}function C(){let R=q[j];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function le(){try{i.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function he(){try{i.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function _e(){try{i.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function w(){try{i.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function N(){try{i.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function B(){try{i.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function z(R){Re.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Re.copy(R))}function $(R){Ie.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Ie.copy(R))}function K(R,J){let oe=l.get(J);oe===void 0&&(oe=new WeakMap,l.set(J,oe));let fe=oe.get(R);fe===void 0&&(fe=i.getUniformBlockIndex(J,R.name),oe.set(R,fe))}function X(R,J){let fe=l.get(J).get(R);c.get(J)!==fe&&(i.uniformBlockBinding(J,fe,R.__bindingPointIndex),c.set(J,fe))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,q={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,v=null,_=null,E=null,A=null,P=new Ve(0,0,0),U=0,M=!1,S=null,D=null,k=null,Y=null,ne=null,Re.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:ye,bindFramebuffer:me,drawBuffers:pe,useProgram:Oe,setBlending:Ke,setMaterial:Ne,setFlipSided:Ue,setCullFace:ve,setLineWidth:Ye,setPolygonOffset:Te,setScissorTest:Fe,activeTexture:_t,bindTexture:yt,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:W,texImage2D:N,texImage3D:B,updateUBOMapping:K,uniformBlockBinding:X,texStorage2D:_e,texStorage3D:w,texSubImage2D:le,texSubImage3D:he,compressedTexSubImage2D:ae,compressedTexSubImage3D:De,scissor:z,viewport:$,reset:ue}}function o1(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Se,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return f?new OffscreenCanvas(C,y):fs("canvas")}function x(C,y,W){let le=1,he=yt(C);if((he.width>W||he.height>W)&&(le=W/Math.max(he.width,he.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ae=Math.floor(le*he.width),De=Math.floor(le*he.height);u===void 0&&(u=g(ae,De));let _e=y?g(ae,De):u;return _e.width=ae,_e.height=De,_e.getContext("2d").drawImage(C,0,0,ae,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ae+"x"+De+")."),_e}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,y,W,le,he=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae=y;if(y===i.RED&&(W===i.FLOAT&&(ae=i.R32F),W===i.HALF_FLOAT&&(ae=i.R16F),W===i.UNSIGNED_BYTE&&(ae=i.R8)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ae=i.R8UI),W===i.UNSIGNED_SHORT&&(ae=i.R16UI),W===i.UNSIGNED_INT&&(ae=i.R32UI),W===i.BYTE&&(ae=i.R8I),W===i.SHORT&&(ae=i.R16I),W===i.INT&&(ae=i.R32I)),y===i.RG&&(W===i.FLOAT&&(ae=i.RG32F),W===i.HALF_FLOAT&&(ae=i.RG16F),W===i.UNSIGNED_BYTE&&(ae=i.RG8)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ae=i.RG8UI),W===i.UNSIGNED_SHORT&&(ae=i.RG16UI),W===i.UNSIGNED_INT&&(ae=i.RG32UI),W===i.BYTE&&(ae=i.RG8I),W===i.SHORT&&(ae=i.RG16I),W===i.INT&&(ae=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),W===i.UNSIGNED_INT&&(ae=i.RGB32UI),W===i.BYTE&&(ae=i.RGB8I),W===i.SHORT&&(ae=i.RGB16I),W===i.INT&&(ae=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),W===i.UNSIGNED_INT&&(ae=i.RGBA32UI),W===i.BYTE&&(ae=i.RGBA8I),W===i.SHORT&&(ae=i.RGBA16I),W===i.INT&&(ae=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),y===i.RGBA){let De=he?fo:it.getTransfer(le);W===i.FLOAT&&(ae=i.RGBA32F),W===i.HALF_FLOAT&&(ae=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ae=De===ct?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(C,y){let W;return C?y===null||y===Yi||y===Rs?W=i.DEPTH24_STENCIL8:y===Jn?W=i.DEPTH32F_STENCIL8:y===As&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Yi||y===Rs?W=i.DEPTH_COMPONENT24:y===Jn?W=i.DEPTH_COMPONENT32F:y===As&&(W=i.DEPTH_COMPONENT16),W}function E(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==dn&&C.minFilter!==Yn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function A(C){let y=C.target;y.removeEventListener("dispose",A),U(y),y.isVideoTexture&&h.delete(y)}function P(C){let y=C.target;y.removeEventListener("dispose",P),S(y)}function U(C){let y=n.get(C);if(y.__webglInit===void 0)return;let W=C.source,le=d.get(W);if(le){let he=le[y.__cacheKey];he.usedTimes--,he.usedTimes===0&&M(C),Object.keys(le).length===0&&d.delete(W)}n.remove(C)}function M(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let W=C.source,le=d.get(W);delete le[y.__cacheKey],o.memory.textures--}function S(C){let y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(y.__webglFramebuffer[le]))for(let he=0;he<y.__webglFramebuffer[le].length;he++)i.deleteFramebuffer(y.__webglFramebuffer[le][he]);else i.deleteFramebuffer(y.__webglFramebuffer[le]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[le])}else{if(Array.isArray(y.__webglFramebuffer))for(let le=0;le<y.__webglFramebuffer.length;le++)i.deleteFramebuffer(y.__webglFramebuffer[le]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let le=0;le<y.__webglColorRenderbuffer.length;le++)y.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[le]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let W=C.textures;for(let le=0,he=W.length;le<he;le++){let ae=n.get(W[le]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(W[le])}n.remove(C)}let D=0;function k(){D=0}function Y(){let C=D;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),D+=1,C}function ne(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function O(C,y){let W=n.get(C);if(C.isVideoTexture&&Fe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let le=C.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(W,C,y);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function V(C,y){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ee(W,C,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function Z(C,y){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ee(W,C,y);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function L(C,y){let W=n.get(C);if(C.version>0&&W.__version!==C.version){se(W,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let j={[hs]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},q={[dn]:i.NEAREST,[Lf]:i.NEAREST_MIPMAP_NEAREST,[Oo]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[wl]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},ce={[Bf]:i.NEVER,[Hf]:i.ALWAYS,[Of]:i.LESS,[Mh]:i.LEQUAL,[zf]:i.EQUAL,[Gf]:i.GEQUAL,[kf]:i.GREATER,[Vf]:i.NOTEQUAL};function Ae(C,y){if(y.type===Jn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Yn||y.magFilter===wl||y.magFilter===Oo||y.magFilter===qi||y.minFilter===Yn||y.minFilter===wl||y.minFilter===Oo||y.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,j[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,j[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,j[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,q[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,q[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ce[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===dn||y.minFilter!==Oo&&y.minFilter!==qi||y.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Re(C,y){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",A));let le=y.source,he=d.get(le);he===void 0&&(he={},d.set(le,he));let ae=ne(y);if(ae!==C.__cacheKey){he[ae]===void 0&&(he[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),he[ae].usedTimes++;let De=he[C.__cacheKey];De!==void 0&&(he[C.__cacheKey].usedTimes--,De.usedTimes===0&&M(y)),C.__cacheKey=ae,C.__webglTexture=he[ae].texture}return W}function Ie(C,y,W){return Math.floor(Math.floor(C/W)/y)}function Le(C,y,W,le){let ae=C.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,le,y.data);else{ae.sort((B,z)=>B.start-z.start);let De=0;for(let B=1;B<ae.length;B++){let z=ae[De],$=ae[B],K=z.start+z.count,X=Ie($.start,y.width,4),ue=Ie(z.start,y.width,4);$.start<=K+1&&X===ue&&Ie($.start+$.count-1,y.width,4)===X?z.count=Math.max(z.count,$.start+$.count-z.start):(++De,ae[De]=$)}ae.length=De+1;let _e=i.getParameter(i.UNPACK_ROW_LENGTH),w=i.getParameter(i.UNPACK_SKIP_PIXELS),N=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let B=0,z=ae.length;B<z;B++){let $=ae[B],K=Math.floor($.start/4),X=Math.ceil($.count/4),ue=K%y.width,R=Math.floor(K/y.width),J=X,oe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,R),t.texSubImage2D(i.TEXTURE_2D,0,ue,R,J,oe,W,le,y.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_e),i.pixelStorei(i.UNPACK_SKIP_PIXELS,w),i.pixelStorei(i.UNPACK_SKIP_ROWS,N)}}function ee(C,y,W){let le=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(le=i.TEXTURE_3D);let he=Re(C,y),ae=y.source;t.bindTexture(le,C.__webglTexture,i.TEXTURE0+W);let De=n.get(ae);if(ae.version!==De.__version||he===!0){t.activeTexture(i.TEXTURE0+W);let _e=it.getPrimaries(it.workingColorSpace),w=y.colorSpace===Kn?null:it.getPrimaries(y.colorSpace),N=y.colorSpace===Kn||_e===w?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let B=x(y.image,!1,r.maxTextureSize);B=_t(y,B);let z=s.convert(y.format,y.colorSpace),$=s.convert(y.type),K=v(y.internalFormat,z,$,y.colorSpace,y.isVideoTexture);Ae(le,y);let X,ue=y.mipmaps,R=y.isVideoTexture!==!0,J=De.__version===void 0||he===!0,oe=ae.dataReady,fe=E(y,B);if(y.isDepthTexture)K=_(y.format===Is,y.type),J&&(R?t.texStorage2D(i.TEXTURE_2D,1,K,B.width,B.height):t.texImage2D(i.TEXTURE_2D,0,K,B.width,B.height,0,z,$,null));else if(y.isDataTexture)if(ue.length>0){R&&J&&t.texStorage2D(i.TEXTURE_2D,fe,K,ue[0].width,ue[0].height);for(let re=0,Q=ue.length;re<Q;re++)X=ue[re],R?oe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,X.width,X.height,z,$,X.data):t.texImage2D(i.TEXTURE_2D,re,K,X.width,X.height,0,z,$,X.data);y.generateMipmaps=!1}else R?(J&&t.texStorage2D(i.TEXTURE_2D,fe,K,B.width,B.height),oe&&Le(y,B,z,$)):t.texImage2D(i.TEXTURE_2D,0,K,B.width,B.height,0,z,$,B.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){R&&J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,K,ue[0].width,ue[0].height,B.depth);for(let re=0,Q=ue.length;re<Q;re++)if(X=ue[re],y.format!==On)if(z!==null)if(R){if(oe)if(y.layerUpdates.size>0){let xe=Ch(X.width,X.height,y.format,y.type);for(let we of y.layerUpdates){let Ze=X.data.subarray(we*xe/X.data.BYTES_PER_ELEMENT,(we+1)*xe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,we,X.width,X.height,1,z,Ze)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,B.depth,z,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,K,X.width,X.height,B.depth,0,X.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,B.depth,z,$,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,K,X.width,X.height,B.depth,0,z,$,X.data)}else{R&&J&&t.texStorage2D(i.TEXTURE_2D,fe,K,ue[0].width,ue[0].height);for(let re=0,Q=ue.length;re<Q;re++)X=ue[re],y.format!==On?z!==null?R?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,X.width,X.height,z,X.data):t.compressedTexImage2D(i.TEXTURE_2D,re,K,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?oe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,X.width,X.height,z,$,X.data):t.texImage2D(i.TEXTURE_2D,re,K,X.width,X.height,0,z,$,X.data)}else if(y.isDataArrayTexture)if(R){if(J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,K,B.width,B.height,B.depth),oe)if(y.layerUpdates.size>0){let re=Ch(B.width,B.height,y.format,y.type);for(let Q of y.layerUpdates){let xe=B.data.subarray(Q*re/B.data.BYTES_PER_ELEMENT,(Q+1)*re/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,B.width,B.height,1,z,$,xe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,z,$,B.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,B.width,B.height,B.depth,0,z,$,B.data);else if(y.isData3DTexture)R?(J&&t.texStorage3D(i.TEXTURE_3D,fe,K,B.width,B.height,B.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,z,$,B.data)):t.texImage3D(i.TEXTURE_3D,0,K,B.width,B.height,B.depth,0,z,$,B.data);else if(y.isFramebufferTexture){if(J)if(R)t.texStorage2D(i.TEXTURE_2D,fe,K,B.width,B.height);else{let re=B.width,Q=B.height;for(let xe=0;xe<fe;xe++)t.texImage2D(i.TEXTURE_2D,xe,K,re,Q,0,z,$,null),re>>=1,Q>>=1}}else if(ue.length>0){if(R&&J){let re=yt(ue[0]);t.texStorage2D(i.TEXTURE_2D,fe,K,re.width,re.height)}for(let re=0,Q=ue.length;re<Q;re++)X=ue[re],R?oe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,z,$,X):t.texImage2D(i.TEXTURE_2D,re,K,z,$,X);y.generateMipmaps=!1}else if(R){if(J){let re=yt(B);t.texStorage2D(i.TEXTURE_2D,fe,K,re.width,re.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,z,$,B)}else t.texImage2D(i.TEXTURE_2D,0,K,z,$,B);m(y)&&p(le),De.__version=ae.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function se(C,y,W){if(y.image.length!==6)return;let le=Re(C,y),he=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let ae=n.get(he);if(he.version!==ae.__version||le===!0){t.activeTexture(i.TEXTURE0+W);let De=it.getPrimaries(it.workingColorSpace),_e=y.colorSpace===Kn?null:it.getPrimaries(y.colorSpace),w=y.colorSpace===Kn||De===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);let N=y.isCompressedTexture||y.image[0].isCompressedTexture,B=y.image[0]&&y.image[0].isDataTexture,z=[];for(let Q=0;Q<6;Q++)!N&&!B?z[Q]=x(y.image[Q],!0,r.maxCubemapSize):z[Q]=B?y.image[Q].image:y.image[Q],z[Q]=_t(y,z[Q]);let $=z[0],K=s.convert(y.format,y.colorSpace),X=s.convert(y.type),ue=v(y.internalFormat,K,X,y.colorSpace),R=y.isVideoTexture!==!0,J=ae.__version===void 0||le===!0,oe=he.dataReady,fe=E(y,$);Ae(i.TEXTURE_CUBE_MAP,y);let re;if(N){R&&J&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,ue,$.width,$.height);for(let Q=0;Q<6;Q++){re=z[Q].mipmaps;for(let xe=0;xe<re.length;xe++){let we=re[xe];y.format!==On?K!==null?R?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,0,0,we.width,we.height,K,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,ue,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,0,0,we.width,we.height,K,X,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,ue,we.width,we.height,0,K,X,we.data)}}}else{if(re=y.mipmaps,R&&J){re.length>0&&fe++;let Q=yt(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,ue,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(B){R?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,z[Q].width,z[Q].height,K,X,z[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ue,z[Q].width,z[Q].height,0,K,X,z[Q].data);for(let xe=0;xe<re.length;xe++){let Ze=re[xe].image[Q].image;R?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,0,0,Ze.width,Ze.height,K,X,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,ue,Ze.width,Ze.height,0,K,X,Ze.data)}}else{R?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,K,X,z[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ue,K,X,z[Q]);for(let xe=0;xe<re.length;xe++){let we=re[xe];R?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,0,0,K,X,we.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,ue,K,X,we.image[Q])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),ae.__version=he.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ye(C,y,W,le,he,ae){let De=s.convert(W.format,W.colorSpace),_e=s.convert(W.type),w=v(W.internalFormat,De,_e,W.colorSpace),N=n.get(y),B=n.get(W);if(B.__renderTarget=y,!N.__hasExternalTextures){let z=Math.max(1,y.width>>ae),$=Math.max(1,y.height>>ae);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,ae,w,z,$,y.depth,0,De,_e,null):t.texImage2D(he,ae,w,z,$,0,De,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Te(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,he,B.__webglTexture,0,Ye(y)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,he,B.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let le=y.depthTexture,he=le&&le.isDepthTexture?le.type:null,ae=_(y.stencilBuffer,he),De=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=Ye(y);Te(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,ae,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,ae,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ae,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,C)}else{let le=y.textures;for(let he=0;he<le.length;he++){let ae=le[he],De=s.convert(ae.format,ae.colorSpace),_e=s.convert(ae.type),w=v(ae.internalFormat,De,_e,ae.colorSpace),N=Ye(y);W&&Te(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,N,w,y.width,y.height):Te(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N,w,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,w,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(y.depthTexture);le.__renderTarget=y,(!le.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),O(y.depthTexture,0);let he=le.__webglTexture,ae=Ye(y);if(y.depthTexture.format===us)Te(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(y.depthTexture.format===Is)Te(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Oe(C){let y=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),le){let he=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,le.removeEventListener("dispose",he)};le.addEventListener("dispose",he),y.__depthDisposeCallback=he}y.__boundDepthTexture=le}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let le=C.texture.mipmaps;le&&le.length>0?pe(y.__webglFramebuffer[0],C):pe(y.__webglFramebuffer,C)}else if(W){y.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[le]),y.__webglDepthbuffer[le]===void 0)y.__webglDepthbuffer[le]=i.createRenderbuffer(),me(y.__webglDepthbuffer[le],C,!1);else{let he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ae)}}else{let le=C.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),me(y.__webglDepthbuffer,C,!1);else{let he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ae)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(C,y,W){let le=n.get(C);y!==void 0&&ye(le.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Oe(C)}function I(C){let y=C.texture,W=n.get(C),le=n.get(y);C.addEventListener("dispose",P);let he=C.textures,ae=C.isWebGLCubeRenderTarget===!0,De=he.length>1;if(De||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=y.version,o.memory.textures++),ae){W.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[_e]=[];for(let w=0;w<y.mipmaps.length;w++)W.__webglFramebuffer[_e][w]=i.createFramebuffer()}else W.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let _e=0;_e<y.mipmaps.length;_e++)W.__webglFramebuffer[_e]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(De)for(let _e=0,w=he.length;_e<w;_e++){let N=n.get(he[_e]);N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Te(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let _e=0;_e<he.length;_e++){let w=he[_e];W.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[_e]);let N=s.convert(w.format,w.colorSpace),B=s.convert(w.type),z=v(w.internalFormat,N,B,w.colorSpace,C.isXRRenderTarget===!0),$=Ye(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,z,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,W.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),me(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,y);for(let _e=0;_e<6;_e++)if(y.mipmaps&&y.mipmaps.length>0)for(let w=0;w<y.mipmaps.length;w++)ye(W.__webglFramebuffer[_e][w],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,w);else ye(W.__webglFramebuffer[_e],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let _e=0,w=he.length;_e<w;_e++){let N=he[_e],B=n.get(N),z=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,B.__webglTexture),Ae(z,N),ye(W.__webglFramebuffer,C,N,i.COLOR_ATTACHMENT0+_e,z,0),m(N)&&p(z)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_e=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,le.__webglTexture),Ae(_e,y),y.mipmaps&&y.mipmaps.length>0)for(let w=0;w<y.mipmaps.length;w++)ye(W.__webglFramebuffer[w],C,y,i.COLOR_ATTACHMENT0,_e,w);else ye(W.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,_e,0);m(y)&&p(_e),t.unbindTexture()}C.depthBuffer&&Oe(C)}function Ke(C){let y=C.textures;for(let W=0,le=y.length;W<le;W++){let he=y[W];if(m(he)){let ae=T(C),De=n.get(he).__webglTexture;t.bindTexture(ae,De),p(ae),t.unbindTexture()}}}let Ne=[],Ue=[];function ve(C){if(C.samples>0){if(Te(C)===!1){let y=C.textures,W=C.width,le=C.height,he=i.COLOR_BUFFER_BIT,ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(C),_e=y.length>1;if(_e)for(let N=0;N<y.length;N++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let w=C.texture.mipmaps;w&&w.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let N=0;N<y.length;N++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[N]);let B=n.get(y[N]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,W,le,0,0,W,le,he,i.NEAREST),c===!0&&(Ne.length=0,Ue.length=0,Ne.push(i.COLOR_ATTACHMENT0+N),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ne.push(ae),Ue.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let N=0;N<y.length;N++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,De.__webglColorRenderbuffer[N]);let B=n.get(y[N]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ye(C){return Math.min(r.maxSamples,C.samples)}function Te(C){let y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Fe(C){let y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function _t(C,y){let W=C.colorSpace,le=C.format,he=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==fr&&W!==Kn&&(it.getTransfer(W)===ct?(le!==On||he!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=k,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=L,this.rebindTextures=Je,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te}function a1(i,e){function t(n,r=Kn){let s,o=it.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Cs)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===yh)return i.RGB;if(n===On)return i.RGBA;if(n===us)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===vh)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===zo||n===ko||n===Vo||n===Go)if(o===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===zo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===zo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Dl||n===Nl||n===Fl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===Ol||n===zl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Bl||n===Ol)return o===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===zl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===Ql||n===jl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===kl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$l)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===tc||n===nc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ec)return o===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===rc||n===sc||n===oc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ic)return s.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function u1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Th(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,T,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,T,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),v=T.envMap,_=T.envMapRotation;v&&(m.envMap.value=v,Ar.copy(_),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),m.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(Ar)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,T,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function f1(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,v){let _=v.program;n.uniformBlockBinding(T,_)}function l(T,v){let _=r[T.id];_===void 0&&(g(T),_=h(T),r[T.id]=_,T.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(T,E);let A=e.render.frame;s[T.id]!==A&&(d(T),s[T.id]=A)}function h(T){let v=u();T.__bindingPointIndex=v;let _=i.createBuffer(),E=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let v=r[T.id],_=T.uniforms,E=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,P=_.length;A<P;A++){let U=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,S=U.length;M<S;M++){let D=U[M];if(f(D,A,M,E)===!0){let k=D.__offset,Y=Array.isArray(D.value)?D.value:[D.value],ne=0;for(let O=0;O<Y.length;O++){let V=Y[O],Z=x(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,k+ne,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,ne),ne+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,v,_,E){let A=T.value,P=v+"_"+_;if(E[P]===void 0)return typeof A=="number"||typeof A=="boolean"?E[P]=A:E[P]=A.clone(),!0;{let U=E[P];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return E[P]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(T){let v=T.uniforms,_=0,E=16;for(let P=0,U=v.length;P<U;P++){let M=Array.isArray(v[P])?v[P]:[v[P]];for(let S=0,D=M.length;S<D;S++){let k=M[S],Y=Array.isArray(k.value)?k.value:[k.value];for(let ne=0,O=Y.length;ne<O;ne++){let V=Y[ne],Z=x(V),L=_%E,j=L%Z.boundary,q=L+j;_+=j,q!==0&&E-q<Z.storage&&(_+=E-q),k.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=Z.storage}}}let A=_%E;return A>0&&(_+=E-A),T.__size=_,T.__cache={},this}function x(T){let v={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(v.boundary=4,v.storage=4):T.isVector2?(v.boundary=8,v.storage=8):T.isVector3||T.isColor?(v.boundary=16,v.storage=12):T.isVector4?(v.boundary=16,v.storage=16):T.isMatrix3?(v.boundary=48,v.storage=48):T.isMatrix4?(v.boundary=64,v.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),v}function m(T){let v=T.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let T in r)i.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var km,Vm,Gm,Hm,Wm,Xm,qm,Ym,Zm,$m,Jm,Km,Qm,jm,e0,t0,n0,i0,r0,s0,o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,x0,_0,y0,v0,M0,S0,b0,T0,w0,E0,A0,C0,R0,I0,U0,P0,L0,D0,N0,F0,B0,O0,z0,k0,V0,G0,H0,W0,X0,q0,Y0,Z0,$0,J0,K0,Q0,j0,eg,tg,ng,ig,rg,sg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,_g,yg,vg,Mg,Sg,bg,Tg,wg,Eg,Ag,Cg,Rg,Ig,Ug,Pg,Lg,Dg,Ng,Fg,Bg,Og,zg,kg,Vg,Gg,Hg,Wg,Xg,qg,Yg,Zg,$g,Jg,Kg,Qg,jg,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,_x,$e,Me,ai,ac,Er,yx,Ps,ed,Rr,Ih,td,Uh,Ph,Lh,Dh,Cr,Us,nd,Ex,hc,Td,od,wd,Ed,Ad,ad,ld,cd,hd,ud,Fh,Bh,Oh,Nh,Ls,b_,T_,pd,cc,L_,D_,F_,W_,kh,Vh,K_,t1,n1,r1,l1,c1,Gh,Hh,Ar,h1,Ds,Ri=zt(()=>{Rh();Rh();km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jm=`#ifdef USE_IRIDESCENCE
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
#endif`,e0=`#ifdef USE_BUMPMAP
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c0=`#define PI 3.141592653589793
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
} // validated`,h0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",x0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,O0=`struct PhysicalMaterial {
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
}`,z0=`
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,sx=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,ax=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,hx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,fx=`#define TOON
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
}`,dx=`uniform float size;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,_x=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:km,alphahash_pars_fragment:Vm,alphamap_fragment:Gm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:$m,begin_vertex:Jm,beginnormal_vertex:Km,bsdfs:Qm,iridescence_fragment:jm,bumpmap_pars_fragment:e0,clipping_planes_fragment:t0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:r0,color_fragment:s0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:l0,common:c0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:f0,displacementmap_vertex:d0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:x0,envmap_fragment:_0,envmap_common_pars_fragment:y0,envmap_pars_fragment:v0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:P0,envmap_vertex:S0,fog_vertex:b0,fog_pars_vertex:T0,fog_fragment:w0,fog_pars_fragment:E0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:C0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:I0,lights_pars_begin:U0,lights_toon_fragment:L0,lights_toon_pars_fragment:D0,lights_phong_fragment:N0,lights_phong_pars_fragment:F0,lights_physical_fragment:B0,lights_physical_pars_fragment:O0,lights_fragment_begin:z0,lights_fragment_maps:k0,lights_fragment_end:V0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:$0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:K0,morphinstance_vertex:Q0,morphcolor_vertex:j0,morphnormal_vertex:eg,morphtarget_pars_vertex:tg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:rg,normal_pars_fragment:sg,normal_pars_vertex:og,normal_vertex:ag,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:_g,roughnessmap_fragment:yg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Sg,shadowmap_vertex:bg,shadowmask_pars_fragment:Tg,skinbase_vertex:wg,skinning_pars_vertex:Eg,skinning_vertex:Ag,skinnormal_vertex:Cg,specularmap_fragment:Rg,specularmap_pars_fragment:Ig,tonemapping_fragment:Ug,tonemapping_pars_fragment:Pg,transmission_fragment:Lg,transmission_pars_fragment:Dg,uv_pars_fragment:Ng,uv_pars_vertex:Fg,uv_vertex:Bg,worldpos_vertex:Og,background_vert:zg,background_frag:kg,backgroundCube_vert:Vg,backgroundCube_frag:Gg,cube_vert:Hg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distanceRGBA_vert:Yg,distanceRGBA_frag:Zg,equirect_vert:$g,equirect_frag:Jg,linedashed_vert:Kg,linedashed_frag:Qg,meshbasic_vert:jg,meshbasic_frag:ex,meshlambert_vert:tx,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:rx,meshnormal_vert:sx,meshnormal_frag:ox,meshphong_vert:ax,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:fx,points_vert:dx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:_x},Me={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ai={basic:{uniforms:ln([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:ln([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ve(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:ln([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:ln([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:ln([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ve(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:ln([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:ln([Me.points,Me.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:ln([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:ln([Me.common,Me.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:ln([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:ln([Me.sprite,Me.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:ln([Me.common,Me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:ln([Me.lights,Me.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ai.physical={uniforms:ln([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};ac={r:0,b:0,g:0},Er=new pn,yx=new ft;Ps=4,ed=[.125,.215,.35,.446,.526,.582],Rr=20,Ih=new Mr,td=new Ve,Uh=null,Ph=0,Lh=0,Dh=!1,Cr=(1+Math.sqrt(5))/2,Us=1/Cr,nd=[new F(-Cr,Us,0),new F(Cr,Us,0),new F(-Us,0,Cr),new F(Us,0,Cr),new F(0,Cr,-Us),new F(0,Cr,Us),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Ex=new F,hc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Ex}=s;Uh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uh,Ph,Lh),this._renderer.xr.enabled=Dh,e.scissorTest=!1,lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===br||e.mapping===Tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Cs,format:On,colorSpace:fr,depthBuffer:!1},r=id(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ax(s)),this._blurMaterial=Cx(s,e,t)}return r}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,Ih)}_sceneToCubeUV(e,t,n,r,s){let c=new sn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(td),u.toneMapping=Ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new bt({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),m=new ot(new Nn,x),p=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,p=!0):(x.color.copy(td),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[v],s.y,s.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[v]));let E=this._cubeSize;lc(r,_*E,v>2?E:0,E,E),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===br||e.mapping===Tr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;lc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ih)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=nd[(r-s-1)%nd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ot(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Rr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Rr;m>Rr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rr}`);let p=[],T=0;for(let P=0;P<Rr;++P){let U=P/x,M=Math.exp(-U*U/2);p.push(M),P===0?T+=M:P<m&&(T+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/T;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let _=this._sizeLods[r],E=3*_*(r>v-Ps?r-v+Ps:0),A=4*(this._cubeSize-_);lc(t,E,A,3*_,2*_),c.setRenderTarget(t),c.render(u,Ih)}};Td=new on,od=new vo(1,1),wd=new mo,Ed=new Za,Ad=new yo,ad=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=t_(t.type)}},Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M_(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;Ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);S_(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};b_=37297,T_=0;pd=new Xe;cc=new F;L_=/^[ \t]*#include +<([\w\d./]+)>/gm;D_=new Map;F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;W_=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vh(e),t.set(e,n)),n}},Vh=class{constructor(e){this.id=W_++,this.code=e,this.usedTimes=0}};K_=0;t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`;r1={[ml]:gl,[xl]:vl,[_l]:Ml,[ur]:yl,[gl]:ml,[vl]:xl,[Ml]:_l,[yl]:ur};l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends Mi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gh,p={},T=t.getContextAttributes(),v=null,_=null,E=[],A=[],P=new Se,U=null,M=new sn;M.viewport=new It;let S=new sn;S.viewport=new It;let D=[M,S],k=new dl,Y=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let se=E[ee];return se===void 0&&(se=new xs,E[ee]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ee){let se=E[ee];return se===void 0&&(se=new xs,E[ee]=se),se.getGripSpace()},this.getHand=function(ee){let se=E[ee];return se===void 0&&(se=new xs,E[ee]=se),se.getHandSpace()};function O(ee){let se=A.indexOf(ee.inputSource);if(se===-1)return;let ye=E[se];ye!==void 0&&(ye.update(ee.inputSource,ee.frame,l||o),ye.dispatchEvent({type:ee.type,data:ee.inputSource}))}function V(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",Z);for(let ee=0;ee<E.length;ee++){let se=A[ee];se!==null&&(A[ee]=null,E[ee].disconnect(se))}Y=null,ne=null,m.reset();for(let ee in p)delete p[ee];e.setRenderTarget(v),f=null,d=null,u=null,r=null,_=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",V),r.addEventListener("inputsourceschange",Z),T.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,me=null,pe=null;T.depth&&(pe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=T.stencil?Is:us,me=T.stencil?Rs:Yi);let Oe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ii(d.textureWidth,d.textureHeight,{format:On,type:$n,depthTexture:new vo(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ii(f.framebufferWidth,f.framebufferHeight,{format:On,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Le.setContext(r),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(ee){for(let se=0;se<ee.removed.length;se++){let ye=ee.removed[se],me=A.indexOf(ye);me>=0&&(A[me]=null,E[me].disconnect(ye))}for(let se=0;se<ee.added.length;se++){let ye=ee.added[se],me=A.indexOf(ye);if(me===-1){for(let Oe=0;Oe<E.length;Oe++)if(Oe>=A.length){A.push(ye),me=Oe;break}else if(A[Oe]===null){A[Oe]=ye,me=Oe;break}if(me===-1)break}let pe=E[me];pe&&pe.connect(ye)}}let L=new F,j=new F;function q(ee,se,ye){L.setFromMatrixPosition(se.matrixWorld),j.setFromMatrixPosition(ye.matrixWorld);let me=L.distanceTo(j),pe=se.projectionMatrix.elements,Oe=ye.projectionMatrix.elements,Je=pe[14]/(pe[10]-1),I=pe[14]/(pe[10]+1),Ke=(pe[9]+1)/pe[5],Ne=(pe[9]-1)/pe[5],Ue=(pe[8]-1)/pe[0],ve=(Oe[8]+1)/Oe[0],Ye=Je*Ue,Te=Je*ve,Fe=me/(-Ue+ve),_t=Fe*-Ue;if(se.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(_t),ee.translateZ(Fe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),pe[10]===-1)ee.projectionMatrix.copy(se.projectionMatrix),ee.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let yt=Je+Fe,C=I+Fe,y=Ye-_t,W=Te+(me-_t),le=Ke*I/C*yt,he=Ne*I/C*yt;ee.projectionMatrix.makePerspective(y,W,le,he,yt,C),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ce(ee,se){se===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(se.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let se=ee.near,ye=ee.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),k.near=S.near=M.near=se,k.far=S.far=M.far=ye,(Y!==k.near||ne!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),Y=k.near,ne=k.far),k.layers.mask=ee.layers.mask|6,M.layers.mask=k.layers.mask&3,S.layers.mask=k.layers.mask&5;let me=ee.parent,pe=k.cameras;ce(k,me);for(let Oe=0;Oe<pe.length;Oe++)ce(pe[Oe],me);pe.length===2?q(k,M,S):k.projectionMatrix.copy(M.projectionMatrix),Ae(ee,k,me)};function Ae(ee,se,ye){ye===null?ee.matrix.copy(se.matrixWorld):(ee.matrix.copy(ye.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(se.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(se.projectionMatrix),ee.projectionMatrixInverse.copy(se.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Xa*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ee){c=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(ee){return p[ee]};let Re=null;function Ie(ee,se){if(h=se.getViewerPose(l||o),g=se,h!==null){let ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let me=!1;ye.length!==k.cameras.length&&(k.cameras.length=0,me=!0);for(let I=0;I<ye.length;I++){let Ke=ye[I],Ne=null;if(f!==null)Ne=f.getViewport(Ke);else{let ve=u.getViewSubImage(d,Ke);Ne=ve.viewport,I===0&&(e.setRenderTargetTextures(_,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(_))}let Ue=D[I];Ue===void 0&&(Ue=new sn,Ue.layers.enable(I),Ue.viewport=new It,D[I]=Ue),Ue.matrix.fromArray(Ke.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Ke.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),I===0&&(k.matrix.copy(Ue.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),me===!0&&k.cameras.push(Ue)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(ye[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<ye.length;I++){let Ke=ye[I].camera;if(Ke){let Ne=p[Ke];Ne||(Ne=new Mo,p[Ke]=Ne);let Ue=u.getCameraImage(Ke);Ne.sourceTexture=Ue}}}}for(let ye=0;ye<E.length;ye++){let me=A[ye],pe=E[ye];me!==null&&pe!==void 0&&pe.update(me,se,l||o)}Re&&Re(ee,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let Le=new bd;Le.setAnimationLoop(Ie),this.setAnimationLoop=function(ee){Re=ee},this.dispose=function(){}}},Ar=new pn,h1=new ft;Ds=class{constructor(e={}){let{canvas:t=Wf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,T=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Bt;let A=0,P=0,U=null,M=-1,S=null,D=new It,k=new It,Y=null,ne=new Ve(0),O=0,V=t.width,Z=t.height,L=1,j=null,q=null,ce=new It(0,0,V,Z),Ae=new It(0,0,V,Z),Re=!1,Ie=new ys,Le=!1,ee=!1,se=new ft,ye=new F,me=new It,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Je(){return U===null?L:1}let I=n;function Ke(b,G){return t.getContext(b,G)}try{let b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",re,!1),I===null){let G="webgl2";if(I=Ke(G,b),I===null)throw Ke(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ne,Ue,ve,Ye,Te,Fe,_t,yt,C,y,W,le,he,ae,De,_e,w,N,B,z,$,K,X,ue;function R(){Ne=new Ix(I),Ne.init(),K=new a1(I,Ne),Ue=new bx(I,Ne,e,K),ve=new s1(I,Ne),Ue.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),Ye=new Lx(I),Te=new q_,Fe=new o1(I,Ne,ve,Te,Ue,K,Ye),_t=new wx(_),yt=new Rx(_),C=new zm(I),X=new Mx(I,C),y=new Ux(I,C,Ye,X),W=new Nx(I,y,C,Ye),B=new Dx(I,Ue,Fe),_e=new Tx(Te),le=new X_(_,_t,yt,Ne,Ue,X,_e),he=new u1(_,Te),ae=new Z_,De=new e1(Ne),N=new vx(_,_t,yt,ve,W,f,c),w=new i1(_,W,Ue),ue=new f1(I,Ye,Ue,ve),z=new Sx(I,Ne,Ye),$=new Px(I,Ne,Ye),Ye.programs=le.programs,_.capabilities=Ue,_.extensions=Ne,_.properties=Te,_.renderLists=ae,_.shadowMap=w,_.state=ve,_.info=Ye}R();let J=new Hh(_,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=Ne.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ne.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(b){b!==void 0&&(L=b,this.setSize(V,Z,!1))},this.getSize=function(b){return b.set(V,Z)},this.setSize=function(b,G,te=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,Z=G,t.width=Math.floor(b*L),t.height=Math.floor(G*L),te===!0&&(t.style.width=b+"px",t.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(V*L,Z*L).floor()},this.setDrawingBufferSize=function(b,G,te){V=b,Z=G,L=te,t.width=Math.floor(b*te),t.height=Math.floor(G*te),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(ce)},this.setViewport=function(b,G,te,ie){b.isVector4?ce.set(b.x,b.y,b.z,b.w):ce.set(b,G,te,ie),ve.viewport(D.copy(ce).multiplyScalar(L).round())},this.getScissor=function(b){return b.copy(Ae)},this.setScissor=function(b,G,te,ie){b.isVector4?Ae.set(b.x,b.y,b.z,b.w):Ae.set(b,G,te,ie),ve.scissor(k.copy(Ae).multiplyScalar(L).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(b){ve.setScissorTest(Re=b)},this.setOpaqueSort=function(b){j=b},this.setTransparentSort=function(b){q=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,te=!0){let ie=0;if(b){let H=!1;if(U!==null){let ge=U.texture.format;H=ge===Pl||ge===Ul||ge===Il}if(H){let ge=U.texture.type,be=ge===$n||ge===Yi||ge===As||ge===Rs||ge===Al||ge===Cl,Pe=N.getClearColor(),Ce=N.getClearAlpha(),ke=Pe.r,He=Pe.g,Be=Pe.b;be?(g[0]=ke,g[1]=He,g[2]=Be,g[3]=Ce,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=ke,x[1]=He,x[2]=Be,x[3]=Ce,I.clearBufferiv(I.COLOR,0,x))}else ie|=I.COLOR_BUFFER_BIT}G&&(ie|=I.DEPTH_BUFFER_BIT),te&&(ie|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",re,!1),N.dispose(),ae.dispose(),De.dispose(),Te.dispose(),_t.dispose(),yt.dispose(),W.dispose(),X.dispose(),ue.dispose(),le.dispose(),J.dispose(),J.removeEventListener("sessionstart",Zt),J.removeEventListener("sessionend",la),en.stop()};function oe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let b=Ye.autoReset,G=w.enabled,te=w.autoUpdate,ie=w.needsUpdate,H=w.type;R(),Ye.autoReset=b,w.enabled=G,w.autoUpdate=te,w.needsUpdate=ie,w.type=H}function re(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Q(b){let G=b.target;G.removeEventListener("dispose",Q),xe(G)}function xe(b){we(b),Te.remove(b)}function we(b){let G=Te.get(b).programs;G!==void 0&&(G.forEach(function(te){le.releaseProgram(te)}),b.isShaderMaterial&&le.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,te,ie,H,ge){G===null&&(G=pe);let be=H.isMesh&&H.matrixWorld.determinant()<0,Pe=Tp(b,G,te,ie,H);ve.setMaterial(ie,be);let Ce=te.index,ke=1;if(ie.wireframe===!0){if(Ce=y.getWireframeAttribute(te),Ce===void 0)return;ke=2}let He=te.drawRange,Be=te.attributes.position,tt=He.start*ke,ht=(He.start+He.count)*ke;ge!==null&&(tt=Math.max(tt,ge.start*ke),ht=Math.min(ht,(ge.start+ge.count)*ke)),Ce!==null?(tt=Math.max(tt,0),ht=Math.min(ht,Ce.count)):Be!=null&&(tt=Math.max(tt,0),ht=Math.min(ht,Be.count));let Pt=ht-tt;if(Pt<0||Pt===1/0)return;X.setup(H,ie,Pe,te,Ce);let Mt,dt=z;if(Ce!==null&&(Mt=C.get(Ce),dt=$,dt.setIndex(Mt)),H.isMesh)ie.wireframe===!0?(ve.setLineWidth(ie.wireframeLinewidth*Je()),dt.setMode(I.LINES)):dt.setMode(I.TRIANGLES);else if(H.isLine){let ze=ie.linewidth;ze===void 0&&(ze=1),ve.setLineWidth(ze*Je()),H.isLineSegments?dt.setMode(I.LINES):H.isLineLoop?dt.setMode(I.LINE_LOOP):dt.setMode(I.LINE_STRIP)}else H.isPoints?dt.setMode(I.POINTS):H.isSprite&&dt.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))dt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ze=H._multiDrawStarts,At=H._multiDrawCounts,st=H._multiDrawCount,yn=Ce?C.get(Ce).bytesPerElement:1,Gr=Te.get(ie).currentProgram.getUniforms();for(let vn=0;vn<st;vn++)Gr.setValue(I,"_gl_DrawID",vn),dt.render(ze[vn]/yn,At[vn])}else if(H.isInstancedMesh)dt.renderInstances(tt,Pt,H.count);else if(te.isInstancedBufferGeometry){let ze=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,At=Math.min(te.instanceCount,ze);dt.renderInstances(tt,Pt,At)}else dt.render(tt,Pt)};function Ze(b,G,te){b.transparent===!0&&b.side===Jt&&b.forceSinglePass===!1?(b.side=kt,b.needsUpdate=!0,ha(b,G,te),b.side=vi,b.needsUpdate=!0,ha(b,G,te),b.side=Jt):ha(b,G,te)}this.compile=function(b,G,te=null){te===null&&(te=b),p=De.get(te),p.init(G),v.push(p),te.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),b!==te&&b.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let ie=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ge=H.material;if(ge)if(Array.isArray(ge))for(let be=0;be<ge.length;be++){let Pe=ge[be];Ze(Pe,te,H),ie.add(Pe)}else Ze(ge,te,H),ie.add(ge)}),p=v.pop(),ie},this.compileAsync=function(b,G,te=null){let ie=this.compile(b,G,te);return new Promise(H=>{function ge(){if(ie.forEach(function(be){Te.get(be).currentProgram.isReady()&&ie.delete(be)}),ie.size===0){H(b);return}setTimeout(ge,10)}Ne.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ge=null;function Yt(b){Ge&&Ge(b)}function Zt(){en.stop()}function la(){en.start()}let en=new bd;en.setAnimationLoop(Yt),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(b){Ge=b,J.setAnimationLoop(b),b===null?en.stop():en.start()},J.addEventListener("sessionstart",Zt),J.addEventListener("sessionend",la),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(G),G=J.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,G,U),p=De.get(b,v.length),p.init(G),v.push(p),se.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ie.setFromProjectionMatrix(se,qn,G.reversedDepth),ee=this.localClippingEnabled,Le=_e.init(this.clippingPlanes,ee),m=ae.get(b,T.length),m.init(),T.push(m),J.enabled===!0&&J.isPresenting===!0){let ge=_.xr.getDepthSensingMesh();ge!==null&&nr(ge,G,-1/0,_.sortObjects)}nr(b,G,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(j,q),Oe=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Oe&&N.addToRenderList(m,b),this.info.render.frame++,Le===!0&&_e.beginShadows();let te=p.state.shadowsArray;w.render(te,b,G),Le===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,H=m.transmissive;if(p.setupLights(),G.isArrayCamera){let ge=G.cameras;if(H.length>0)for(let be=0,Pe=ge.length;be<Pe;be++){let Ce=ge[be];mu(ie,H,b,Ce)}Oe&&N.render(b);for(let be=0,Pe=ge.length;be<Pe;be++){let Ce=ge[be];ui(m,b,Ce,Ce.viewport)}}else H.length>0&&mu(ie,H,b,G),Oe&&N.render(b),ui(m,b,G);U!==null&&P===0&&(Fe.updateMultisampleRenderTarget(U),Fe.updateRenderTargetMipmap(U)),b.isScene===!0&&b.onAfterRender(_,b,G),X.resetDefaultState(),M=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],Le===!0&&_e.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function nr(b,G,te,ie){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)te=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ie.intersectsSprite(b)){ie&&me.setFromMatrixPosition(b.matrixWorld).applyMatrix4(se);let be=W.update(b),Pe=b.material;Pe.visible&&m.push(b,be,Pe,te,me.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ie.intersectsObject(b))){let be=W.update(b),Pe=b.material;if(ie&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),me.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),me.copy(be.boundingSphere.center)),me.applyMatrix4(b.matrixWorld).applyMatrix4(se)),Array.isArray(Pe)){let Ce=be.groups;for(let ke=0,He=Ce.length;ke<He;ke++){let Be=Ce[ke],tt=Pe[Be.materialIndex];tt&&tt.visible&&m.push(b,be,tt,te,me.z,Be)}}else Pe.visible&&m.push(b,be,Pe,te,me.z,null)}}let ge=b.children;for(let be=0,Pe=ge.length;be<Pe;be++)nr(ge[be],G,te,ie)}function ui(b,G,te,ie){let H=b.opaque,ge=b.transmissive,be=b.transparent;p.setupLightsView(te),Le===!0&&_e.setGlobalState(_.clippingPlanes,te),ie&&ve.viewport(D.copy(ie)),H.length>0&&ca(H,G,te),ge.length>0&&ca(ge,G,te),be.length>0&&ca(be,G,te),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function mu(b,G,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new ii(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Cs:$n,minFilter:qi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ge=p.state.transmissionRenderTarget[ie.id],be=ie.viewport||D;ge.setSize(be.z*_.transmissionResolutionScale,be.w*_.transmissionResolutionScale);let Pe=_.getRenderTarget(),Ce=_.getActiveCubeFace(),ke=_.getActiveMipmapLevel();_.setRenderTarget(ge),_.getClearColor(ne),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),Oe&&N.render(te);let He=_.toneMapping;_.toneMapping=Ci;let Be=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),Le===!0&&_e.setGlobalState(_.clippingPlanes,ie),ca(b,te,ie),Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ht=0,Pt=G.length;ht<Pt;ht++){let Mt=G[ht],dt=Mt.object,ze=Mt.geometry,At=Mt.material,st=Mt.group;if(At.side===Jt&&dt.layers.test(ie.layers)){let yn=At.side;At.side=kt,At.needsUpdate=!0,gu(dt,te,ie,ze,At,st),At.side=yn,At.needsUpdate=!0,tt=!0}}tt===!0&&(Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge))}_.setRenderTarget(Pe,Ce,ke),_.setClearColor(ne,O),Be!==void 0&&(ie.viewport=Be),_.toneMapping=He}function ca(b,G,te){let ie=G.isScene===!0?G.overrideMaterial:null;for(let H=0,ge=b.length;H<ge;H++){let be=b[H],Pe=be.object,Ce=be.geometry,ke=be.group,He=be.material;He.allowOverride===!0&&ie!==null&&(He=ie),Pe.layers.test(te.layers)&&gu(Pe,G,te,Ce,He,ke)}}function gu(b,G,te,ie,H,ge){b.onBeforeRender(_,G,te,ie,H,ge),b.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(_,G,te,ie,b,ge),H.transparent===!0&&H.side===Jt&&H.forceSinglePass===!1?(H.side=kt,H.needsUpdate=!0,_.renderBufferDirect(te,G,ie,H,b,ge),H.side=vi,H.needsUpdate=!0,_.renderBufferDirect(te,G,ie,H,b,ge),H.side=Jt):_.renderBufferDirect(te,G,ie,H,b,ge),b.onAfterRender(_,G,te,ie,H,ge)}function ha(b,G,te){G.isScene!==!0&&(G=pe);let ie=Te.get(b),H=p.state.lights,ge=p.state.shadowsArray,be=H.state.version,Pe=le.getParameters(b,H.state,ge,G,te),Ce=le.getProgramCacheKey(Pe),ke=ie.programs;ie.environment=b.isMeshStandardMaterial?G.environment:null,ie.fog=G.fog,ie.envMap=(b.isMeshStandardMaterial?yt:_t).get(b.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,ke===void 0&&(b.addEventListener("dispose",Q),ke=new Map,ie.programs=ke);let He=ke.get(Ce);if(He!==void 0){if(ie.currentProgram===He&&ie.lightsStateVersion===be)return _u(b,Pe),He}else Pe.uniforms=le.getUniforms(b),b.onBeforeCompile(Pe,_),He=le.acquireProgram(Pe,Ce),ke.set(Ce,He),ie.uniforms=Pe.uniforms;let Be=ie.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Be.clippingPlanes=_e.uniform),_u(b,Pe),ie.needsLights=Ep(b),ie.lightsStateVersion=be,ie.needsLights&&(Be.ambientLightColor.value=H.state.ambient,Be.lightProbe.value=H.state.probe,Be.directionalLights.value=H.state.directional,Be.directionalLightShadows.value=H.state.directionalShadow,Be.spotLights.value=H.state.spot,Be.spotLightShadows.value=H.state.spotShadow,Be.rectAreaLights.value=H.state.rectArea,Be.ltc_1.value=H.state.rectAreaLTC1,Be.ltc_2.value=H.state.rectAreaLTC2,Be.pointLights.value=H.state.point,Be.pointLightShadows.value=H.state.pointShadow,Be.hemisphereLights.value=H.state.hemi,Be.directionalShadowMap.value=H.state.directionalShadowMap,Be.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Be.spotShadowMap.value=H.state.spotShadowMap,Be.spotLightMatrix.value=H.state.spotLightMatrix,Be.spotLightMap.value=H.state.spotLightMap,Be.pointShadowMap.value=H.state.pointShadowMap,Be.pointShadowMatrix.value=H.state.pointShadowMatrix),ie.currentProgram=He,ie.uniformsList=null,He}function xu(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=Ls.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function _u(b,G){let te=Te.get(b);te.outputColorSpace=G.outputColorSpace,te.batching=G.batching,te.batchingColor=G.batchingColor,te.instancing=G.instancing,te.instancingColor=G.instancingColor,te.instancingMorph=G.instancingMorph,te.skinning=G.skinning,te.morphTargets=G.morphTargets,te.morphNormals=G.morphNormals,te.morphColors=G.morphColors,te.morphTargetsCount=G.morphTargetsCount,te.numClippingPlanes=G.numClippingPlanes,te.numIntersection=G.numClipIntersection,te.vertexAlphas=G.vertexAlphas,te.vertexTangents=G.vertexTangents,te.toneMapping=G.toneMapping}function Tp(b,G,te,ie,H){G.isScene!==!0&&(G=pe),Fe.resetTextureUnits();let ge=G.fog,be=ie.isMeshStandardMaterial?G.environment:null,Pe=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:fr,Ce=(ie.isMeshStandardMaterial?yt:_t).get(ie.envMap||be),ke=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,He=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Be=!!te.morphAttributes.position,tt=!!te.morphAttributes.normal,ht=!!te.morphAttributes.color,Pt=Ci;ie.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Pt=_.toneMapping);let Mt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,dt=Mt!==void 0?Mt.length:0,ze=Te.get(ie),At=p.state.lights;if(Le===!0&&(ee===!0||b!==S)){let cn=b===S&&ie.id===M;_e.setState(ie,b,cn)}let st=!1;ie.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==At.state.version||ze.outputColorSpace!==Pe||H.isBatchedMesh&&ze.batching===!1||!H.isBatchedMesh&&ze.batching===!0||H.isBatchedMesh&&ze.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ze.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ze.instancing===!1||!H.isInstancedMesh&&ze.instancing===!0||H.isSkinnedMesh&&ze.skinning===!1||!H.isSkinnedMesh&&ze.skinning===!0||H.isInstancedMesh&&ze.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ze.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ze.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ze.instancingMorph===!1&&H.morphTexture!==null||ze.envMap!==Ce||ie.fog===!0&&ze.fog!==ge||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==_e.numPlanes||ze.numIntersection!==_e.numIntersection)||ze.vertexAlphas!==ke||ze.vertexTangents!==He||ze.morphTargets!==Be||ze.morphNormals!==tt||ze.morphColors!==ht||ze.toneMapping!==Pt||ze.morphTargetsCount!==dt)&&(st=!0):(st=!0,ze.__version=ie.version);let yn=ze.currentProgram;st===!0&&(yn=ha(ie,G,H));let Gr=!1,vn=!1,Qs=!1,Ct=yn.getUniforms(),In=ze.uniforms;if(ve.useProgram(yn.program)&&(Gr=!0,vn=!0,Qs=!0),ie.id!==M&&(M=ie.id,vn=!0),Gr||S!==b){ve.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ct.setValue(I,"projectionMatrix",b.projectionMatrix),Ct.setValue(I,"viewMatrix",b.matrixWorldInverse);let fn=Ct.map.cameraPosition;fn!==void 0&&fn.setValue(I,ye.setFromMatrixPosition(b.matrixWorld)),Ue.logarithmicDepthBuffer&&Ct.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Ct.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,vn=!0,Qs=!0)}if(H.isSkinnedMesh){Ct.setOptional(I,H,"bindMatrix"),Ct.setOptional(I,H,"bindMatrixInverse");let cn=H.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Ct.setValue(I,"boneTexture",cn.boneTexture,Fe))}H.isBatchedMesh&&(Ct.setOptional(I,H,"batchingTexture"),Ct.setValue(I,"batchingTexture",H._matricesTexture,Fe),Ct.setOptional(I,H,"batchingIdTexture"),Ct.setValue(I,"batchingIdTexture",H._indirectTexture,Fe),Ct.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&Ct.setValue(I,"batchingColorTexture",H._colorsTexture,Fe));let Un=te.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&B.update(H,te,yn),(vn||ze.receiveShadow!==H.receiveShadow)&&(ze.receiveShadow=H.receiveShadow,Ct.setValue(I,"receiveShadow",H.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(In.envMap.value=Ce,In.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&G.environment!==null&&(In.envMapIntensity.value=G.environmentIntensity),vn&&(Ct.setValue(I,"toneMappingExposure",_.toneMappingExposure),ze.needsLights&&wp(In,Qs),ge&&ie.fog===!0&&he.refreshFogUniforms(In,ge),he.refreshMaterialUniforms(In,ie,L,Z,p.state.transmissionRenderTarget[b.id]),Ls.upload(I,xu(ze),In,Fe)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Ls.upload(I,xu(ze),In,Fe),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Ct.setValue(I,"center",H.center),Ct.setValue(I,"modelViewMatrix",H.modelViewMatrix),Ct.setValue(I,"normalMatrix",H.normalMatrix),Ct.setValue(I,"modelMatrix",H.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let cn=ie.uniformsGroups;for(let fn=0,Mc=cn.length;fn<Mc;fn++){let ir=cn[fn];ue.update(ir,yn),ue.bind(ir,yn)}}return yn}function wp(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function Ep(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(b,G,te){let ie=Te.get(b);ie.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Te.get(b.texture).__webglTexture=G,Te.get(b.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:te,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){let te=Te.get(b);te.__webglFramebuffer=G,te.__useDefaultFramebuffer=G===void 0};let Ap=I.createFramebuffer();this.setRenderTarget=function(b,G=0,te=0){U=b,A=G,P=te;let ie=!0,H=null,ge=!1,be=!1;if(b){let Ce=Te.get(b);if(Ce.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(I.FRAMEBUFFER,null),ie=!1;else if(Ce.__webglFramebuffer===void 0)Fe.setupRenderTarget(b);else if(Ce.__hasExternalTextures)Fe.rebindTextures(b,Te.get(b.texture).__webglTexture,Te.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Be=b.depthTexture;if(Ce.__boundDepthTexture!==Be){if(Be!==null&&Te.has(Be)&&(b.width!==Be.image.width||b.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(b)}}let ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(be=!0);let He=Te.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[G])?H=He[G][te]:H=He[G],ge=!0):b.samples>0&&Fe.useMultisampledRTT(b)===!1?H=Te.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?H=He[te]:H=He,D.copy(b.viewport),k.copy(b.scissor),Y=b.scissorTest}else D.copy(ce).multiplyScalar(L).floor(),k.copy(Ae).multiplyScalar(L).floor(),Y=Re;if(te!==0&&(H=Ap),ve.bindFramebuffer(I.FRAMEBUFFER,H)&&ie&&ve.drawBuffers(b,H),ve.viewport(D),ve.scissor(k),ve.setScissorTest(Y),ge){let Ce=Te.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ce.__webglTexture,te)}else if(be){let Ce=G;for(let ke=0;ke<b.textures.length;ke++){let He=Te.get(b.textures[ke]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ke,He.__webglTexture,te,Ce)}}else if(b!==null&&te!==0){let Ce=Te.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ce.__webglTexture,te)}M=-1},this.readRenderTargetPixels=function(b,G,te,ie,H,ge,be,Pe=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&be!==void 0&&(Ce=Ce[be]),Ce){ve.bindFramebuffer(I.FRAMEBUFFER,Ce);try{let ke=b.textures[Pe],He=ke.format,Be=ke.type;if(!Ue.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-ie&&te>=0&&te<=b.height-H&&(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pe),I.readPixels(G,te,ie,H,K.convert(He),K.convert(Be),ge))}finally{let ke=U!==null?Te.get(U).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(b,G,te,ie,H,ge,be,Pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&be!==void 0&&(Ce=Ce[be]),Ce)if(G>=0&&G<=b.width-ie&&te>=0&&te<=b.height-H){ve.bindFramebuffer(I.FRAMEBUFFER,Ce);let ke=b.textures[Pe],He=ke.format,Be=ke.type;if(!Ue.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,tt),I.bufferData(I.PIXEL_PACK_BUFFER,ge.byteLength,I.STREAM_READ),b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pe),I.readPixels(G,te,ie,H,K.convert(He),K.convert(Be),0);let ht=U!==null?Te.get(U).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,ht);let Pt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Xf(I,Pt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,tt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ge),I.deleteBuffer(tt),I.deleteSync(Pt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,te=0){let ie=Math.pow(2,-te),H=Math.floor(b.image.width*ie),ge=Math.floor(b.image.height*ie),be=G!==null?G.x:0,Pe=G!==null?G.y:0;Fe.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,te,0,0,be,Pe,H,ge),ve.unbindTexture()};let Cp=I.createFramebuffer(),Rp=I.createFramebuffer();this.copyTextureToTexture=function(b,G,te=null,ie=null,H=0,ge=null){ge===null&&(H!==0?(ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=H,H=0):ge=0);let be,Pe,Ce,ke,He,Be,tt,ht,Pt,Mt=b.isCompressedTexture?b.mipmaps[ge]:b.image;if(te!==null)be=te.max.x-te.min.x,Pe=te.max.y-te.min.y,Ce=te.isBox3?te.max.z-te.min.z:1,ke=te.min.x,He=te.min.y,Be=te.isBox3?te.min.z:0;else{let Un=Math.pow(2,-H);be=Math.floor(Mt.width*Un),Pe=Math.floor(Mt.height*Un),b.isDataArrayTexture?Ce=Mt.depth:b.isData3DTexture?Ce=Math.floor(Mt.depth*Un):Ce=1,ke=0,He=0,Be=0}ie!==null?(tt=ie.x,ht=ie.y,Pt=ie.z):(tt=0,ht=0,Pt=0);let dt=K.convert(G.format),ze=K.convert(G.type),At;G.isData3DTexture?(Fe.setTexture3D(G,0),At=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Fe.setTexture2DArray(G,0),At=I.TEXTURE_2D_ARRAY):(Fe.setTexture2D(G,0),At=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let st=I.getParameter(I.UNPACK_ROW_LENGTH),yn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Gr=I.getParameter(I.UNPACK_SKIP_PIXELS),vn=I.getParameter(I.UNPACK_SKIP_ROWS),Qs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ke),I.pixelStorei(I.UNPACK_SKIP_ROWS,He),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Be);let Ct=b.isDataArrayTexture||b.isData3DTexture,In=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){let Un=Te.get(b),cn=Te.get(G),fn=Te.get(Un.__renderTarget),Mc=Te.get(cn.__renderTarget);ve.bindFramebuffer(I.READ_FRAMEBUFFER,fn.__webglFramebuffer),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,Mc.__webglFramebuffer);for(let ir=0;ir<Ce;ir++)Ct&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(b).__webglTexture,H,Be+ir),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(G).__webglTexture,ge,Pt+ir)),I.blitFramebuffer(ke,He,be,Pe,tt,ht,be,Pe,I.DEPTH_BUFFER_BIT,I.NEAREST);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Te.has(b)){let Un=Te.get(b),cn=Te.get(G);ve.bindFramebuffer(I.READ_FRAMEBUFFER,Cp),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,Rp);for(let fn=0;fn<Ce;fn++)Ct?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Un.__webglTexture,H,Be+fn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Un.__webglTexture,H),In?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,cn.__webglTexture,ge,Pt+fn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,cn.__webglTexture,ge),H!==0?I.blitFramebuffer(ke,He,be,Pe,tt,ht,be,Pe,I.COLOR_BUFFER_BIT,I.NEAREST):In?I.copyTexSubImage3D(At,ge,tt,ht,Pt+fn,ke,He,be,Pe):I.copyTexSubImage2D(At,ge,tt,ht,ke,He,be,Pe);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else In?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(At,ge,tt,ht,Pt,be,Pe,Ce,dt,ze,Mt.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(At,ge,tt,ht,Pt,be,Pe,Ce,dt,Mt.data):I.texSubImage3D(At,ge,tt,ht,Pt,be,Pe,Ce,dt,ze,Mt):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ge,tt,ht,be,Pe,dt,ze,Mt.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ge,tt,ht,Mt.width,Mt.height,dt,Mt.data):I.texSubImage2D(I.TEXTURE_2D,ge,tt,ht,be,Pe,dt,ze,Mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,st),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,yn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gr),I.pixelStorei(I.UNPACK_SKIP_ROWS,vn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Qs),ge===0&&G.generateMipmaps&&I.generateMipmap(At),ve.unbindTexture()},this.initRenderTarget=function(b){Te.get(b).__webglFramebuffer===void 0&&Fe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Fe.setTextureCube(b,0):b.isData3DTexture?Fe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Fe.setTexture2DArray(b,0):Fe.setTexture2D(b,0),ve.unbindTexture()},this.resetState=function(){A=0,P=0,U=null,ve.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}});var Rd,Cd=zt(()=>{Rd="data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/+2DAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAB8AACCnAA8PDxgYGCAgICcnJy8vLy84ODhAQEBISEhPT09PWFhYYGBgaGhob29vd3d3d4CAgIiIiJCQkJeXl5egoKCoqKiwsLC3t7e/v7+/yMjI0NDQ2NjY39/f3+jo6PDw8Pj4+P///wAAAABMYXZjNjMuMS4AAAAAAAAiLQAAAAAkBlQAAAAAAAAgp3DgczQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+2DEAAALiEKy1PeAAgsfJbc1IAAEgCiMoGslZC0eTwI4GAqRbCSG+TtC0gLYOBxFsJY4q9n3AiSqxkyxs8cQBmCDsHygIAAEAwJwfg+fBAMygIDQwJz4g/5c+oEHBj/9f/xA4MCc+CBQ4Jz/6onPh9PO4SuUWi8biYNhMAgDPTwocj2zjhSrGAYsgE9Qg1Iv/vytxmzIRkxZgISC1HEACdJ8Zwgoknm5mX0wwOJeHpCT/HWKDHePgdoegAaIIjAywARfzcxMls45YyA1yXE/EQ/tQWt2SPlFR4yJD/0GdBk9i+Xj7GxkEf/gJBwiw5//7l8XARAjWEQ5Ckym8mWoS0F0CjL/+2LECIAPdIM//ZeAIeS0aqmEiwoGWZkDADVNRyFTTvTYgWACcQxwQEGA+zmL4lFe+bVfEj6hw2otgOQfivLZGZIk22PV//6e+6R2et49s6hsmgfMCVK2GmgILgEWBMBm5JF6Vtq4eKKBB5tFfQBCZcG7o25D9f+paAfKBEHwjJJTSkdignyJ/S9fXHRBT2dM0CEDj8gC1CoigrP1psulcMOA8iJjyyON1ofppZzcq3MQ49bF6d+6ftLW14rYT9CuiJ21A5VKLkbEdSU5BAhWIRLFuQo4sadBR6u/+r//yIAK56I3S36uv/////+v/S8AUIJHZxZjninAAAA1hp67M4P5Hoyk//tgxAaADw0hVa0UeQHHJm108o5iaWlKA8Yccv8ZM8YiOo0YsmAjaQbWl8jUgzplQJOhV4CIkRd4JVEH2d+U9qUN+UVmKz+OWt4foQlUVhQQAEXO4IOZVO89c5markoKvuR+czZpRBAKPU+5/dHhGdDI0eJu74Qgbi/Du/////KVAAAAEBOSSyFHhvoS86ZVAoFIMpUj1syWjLlNjoeqVD4O72FBF1ca6oHG/3It6HYQARnMCB8HYPyQHFt8/LBCMunDEJ6iwgiwq5gYsIIfW8REZF6hbDk8IoUOFRzOEHoGHFu4sxjuCBwYS6ooZ+KqnMiq8aAAAIKUjljJ8cAQBUcTEKBJ//tgxAkAD0WJb6Y9DhHQsO09hJYQDgF0Ibi44sUGBxqxArZY2x9jywx9GLoQt//+kJctxRPeH+NSFBmnKEAf6QlMObieEMEGo7VQbvb+/TvTcz7+vV/FMsE2OhwcQwejuQjKKPayxqd9790XUmmfx/b/C6RHfy31CEIcbqVsMwAAAAAlN1z1Xknlh032IyNUkfWs0BqrrIlxR2mmtaFqupA00SBdv/0XxZcmQGlw8Z2J/Nfciih0WIkHqQUVBNk/1NajulbzKZqnDjjXUptqMjyp+epM6WZ3VUWQr8n9PoX9ZiOY7jByMo1lMD4wgeAK+2qTIQAAAAAEBcnosQVkpZAytzsC//tgxAmBDrkvXcygdsHcsKw5hJYRBMDOmIUBRTTBBIZAZRkpJlzF6m5VG6MLgNtaeHYS7NH8jf1h0XfUOg6pp//GWtS9xdQ+HHByCrg6f8//y+feFH87uMp4tC4f587M+yF1uVn/zcy5w6U/gPzxy6+pq4edPvgSnAwAESbwrvEr6o2DTb06CdSwuUHPXEHPYeqULgOHFr0j6CMB4oy8HFoAuZBAAzSABkZn+iK5Ciy3cUqHyCIpQoQkUUeiks9kWVL7vnGCiuR9yN1SjvRN1OLKvVGkWQ53IjorXT/SiUdGz8vkUXRsp485xMvXpx+yMAAAAAAABph4s2wu+8UTfNJBNwlJ//tixAsBD32PX8yYVonLmWv5hiIYMxUkCXsjeO5FpAgcMCVqZ7KKWS0cSoZXDL/5x12HxgezXAg6Gzr7/22W29e3SlYHnmFwIG6XVzkrsRXclruCRjqaZtFSvf6GZDrY1NXNK5JSKZUZ7Ov+u21rfR5Lp9zUIiVChKUfaEAACCAwYyuq4Dow61NjDSQudpIK4ZwiSmc0BaqnCuEBMNQzGYgfItAfoVj0vDZAKJuaOE9Y7DX5qDZp2Uq66ZCBJFHwKjwdn5l7ub/9one4ngbdOxUB4Iwr9YCQA7wKKtDc0WHmCfxT16WncRBNihKfpfh0AAAAAJJpuRuFcTBL1YZxoJtdEHhFuP/7YMQMAA1Ey2vnpK7Bm7HuPPMWEMcQ6pLx61WVEfDzZKTPu0JY8YCaLvpwmQx3omRz0Qg1nbEWmE0OFGFUd1fHZln3R7NVBpXFUE57tycVBMYXhQNGKUziH/Z8+eWLXipwisBtDkj8wwAAAQIV2S7v48cxCFl6MktnNF2FmnT7XZiqmKrEK70wCAl50vB5hGCUGP/mdrFpUzUZCEZgkNO9tC81FupHSzGqQhTSsqf/rZ3PrO11ayJRNJ0cilf/rdE/K6Pej/U40QvlZVFW/GZhAAEDKmmnVykFIBrYO8wXxyHYk0y2k5LseSoiIt9bETKmcb+TGHbDA3bjD2I3RFhSSKI+5//7YMQbgA1BD3HnjLahp5ntPPQKWHurQ4EUhGqio361KtEu6kQcQjS3qZv2YqyP3SfYc40Wcsgke+8+YIRiUvQxDMKMZKDzyrmDIAAAAWKqubSafHuT8/E01NxuknBenWCkGegSen0i2bLUyMUriWo2TxcfCO+DxsZVmL1a10p27hFVqxYIEV9WI5Wp/dqOqJdQ0djpWjYbOlTF7lT7WrcF0GN+/xzBjXrEoDW0LOCobEL8dRMAAAMrjKlM4g6RLlsuxeUeuTvUiLDdQ5sUitTStreM7epGBq1sNKysqp0LU9/84emVBQ659jmRgmUM5eprvX+lrBItixJwKsC/b4q0VW8ibP/7YMQpgQzot23nmHRhmSHsvPYNmDSHrQAg3Ckz8jeVmDxQgKVWuYlCs1kEA045L2o5hii1VLsgkaW5vaQGMkpgqzQhRXLNMbuWS73WbRCHbMxYFbPp//zWZGR2iu5q0y0HfmK+c487TptYqwi/v/fv0qRXNuhDNaCaKlVCoSWNSZTo1jHBK2WNEBLVImy5Wp+TIAAAAKJJKXNUNATREDwVRJj/OVDxnBvl4XwO0SJKKspDWmw1YAVzBCoiIdKFhqpXZgZXUiYLT0zCa5bG3W+XP2ejefMxGtKj23NB9hWKHWiQeUgwJFkgmCxo91lQUmpJoqHgCTqfotUIACIIAMPUxyYAGP/7YsQ6gQ0Yy2XnpGyhn5HrfPSOTJgznMYJPx5RAHU/QGVqGaVqhBZKZXIY4HUabDIhKngshQ1Jpyo3zDExtfyHsKmK1PjLAZGSp8iGAMqs8VBwyRHvcLplF051yhRBWtZVQ6KtMfXXxasXUURfEJNFtkMwABABI2W5msqBOhYLFsUAjx+GQpieh2JFDjMHGyyeLKOGDqqcOYVFEpq3Uqkbd8pnAagKgmY860YKpKfmUb+/yVfYkmZEdIjjf8//6V2q1SimTHX/pX6Q0Dwl1/ajSIY562c8ymuRgkgNyrcIxRhpRJga48S8rQmj47y+Q0PRqIcBJEkDM5qWU23IUlWS5Iafn+f/+2DESoAM6Stf57Bs4aUkbDDzDd615u+otxkcErI0pcpd+WfxT8USz1DmPAX7Lkq8/zMvMmayXIU2t1KY5cIgwgMhA74AtcoC75tKxCRMJrXoQgAABtJS7rxCjJEm2YoCsO0uwYZwAHQDaPFKA3iqcYSgQ5fPwyj+VV5X1H0wV3UhZC5b0rdkigRmlRFYreyJN+tyy9nsi0cZDPXKXzUc4z5ksjoPH0xdg2G0bLDi8SnSzJas0kVGmzWIIAJLbklVTJ+kd7C6pY3RlcBpXjCASyAVEkD1qKbcLR3Mx4GRmZHo4jyVQYwCSe2ZjcBqfl9/NdTlAOgqSlE7K0ek7eZcMkW2Azn/+2DEWgENHQtPp4h1gZuiKPWGDdglPfLPvl//lLn2mtov9mDknoQSqez7P/PDp5JJgAIJWXXZTpQpXeFkyJEFOBCcsYHIA2W+AQ0F1OItJ2PwLCxYzKmSw0+TqtMIy1Epipi0nCE9IofP9bNCQNJYkQn2y4CL+cl9Sp5GWeYgawZU9zQle8OqB0PQ60kNel0MpF7vlhAQBjcBuMIDmTlgauqsn2pQXyBQgNWDDjgNV4MCs5a+kVMPOzdC9CfLHOn77XZGsyMxOZlOiQpszv5Nbs9X9thy4l8/jRJH/sVMs6qHlkx1uSw2Okx/5/flOksIuQ2H/BBbNbsiVtS6hQK0xllIqUv/+2DEagEMgMc6zDxyQaIh5lmTDtDKrGvEOEDBpBFnACEgOCglQw+GmEWuiKAFwVL0IU6i6jHpmtTP82qpY3cj01hJTTjZ5bvnnl6yZpqgJa1LM/hL1xHJIqAp0ChA/IhQcxwpArGVsNsWAnR3bY75pZBU3PqIQ01dhsxLlysgQmiAQtoyumUMWrsBYjDzqtFfwCqxQw20+OLIGlXHuvQx2Vt30d8oCgkGwiEWCUbtLVuTtEpyGGiF2uVGtBIctJUFb79//6/p3f61cAK3fwY7IY43l0cZf4BJgTBlk5PVClQ2ryDPxW0QI1UQrUrB7aAthBIhf8T/jucnAgJk4Hg+9ZsuCAL/+2DEe4EMZI8qLGTNAWGOpVmGChAE1nHmDChQEP0qDAxligxTicMf/17/+8nIGORKyP/pQvyYwOIDKR9NNm8yGcTaYzNpTY10ugrpDKgdMWhkOCYGDiOThmTCwYbCJnRqGkDABkaZHGY049QRgW/qegWGX7AyAFwYgEQNbxIJ9Crty7NViDXJ2np2lSGDoCLUL8ZWAqMpRTc+fcNnTDGSNigSR9M2vIjpFBmNdso8jQo20E5lfiKfeoY5GWIJ8TltPFTiq01y0WqTRICqNw+YFD1rzE1XvLgs6GbOH9o38methzPnsGpGBLQ7YCSj7ohcfBiUbY5m+wIOlgcPGlFZpiuabzn/+2LElYAKhH0qx5hwgt8lJ7HMJi/RwIOii0AJAjFC0zIgMCJjUXo76CMkTzGQQBYGPGh5/PL2IKCM4nEQlIl4j9xLhBOWbMMU5msM4kEQooxEYuy+MUK61M3wVhhxHyQU6tktQDtISLanLH/qe4+Enl3He5/XZYpUaNkNIdwCwHDRcSgBKDt32p0R7JD8gPBw2/44PFOqdFeRKeLjXqPr/REp3d+Zakr57d/6rl7uPjm+BqSSPnj+pIJOxWS1u3kqYKpm4SjTUl0SZ6IKbkDhAFqI7B424ZcYKHLtL1QEFraBhikKI0E4qXza7YJTCIKZBnt8An5L2PObvZ53j9udNyysQICE//tgxIgAGC2XQa3hEWsDtG21h7JmEwcE5HgyOtwwQtWLhJX/c0MB7tdEA8+vzA8OvrJTExpbnWMCAHcZILDDNL+196QT95u9n3tv3vS7npx/vk91D8QTI8991nD9pOqgOykivaFuOhMRHCBTDiIllxs7Prd7JPXKIRwWS42/Zz5XLNnvmXIo6oUAAAAAAABpTXCWsSa4paiWzhGkx1RAkaFIFzICD7pQtOSMpLEUAilKEIAC4S4VUllM0f+BlFGuQi2y4YEnbj+U8Rzz+3OfvLDK/Yt8hu86Esqzsvi+5bLa+ssAEUDSsI5TjKgJS4gscc9zRyiOAAEw64x61Q/wn9vkwWY5//tgxD6BFwGRU+yNnIpZMKq5p5YpTYDxeRmXzt2zm1hxpStHA9PpZVPTM3cUKYHhIcOoiUzEosvUHMCHfrG8EKHIvaaZMHWSmddBOw+0b6SEAAAAIBqsrUwRre9OlM1LkCAQAYFJRpEJnQwBFhjAyr8aXAZ8ZtuUG0VQ4QYB1qpxgnqlFwbosZgFaPBmL89VLvFdxs697RMJnDJpqiIttPci2t7aC/sPRHJz3WWUqIcZGCAg5Brh8C2qQtVQ8miuLZyXK4ghmRZAxhx0zlMexEq9X/2Z1cvqVqtMZinKHTMxhAPiIuOqwAAAAAA/AE9OShizAmkFwGfmcwZpIBSEZItAbfZ3//tgxA8BEJmFV2yktoG6sGy88xbAAhR89EAwpykSU83NbDA1iVrPp4cYO8SVyoG5uyEfSS8GJJWblFMouvpOSiERDpIRaJyBe6rfpM0/nacyENV1DGIuynSd2vJV1ctlZIROhTMIUJSriLHp/9W16P7r1fd3IKM4lLEjJ1jQACAqakdl3Q0gTGGaKIqjSBTC3IsLQDJSgOEMgmQtw4hGX6nndPbWiMEfsJvsnwCpY7tcPMqX0VMAg4VB5yuep+jUaT0Wat0qRxCjysjmT0a2XbIaZGodrGvc4m1W//s2RvqOZt6OS9nQaoDC9fwAAAAEO4IaExGlSmVKxVUJokmISGIizY0c//tixA0BEC1jWWykVsHQq+y9gxZgOOHCMbKQWMQAFyAMW1RhzvONFoYblST1ySI/Mca7b4Fu616tZ2JWg0rNUsfqTZBPDaNHnbmel/5R2sq6UKlaoq6gQvV2klJfbOpkdASqchxjjC0PRG1qyV//32k6PuLYuKCAZHOb/RjgYACg1FLSNVf1wsXjbRdUfTKX6jAtZW9DFjYEOyVfcyp+jlkMXe6UURKsJEoGcZSO21d3jZ9Y2a2rNpta4c5Vbre1rtyaIioykFARZlQ9Wbv2SlDNqU7MZFQ6b7iBa9UbTWqMpWbVhESUq8HRIMC7pEp+lbUxAAAAAAAlFRggNAlwGQNKRuByhP/7YMQKgQ3Uw2HmPGfBxK6sfYeJcUAUgWQE6XYLAHKMpVJM1l0yP4sZ2wPyXTHWjm2HHyFXb5nxL8JHDGgUXRepf0i/p/9kmxF0skUIOJpD57XIoYFA0gHGiIOuTkCBSpuyWjYHQdewsGA/SDYGbiGgAETE07fj825M409ozpMCS/lQ0cRI9Q0BBxbB8jtWUdCc2F8zLTh0CVTtVt1JZXLFabx9dWZLkbGHYhjtkqy0WpdVRndlPgBiIKKxkZNHz+jtSjvKFGUzZqPXXmIVr1fr16rlbTROPUE6iKOrc1JpyXEQAAAAkGk3GteHuI4cwtiMO0nkp0C4iMhLR9DAAObjSQ9L5f/7YMQSgQ1Y/WPnsFCBjZcsvPSKECvGlq4mLoTDoftsdKsWM6q+RtCPZJwIDKVctWfc7dLu6JSoYZkF5Lvrdf2aqKKqJKBNgAUUGMVUccirhFiZXiZ9zIWFLLumEAAgIpJU6QdGinxSFs5qq1KlOESQwU40kStljL6hovIZw43aHyWAUyRNs3h0LSzf8tkOGOYJsiWV5Uyam/1BiWLBIqw8CmywLDDw+8DDhcVCx8UGmaPtcl0ceOkniYJrkvcq2UUAAAABWIpJl4SQ7kQxGSWNwUZAh7M4tg9KtHELllCWA4YrAuV+gIKHhboA9+YLOSaWp2sQ17PoOqq2951bMYrfa3rKqP/7YMQjAQ04/WPnmFKBnA9rvYSaEHY4hZkd2VunZ23QyGGGPB9RBhVkFXJSpfcLkUIUIm3g2EdPuxUAADQSblbsQBoWVJuN7MvS4rX3JGjKIL9RlgF2lDHyham8VBFGdKIrbAMsgOMMFs0/GJM1t6vGnaz+9GGMCIANJWGropVrhMiAwCWR1FmtB9x4kJIqzcBTyuRuUlOkgUn2sa5YY7bFRgEAAADRjSmsVUU9icpBRDeSCmNM4AjZPzhMhoJY1nyfj+1ZNS3lTsYEBizJjBnTNfk+3eeDo1vtcyWb6wWW/96q5VRgVCmqjPR/+5GKRJnmUyZu3Y7ltEmtdoubcKuW9ckUKv/7YMQygQztK2PnjFUhm5kqtPYWEAFtPbIARCTUkq7G+LbIZbkYIMgTQvYMU4Abg7X4ZAuIcS0XFaIyYturC66LlxU1E/tg6Z15rquRFPMqAo0WE8ykQy2vNtq21bkdWKSEDih+RzNwaA7ggE7UH67AogHh7Sh6uWLjqNLwMirRtAAEBtRSSwy3g2TQIMhNyFJcjDUiREMAnCArknlitttZ2wfhZqEKH8M6AkTzMvN2c0FsFZA1/CFn8Kilm///6/n2IrAzjSr/SI8KHhtgSxTdAygooiKhRKHGxHV3nXi6uLh04sNyFrU7rZQmAAAAARqOzeCX5SE7J7hHl6Q8Qo5Q6hq7UP/7YsRDAA1hBWOnsGsRm6Vq/PSWEJYT1UKvOd4+a/bLgyiPja6ke7E5RQtaNliFjRwQuYzvt/YlnrPzZXvU9seiodH33qpaqUcyaa2R7VqZaNHhXAtFUq4fOrUtTZelfDuERQAAAADZ0k3eljMEzkcRUUMFCTFfFkCZDVELLkQp2hrKgbLqETTw0uBw2G0KTSVqxUdH5dDHWzswZhZ7f+jTKSVl3VjAjq7AnpHpWZvfsCYw8YA0wmtzjTRc5dTj6RqwYHV2PhJDZJlmcYAAQFa8t/wQk0jNPBLCZHMhRlH+I4DCPUI7EFxOlEK45YD3pTknYhCw6SxzQwpmSJGMjpex4oLQ0fP/+2DEUoANNMNT56RQgaOYqjT0jgj//ZCY/Xy/h1TUGlYUMETNG1YxLbzwZCRku0ZLAEUallGVy4sTFGwnRkSyCrqFoAKQvZOEzlEyDWJs3U8raUYIDNjBIlQBsW0jReu2gGik82aHmsUcpaVNK6V1QSlx+SnJ7SYsY8LRjhfGk5CRcUoZNt7hgsqJsasCKBYqNxd1dBcXSE6LGmHEosw2pD3Zl7tjU+rbTTIAKsYwczZPtVCH4gztnqiQ85goo1N2GS+x7kus+RbQ8IuFc9eyHAqRqEgPmZ641eMxn5s3SL4eoApAUHBDMx//wtPuTUt0dmiC0eDYmJCI1c17miRwCINYRWr/+2DEYQEM7IM+zA02QY0X55mHjdom0fREuzWZuLKoIAAAFvf0I4jhMpLIo/CMHGoVcMk1EgXkvpsmca6fWNqXNsDmHSEJrSloz2F3JlMk3VmZ2MqNt5/8ZDIy5l3ia1Pzg7sDoceHkJnxwbZCLCoq0NvCYlR6OvR/+uBAJBmNiq3Bkjir0c9SqXvEuJChcavxQa6GIrgS1HkXEV95IwnpOqzDbmk0WpmZ2vV1Emn1r2n0nIxKQKX7auHb/dmhkv/+UYpx1lJAQdhpAAhpSnh5Zc3OMCrKSF4qrbiiVt//bSDdjlAp9sgwCHBL6pWZjI0Ny3SG0KSkaQ4iBiPyfTH7LzSWLS3/+2DEc4ELiMlFh5hwoZWZpumHjdgMkwWAYGlEhAPTaST6r6vMhV/wqvSstrTy2+tFqVhZQ6jl/crDpzLWCw0dWK3BlAwzEoSeSyzVXtJ197EJ1//qAL1tgkEPmQoNSIwJqTaOLSQIImU1LIHTBE0wWTJitWfQs2CV4eD0sC8PvdPmb6HDvVrUenNHoYeEnWYyPWquiHS875S9kxtzPE0FTIjVZbtNNJuvaTNMqSZa2Fy13sZSVbLf/HrIoJFrda0+X0/R2oofBWs74thzIgt6hNg1n0N6sPMIuVlNxSUoJtUwbie+UfPh8NmNgoUSPYZFPU2zVPWFl/5IxuscndpGKAg4xKj/+2LEioNMoMcwTCRzAZKk5YmGFhCAHS/ZDgOqFpo92b7v+q3WQMgZJHJji5DFz1WA6Ys7FyQBLxuBbwwxExiIdTCLjSFwWwrS0Q0BkJRwUj2YsnkzgcOOjU6tmRGQwYXIBnLWKe8z23es3V3LchbAjK3ye99vXm6VEklHc/51vlv78tZ69dUtlF4n8CQDfukRpAwA86ZCxQcQAiLaQdCjWEJcC4JcyFKisriLE7IXJHhkE8e0JnJ+fN3HiqaWY4sbgnBpJ9JUcePGYt11P+l7q/X5uVhMrom+I7299FDE1CgzVWqIAmpaBrhIU2uMGZFBfD+nKBgoGDssFIycSRZI1Rx4GQEB//tgxJ4AC1zXPUeYcOGFIWQJlgnYQ0IlWg08OlSw/5JPrcyJZ75UNMK/5bqh2wNdK1/4i1EVuPJMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqiCkqJCURZlAXcnhdz3TCRTC7UinYGMWYWZcblVNGlFlHlMLCweNGQWFhYXFRUVBNuKigsLCwsKioqzioqLCwsLC4r6xUVFBYWb+KioqKt//8VFhYWFhcV/igsLN/rFRUWpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tgxLeDCxx7HEy8yUEjCGIJh5iYqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tgxLgDzBBKmAe8w0AAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq"});var Ud,Id=zt(()=>{Ud="data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/+2DAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAABoAABuNABISEhwcHBwlJSUlLy8vLzg4ODhCQkJCS0tLVVVVVV5eXl5oaGhocXFxcXt7e3uEhISOjo6Ol5eXl6GhoaGqqqqqtLS0tL29vb3Hx8fQ0NDQ2tra2uPj4+Pt7e3t9vb29v///wAAAABMYXZjNjMuMS4AAAAAAAAAAAAAAAAkBVwAAAAAAAAbjTSBadQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+2DEAACK+RMFQYRayeG0JQGHletAGAAACAVIpk6ViI8yPYhnSyspul/rErDC0dLvFYYWIdCfMgsYDoZG2A//9IZHQypgMrT5kmmMCmZ/6opmEHpWWXVR0jAO3/r//RHTUZRZZb0cFZ//9IxWpMyJcjZnnCgE6S16whaAdGCn9BpSYYIAsyIX9NnQ3zxO83iJt5V+/sr2x4rFOr1en0wDfR7EF4cLM4oezvBoBmK4gKJtO/JIdXIWgp1P9TnI2RCUaRGnECxM7HfTOjZ0ISd6o1XJ/t+hD0Y6ehM/zv5/59/UTD7SKv+UMOFCwU+ydLcvwIFT/jRoKgCKgIBCDmrsVUfZMhj/+2LED4PQGZ86DKC6yeUbqQGhG1A1CSvVCHDgenn93ZO4lJp9HuzmpylQQA4SKsqcpeZZsaHVCrHGYnIpoBEIxIOi9/n9KpEmFP/7/8XFzBo+DN0yA4SXsaLlqH6XFUW609OdvT/z//Z5CdfdCe3/62/19UBHz/WrkFJ1o3IQLqNGHHayaBiAhqhRiAwFIJnugQhV1qbuvDGF6khqfguB/faWNwVw5DQmSLHsSAiDsBl8OvY3dl9O7z3SDudp2t/tMynIDcbQnekikdyup2ciPMP1MppLWEkiBALn/h+t5Qao5TU6N0cVNdeAHdwsWBP6ogApsKxqS1hHqdLMhyYPdjRCDcnj//tgxAsADz2dbaeMttnssy09gQ8pMYBCNXa26RdGQy3xFZy4pJ7CZIQWiIXLCCDYeDQZtWD6ZhWcYW8f0UDAxlBCowq+6Mc5+n9Toqroz/J8RKZ/sf3O1jKbLdWJnWhJ52kI1fqzL25w/KJGc40fnCjCQcIIAIKGRZsEJAAKAAkqm/8mILet0o8yR133b53bElfwcHPfdmr+4GMyUSopzXbcXg+zb39V2otJoxyxlxx0Kc99RezbuAAAQp0Mcm/QEJGs3+EdnICbo30aY6sr/6Vq66SGqmgAAKYRHF8tYjcp7U/9HWEqn7SBOIUhWm4sWo5kVsuBAQAAAAJIuXDKNPmzOKTa//tgxAiADvkrZewwbwHOJWz89gngq8MMkfx/KztUzCwBBjYGJfb3QZKUMSGGcPQXDcyMSoJBNbQxGoho3Zmc2/qkxVN1QYDE7k9n+fuLc//nzBGbhhj9EP/3y2LCK7f/CztImfNIVYRiB7hI2zfOc0weHS8MrFBACMeKMvYAFEAAAC2o5dYLmrEJN5vJ6LeELQsOiqpNMxAijBABEbKFU8RmacUCGYLDtU0tJ2ls8s6VYOhEiGe6nqc3RSwRhhBUOyKbzbDbUR35zg0EOM2zzinQzI9eaMvk20aVHUxNQpp1zvCvxrxKNW5c2HSi3IpqmVMAAAAAASQlcMrDt3HhbIoaIATt//tgxAqBDoT3Yey8a4H9JWt5kw8AbRjtsjEWEISBdESP05k0p2FPsjMwtoRoub+yXOxiJ5dwyrIiums8YZ1Cy/3vl8BWW59bZv7oLNH3eZ+70yP/4ZJ/O/xgyhTBs9JKeeS4nQ7/wi0BkSzxCAHWFw2pJoZEuAABAX/Mug9ddy3qY+0g7Nxteekyj76plmMeTJPuwCdlT7uS+kViDgr0VuhvFXcCsldt/lywC/ECzTdovHAWQc8LXGT1hzhdVDYi6f5FemMCfPMuqWUM06XFsHl8bbJ2DZGv/6//UGK1hgrwc6cKA47fRShrRxHa5gBLKNDNNc+kAgAQAA2STft5YdMx8WHW//tixAiADolvZ+wwrsH5HOt9lI6QlNW4ENkUoTSTjP25hSCZxXWI4X9HdLjJ/Wh46O7wrfoZzBRnEhcMFlrxbM9ndGcpdbE9sMHzzqtGuYxcgvlS5FJGD0LLZcner3TR13R2tq9kFkt77NRr3u1iUFpcrscTBp2EayDAAAAAAJlGXOakaNEBrArTcZfQrGTMO48CmyNqhIVHU2i1DA9WbrqaSpeLXl8rFjA+sBlSZgobOCpoAQmQCFEk00i//t+0jVAMMLFEE7C+WE+NuZvPmTBZvmekWZohwE9DyTtstqFkA6gKiIqfeWcodK/AwketoeYg0YdQpYtxABAAAAJAFzmUEF45Uv/7YMQHgA5RI1nsMFEB+hVqvZSOyeuAX0HDDsWLsvh1kbewMYtyJcrEXHjAmiSSS2+SQiCQ8HUkFoqoBJWLW2SpEI6Wpmpjd/c7EtZ8iq86ndzr0dmqQv+dSoREXVLpdk1rWt3X/X6IseLt2d68KuWNFUTc4hJ2roeHAAAAAAAWQXd/AcEOHD0ee8RgnFYEV065VpPkXuMsNJBU8ZpohMxCFJysuXuwiKwW48Bspo5a/AsRj4YIhUQU5cpJ6L5n5zpNJYwgY3IkvusLD8c+r7Rhkmt+oB7af8IA/1//m+uhZvAja6D36//54y/+4Stlld94ZcUf0bwKgwAAEAAEiMu46XHdh//7YMQHAA1oZVvgYSGBwBFrfYSKWJ0QTUj2XqfjOOuAkcyZIgLHgEJpiYDc0AOHhKFBUIASH0ZfW8pQtJbdfThjyzQXfCYPqiZQTETGpSRmSg1xJzqkodhoxa5ccXYIR4O5S7zDKVIKHTYVlGKDDirceqbcQQAAAALzcv+vBlqCGV0LdRwZgMnrGKWaZQsZm4YB1H9s8p7DLI7wHBokFVhYROKqvaTox6jAtlPRT/7qm2x6gAYHDp4D1hMTgUUDq1C5s8cMTaQZsrgQoORWKOWiCT9B7Y4WwlFg48WfljwTs1oVeXMDMDIR/6/MkUmRvF9YSgqQZ6dbKkSolfpRNmTDjzhGo//7YMQRAAz05W/HoHExtacqPZYN4GxEJk1bRaHMjTDYfhQSKjDFfhupf7dNHuZd57xxJaDJTm7EQIDZwp7RZtGFjuOXCRwUCzdQda0FQCMOiERnS5osCtH//0NlkAgAAABSKeP6ZwyBVJPWgTrkZxEsMZVNvAyBsKmxwDiE+7VSvMlzAkIQDrqxLEVeckRu47npeK3wEYlQgoWnxIc1vZKVncjL+/J+f34H4DjQv2lD/5WFzka2+f/8hvqZDUShz/DEmYzS///pe3ECAAAABGi688nihy2o5TLhqBOFiMtnYkwpe4WYnS7rJ5NYOSIeJBoHI+JSwrWUPktEqSQwwQjpcua8P//7YsQegQ0QfVHsMNCBnZ+qfYSN2PzwmLWcwSBQUYKi42HEjRZanigo8YInTq2CmkLgOTVqRuCCgXXLE1r///6GuAAgBJHu98mpZSODp0E+haaBsWmp910ZQUpzRITYzCiMybIzYMAMeDSDSoloVpAw1xQIzXhsg4ibLtJTJpHT4V44ebHPO9IXGM5/5mJR8iP+KwIjBUIhsafnQaiQeSloDcpXIf//LGt0AAAAABON7zWTwX10W9DRjhtADKuOJqhoprBuOPMKFV1AsFhWWUR4f4yZgKVLnsoocDowVPPrGBqtfVKK/ZyWdh08rT2VVo17ffqbZ/neIDzM3paTrVVdXc2io6v/+2DELwAM9Z1R56SvAagzq7D0FfbbdO6sv/////xt+YiCIB6b96OcpHRiULyXw9FUhqxgujWkIzAOFlfUvkY6spjGoh7aMRRppXX15jDVdmuIvq33s7Wy2nV2K1B4x3UiLKyPa96aozKqKSVjK05GUzHzRSVCEeWZiiU4gXOnI/HHCBzN///8ZViEMzAxEFRtJvOlyXxCyGsxbzSOFAmgxNpbroiRcKKtvty1IotOCr6rKhnBzClTb4Dkf84pW9PtJyMPGsR8tHKdCkpXRGdVsrNXMR3f0lXTo1VO1rMWVzoQXMQ8tTlYhuIBgaxlb///3Drj+FMIgb6t/c0koxxKcCwkwa7/+2DEPgANTZ9j54yzMacsa3DzDiZNX6YkZ1JAaIi2wvueRLeaZuTZikMghg5sYwXB1NteFu/5xm6ThTP90PX5KTf5l6x1DqZYnC9IdUDaFecN1+Zm16R89WW1smzbUKPDEhBL2jHDv+CZ//8OqpsgUCQD0s7gjKEfEcJXEL+uxsptsqoi5xkWXkKTNb6tvtkWTHAeHVPiwnP3yDpfc1yxlz32a/Sdms7I5uWGHyyZkU6nKpkdlTd9Ds9ENTe9NnbS+WairI36HornQ5ZGf6g3J/+XMnMCAEAAACksmVeYSFn0bbUZ4kpBwt2RgMlDWEeJJFBS9mCV5M2OK6fT7WZvSG1I6b7/+2DES4AMvWNVh5hPsZYpKPzxiugglQXVLaEs/7dnNNm2y510E+8tPpFPK098spYfYn93ZrJaX/T0Mz+Q+hUMSwcmWD3Yk7/9VTiUADAAAh7bTHwVweqrMo7kaiQOJTRE68ShRE6MUmKXsJqNdIA7adpvySwSjue8PFbF4Y7qWxOOdMxyhzfh9IDObV2RDrhNcjOH5+Wprsv8y/z8i+H/n8yIu23OOtNo4WAIZ3I//WTwAAAAAAGWSQ/qzLHSoOt2ayOEZNMT92CbSGDLRYTJekxkhPtn7UFK6iNAdzXaktszByxq1h/Sm7NGNBxgCaNJCAmWNFyAbLKwlfI69YqdCVyJHS3/+2DEXYAMzU1H55huwXaRqD2EieBLNsc09p//1eookwNRAABe126+3IySoW8mCZgALGcjmuGaaoTC4WL+XFLKZ1AGmOaKOsGh4d7kAp1/dx+FIItVVasGbO2y65WdzKz0vuo5Lys5XR9HextLb5efZUK9J0OjoylI7q5aFW5T2b6Pr////CuJoAQAAC7JKP+vjehEQFAwEREGnWZTCqdG9Opch24V29LJMPjQrDcbaeQVQ7K9XZLX248yzk7/X8YzJvWhw9mzhSG5iI9bIDVaXUoltP2LbWffPr3vNXqZFzVK4ubR9WMqkNVv+////8M6LAAAAbg59Wo78Etig5SkzFQidRD/+2LEc4ANJZ9D55hSwaYz5zWGCeh9pGOgQuDGS6g43LaU3LafyGhHwEiKiWuEsRAaDurJZomOIX1yttxuT3dhdYjVLaI9RrbXtScfMRFIGs5rFkKqpzP2mmos1Tj1vpz2+dMPf////pb9Lbf///sIXCgAIAADth3la1AMxWTuALDV5aCtdiFvFAwqGHzmyKT6FtESgEmC7BxJIll0uPrHawfacDgsditjrutRiqyEZynH6VkkR9iO0YJnXozXXs0m90TuejUQrnqe7kk9fT////tu////0AR6GQAAZKtaa7Vsum0FJoD6GqJxs7ml4LAiVC37vw7QyytBEQa1SRdiq6XDGwku//tgxIKADfmfLS0w70GfM+XxhhXgmIcj8yxEyOqd8qn1mYJbtr1M2uZ/Vr1YxxGTmWahX0d3Q5pm7UdWq8yy1d2WyNVru7o6tPed86efqT70//m6////qA6ABgcn617lO1yFMnCu4+xLB3qQuEvREVlD8x2kq1k2YBwjTHlNpPXrPg8TtRWWw7LYDs37lNJ5ypNORJ8Oc5EOGdmMEwRk/n8O51cwphYYJiVc4VOsluWcyI8vP/MypS6zoMnP51rrb/r//53///5UBBs0ADAhu3nSx7KAKiKYWgAxTx3pOwps5fUvwkxNU8cktG1CWtaZbALwQBSzkH33vgWWWJiHaC5NXp6M//tgxI6BDi2fKQwwtMHGM+SRgZ9gV62c9lq5aBhp2EbIKCkoEEequgR4DNqZmcyNjT7ufT291nGj6QtRqa1S+GQiHUprDzjnP/753//////0CeocYCCIBEjcQxnuCsofBQh/hAjEjMaoL+X0AJGuxofPieK7YWtyXTRZqjtUtcyP4eKNdaKNQxp74UQriIVKBSE/dTeArZZkvQZLnZ/5epesNrnxHeq86+WNxCO01JS/T2//+3/////5giogAASuxGaWG35pp8dcFAERW/dqB0dXTENFv0zXYfjMbfNqc9MzLktrVmYJilWipaliJymlj8U5v6e/Ad3DVLkxgtCKQ4VWO9EP//tgxJUADv2fIsyNWwGhM6W08YsoF2ge6MwJXSFHj6vW4TJDrFgkCUEGjE8MF9Jp7eX3z//M/U31Ut/////zEAmWTAkLNezfsU8df0QoUcKETcjdFk0EAQRbwKDI3MeVgAaqLpKTL+xK5Zl2Jx6WYTrWHalm0NF9zkQotHd7Ipmphr7MisWOKESrWrLU8z6+a3R871N0NNel/TXW/6I86jV933/6//T/mAYsIesDFIALZTK5jd58Cl3loiKKVsdgykgtnyg9Fcd6zDP9pcr0aeSxYcSAtYYYMdxeLpRLwrdfFSUK2mXL8Hlqs3LdM1SurMZmVuzmqrdr5nacxpv6US1Nn0/7//tixJyCjtWfHqwM+wGps+Qhhinosv//f+3////oC80BPEBv5TO4EKD7GHAEPPNFK5hNFtISqjyVNN1i4HsgFwciHMK83LHPSk8MCiLupnnGc9LHOfedTNVF4hr+8G+whQZKlqSulG1VHSyN36LSlGv6Upo/r////////8ABdQEYABdRKms7VNzJrLdQw0vj7dZa6cADImSRX45TGMC0ogmmABSwqVEM8SxaoI98D7tP/mNs9n3w1c1JrTQ+Ml/XzTPPNY419te/pN013r0ayo1rf66L605v9f2///6gF1UBQMKfO5JsbdfZbgxDWZ19YpBLBi1ypQQeMmm2IFkZ0PS7y+vMFv/7YMSkgAxhnyMsIPUBebOkZPMWMdmPVqbWZinf2lI+1213V0ZldsnZ3q73oiKiM8w3mnNM0Snsvs3Xbuuy0Z/e/02vQ//6Hf////1ewAAmAP6lAICD3cWRWQKMg7B+jNcb90MkkJP3ifU+vPpndt7Y2zyql1Gh6YN4hV9dtCDqe508Itti+WxeVO/suTbn9Jlwi9Rp/RqecJPvxHvPZTGMP29v3Tur1zP3R1dTP9////xQAWYM1GVlQN7gsMPe8i7itMl3SzFogSHIFV+eJZ1FiVjeBXNsMMYg0GE0EeUskGIK9B6xsTDEb3cy2/Ok78d/LJk+GH9G3m2ejH7H8xbse9Pnaf/7YMS7gAwlnx0sGVGBjbPjFYYp6P6M1tfru259d62n//9vVAACxiUwIONZZe3PTlF9PDpBkPY2Kn6zOW9yR2xVxqM8OBH8rhePaM4jYSRAnJzhsYQiKwI5PVkcptNSM+uSVYayOsrs+f5Zej3KfEyvdXtIl4Z09rZdnZET3mPb77GTbnTt/t+v1UA8YHU+0kkNWLcBpgHoyiUZzyZZolxvKo0nJmvqKwJgGzUlAiQUtorcAMzSZgolEk4wQn8c1Lnp1Vt8o1m90x8yU2Ql9qDy2flaiuRk6leuiVVtkZTH7SlDSJWympXWRsGlIxSV2tu3mlrP1Df/dI3vdVUsu/P/Px7f///7YMTRAgx9nxanjPkBg7QjWPGe4P8kAQNxkBtZ8rpRHk10UIASeT6JGT64HKm0rHzFa4T17CRJ+qlOtrbS9Hen9IMaIqvPl4/w45m+7x30mWVxh1cqwGmoN7lKEIIJDD3BrFdZMWH3AjIzs81hMZQEQY6WeoAWVRYaiQwawwf/inZssjI26bUu5N5u//o//8eAPLIUiqZ1WrnWjpYQ4TXcVcwNpPhXiDucBtZVpniwKuUj53oOWajRMgRurNLtMgkih1JfavtLEsE4dBLrTORyYzZZnrtJrq7U2kTr7az7LttObPNgqvW1TwreFbPfLOjTafSnU02YdbNzpjOaahtDr/+v///7YMTmg0zxnRYnjPeB6jPiBPMief+inhAqAASCdSzF9VLMp1Y5C3I5zinsXIuSuWmWFCvdhePsMrUaSitv62+c4M2n13sXXxV7CjPrZrWv9N292WpMzMsY9mlbqlBPw/8M6gxLNJoDP9yCoKnzpldTVSMCOlkdEllDqGAiTWN6Z1jqmGbn/qb///ygJowQAJtKAQiWLkUioZghSTFLNXBF4wkq5ZETR6sYx+W1IKRnO1ZXr9zcecb5STvNUSqtdzUf3NUDItX7AyePLVXazUjZn/uaSdktlqZu8nWRw5tltOSn/86yOc4ii/OJUSXTt5zmo/TiWyUSCv////9CQEQDXHTaTP/7YsTtg081nwwnjP0B2DPgxPMquEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqAARlauopJpJruRJweSkQydQPj9jVzismw8lIhk6SH2ZXko0msMvymR/9mTXM1lQ1YHSNZSZahk1JlWOg6tZDWORlIazL/NZl///stRyZYa2UjJrJZUMSBBQMgmqpbZdtxnypeNlnxI0tBaJIFFAYEIJotN0LVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2DE7gAObZ7+R41dAdi0ndyTHvhVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2DEwoPOpaK8RIzZiAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU="});async function Pd(i){try{Ir??(Ir=new(window.AudioContext||window.webkitAudioContext)),Ir.resume();let e=await(Xh[i]??(Xh[i]=fetch(m1[i]).then(r=>r.arrayBuffer()).then(r=>Ir.decodeAudioData(r)))),t=Ir.createBufferSource(),n=Ir.createGain();t.buffer=e,t.playbackRate.value=.96+Math.random()*.09,n.gain.value=.8,t.connect(n).connect(Ir.destination),t.start()}catch{}}var m1,Xh,Ir,Ld=zt(()=>{Cd();Id();m1={pipi:Rd,hong:Ud},Xh={}});function Dd(i,{width:e,bottom:t,top:n,back:r,front:s},{normal:o,point:a,k:c}){let l=a.clone().addScaledVector(o,qh*c);l.y=c*1.16;let h=new Qt({side:kt,uniforms:{room:{value:null},ready:{value:0},end:{value:l},ahead:{value:o.clone().negate()},deep:{value:_1*c}},vertexShader:"varying vec3 at;void main(){vec4 p=modelMatrix*vec4(position,1.);at=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D room;uniform float ready,deep;uniform vec3 end,ahead;varying vec3 at;
  void main(){vec3 d=at-cameraPosition,q=cameraPosition+d*(dot(end-cameraPosition,ahead)+deep)/dot(d,ahead)-end;
  vec2 uv=vec2(dot(q,vec3(-ahead.z,0.,ahead.x)),q.y)/(deep*${y1.toFixed(4)})*.5+.5;
  gl_FragColor=vec4(mix(vec3(.42,.20,.10),texture2D(room,clamp(uv,0.,1.)).rgb,ready),1.);}`}),u=new ot(new Nn(e,n-t,s-r),h);return u.position.set(0,(n+t)/2,(s+r)/2),u.visible=!1,i.add(u),u}function Yh({id:i,portal:e,photo:t="media/door"+i+".webp"}){let{room:n,ready:r}=e.material.uniforms;n.value||(n.value=new yr().load(t,()=>r.value=1),n.value.colorSpace=Kn)}var g1,x1,_1,y1,qh,Nd=zt(()=>{Ri();({tan:g1,PI:x1}=Math),_1=4.2,y1=g1(x1*50/180),qh=.06});function v1(i){let e=[[0,0,2.79],...i.filter(([l,h])=>Pr(l,h)<15).map(([l,h,u])=>[l,h,u+.28])],t=(l,h)=>Pr(l,h)<10.92&&!e.some(([u,d,f])=>(u-l)**2+(d-h)**2<f*f);function n(l,h){let u=h.x-l.x,d=h.z-l.z,f=u*u+d*d||1;for(let[g,x,m]of e){let p=Ur(0,Qn(1,((g-l.x)*u+(x-l.z)*d)/f));if((l.x+u*p-g)**2+(l.z+d*p-x)**2<m*m)return!1}return!0}let r=[],s=new Map;for(let l=-27;l<=27;l++)for(let h=-27;h<=27;h++){let u=l*.4,d=h*.4;if(!t(u,d))continue;let f={x:u,z:d,links:[]},g=l*64+h;r.push(f),s.set(g,f);for(let x of[1,63,64,65]){let m=s.get(g-x);m&&n(m,f)&&(f.links.push(m),m.links.push(f))}}function o(l,h){let u=1/0,d;for(let f of r){let g=(f.x-l.x)**2+(f.z-l.z)**2;g<u&&(!h||n(l,f))&&(d=f,u=g)}return d}let a=0;function c(l,h){let u=t(h.x,h.z)?h:o(h);if(n(l,u))return[u];let d=o(l,!0),f=o(u,!0);if(!d||!f)return[];let g=[f];f.next=null,f.mark=++a;for(let m=0;m<g.length&&d.mark!==a;m++)for(let p of g[m].links)p.mark!==a&&(p.next=g[m],p.mark=a,g.push(p));if(d.mark!==a)return[];let x=[];for(let m=d;m;m=m.next)x.push(m);return x.push(u),x}return{valid:t,clear:n,route:c}}function Od({body:i,head:e,tail:t,legs:n,root:r,shadow:s,yorkie:o}){let a=r.position,c=r.scale.y,l=0,h=[],u=0,d=0,f=0,g=!1,x=0,m=null;function p(){l=0,h=[],u=f=d=x=0,g=!1,m=null}function T(v,_,E,A,P,U,M,S){Zh.has(U)||Zh.set(U,v1(U));let D=Zh.get(U),k=o?-.79:.79,Y=o?3.21:3.62,ne={x:E.x+A.x*Y-A.z*k,z:E.z+A.z*Y+A.x*k};for(P?(!m||v>=x&&Pr(ne.x-m.x,ne.z-m.z)>.13)&&(h=D.route(a,ne),m=ne,x=v+.16):(g=!1,h=[],m=null);h.length>1&&D.clear(a,h[1]);)h.shift();let O=h[0]||a,V=Pr(O.x-a.x,O.z-a.z);g=P&&V>(g?.075:.34),l=g?0:l+_;let Z=g?O:E,L=Fd(Z.x-a.x,Z.z-a.z)-r.rotation.y,j=Fd(Zi(L),Bs(L)),q=P&&!g&&l<1.15?0:Qn(1,_*7),ce=_*(g?5.7:3.4);r.rotation.y+=Ur(-ce,Qn(ce,j*q));let Ae=g?Qn(4.75,1.14+V*1.25,V*5)*Ur(0,Bs(j)):0;u+=Ur(-_*16,Qn(_*9,Ae-u));let Re=g&&Math.abs(j)<.88?Qn(_*u,V):0,Ie=a.x,Le=a.z;if(Re){let Oe=a.x+(O.x-a.x)*Re/V,Je=a.z+(O.z-a.z)*Re/V,I=M?Pr(Oe-M.x,Je-M.z):1;if(I<.76&&I<Pr(a.x-M.x,a.z-M.z)){let Ke=(Oe-M.x)/(I||1),Ne=(Je-M.z)/(I||1),Ue=M.x+Ke*.76,ve=M.z+Ne*.76;D.valid(Ue,ve)&&D.clear(a,{x:Ue,z:ve})&&(a.x=Ue,a.z=ve)}else D.valid(Oe,Je)&&(a.x=Oe,a.z=Je)}let ee=Pr(a.x-Ie,a.z-Le),se=ee/Ur(_,.001),ye=.68*c+Qn(.36,se*.095);d+=ee*2*Bd/ye,f+=(Qn(1,se/1.3)-f)*Qn(1,_*15);let me=S<.64?.19*Zi(S*Bd/.64):0,pe=.006*Zi(3*v)+f*.017*(1-Bs(2*d));i.position.y=me+pe,s.material.opacity=.62-me;for(let[Oe,Je]of n){let I=Zi(d)*Je;Oe.rotation.x=.49*f*Bs(d)*Je,Oe.position.y=.302-pe+.24*(Bs(Oe.rotation.x)-1)+.078*f*Ur(0,I)}e.rotation.y+=(Ur(-.38,Qn(.38,j*.35))-e.rotation.y)*Qn(1,_*6),e.rotation.x=-.15+.105*f+.037*Zi(3*v)+.032*f*Bs(d*2),e.rotation.z=(1-f)*.093*Zi(1.5*v)+f*.035*Zi(d),t.rotation.z=.69*Zi(v*(S<2?17:9)+(o?2:0))}return{step:T,reset:p}}var Zh,Pr,Zi,Bs,Qn,Ur,Fd,Bd,zd=zt(()=>{Zh=new WeakMap,{hypot:Pr,sin:Zi,cos:Bs,min:Qn,max:Ur,atan2:Fd,PI:Bd}=Math});function mt(i,e=0,t=0,n=0,r=0){let s=new Lt;return s.position.set(e,t,n),s.rotation.y=r,i.add(s),s}function $h(i,e,t,n,r,s,o,a,c,l=0,h=0,u=0,d=!1){let f=new Dt;return f.position.set(n,r,s),f.scale.set(o,a,c),f.rotation.set(l,h,u),f.userData.shape={geo:e,color:t,bright:d},i.add(f),f}function de(i,e,t,n,r,s,o=s,a=s,c=0,l=!1,h=!1){return $h(i,h||s<.058?S1:M1,e,t,n,r,s,o,a,0,0,c,l)}function qe(i,e,t,n,r,s,o,a,c=0,l=!1){return $h(i,b1,e,t,n,r,s,o,a,0,0,c,l)}function Tt(i,e,t,n,r,s,o,a=0,c=!1,l=!1){return $h(i,c?w1:T1,e,t,n,r,s,o,s,0,0,a,l)}function zn(i,e,t,n,r,s=!1){let o=new zs(...t),a=new zs(...n),c=a.clone().sub(o),l=a.add(o).multiplyScalar(.5),h=Tt(i,e,...l.toArray(),r,c.length(),0,!1,s);return h.quaternion.setFromUnitVectors(new zs(0,1,0),c.normalize()),h}function Ht(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map,n=[];i.traverse(r=>{if(!r.userData.shape)return;let{geo:s,color:o,bright:a}=r.userData.shape,c=s.id*2+Number(a);t.has(c)||t.set(c,{geo:s,bright:a,instances:[]}),t.get(c).instances.push([e.clone().multiply(r.matrixWorld),o]),n.push(r)});for(let r of n)r.removeFromParent();for(let{geo:r,bright:s,instances:o}of t.values()){let a=new pr(r,s?A1:E1,o.length);o.forEach(([c,l],h)=>{a.setMatrixAt(h,c),a.setColorAt(h,new Ve(l))}),i.add(a)}}function C1(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"white"),t.addColorStop(.34,"#ffffff99"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,128,128),new bn(i)}function Lr(i,e,t,n,r,s=2038072,o=.5,a=.009){let c=new ot(new Fn(n,r),new bt({map:kd,color:s,transparent:!0,opacity:o,depthWrite:!1}));return c.position.set(e,a,t),c.rotation.x=-Xo/2,i.add(c),c}function ks(i,e,t,n,r,s=16752449,o=.6){let a=new Ti(new si({color:s,map:kd,transparent:!0,opacity:o,depthWrite:!1,blending:Ai}));return a.position.set(e,t,n),a.scale.setScalar(r),i.add(a),a}function Jh(i,e,t,n,r,s=16402016){let o=new Ss;o.moveTo(0,-.97),o.bezierCurveTo(-.15,-.76,-1.05,-.15,-1,.41),o.bezierCurveTo(-.96,1,-.22,1.06,0,.53),o.bezierCurveTo(.22,1.06,.96,1,1,.41),o.bezierCurveTo(1.05,-.15,.15,-.76,0,-.97);let a=new ot(new Po(o,9),new bt({color:s,side:Jt}));return a.position.set(e,t,n),a.scale.setScalar(r),i.add(a),a}function Kh(i,e,t,n=!1,r=null){let s=e?n?"\u76AE\u76AE":"\u6D2A\u5C0F\u72D7":"",o=13732675,a=15907697,c=5464180,l=mt(i),h=mt(l),u=mt(h,0,.648,.205),d=mt(h,0,.39,-.286),f=[],g=15,x=()=>(g=g*16807%2147483647)/2147483647,m=2236976,p=[2433840,2236970,3289147,2368298,1776420];function T(L,j,q,ce,Ae,Re,Ie,Le=38){de(L,m,j,q,ce,Ae,Re,Ie);for(let ee=0;ee<Le;ee++){let se=ee*2.399,ye=2*(ee+.5)/Le-1,me=Math.sqrt(1-ye*ye),pe=Math.min(Ae,Re,Ie)*(.22+x()*.15);de(L,p[ee%5],j+Ae*.91*me*Os(se),q+Re*.91*ye,ce+Ie*.91*me*An(se),pe)}}if(n){l.scale.setScalar(.84),de(h,3159878,0,.35,-.03,.197,.202,.337),de(h,o,0,.352,.198,.174,.176,.151);for(let L of[-1,1])for(let j=0;j<10;j++){let q=j/9;de(h,[c,3818838,4344671][j%3],L*(.165-.045*Os(q*6.28)),.34,-.32+.47*q,.043,.157+.035*An(j),.06,.11*L)}de(u,o,0,.012,0,.249,.214,.208),de(u,a,0,-.093,.104,.185,.127,.135);for(let L of[-1,1]){let j=mt(u,.163*L,.135,-.042,-.13*L);j.rotation.z=-L*.34,Tt(j,8078889,0,.086,0,.139,.34,0,!0).scale.z=.065,Tt(j,14981239,0,.101,.038,.09,.213,0,!0).scale.z=.033;for(let q=0;q<7;q++)de(u,[o,a,12350522][q%3],L*(.15+.014*q),-.04-.009*q,.094-q*.024,.058,.154-.006*q,.052,.25*L),de(u,q%2?14721878:a,L*(.028+.023*q),.112+.015*Os(q),.156-.009*q,.036,.118-.006*q,.042,.52*L);de(u,15647113,L*.067,-.082,.21,.093,.068,.073),de(u,16372625,L*.112,.065,.199,.071,.023,.032,-L*.2),de(u,1475448,L*.06,.222,.125,.069,.051,.039,.24*L)}de(u,16761686,0,.217,.159,.033)}else T(h,0,.35,-.02,.186,.193,.316,50),T(u,0,.04,0,.251,.23,.2,70);for(let L of[-1,1]){n||T(u,.234*L,-.008,-.01,.108,.197,.117,39),de(u,1118233,.097*L,-.005,.206,.048,.055,.033),de(u,16776439,.097*L-.01,.013,.237,.013,.013,.009,0,!0),de(u,16772008,.097*L+.012,-.022,.235,.005,.005,.006,0,!0),n||de(u,3486528,.046*L,-.081,.208,.078,.061,.079);for(let j of[-1,1]){let q=mt(h,L*.113,.32,j*.203);n?(de(q,o,0,-.126,0,.068,.168,.066),de(q,a,0,-.24,.028,.077,.066,.099)):(de(q,m,0,-.124,0,.072,.166,.071),T(q,0,-.24,.022,.082,.062,.092,16)),Ht(q),f.push([q,j*L])}}de(u,1313549,0,-.121,.234,.063,.052,.041),de(u,15955843,0,-.155,.26,.039,.052,.018),de(u,526090,0,-.05,.283,.054,.034,.028),de(u,8617350,-.014,-.04,.309,.015,.006,.004);let v=n?34929:e?13963815:15488610;if(de(h,v,0,.496,.194,.197,.058,.177),qe(h,v,.077,.401,.367,.079,.21,.039,.23),e)qe(h,16764778,.094,.334,.39,.079,.023,.01,.23),de(h,16760114,0,.448,.381,.037);else{for(let L=0;L<6;L++)de(h,16775641,.07+.052*An(L*Xo/3),.478+.052*Os(L*Xo/3),.39,.036);de(h,16758045,.07,.478,.414,.034)}n?(de(d,c,0,.122,-.05,.052,.156,.058).rotation.x=-.4,de(d,o,0,.237,-.122,.056,.097,.06).rotation.x=-.7):(de(d,m,0,.108,-.048,.038,.13,.04).rotation.x=-.5,T(d,0,.232,-.109,.086,.096,.094,15)),Ht(u),Ht(d),Ht(h),r?.({body:h,head:u,tail:d,legs:f.map(([L])=>L)});let _=Lr(l,0,0,.94,1.1,1383214,.62),E=Jh(l,0,1.08,0,.1),A=n?[-.096,6.69]:e?[.71,5.85]:[.58,5.61],P=new zs,U=l.position,M=e?Od({body:h,head:u,tail:d,legs:f,root:l,shadow:_,yorkie:n}):null,S=!1,D=-10,k=0,Y=0;function ne(){M?.reset(),U.set(A[0],t(...A),A[1]),S=!1,D=-10,l.rotation.y=-.35}ne();function O(){return D=k,S=!S,(s?s+"\uFF1A":"")+(S?"\u6C6A\uFF01\u4E00\u8D77\u6563\u6B65\u5427":"\u6C6A\uFF01\u6211\u5728\u9019\u88E1\u7B49\u59B3")}function V(L,j,q,ce,Ae=[],Re=null,Ie=null){k=L;let Le=q.position,ee=L-D,se=!1,ye=Le;if(l.visible=ce,M){if(!ce)return;q.getWorldDirection(P),P.y=0,P.normalize(),M.step(L,j,Le,P,S,Ae,Ie,ee)}else{if(Re)se=Re.moving,se&&(ye=Re.facing);else if(ce&&S){q.getWorldDirection(P),P.y=0,P.normalize();let Je=n?3.89:2.88,I=n?-.45:.29,Ke=Le.distanceTo(U),Ne=Le.x+P.x*Je-P.z*I,Ue=Le.z+P.z*Je+P.x*I;ye=new zs(Ne,0,Ue);let ve=Math.hypot(Ne-U.x,Ue-U.z);if(ve>.17){se=!0;let Ye=Math.min(1,j*(Ke>4?5:3.2)/ve);U.x+=(Ne-U.x)*Ye,U.z+=(Ue-U.z)*Ye;let Te=Math.hypot(U.x,U.z),Fe=1.99;if(Te<Fe){let _t=Math.atan2(U.x,U.z);U.x=Fe*An(_t),U.z=Fe*Os(_t)}U.z=Math.max(U.z,-6.12)}}U.y=t(U.x,U.z);let me=se?ye:Le,pe=Math.atan2(me.x-U.x,me.z-U.z)-l.rotation.y;l.rotation.y+=Math.atan2(An(pe),Os(pe))*Math.min(1,j*7),Y+=j*13;let Oe=ee<.71?.305*An(ee*Xo/.71):0;h.position.y=Oe+(se?.042*Math.abs(An(Y)):.009*An(L*3)),_.material.opacity=.62-Oe,u.rotation.z=.11*An(L*1.59),u.rotation.x=se?0:-.16+.055*An(L*3.7),d.rotation.z=.83*An(L*(ee<2?19:10));for(let[Je,I]of f)Je.rotation.x=se?I*.64*An(Y):0}E.visible=ee<2.1,E.position.y=1.09+.235*ee,E.scale.setScalar(.149*Math.max(0,An(ee*Xo/2.1))),E.rotation.y=-l.rotation.y+Math.atan2(Le.x-U.x,Le.z-U.z)}function Z(L){return L.ray.distanceToPoint(new zs(U.x,U.y+.48*l.scale.y,U.z))<.48*l.scale.y&&U.distanceTo(L.ray.origin)<8}return{update:V,play:O,hit:Z,reset:ne,root:l,name:s}}var An,Os,Xo,zs,M1,S1,b1,T1,w1,E1,A1,kd,Qh=zt(()=>{zd();Ri();({sin:An,cos:Os,PI:Xo}=Math),zs=F,M1=new an(1,14,10),S1=new an(1,8,6),b1=new Nn,T1=new gn(1,1,1,10),w1=new gn(.032,1,1,13),E1=new Do({side:Jt}),A1=new bt;kd=C1()});function U1(i,e,t,n,r=1){let s=mt(i,e,t,n);s.scale.setScalar(r),Tt(s,xn,.057,.195,0,.313,.479,-.3,!0),de(s,xn,.172,.343,0,.121,.081,.094,-.57),de(s,Cn,.278,.291,0,.086);for(let o=0;o<18;o++)de(s,Cn,.288*kn(Yo*o/18),.017,.266*Vs(Yo*o/18),.083,.087,.067)}function jh(i,e,t,n,r){for(let s of[-1,1])de(i,1970196,s*e,t,n,r,r*1.24,r*.61),de(i,16777215,s*e-r*.25,t+.36*r,n+.57*r,r*.254,r*.25,r*.19,0,!0)}function Vd(i,e,t){let n=mt(i,e,0,t,.32),r=mt(n,0,1.283,0),s=mt(n,-.294,.91,0);for(let o of[-1,1])de(n,qo,.167*o,.156,0,.132,.19,.133),de(n,qo,.167*o,.092,.086,.147,.108,.194),de(n,Cn,.167*o,.238,0,.143,.063,.135);de(n,xn,0,.701,0,.439,.528,.367),Tt(n,qo,0,.634,0,.436,.123).scale.z=.374,qe(n,jn,0,.628,.376,.189,.159,.035),qe(n,qo,0,.628,.398,.126,.092,.018);for(let o=0;o<24;o++)de(n,Cn,.394*Vs(o*Yo/24),.365,.31*kn(o*Yo/24),.069);for(let o of[-1,1])de(n,jn,0,.76+(o+1)*.056,.364,.029);de(n,xn,.386,.791,.007,.127,.25,.126,.48),de(n,Cn,.486,.616,.007,.136,.077,.148,.48),de(n,1274961,.52,.533,.027,.109,.119,.13),de(s,xn,-.104,.113,0,.13,.239,.12,.66),de(s,Cn,-.215,.26,0,.13,.081,.136,.56),de(s,946760,-.272,.368,0,.103,.13,.103,.38),de(s,946760,-.193,.363,.046,.057),de(r,Cn,0,.014,-.036,.392,.359,.324),de(r,I1,0,.015,.054,.328,.307,.285);for(let o of[-1,1]){de(r,16022114,o*.202,-.046,.266,.066,.045,.026),de(r,Cn,o*.136,.133,.314,.087,.035,.029,.14*o);let a=new ot(new Lo(.087,.008,6,24),new bt({color:16761699}));a.position.set(o*.121,.029,.349),r.add(a),de(r,Cn,o*.279,-.15,.143,.1,.146,.12)}jh(r,.116,.047,.323,.031),zn(r,jn,[-.036,.03,.35],[.036,.03,.35],.007),de(r,Cn,0,-.211,.165,.293,.245,.231);for(let o=-3;o<=3;o++)de(r,Cn,o*.077,-.35+.012*o*o,.203,.079,.117,.091);de(r,9249057,0,-.166,.387,.058,.05,.024);for(let o of[-1,1])de(r,Cn,o*.109,-.092,.369,.145,.06,.053,-o*.19);return de(r,16750706,0,-.031,.381,.07,.056,.054),U1(r,0,.247,.02,1.093),Ht(r),Ht(s),Ht(n),Lr(n,0,0,1.72,1.08),{root:n,update(o){s.rotation.z=.06+.43*kn(o*3.2),r.rotation.y=.16*kn(o*.96),r.rotation.z=.065*Vs(o*1.81)}}}function Gd(i,e,t,n=-.4){let r=mt(i,e,0,t,n),s=mt(r,0,1.158,.37),o=[],a=11359525,c=16764550;de(r,a,0,.711,0,.259,.291,.457),de(r,c,0,.712,.236,.228,.277,.217),de(r,a,0,.896,.277,.191,.304,.185).rotation.x=.39,de(r,Cn,0,.834,-.433,.08,.146,.067).rotation.x=-.68,de(r,xn,0,.982,.317,.211,.064,.211),de(r,jn,0,.914,.52,.063);for(let h of[-1,1]){for(let u of[-1,1]){let d=mt(r,.143*h,.682,u*.248);de(d,a,0,-.242,0,.072,.294,.078),Tt(d,a,0,-.47,0,.052,.278),de(d,3677468,0,-.593,.018,.077,.089,.096),Ht(d),o.push([d,h*u])}de(s,a,h*.28,.108,.008,.095,.197,.071,-h*.92),de(s,16759956,h*.302,.137,.06,.063,.116,.027,-h*.92);for(let[[u,d],[f,g],x]of[[[.13,.14],[.17,.403],.041],[[.17,.403],[.282,.556],.032],[[.17,.403],[.101,.514],.033],[[.155,.306],[.352,.389],.041],[[.352,.389],[.376,.5],.029],[[.352,.389],[.47,.416],.028]])zn(s,7418902,[u*h,d,-.044],[f*h,g,-.044],x),de(s,7418902,f*h,g,-.044,x);for(let u=0;u<6;u++)de(r,16766619,h*(.19+.04*Vs(u*3)),.859+.035*kn(u*2),-.22+u*.066,.02)}de(s,a,0,0,0,.273,.254,.242),de(s,c,0,-.074,.193,.188,.14,.151),jh(s,.124,.032,.216,.038),de(s,16719392,0,-.037,.335,.089,.071,.061,0,!0),de(s,16766902,-.026,-.009,.388,.018,.013,.012,0,!0),ks(s,0,-.04,.384,.38,16728350,.54),Ht(s),Ht(r);let l=Lr(r,0,0,1.3,1.63);return{root:r,head:s,shadow:l,update(h,u=!1){s.rotation.y=.235*kn(h*1.43),s.rotation.x=.068*kn(h*2.43),s.position.y=1.158+.018*Vs(3*h);for(let[d,f]of o)d.rotation.x=u?.38+f*.59*kn(h*8):.06*f}}}function Hd(i,e,t){let n=mt(i,e,0,t,.35),r=mt(n,0,.709,0),s=mt(n,.2,.412,0);de(n,14872063,0,.303,0,.336,.339,.3),de(r,16054271,0,0,0,.268,.25,.235),jh(r,.107,.019,.22,.025),Tt(r,16156968,0,-.023,.298,.043,.201,0,!0).rotation.x=1.59;for(let c of[-1,1])de(r,16223624,c*.153,-.036,.193,.042,.025,.019);for(let c=-2;c<=2;c++)de(r,qo,.038*c,-.098+.008*c*c,.22,.012);for(let c of[-1,1])de(n,2699840,0,.293+c*.075,.295,.027);de(n,xn,0,.519,0,.299,.075,.257),qe(n,xn,.135,.37,.259,.101,.296,.034,.2),qe(n,jn,.155,.285,.278,.102,.031,.018,.2),zn(n,6501410,[-.19,.379,0],[-.462,.594,0],.022),zn(n,6501410,[-.377,.517,0],[-.485,.52,0],.018),zn(s,6501410,[0,0,0],[.27,.189,0],.022),zn(s,6501410,[.193,.133,0],[.2,.245,0],.017),Tt(r,1321288,0,.193,0,.326,.044),Tt(r,1321288,0,.31,0,.215,.237),Tt(r,xn,0,.244,0,.218,.061);for(let c=0;c<3;c++)de(r,xn,.111+.04*kn(c*2),.244+.03*Vs(c*2),.19,.024);Ht(r),Ht(s),Ht(n),Lr(n,0,0,1.16,.77);let o=Jh(r,0,.6,0,.091),a=-10;return{root:n,touch(c){a=c},update(c){let l=c-a;s.rotation.z=.24+.31*kn(c*3.2),r.rotation.z=.18*kn(c*1.7),o.visible=l<3,o.position.y=.59+.2*l,o.rotation.y=-.25,n.position.y=l<1.1?.14*Math.abs(kn(l*Yo/1.1)):0}}}function Wd(i){let e=mt(i);for(let t of[-1,1]){let n=t*.48;for(let s of[-1,1])zn(e,jn,[n,.12,s*.52],[n,.5,s*.44],.048);let r=new wn([[n,.1,-1.03],[n,.085,0],[n,.12,.95],[n,.36,1.2],[n,.455,1.08]].map(s=>new F(...s)));e.add(new ot(new Bn(r,26,.045,8),new bt({color:jn}))),qe(e,xn,n,.623,0,.086,.444,1.74),qe(e,jn,n,.844,0,.106,.055,1.77);for(let s=-2;s<=2;s++)de(e,jn,n+t*.048,.61,s*.317,.055)}return qe(e,xn,0,.445,0,.96,.138,1.7),qe(e,xn,0,.82,-.81,1.1,.78,.119),qe(e,jn,0,1.224,-.81,1.12,.06,.123),qe(e,xn,0,.75,.81,1.06,.57,.12),qe(e,jn,0,1.046,.81,1.108,.048,.148),qe(e,7676192,0,.611,-.455,.9,.208,.49),Ht(e),e}var kn,Vs,R1,Yo,xn,jn,Cn,qo,I1,Xd=zt(()=>{Ri();Qh();({sin:kn,cos:Vs,PI:R1}=Math),Yo=R1*2,xn=14161190,jn=16757815,Cn=16774875,qo=2495777,I1=16760198});function P1(i){let e=new yr().load(i);e.colorSpace=Bt,e.wrapS=hs;let t={clock:{value:0},sky:{value:e},power:{value:1}},n=new ot(new an(1,40,20),new Qt({side:kt,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform float clock,power;uniform sampler2D sky;varying vec3 d;
 void main(){vec3 dir=normalize(d);float phi=atan(dir.x,-dir.z);float a=asin(dir.y);float u=phi/6.283185+.52;
 // Longitude wraps at the back of the sphere. Its screen derivative must not jump a full turn.
 float v=clamp(.432+a*.51,.02,.996);
 vec2 grad=vec2(-dir.z,dir.x)*(.92/(6.283185*max(dot(dir.xz,dir.xz),.0001)));
 vec2 ex=vec2(dot(grad,dFdx(dir.xz)),dFdx(v)),ey=vec2(dot(grad,dFdy(dir.xz)),dFdy(v));
 float x=fract(u)*.92;
 vec3 col=textureGrad(sky,vec2(x,v),ex,ey).rgb;
 if(x<.08)col=mix(textureGrad(sky,vec2(.92+x,v),ex,ey).rgb,col,smoothstep(0.,.08,x));
 col=mix(vec3(.286,.38,.717),col,smoothstep(-.85,-.28,a));
 col=mix(col,vec3(.002,.006,.035),smoothstep(.78,1.22,a));
 float f=.61+.116*sin(phi*4.+clock*.45)+.085*cos(7.*phi-.21*clock)+.037*sin(18.*phi+.44*clock);
 float h=a-f;float pulse=.5+.5*sin(6.*phi-clock*.68);
 float ray=.73+.15*cos(64.*phi+10.*f)+.12*sin(129.*phi-3.*h);
 float l=exp(-abs(h)*mix(30.,6.,smoothstep(-.003,.05,h)))*ray*(.28+pulse*.72);
 col+=power*l*vec3(.015,.28,.19)*.5+power*.037*exp(-abs(h-.17)*8.)*vec3(.3,.1,1.);
 float moon=distance(dir,normalize(vec3(.258,.598,-1.)));col+=vec3(1.,.87,.57)*(.29*exp(-moon*11.));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}));n.frustumCulled=!1,n.renderOrder=-100;let r=new Ji(.258,.598,-1).normalize(),s=document.createElement("canvas");s.width=s.height=256;let o=s.getContext("2d"),a=o.createRadialGradient(89,100,12,128,128,120);a.addColorStop(0,"#fffff4"),a.addColorStop(.86,"#fff6d3"),a.addColorStop(1,"#ffdc92"),o.fillStyle=a,o.beginPath(),o.arc(128,128,120,0,2*_n),o.fill(),o.clip();for(let h=0;h<22;h++)o.fillStyle="#d8944b13",o.beginPath(),o.arc(128+104*gt(h*23),140+82*Ut(h*57),5+h%6*4,0,2*_n),o.fill();let c=new bn(s);c.colorSpace=Bt;let l=new Ti(new si({map:c,depthWrite:!1}));return l.scale.setScalar(5.35),{sky:n,moon:l,moonDir:r}}function L1(i,{sky:e,moon:t,moonDir:n}){let r=512,s=()=>(r=r*16807%2147483647)/2147483647,o=mt(i),a=mt(o),c=[],l=[],h=12440063,u=6501919,d=9517092,f=15178556,g=16761446,x=[];o.add(e,t);let m=document.createElement("canvas");m.width=m.height=1536;let p=m.getContext("2d");p.fillStyle="#91a5dc",p.fillRect(0,0,1536,1536),p.translate(768,768),p.scale(32,32);let T=(O,V,Z,L)=>{let j=p.createRadialGradient(O,V,0,O,V,Z);j.addColorStop(0,L),j.addColorStop(1,L.slice(0,7)+"00"),p.fillStyle=j,p.fillRect(O-Z,V-Z,Z*2,Z*2)};for(let O=0;O<700;O++)T(s()*48-24,s()*48-24,s()*2+.3,s()<.4?"#26358531":"#ecffff44");for(let O=-13;O<14;O+=.45)T(O,0,1.8,"#e5edff36"),T(0,O,1.8,"#e5edff36");T(0,0,5.8,"#ffe4a1ee");function v(O,V,Z,L,j){let q=mt(a,O,0,V,Z);q.scale.setScalar(L);let ce=new Ji(gt(Z),0,Ut(Z)),Ae=new Ji(O,0,V).addScaledVector(ce,1.77*L),Re=mt(q,-.483,0,1.61),Ie=mt(Re,.483,0,-1.61),Le=Dd(q,{width:1.16,bottom:.145,top:2.03,back:.42,front:1.45},{normal:ce,point:Ae,k:L});c.push({id:j,portal:Le,hinge:Re,point:Ae,normal:ce,k:L,plane:new Ln().setFromNormalAndCoplanarPoint(ce,Ae)});let ee=new bn(Tu(j));ee.colorSpace=Bt,ee.anisotropy=4;let se=new ot(new Fn(1.87,.55),new bt({map:ee,transparent:!0,alphaTest:.25}));se.position.set(0,2.226,1.798),q.add(se),qe(q,u,0,2.226,1.69,1.8,.49,.17);for(let me of[-.82,.82])de(q,f,me,2.226,1.809,.034,.034,.024,0,!0);let ye=[8734253,11893835,8537401][j%3];qe(q,ye,0,1.19,-.64,4.2,2.38,1.8),qe(q,ye,0,2.21,.9,4.2,.34,1.28);for(let me of[-1,1]){qe(q,ye,me*1.295,1.025,1.48,1.61,2.05,.12),qe(q,ye,me*1.65,1.025,.8,.9,2.05,1.32),qe(q,u,me*1.33,.21,1.51,1.67,.39,.13);for(let pe=0;pe<9;pe++)qe(q,u,me*1.31,.45+pe*.218,1.51,1.6,.03,.08);qe(q,4727080,me*.547,1.01,1.59,.117,2.04,.136)}qe(q,u,0,.06,.94,2.46,.15,1.33);for(let me=0;me<13;me++)qe(q,u,0,2.395+me*.118,0,4.3-me*.324,.124,3.085);for(let me of[-1,1]){let pe=me*1.22;qe(q,5580342,pe,3.09,0,3.1,.22,3.89,-me*.62),qe(q,h,pe,3.257,0,3.22,.252,4.045,-me*.62);for(let Je=0;Je<13;Je++){let I=Je/12;de(q,h,me*2.49,2.34,I*3.98-1.99,.214,.149,.246,0,!1,!0);let Ke=me*I*2.46,Ne=3.852-1.72*I;de(q,16763739,Ke,Ne,1.959,.054,.062,.054,0,!0),x.push([O+(Ke*Ut(Z)+1.96*gt(Z))*q.scale.x,Ne*q.scale.x,V+(1.96*Ut(Z)-Ke*gt(Z))*q.scale.x])}qe(q,u,me*1.992,1.27,1.57,.171,2.54,.213),qe(q,4727080,pe,1.29,1.593,1.1,1.24,.109),qe(q,g,pe,1.29,1.655,.96,1.07,.033,0,!0),qe(q,u,pe,1.29,1.7,.052,1.1,.064),qe(q,u,pe,1.29,1.7,.99,.055,.059),qe(q,h,pe,.712,1.68,1.21,.103,.32);let Oe=ks(q,pe,1.24,1.79,2.6,16751923,.35)}qe(q,d,.93,3.89,-.36,.482,1.54,.47),qe(q,h,.93,4.663,-.36,.603,.164,.593),qe(Ie,[1060921,6890807,2306127][j%3],0,1.01,1.61,.98,2.04,.137),de(Ie,f,.314,.984,1.74,.064),qe(q,h,0,.134,1.83,1.46,.247,.71);for(let me=0;me<18;me++){let pe=me*Ii/18;de(Ie,1070647,.248*gt(pe),1.47+.246*Ut(pe),1.73,.093,.093,.093,0,!1,!0),me%3===0&&de(Ie,16132901,.21*gt(pe),1.47+.22*Ut(pe),1.829,.049)}for(let me of[-1,1])qe(Ie,11368251,.416*me,1.01,1.686,.014,1.88,.014);for(let me of[.32,.872,1.905])qe(Ie,11368251,0,me,1.686,.842,.014,.014);Ht(Re),Tt(q,g,0,2.91,1.559,.266,.09,0,!1,!0).rotation.x=_n/2,qe(q,u,0,2.91,1.63,.047,.571,.053),qe(q,u,0,2.91,1.63,.571,.047,.053),l.push([O,V,2.7*L]),T(O,V,4.5*L,"#1b2456ce"),T(O+gt(Z)*2.4*L,V+Ut(Z)*2.4*L,3.5*L,"#ffcc80d9")}for(let O=0;O<Li.length;O++){let V=(O+.52)*Ii/Li.length,Z=12.35+s()*1.88;v(Z*gt(V),Z*Ut(V),V+_n,.84+s()*.39,O)}function _(O,V,Z){let L=mt(a,O,0,V);L.scale.setScalar(Z),Tt(L,u,0,.44,0,.135,.91);for(let j=0;j<5;j++){let q=1.18-.174*j,ce=1.163+j*.57,Ae=Tt(L,668983,0,ce,0,q,1.66,0,!0);Ae.rotation.y=j*.84,Tt(L,h,0,ce+.15,0,q*.973,1.582,0,!0).rotation.y=j*.48;for(let Re=0;Re<9;Re++){let Ie=Re*Ii/9+j*.318;de(L,h,gt(Ie)*q*.784,ce-.51+.046*gt(4*Ie),Ut(Ie)*q*.784,.27*q,.13,.26*q,0,!1,!0)}}T(O,V,1.88*Z,"#1f3158e9"),l.push([O,V,1.4*Z+.15])}for(let O=0;O<36;O++){let V=Ii*O/36,Z=17+s()*3;_(Z*Ut(V),Z*gt(V),.8+s()*1.66)}for(let O=1;O<=7;O++){let V=Ii*(O+.02)/8;_(10.9*gt(V),10.9*Ut(V),1.12+.12*(O%3))}let E=[[-1.34,10.65],[1.34,10.65],[-4.93,2.05],[4.93,2.05],[-4.5,-4.6],[4.5,-4.6],[-6.4,6.5],[6.4,6.5]];for(let[O,V]of E){let Z=mt(a,O,0,V);Tt(Z,1317685,0,1.145,0,.068,2.29),Tt(Z,2565437,0,.28,0,.151,.562);for(let L of[.51,1.55,2.1,2.18])Tt(Z,f,0,L,0,.104,.067);Tt(Z,3024690,0,2.24,0,.251,.098),Tt(Z,16767857,0,2.533,0,.188,.562,0,!1,!0);for(let L=0;L<5;L++)Tt(Z,u,gt(L*Ii/5)*.195,2.53,Ut(L*Ii/5)*.195,.02,.586);Tt(Z,1645358,0,2.894,0,.348,.274,0,!0),Tt(Z,h,0,2.949,0,.335,.295,0,!0),de(Z,f,0,3.132,0,.061),ks(Z,0,2.51,.02,2.148,16758593,.54),T(O,V,2.23,"#ffe184d8");for(let L=0;L<12;L++)de(Z,1395762,.105*gt(L*1.95),1.93-L*.096,.105*Ut(L*1.95),.071);l.push([O,V,.45])}for(let[O,V]of[[0,1],[0,2],[1,3],[2,4],[3,5],[4,5],[6,2],[7,3]]){let[Z,L]=E[O],[j,q]=E[V],ce;for(let Ae=0;Ae<=30;Ae++){let Re=Ae/30,Ie=[Z+(j-Z)*Re,2.76-.58*gt(Re*_n),L+(q-L)*Re];if(Ae%2===1){let Le=[Ie[0],Ie[1]-.095,Ie[2]];de(a,16768420,...Le,.045,.069,.045,0,!0),zn(a,u,Ie,Le,.009),x.push(Le)}ce&&zn(a,u,ce,Ie,.008),ce=Ie}}for(let O=0;O<19500;O++){let V=s()*43-21.5,Z=s()*43-21.5;p.fillStyle=O%2?"#ffffffaa":"#6582cf7a",p.fillRect(V,Z,.015+s()*.05,.018)}p.setTransform(1,0,0,1,0,0);let A=p.createRadialGradient(768,768,590,768,768,766);A.addColorStop(0,"#fff"),A.addColorStop(1,"#fff0"),p.globalCompositeOperation="destination-in",p.fillStyle=A,p.fillRect(0,0,1536,1536);let P=new bn(m);P.colorSpace=Bt,P.anisotropy=4;let U=new ot(new Fn(48,48),new bt({map:P,transparent:!0,depthWrite:!1}));U.renderOrder=-20,U.rotation.x=-_n/2,U.position.y=-.044,o.add(U);for(let O=0;O<56;O++){let V=O*Ii/56;de(a,9545950,17.8*gt(V),-.64,17.8*Ut(V),2.2,1+s()*.95,2.3)}Ht(a);let M=ks(o,0,0,0,0).material.map,S=new pt;S.setAttribute("position",new et(x.flat(),3));let D=new wi(S,new mr({color:16755776,size:.54,transparent:!0,map:M,blending:Ai,depthWrite:!1,opacity:.52}));o.add(D);let k=new pt,Y=Array.from({length:860},()=>[(s()-.5)*28,s()*12,(s()-.5)*28]);k.setAttribute("position",new et(Y.flat(),3));let ne=new wi(k,new mr({size:.061,color:16777215,map:M,transparent:!0,opacity:.79,depthWrite:!1}));return ne.frustumCulled=!1,o.add(ne),{root:o,doors:c,moonDir:n,obstacles:l,update(O,V,Z,L){t.position.copy(L).addScaledVector(n,54);let{clock:j,power:q}=e.material.uniforms;j.value=O,q.value=Z,D.material.opacity=.54+.16*Ut(O*2),k.setDrawRange(0,[0,540,860,180][V]);let ce=k.attributes.position;Y.forEach(([Ae,Re,Ie],Le)=>ce.setXYZ(Le,Ae+.64*gt(O+Ie),12-(Re+O*(.37+.049*(Le%9)))%12,Ie+.49*Ut(O*.56+Ae))),ce.needsUpdate=!0}}}function qd(i,e,t){let{camera:n,scene:r,canvas:s}=i,o=t?t.night():P1(Rn("winterSky").src),a=t?t.makeWorld(r,o,i.renderer):L1(r,o),c=a.root,l=n.position,h={santa:Vd,reindeer:Gd,snowPal:Hd,...t},u=w=>t&&(N=>t.dress(w,N)),d=h.santa(c,-1.74,3.57),f=h.reindeer(c,1.76,3.42),g=h.snowPal(c,-.74,5.61),x=Kh(c,!0,()=>0,!1,u("Hong")),m=Kh(c,!0,()=>0,!0,u("Pipi")),p=t?.sleigh??Wd,T=t?.ground??(()=>0),v=p(c);v.position.set(-3.23,0,4.06),v.rotation.y=1.25;let _=Lr(c,-3.23,4.06,2.3,3.37),E=mt(c),A=p(E);A.rotation.y=_n;let P=h.santa(E,0,.15);P.root.rotation.y=_n,P.root.position.y=.382,P.root.scale.setScalar(.87),P.root.children.filter(w=>w.material?.transparent).forEach(w=>w.visible=!1);let U=[-.515,.515].map(w=>h.reindeer(E,w,-3.02,_n));for(let w of[-1,1])zn(E,16749854,[w*.41,1,-.79],[w*.648,.87,-2.994],.021);Ht(E),E.visible=!1;for(let w of[d.root,f.root,g.root,v,_])w.position.y+=T(w.position.x,w.position.z),t?.drape(w);let M=t?.evening(c,i.lamps,i.renderer),S=Rn("fly"),D=Rn("joystick"),k=new Sr,Y=new Set,ne=s.getAttribute("aria-label"),O=0,V=!1,Z=0,L=.121,j=null,q=null,ce=null,Ae=0,Re=0,Ie=0,Le=null,ee=-12,se=0,ye=[...a.obstacles,[-1.74,3.57,.61],[1.76,3.42,.59],[-.74,5.61,.46],[-3.23,4.06,1.1]],me=(w,N)=>li(w,N)<2.95||li(w,N)>10.96||ye.some(([B,z,$])=>li(w-B,N-z)<$);function pe(){Y.clear(),q=null,j=null,D.firstElementChild.style.transform="none"}let Oe=[[d,.62,1.95],[f,.62,1.9],[g,.5,1.6],[m,.38,1],[x,.38,1]];function Je(w){return Oe.some(([{root:{position:N}},B,z])=>{let $=w.x-l.x,K=w.z-l.z,X=eu(((N.x-l.x)*$+(N.z-l.z)*K)/($*$+K*K));return li(l.x+$*X-N.x,l.z+K*X-N.z)<B&&l.y+(w.y-l.y)*X<z})}let I=null,Ke=Rn("enterCabin");function Ne(){let w=n.getWorldDirection(new Ji),N=a.doors.find(B=>{let z=B.point.clone().sub(l);z.y=0;let $=z.length();return $<4.85&&z.dot(w)>.61*$&&z.dot(B.normal)<-.46*$});N!==I&&(I=N,I&&(Yh(I),ve.prepare(I.id)),Ke.hidden=!I,I&&(Ke.textContent="\u9032\u5165 "+ua(I.id)+" \xB7 "+Li[I.id][0]+"  \u203A"))}function Ue(w){let N=a.doors[w];for(let B of[3.45,2.96,2.43,2.05,1.68,1.35]){let z=N.point.clone().addScaledVector(N.normal,B);if(!me(z.x,z.z)){l.set(z.x,1.66,z.z),Z=Math.atan2(N.normal.x,N.normal.z),L=Math.atan2(1.29*N.k-l.y,B),Ie=0,n.rotation.set(L,Z,0,"YXZ"),Ne();return}}Te(w)}let ve=wu(pe,Ue);Rn("cabins").onclick=()=>ve.open(),Ke.onclick=()=>{I&&Te(I.id)};let Ye=null;function Te(w){if(Ye||ve.active||ce!==null)return;pe();let N=a.doors[w],B=Su(w),z=Ye={door:N,state:B,from:l.clone(),rotation:n.quaternion.clone(),start:performance.now()};document.body.classList.add("crossing"),Yh(N),N.portal.visible=!0}function Fe(w){let{door:N,state:B,from:z,rotation:$}=Ye;N.hinge.rotation.y=0,N.portal.visible=!1,l.copy(z),n.quaternion.copy($),n.updateMatrixWorld(),Ye=null,pe(),document.body.classList.remove("crossing"),w&&ve.open(N.id,B)}function _t(){let{door:w,from:N,rotation:B,start:z}=Ye,{normal:$,point:K,k:X,hinge:ue}=w,R=(performance.now()-z)/(matchMedia("(prefers-reduced-motion: reduce)").matches?280:2020);if(R>=1){Fe(!0);return}let J=we=>(we=eu(we),we*we*(3-2*we)),oe=J(R/.36),fe=J((R-.44)/.56),re=J((R-.22)/.49);ue.rotation.y=1.53*re;let Q=K.clone().addScaledVector($,X*(1.86-(1.86-qh)*fe));Q.y=X*(1.31-.15*fe),l.copy(N).lerp(Q,oe);let xe=new Zn().setFromEuler(new pn(0,Math.atan2($.x,$.z),0,"YXZ"));n.quaternion.copy(B).slerp(xe,oe),n.updateMatrixWorld()}function yt(){if(!V)return;let w=s.clientWidth,N=s.clientHeight;n.fov=w<N?Gs(82,Math.atan(.385*N/w)*360/_n):64,n.near=.059,n.far=t?700:93,n.aspect=w/N,n.updateProjectionMatrix(),i.setScale(N/(2*Math.tan(n.fov*_n/360)*20))}async function C(){let w=c.children,N=w.map(X=>X.visible),B=()=>new Promise(requestAnimationFrame),z=X=>w.forEach((ue,R)=>ue.visible=X(ue,R)),{renderer:$}=i;c.visible=!0,z(()=>!0);let K=$.compileAsync(c,n,r);c.visible=!1,z((X,ue)=>N[ue]),await K;for(let X=0;X<w.length&&!V&&(await B(),!V);X+=6){let ue=[];c.visible=!0,z((R,J)=>J>=X&&J<X+6),c.traverse(R=>{R.frustumCulled&&(ue.push(R),R.frustumCulled=!1)}),$.setScissorTest(!0),$.setScissor(0,0,1,1),$.render(r,n),$.setScissorTest(!1),ue.forEach(R=>R.frustumCulled=!0),c.visible=!1,z((R,J)=>N[J]),$.render(r,n)}ve.warm()}function y(){ve.warm(),O=Re,V=!0,M?.(!0),document.body.classList.add("explore"),window.scrollTo({top:0,behavior:"instant"}),c.visible=!0,n.rotation.order="YXZ",l.set(0,1.66,10.45),L=.036,Z=0,pe(),yt(),x.reset(),m.reset(),s.setAttribute("aria-label","\u96EA\u591C\u5C0F\u93AE\uFF0C\u65B9\u5411\u9375\u79FB\u52D5\uFF0C\u62D6\u66F3\u770B\u56DB\u5468\uFF0C\u6309 Escape \u56DE\u5230\u9996\u9801"),s.focus({preventScroll:!0}),Rn("clue").textContent=matchMedia("(pointer:coarse)").matches?"\u63A8\u6416\u687F\u6563\u6B65\uFF0C\u6ED1\u52D5\u770B\u56DB\u5468":"\u65B9\u5411\u9375\u79FB\u52D5\uFF0C\u62D6\u66F3\u770B\u56DB\u5468"}function W(){Ye&&Fe(!1),document.body.classList.contains("reading")&&e.closeReader(),he(),pe(),s.setAttribute("aria-label",ne),V=!1,M?.(!1),c.visible=!1,document.body.classList.remove("explore"),n.rotation.order="XYZ",i.size(s.clientWidth,s.clientHeight)}function le(){if(ce!==null){he();return}pe(),Le={eye:l.clone(),yaw:Z,pitch:L},ce=0,se=0,_.visible=v.visible=!1,f.root.visible=!1,d.root.visible=!1,document.body.classList.add("flying"),S.textContent="\u56DE\u5230\u5730\u9762",Rn("clue").textContent="\u99B4\u9E7F\u51FA\u767C\u56C9\uFF01",E.visible=!0,e.lights()}function he(){ce!==null&&(O=Re,ce=null,E.visible=!1,_.visible=v.visible=!0,f.root.visible=!0,d.root.visible=!0,l.copy(Le.eye),Z=Le.yaw,L=Le.pitch,n.rotation.set(L,Z,0,"YXZ"),document.body.classList.remove("flying"),S.textContent="\u642D\u96EA\u6A47",Rn("clue").textContent="\u9EDE\u96EA\u4EBA\u3001\u72D7\u72D7\u6216\u6A39\u4E0B\u7684\u79AE\u7269")}function ae(w,N,B){if(ve.active)return;if(Ye){_t();return}if((!Re||w-Re>.8)&&(O=w),Re=w,ce!==null){ce+=N;let $=$i(1,ce/18),K=$*Ii,X=gt(_n*$)**.73,ue=4.85+X*4.95;E.position.set(ue*gt(K),3.18+X*6.7,ue*Ut(K)),E.rotation.set(0,-_n/2+K,0);let R=new Ji(Ut(K),0,-gt(K)),J=new Ji(-gt(K),0,-Ut(K)),oe=1.03*X**3,fe=1+Gs(0,$i(1,(.82-n.aspect)*3))*(.07+.26*X**2);l.copy(E.position).addScaledVector(R,1.48+fe*(-4.6*Ut(oe)+3.08*gt(oe))).addScaledVector(J,fe*(-3.08*Ut(oe)-4.6*gt(oe))),l.y+=2.95*fe;let re=E.position.clone().addScaledVector(R,1.48).addScaledVector(J,.14);re.y+=1.28-X*.44,n.lookAt(re),P.update(w),U.forEach((Q,xe)=>{Q.root.position.y=.135+.14*gt(w*8+xe),Q.shadow.visible=!1,Q.update(w+xe,!0)}),ce>4.2&&ce-se>5.7&&(se=ce,e.fire(),Rn("clue").textContent=ce<10?"Hannah\uFF0C\u8056\u8A95\u5FEB\u6A02\uFF01":"Merry Christmas \u2726"),$>=1&&(he(),se=0)}else{let $=w-O>17?"":w-O>10?"\u6478\u6478\u76AE\u76AE\u548C\u6D2A\u5C0F\u72D7\uFF0C\u4E00\u8D77\u6563\u6B65\u5427":w-O>5?"\u8DDF\u8457\u9580\u724C\uFF0C\u8D70\u9032 8 \u500B\u96EA\u591C\u6545\u4E8B":null;$!==null&&Rn("clue").textContent!==$&&(Rn("clue").textContent=$);let K=Number(Y.has("KeyD")||Y.has("ArrowRight"))-Number(Y.has("KeyA")||Y.has("ArrowLeft"))+(q?.x||0),X=Number(Y.has("KeyW")||Y.has("ArrowUp"))-Number(Y.has("KeyS")||Y.has("ArrowDown"))-(q?.y||0),ue=N*2.85/Gs(1,li(K,X)),R=l.x+ue*(Ut(Z)*K-gt(Z)*X),J=l.z-ue*(gt(Z)*K+Ut(Z)*X);me(R,l.z)||(l.x=R),me(l.x,J)||(l.z=J),Ie+=$i(1,li(K,X))*N*9,l.y=1.66+T(l.x,l.z)+.026*gt(Ie),n.rotation.set(L,Z,0,"YXZ"),Ne()}let z=w-ee;a.update(w,B,1+3*Gs(0,1-z/12),l),d.update(w),f.update(w),g.update(w),x.update(w,N,n,ce===null,ye,null,m.root.position),m.update(w,N,n,ce===null,ye,null,x.root.position);for(let{root:$}of[x,m])$.position.y=T($.position.x,$.position.z),t?.drape($);n.updateMatrixWorld(),i.faceStar()}function De(w,N){let B=2*w/s.clientWidth-1,z=1-2*N/s.clientHeight;k.setFromCamera({x:B,y:z},n);let $=i.coverAt(B,z),K=(ue,R,J)=>{let oe=ue.root.position.clone();return oe.y+=R,l.distanceTo(oe)<$i(10.2,$)&&k.ray.distanceToPoint(oe)<J},X=ue=>k.intersectObject(ue,!0).some(R=>!R.object.material.transparent&&R.distance<$i(10.2,$));if(k.ray.direction.dot(a.moonDir)>.9976){ee=Re,e.meteors(),e.note("Hannah\uFF0C\u5FEB\u8A31\u500B\u9858\uFF01");return}for(let ue of[m,x])if(ue.hit(k)&&l.distanceTo(ue.root.position)<$){Pd(ue===m?"pipi":"hong"),e.note(ue.play());return}for(let ue of a.doors){let{plane:R,k:J,point:oe,id:fe}=ue;if(R.distanceToPoint(l)<=0)continue;let re=k.ray.intersectPlane(R,new Ji);if(!(!re||re.y<0||re.y>2.55*J||l.distanceTo(re)>$i(10.7,$))&&li(re.x-oe.x,re.z-oe.z)<(re.y>1.92*J?1.03:.64)*J){Te(fe);return}}if(K(g,.59,.56)){g.touch(Re),Ae++,e.pop(w,N,45,124,3,!1,!0),Ae%3===0?(ee=Re,e.note("\u96EA\u4EBA\u9001\u59B3\u4E00\u7247\u6975\u5149"),e.fire()):e.note(Ae%3===1?"\u518D\u6478\u6478\u6211\u7684\u5E3D\u5B50\uFF01":"\u53EA\u5DEE\u4E00\u4E0B\u56C9\uFF01");return}if([d.root,f.root,v].some(X)){le();return}k.ray.distanceToPoint(new Ji(0,6.06,0))<.45&&(e.fire(),ee=Re),e.touch(w,N)}let _e=w=>{let N=D.getBoundingClientRect(),B=w.clientX-N.left-N.width/2,z=w.clientY-N.top-N.height/2,$=N.width*.32,K=Gs($,li(B,z));q.x=B/K,q.y=z/K,D.firstElementChild.style.transform="translate("+q.x*$+"px,"+q.y*$+"px)"};return D.onpointerdown=w=>{q||(D.setPointerCapture(w.pointerId),q={id:w.pointerId},_e(w))},D.onpointermove=w=>{q?.id===w.pointerId&&_e(w)},D.addEventListener("touchmove",w=>w.preventDefault(),{passive:!1}),D.onlostpointercapture=()=>{q=null,D.firstElementChild.style.transform="none"},s.addEventListener("pointerdown",w=>{!V||Ye||j||ce!==null||w.button!==0||(s.setPointerCapture(w.pointerId),j={id:w.pointerId,x:w.clientX,y:w.clientY,yaw:Z,pitch:L,moved:!1})}),s.addEventListener("pointermove",w=>{if(!V||j?.id!==w.pointerId)return;let N=w.clientX-j.x,B=w.clientY-j.y;li(N,B)>(w.pointerType==="mouse"?6:12)&&(j.moved=!0),j.moved&&(Z=j.yaw-2.98*N/$i(innerWidth,innerHeight),L=eu(j.pitch-B*2.3/innerHeight,-1.08,1.23))}),s.addEventListener("pointerup",w=>{if(!V||j?.id!==w.pointerId)return;let N=s.getBoundingClientRect();j.moved||De(w.clientX-N.left,w.clientY-N.top),j=null}),s.addEventListener("lostpointercapture",w=>{j?.id===w.pointerId&&(j=null)}),addEventListener("keydown",w=>{if(Ye){w.code==="Escape"&&Fe(!1);return}if(!(!V||document.body.classList.contains("reading")||document.querySelector("dialog[open]"))){if(w.code==="KeyE"&&I&&ce===null){Te(I.id);return}if(w.code==="Escape"){ce===null?W():he();return}/^(Key[WASD]|Arrow)/.test(w.code)&&(Y.add(w.code),w.preventDefault())}}),addEventListener("keyup",w=>Y.delete(w.code)),addEventListener("blur",pe),Rn("homeTown").onclick=W,S.onclick=le,Rn("turn").onclick=()=>{Z=Math.atan2(l.x,l.z),L=Math.atan2(1.27,li(l.x,l.z)),pe()},{start:y,exit:W,prepare:C,resize:yt,motion:ae,clear:pe,hides:Je,get storytelling(){return ve.active},get active(){return V},get flying(){return ce!==null}}}var gt,Ut,_n,li,$i,Gs,Ji,Ii,eu,Rn,Yd=zt(()=>{bu();Eu();Ri();Ld();Nd();Qh();Xd();({sin:gt,cos:Ut,PI:_n,hypot:li,min:$i,max:Gs}=Math),Ji=F,Ii=2*_n,eu=(i,e=0,t=1)=>Gs(e,$i(t,i)),Rn=i=>document.getElementById(i)});function Vn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Zo.copy(e),Zo[n]=0,Zo.normalize();let l=.5*o/(o+a),h=1-Zo.angleTo(i)/c;return Math.sign(Zo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Zo,Hs,tu=zt(()=>{Ri();Zo=new F;Hs=class i extends Nn{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new F,l=new F,h=new F(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new F,m=.5/o;for(let p=0,T=0;p<u.length;p+=3,T+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[T+0]=Vn(x,l,"z","y",s,n),f[T+1]=1-Vn(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),f[T+0]=1-Vn(x,l,"z","y",s,n),f[T+1]=1-Vn(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),f[T+0]=1-Vn(x,l,"x","z",s,e),f[T+1]=Vn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),f[T+0]=1-Vn(x,l,"x","z",s,e),f[T+1]=1-Vn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),f[T+0]=1-Vn(x,l,"x","y",s,e),f[T+1]=1-Vn(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),f[T+0]=Vn(x,l,"x","y",s,e),f[T+1]=1-Vn(x,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function dc(i){return typeof i=="object"?i:(nu.has(i)||nu.set(i,new Gi({color:i,roughness:.4})),nu.get(i))}function Nr(i,e,t,n,r,s){let o=new ot(e,dc(t));return i.add(o),o.position.set(n,r,s),o}function We(i,e,t,n,r,s,o=s,a=s){let c=Nr(i,N1,e,t,n,r);return c.scale.set(s,o,a),c}function Wt(i,e,t,n,r,s,o,a,c=.02){return Nr(i,new Hs(s,o,a,3,c),e,t,n,r)}function Dr(i,e,t,n){return Nr(i,new Bn(new wn(t.map(r=>new D1(...r))),18,n,8),e,0,0,0)}function Ki(i,e,t,n,r){return Nr(i,new gn(n,n,r,64),e,0,t,0)}function Zd(i,e,t,n,r){let s=new Lt;i.add(s),s.position.set(e,t,n),s.scale.setScalar(r),We(s,14486309,0,0,0,.116,.117,.113),We(s,16756905,-.045,.045,.093,.018),Dr(s,5007394,[[0,.09,0],[.02,.19,0],[.12,.27,-.03]],.011),We(s,5149979,.126,.195,0,.105,.037,.04).rotation.z=.22}function B1(i){let[,e,t,n]=Fr[i],r=new Lt;if(e==="cake"){Ki(r,Ws,-.35,.722,.04),Ki(r,16775144,-.323,.706,.04);for(let s=0;s<3;s++)Ki(r,t,-.226+s*.208,.608,.15),Ki(r,s===2?n:16773069,-.12+s*.208,.613,.068);Ki(r,n,.31,.628,.08);for(let s=0;s<30;s++){let o=s/30*$o;We(r,n,.592*Nt(o),.28,.592*ei(o),.075,s%3===0?.174:.081,.075),We(r,n,.59*Nt(o),-.26,.59*ei(o),.066)}for(let s=0;s<12;s++){let o=$o*s/12,a=.49*Nt(o),c=.49*ei(o);if(s%2===0)Zd(r,a,.455,c,.94);else for(let l=0;l<3;l++)We(r,n,a+.014*l,.36+l*.059,c,.12-l*.029,.076,.12-l*.029)}Ki(r,16736889,.58,.038,.46);for(let s=0;s<5;s++)Ki(r,16772546,.38+.085*s,.04,.024);We(r,16750858,0,.908,0,.065,.117,.065),We(r,16776109,0,.885,.029,.041,.065,.04),r.rotation.x=.18}else if(e==="ice"){let s=Nr(r,new gn(.322,.022,.944,42),14125618,0,-.32,0);for(let o=0;o<10;o++)for(let a of[-1,1]){let c=[];for(let l=0;l<15;l++){let h=l/14,u=.023+.3*h,d=o*$o/10+2*a*h;c.push([Nt(d)*u,-.793+.944*h,ei(d)*u])}Dr(r,16100431,c,.009)}for(let o=0;o<2;o++){let a=o?.042:-.054,c=.215+o*.357,l=o?.345:.389,h=o?t:n;We(r,h,a,c,0,l,l*.91,l);for(let u=0;u<16;u++){let d=u*$o/16;We(r,h,a+Nt(d)*l*.9,c-.105+.022*Nt(3*d),ei(d)*l*.9,.079,.074,.08)}for(let u=0;u<36;u++){let d=u*2.4,f=u%7*.19-.14;Wt(r,[16728676,16572003,16775632,5907737][u%4],a+Nt(d)*l*ei(f),c+Nt(f)*l*.91,ei(d)*l*ei(f),.024,.071,.024,.011).rotation.set(-f,d,u*3.8)}}Zd(r,.112,.962,.025,1);for(let o=0;o<2;o++){let a=Wt(r,o?8466712:16764797,-.28-o*.106,.66-o*.09,-.185,.089,.83,.09,.024);a.rotation.z=.32+.15*o}r.rotation.z=-.13}else if(e==="bar"){Wt(r,t,0,.04,0,1.02,1.53,.169,.046);for(let o=0;o<3;o++)for(let a=0;a<5;a++){let c=(o-1)*.33,l=.647-a*.298;Wt(r,t,c,l,.107,.315,.28,.096,.047),Wt(r,t,c,l,.16,.228,.2,.036,.025)}Wt(r,Ws,0,-.363,.046,1.09,.882,.331,.029),Wt(r,n,0,-.41,.046,1.1,.743,.338,.026);for(let o of[-1,1])Wt(r,Ws,0,-.41+o*.3,.219,1.074,.018,.014,.005);let s=Ki(r,Ws,-.4,.209,.044);s.position.z=.219,s.rotation.x=Qi/2;for(let o=0;o<5;o++){let a=$o*o/5;We(r,t,Nt(a)*.084,-.4+ei(a)*.084,.248,.037,.081,.024).rotation.z=-a}We(r,16772798,0,-.4,.26,.041),r.rotation.z=-.22}else if(e==="monkey"){let o=dc(9977881).clone(),a=14594950,c=2823436,l=26,h=()=>(l=l*16807%2147483647)/2147483647,u=document.createElement("canvas");u.width=u.height=256;let d=u.getContext("2d");d.fillStyle="#deb08a",d.fillRect(0,0,256,256);for(let x=0;x<23e3;x++){let m=h()*256,p=h()*256;d.strokeStyle=x%2?"#fff0df77":"#814b3844",d.beginPath(),d.moveTo(m,p),d.lineTo(m+h()*4-2,p+h()*8),d.stroke()}o.map=new bn(u),o.bumpMap=o.map,o.bumpScale=.026,o.roughness=1,We(r,o,0,-.116,-.03,.342,.509,.263);let f=new Lt;f.position.set(0,.447,.028),f.rotation.z=-.118,r.add(f),We(f,o,0,0,0,.42,.419,.357);for(let x of[-1,1])We(f,o,x*.374,-.031,.037,.113,.137,.065),We(f,a,x*.387,-.034,.091,.069,.091,.039),We(f,a,x*.121,.043,.281,.178,.178,.085),We(f,c,x*.125,.044,.355,.041,.046,.024),We(f,16774882,x*.125-.011,.061,.375,.01);We(f,a,0,-.119,.341,.287,.194,.153);for(let x of[-1,1])We(f,7226151,x*.033,-.061,.486,.016,.009,.009).rotation.z=-x*.35;Dr(f,c,[[-.175,-.121,.462],[-.118,-.161,.48],[0,-.181,.489],[.118,-.161,.48],[.175,-.121,.462]],.008);for(let x of[-1,1]){Dr(r,o,[[x*.18,-.399,-.03],[x*.34,-.478,.153],[x*.31,-.622,.315]],.132),We(r,a,x*.279,-.637,.359,.14,.181,.078).rotation.z=x*.37;for(let p=0;p<3;p++)We(r,a,x*(.245+.047*p),-.493+p*.007,.37,.036,.054,.047);let m=new Lt;m.position.set(x*.234,.091,.01),r.add(m),Dr(m,o,[[0,0,0],[x*.243,.024,.042],[x*.467,.144,.026],[x*.587,.396,.118],[x*.646,.568,.187]],.103),We(m,a,x*.657,.644,.193,.115,.143,.078),We(m,a,x*.559,.64,.227,.059,.082,.044);for(let p=0;p<3;p++)We(m,a,x*(.616+.046*p),.752,.17,.037,.056,.048);m.name=x>0?"wave":"hug",m.rotation.z=x>0?0:1.17}We(r,12064550,0,.112,.01,.324,.075,.283);let g=Wt(r,12064550,.152,-.033,.254,.117,.38,.048,.02);g.rotation.z=.26;for(let x of[-.125,-.162])Wt(r,Ws,.18,x,.279,.12,.015,.013).rotation.z=.26;r.scale.setScalar(1.04)}else{We(r,t,0,-.15,0,.42,.49,.34),We(r,16767647,0,-.2,.27,.263,.29,.116);for(let c of[-1,1])We(r,t,c*.373,.665,0,.195),We(r,16767647,c*.382,.682,.096,.119,.122,.057),We(r,t,c*.45,-.044,.025,.146,.28,.159).rotation.z=c*.9,We(r,t,c*.313,-.5,.255,.223,.235,.205),We(r,16767647,c*.313,-.513,.393,.142,.153,.088);We(r,t,0,.395,0,.518,.451,.404),We(r,16767647,0,.275,.357,.235,.156,.097),We(r,2493968,0,.317,.451,.083,.06,.044);for(let c of[-1,1])We(r,2493968,c*.193,.428,.37,.05,.06,.04),We(r,16777215,c*.193-.012,.448,.405,.016),We(r,16749701,c*.278,.316,.34,.061,.035,.018),Dr(r,2493968,[[0,.27,.46],[c*.056,.213,.451],[c*.114,.255,.44]],.009);We(r,n,0,.026,.06,.434,.102,.38),Wt(r,n,.2,-.144,.395,.159,.43,.059,.025).rotation.z=.19,Wt(r,Ws,.24,-.29,.426,.159,.029,.02).rotation.z=.19;let a=Nr(r,new So(.368,.62,36),n,.127,1.03,0);a.rotation.z=-.32,We(r,16775398,.033,.761,0,.431,.096,.35).rotation.z=-.17,We(r,16775398,.237,1.348,.008,.117),r.scale.setScalar(.86),r.position.y=-.08}return r}function $d(i){let e=new Ds({canvas:i,alpha:!0,antialias:!0}),t=new dr,n=new Mr(-2,2,2,-2,.1,40);n.position.z=10;let r=new Xi(16772825,2.18);r.position.set(-4,7,6);let s=new Xi(16769203,2.83);s.position.set(4,2,-5),t.add(r,s,new vr(16775661,16768734,1.88));let o=new Lt,a=new Lt,c=new Lt,l=new Lt;t.add(o),o.add(c,l),l.add(a);let h=dc(11337752).clone(),u=dc(16762197).clone();u.roughness=.25,Wt(l,h,0,.34,0,1.11,.69,.92),Wt(l,5509146,0,.682,0,1.06,.015,.871),Wt(l,u,0,.34,0,.186,.695,.936),Wt(l,u,0,.34,0,1.126,.693,.175),Wt(a,h,0,0,0,1.19,.226,1,.037),Wt(a,u,0,0,0,.197,.24,1.02),Wt(a,u,0,0,0,1.21,.24,.176);for(let _ of[-1,1])Dr(a,u,[[0,.16,0],[_*.21,.35,0],[_*.384,.25,0],[_*.26,.15,0],[0,.184,0]],.047);We(a,u,0,.17,0,.095);let d=[];for(let _=0;_<48;_++){let E=Nr(o,new xr(.024),_%2?16766581:16776155,0,0,0);d.push(E)}let f={},g=-1,x=0,m=0;function p(){let _=innerWidth,E=innerHeight,A=Math.max(5.95,2.96*E/_);e.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(19e5/_/E))),e.setSize(_,E,!1),n.top=A*.5,n.bottom=-n.top,n.left=-A*_/E*.5,n.right=-n.left,n.updateProjectionMatrix()}function T(_,E,A){p(),g=_,x=E,m=A,c.clear(),f[_]||(f[_]=B1(_)),c.add(f[_]),h.color.set([1,6,9].includes(_)?16756006:[4,7].includes(_)?16772297:13044262),u.color.set([1,6,9,4,7].includes(_)?11863586:16761168)}function v(_){let E=fc(_/.52),A=fc((_-.45)/.47),P=fc((_-.65)/.55);o.position.set(x*n.right*(1-E),m*n.top*(1-E),0),o.scale.setScalar(.21+.79*E),o.rotation.y=Nt(_*1.6)*.27,l.position.y=-.41-E*.25-A*.79,l.rotation.set(.205,.3-.23*A,.075*Nt(_*40)*Nt(Qi*E)),a.position.set(.9*A,.75+1.08*Nt(Qi*A)+.36*A,0),a.rotation.z=-1.6*A,a.scale.setScalar(1-fc((A-.61)/.39)),c.position.y=-.57+1.06*P+.057*Nt(_*2),c.scale.setScalar(P*(1+.139*Nt(Qi*P))),c.rotation.y=.34*Nt(_*1.8)+Qi*1.87*(1-P),g===8&&(f[8].getObjectByName("wave").rotation.z=.2*Nt(_*4.1),f[8].getObjectByName("hug").rotation.z=1.09+.18*ei(_*3)),d.forEach((U,M)=>{let S=M*2.4+_*.4,D=(_*.46+M*.618)%1,k=.4+.86*Nt(D*Qi);U.position.set(Nt(S)*k,-.69+2.38*D,ei(S)*k),U.rotation.y=_+M,U.scale.set(.86,1.8,.86).multiplyScalar(Math.max(0,Nt(D*Qi))*A*(.85+.4*Nt(M+_*5)))}),e.render(t,n)}return{open:T,frame:v,size:p}}var Qi,$o,Nt,ei,D1,Fr,N1,nu,F1,fc,Ws,Jd=zt(()=>{Ri();tu();Qi=Math.PI,$o=2*Qi,{sin:Nt,cos:ei}=Math,D1=F,Fr=[["\u8349\u8393\u9BAE\u5976\u6CB9\u86CB\u7CD5","cake",16748967,16774103],["\u699B\u679C\u725B\u5976\u5DE7\u514B\u529B","bar",8401948,15771428],["\u8584\u8377\u5DE7\u514B\u529B\u51B0\u6DC7\u6DCB","ice",8644292,5383960],["\u8056\u8A95\u62B1\u62B1\u718A","bear",13994057,12455972],["\u7126\u7CD6\u8106\u9905\u51B0\u6DC7\u6DCB","ice",15771481,16770731],["\u6AFB\u6843\u9ED1\u68EE\u6797\u86CB\u7CD5","cake",5382936,16772576],["\u62B9\u8336\u767D\u5DE7\u514B\u529B","bar",14413223,2652754],["\u8349\u8393\u96D9\u7403\u51B0\u6DC7\u6DCB","ice",16750251,16773068],["IKEA \u62B1\u62B1\u7329\u7329","monkey",9977881,15586233],["\u871C\u6843\u5976\u6CB9\u86CB\u7CD5","cake",16759668,16774105]],N1=new an(1,28,22),nu=new Map,F1=i=>Math.max(0,Math.min(1,i)),fc=i=>(i=F1(i),i*i*(3-2*i));Ws=new Gi({color:16759351,metalness:.42,roughness:.23})});function pc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new pt,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Kd(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=Kd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Kd(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Kt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var Qd=zt(()=>{Ri()});function un(){return iu=iu*16807%2147483647,iu/2147483647}function Or(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new bn(n);return r.colorSpace=Bt,r}function O1(i){return Or(384,512,(e,t,n)=>{let r=(o,a,c,l,h,u)=>{e.strokeStyle=u,e.lineWidth=h,e.beginPath(),e.moveTo(o,a),e.lineTo(c,l),e.stroke()};e.lineCap="round";function s(o,a,c,l,h,u){let d=Xt(c),f=-jt(c);r(o,a,o+d*l,a+f*l,4,"#37403a");for(let g=0;g<l*1.55;g++){let x=un(),m=un()<.5?1:-1,p=rt(.28,1.13)*(1.1-x*.6)*m,T=rt(14,40)*(1-.48*x),v=o+d*l*x,_=a+f*l*x,E=rt(.38,1.32)*h*(.68+.43*x),A=u&&un()<.63?rt(.28,1):0,P="rgb("+[E*56+A*165,E*120+A*141,E*100+A*189].join(",")+")";r(v,_,v+Xt(c+p)*T,_-jt(c+p)*T,rt(1.6,3.9),P)}}r(192,512,192,40,10,"#423423");for(let o=0;o<3;o++)for(let a=0;a<22;a++){let c=a/22,l=(a%2?1:-1)*rt(.7,1.28)*(1-.43*c)*(1-o*.22),h=rt(135,174)*(1-.4*c);s(192+rt(-6,6),514-c*385,l,h,.43+.23*o,i&&o==2&&un()<.57)}s(192,157,0,131,1.12,i)})}function z1(i){return Or(256,256,(e,t,n)=>{let r=ep[i],s=e.createLinearGradient(0,0,25,240);[0,.17,.36,.56,.9,1].forEach((c,l)=>s.addColorStop(c,r[l])),e.fillStyle=s,e.fillRect(0,0,256,256);function o(c,l,h,u){let d=e.createRadialGradient(c,l,0,c,l,h);d.addColorStop(0,u),d.addColorStop(1,"transparent"),e.fillStyle=d,e.fillRect(c-h,l-h,h*2,h*2)}e.globalCompositeOperation="screen",o(70,54,80,"#ffe7a4"),o(163,216,73,r[1]),o(227,86,38,"#ffbe80"),e.save(),e.translate(61,49),e.rotate(-.65),e.fillStyle="#fffff7",e.beginPath(),e.ellipse(0,0,27,10,0,0,Br),e.fill(),e.restore();for(let c=0;c<58;c++){let l=rt(5,251),h=rt(70,175)+18*Xt(l*.05),u=rt(.5,3.8);o(l,h,u*3,"#ffb438aa"),e.fillStyle=un()>.55?"#ffffd9":"#f59641",e.beginPath(),e.arc(l,h,u*.65,0,Br),e.fill()}let a=e.createRadialGradient(128,128,104,128,128,128);a.addColorStop(0,"transparent"),a.addColorStop(.8,"#ffdb8877"),a.addColorStop(1,"#fffce8"),e.fillStyle=a,e.fillRect(0,0,256,256)})}function k1(){return Or(512,256,(i,e,t)=>{i.fillStyle="#fff",i.fillRect(0,0,e,t),i.strokeStyle="#ffdd79",i.lineWidth=3;for(let n=0;n<6;n++){i.save(),i.translate(42+n*85,128);for(let r=0;r<6;r++)i.rotate(Gn/3),i.beginPath(),i.moveTo(0,0),i.lineTo(0,31),i.moveTo(-8,16),i.lineTo(0,23),i.lineTo(8,16),i.stroke();i.restore()}})}function ru(i,e){let t=new Ds({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"}),n=new sn(27,1,.1,80),r=new dr,s=new Lt;r.add(s);let o=w=>.09+2.18*Math.pow(1-w,.96),a=w=>.56+5.12*w;function c(w,N,B=s){let z=new ot(w,N);return B.add(z),z}function l(w,N,B,z=s){let $=new pr(w,N,B.length),K=new Dt;return B.forEach(([X,ue,R,J,oe=J,fe=J,re=0,Q],xe)=>{K.position.set(X,ue,R),K.scale.set(J,oe,fe),K.rotation.y=re,K.updateMatrix(),$.setMatrixAt(xe,K.matrix),Q&&$.setColorAt(xe,new Ve(Q))}),z.add($),$}let h=e?[]:ep.map((w,N)=>z1(N)),u=e?null:new Ts({matcap:h[1]}),d=e?[]:[0,1,2].map(w=>new Ts({matcap:h[w]}));if(!e){let w=c(new gn(.16,.22,1.2,15),new bt({color:4269603}));w.position.y=.6}let f=[[],[]];function g(w,N,B,z,$,K,X,ue,R,J){let oe=f[R?1:0],fe=Xt(w),re=jt(w);function Q(xe,we){let Ze=N+(B-N)*xe,Ge=we*K*(1-.17*xe),Yt=Ge*jt(X),Zt=ue*(.4+.6*xe);oe.push(fe*Ze+Yt*re,z-$*xe+J*xe*xe*xe+Ge*Xt(X)-Math.abs(we)*.05,re*Ze-Yt*fe,.5+.5*we,xe,Zt,Zt,Zt)}for(let xe=0;xe<3;xe++)for(let we=-1;we<1;we++){let Ze=xe/3,Ge=Ze+1/3;Q(Ze,we),Q(Ze,we+1),Q(Ge,we),Q(Ge,we),Q(Ze,we+1),Q(Ge,we+1)}}for(let w=0;w<23;w++){let N=w/23,B=o(N),z=Math.ceil(B*8)+6,$=w*2.4;for(let K=0;K<z;K++){let X=$+(K+rt(-.18,.18))*Br/z,ue=B*rt(.92,1.105),R=a(N)+rt(-.115,.115),J=.155+B*.11,oe=rt(.7,1.15),fe=rt(.21,.36)+.14*B-.34*N;g(X,.03,ue*.95,R+fe,fe,J*1.35,rt(-.3,.3),.62,!1,.05);for(let re=0;re<3;re++){let Q=re==0?0:re==1?-1:1;g(X+Q*(.075+.065*N),ue*rt(.3,.54),ue*(Q?rt(.83,.99):1),R+fe*.72+.09,fe*.87,J*rt(.77,1.14),Q*.81+rt(-.45,.45),oe,un()<.42,.04+un()*.15)}g(X,ue*.54,ue*.92,R+.12,.04,J*.65,rt(-.65,.65),1.07,un()<.39,.3)}}e?e.foliage(s):f.forEach((w,N)=>{let B=new pt,z=new bi(new Float32Array(w),8);B.setAttribute("position",new mn(z,3,0)),B.setAttribute("uv",new mn(z,2,3)),B.setAttribute("color",new mn(z,3,5));let $=new bt({side:Jt,map:O1(N==1),alphaTest:.41,vertexColors:!0});c(B,$)});let x=[[],[],[]],m=[],p=[],T=[],v=[],_=[],E=[];for(let w=0;w<12;w++){let N=.024+w*.079,B=o(N),z=Math.round(B*6.5)+2;for(let $=0;$<z;$++){let K=($+rt(-.18,.18))*Br/z+w*2.4,X=rt(.097,.178)*(1-N*.43),ue=N+rt(-.024,.024),R=o(ue)*1.01+.018,J=Xt(K)*R,oe=a(ue)-.06,fe=jt(K)*R,re=(w+$)%5,Q=re<2||re===4&&w%2?0:re<4?1:2;x[Q].push([J,oe,fe,X,X,X,K]),m.push([J,oe+X,fe,X*.29,.047,X*.29]),E.push([J,oe,fe,X]),re==0&&w<8&&_.push([J,oe,fe,X*1.008,X*1.008,X*1.008,K]),un()<.48&&v.push([J-X*.46,oe+X*.56,fe+X*.73,rt(.12,.27),rt(0,6.28),1])}}if(!e){x.forEach((z,$)=>l(new an(1,24,18),d[$],z)),l(new gn(.85,1,1,10),u,m);let w=k1(),N=w.image.getContext("2d"),B=N.getImageData(0,0,512,256);for(let z=0;z<B.data.length;z+=4)B.data[z+2]>220&&(B.data[z+3]=0);N.putImageData(B,0,0),w.needsUpdate=!0,l(new an(1,24,18),new bt({map:w,alphaTest:.4}),_)}let A=[],P=[];for(let w=0;w<7;w++){let N=[],B=112-w*13;for(let z=0;z<=B;z++){let $=z/B,K=Br*$+Gn,X=.071+(w+$)*.128+.023*Math.cos(4*K+w*.66),ue=o(X)*(e?.93:1.035)+(e?.06:.09),R=a(X)+.045,J=Xt(K)*ue,oe=jt(K)*ue;if(N.push(new Jo(J,R,oe)),z!==B&&(T.push([J,R,oe,.027]),v.push([J,R,oe,rt(.34,.66),rt(0,6.28),Math.floor(un()*3)]),w<6))for(let fe=0;fe<2;fe++){let re=K+fe*Gn/B,Q=X-.041+.01*jt(4*re+w*.66),xe=o(Q)*1.012+.055;p.push([Xt(re)*xe,a(Q),jt(re)*xe,fe?.023:.033])}}P.push(N),e||A.push(new Bn(new wn(N),B,.012,4,!1))}e||(c(pc(A),u),l(new an(1,7,5),u,p),l(new an(1,7,5),new bt({color:16776151}),T));for(let w=0;w<480;w++){let N=un()*Br,B=un()*.975,z=o(B)*rt(.8,1.08);v.push([z*Xt(N),a(B),z*jt(N),rt(.14,.51),rt(0,6.28),Math.floor(un()*3)])}let U=new Lt;r.add(U),U.position.y=6.06;let M=[],S=[],D=["#fff8b4","#ffc23f","#ffeb83","#f69a21","#fff4a8","#ffcd57","#ffea7a","#ffb530","#ffec92","#fffed0"];function k(w){let N=w*Gn/5,B=w%2?.169:.392;return[B*Xt(N),B*jt(N),.005]}for(let w=0;w<10;w++)M.push(0,0,.16,...k(w),...k(w+1)),S.push(...new Ve("#fffed6").toArray(),...new Ve(D[w]).toArray(),...new Ve(D[w]).toArray());let Y=new pt;Y.setAttribute("position",new et(M,3)),Y.setAttribute("color",new et(S,3)),e||c(Y,new bt({side:Jt,vertexColors:!0}),U);let ne=[],O=[],V=[],Z=[];for(let w=0;w<5;w++){let N=.145+.16*w,B=o(N)+.155,z=8-w;for(let $=0;$<z;$++){let R=function(J,oe,fe){return new Jo(Xt(K)*(B+X*fe)+jt(K)*X*J,ue+oe*X,jt(K)*(B+X*fe)-Xt(K)*X*J)},K=Br*$/z+.66*(w+1),X=.35-.115*N,ue=a(N)+.08;if(($+w)%2){let J=R(0,-.28,0);Z.push([...J.toArray(),.083,.197,.083,K]),v.push([...R(0,-.4,.24).toArray(),.4,K,1]),O.push(new Bn(new Ms(R(0,.51,-.36),R(0,-.23,0)),4,.009,4));continue}V.push([...R(0,0,.16).toArray(),X*.21,X*.23,X*.19,K]);for(let J of[-1,1])for(let oe=0;oe<2;oe++){let fe=new wn((oe?[[.08,-.05,.06],[.3,-.41,.16],[.38,-.66,.08],[.53,-.96,.21]]:[[.02,.02,0],[.56,.24,-.16],[.89,.18,0],[.81,.09,.21],[.51,.09,.27],[.03,0,.1]]).map(([Ge,Yt,Zt])=>R(Ge*J,Yt,Zt))),re=[],Q=[],xe=[],we=[[],[]];for(let Ge=0;Ge<=16;Ge++){let Yt=Ge/16,Zt=fe.getPoint(Yt),la=X*(oe?.19:.115+.21*Xt(Yt*Gn));for(let en=-1;en<=1;en++){let nr=Zt.clone().addScaledVector(new Jo(oe?jt(K):0,oe?.32*J:1,oe?-Xt(K):0),en*la);en?we[(en+1)/2].push(nr):nr.addScaledVector(new Jo(Xt(K),oe&&Ge===16?.9:0,jt(K)),X*.07),re.push(...nr.toArray()),Q.push(Yt,(en+1)/2);let ui=Ge*3+en+1;en<1&&Ge<16&&xe.push(ui,ui+1,ui+3,ui+3,ui+1,ui+4)}}let Ze=new pt;Ze.setAttribute("position",new et(re,3)),Ze.setAttribute("uv",new et(Q,2)),Ze.setIndex(xe),Ze.computeVertexNormals(),ne.push(Ze),we.forEach(Ge=>O.push(new Bn(new wn(Ge),16,.006,3)))}}}let L=e?null:d[0].clone();e?e.decorate(s,U,{radius:o,height:a},P,T):(L.side=Jt,c(pc(ne),L),c(pc(O),u),l(new an(1,12,8),u,V),l(new xr(1),d[2],Z));let j=[];for(let w=0;w<195;w++){let N=w/195,B=N*Gn*5.45,z=o(N)+.54+.08*Xt(B*3);j.push([z*Xt(B),a(N)+.13,z*jt(B),w%9?.095+.1*un():.4,w*4,1])}let q=new ot(new gn(.19,2.57,5.7,30),new bt({side:Jt}));q.position.y=3.17,q.updateMatrixWorld();let ce=new Sr;function Ae(w,N){return ce.setFromCamera({x:w,y:N},n),ce.intersectObject(q).length>0||ce.ray.distanceToPoint(U.position)<.42}function Re(w,N){return ce.setFromCamera({x:w,y:N},n),ce.intersectObject(q)[0]?.distance??1/0}let Ie=new pt,Le=new Float32Array(v.flat()),ee=new bi(Le,6);Ie.setAttribute("position",new mn(ee,3,0)),Ie.setAttribute("info",new mn(ee,3,3));let se=new Qt({uniforms:{clock:{value:0},scale:{value:1},colors:{value:jd[0].map(w=>new Ve(w))},flash:{value:-50}},transparent:!0,depthWrite:!1,blending:pl,blendSrc:Es,blendDst:Es,blendSrcAlpha:Es,blendDstAlpha:cs,vertexShader:`uniform float clock,scale,flash;attribute vec3 info; varying float bright; varying vec3 hue;uniform vec3 colors[3];
  void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;
   float pulse=sin(info.y+clock*2.4)*.19+.82;
   float wave=max(0.,1.-abs(flash-position.y)*1.7);
   bright=pulse+wave;hue=colors[int(info.z)];gl_PointSize=info.x*scale*(.93+wave*.9)*20./-mv.z;}`,fragmentShader:`varying float bright;varying vec3 hue;
   void main(){vec2 p=abs(gl_PointCoord*2.-1.);float r=length(p);if(r>1.)discard;
   float v=pow(1.-r,3.)*.49+exp(-r*13.)*1.42;
   float shimmer=pow(max(0.,1.-min(p.x,p.y)*58.),2.)*pow(1.-r,3.);
   gl_FragColor=vec4((hue*(v+shimmer*.7)+vec3(1.,.91,.65)*exp(-r*25.)*1.9)*bright,clamp(v*.82,0.,1.));}`});s.add(new wi(Ie,se));let ye=new pt,me=new bi(new Float32Array(j.flat()),6);ye.setAttribute("position",new mn(me,3,0)),ye.setAttribute("info",new mn(me,3,3));let pe=new wi(ye,se);r.add(pe);let Oe=Or(512,512,(w,N,B)=>{let z=w.createRadialGradient(256,256,0,256,256,256);["#fffaca","#ffde6ca3","#ffaf344d","#ffa63417","#ff8c0000"].forEach(($,K)=>z.addColorStop([0,.095,.24,.56,1][K],$)),w.fillStyle=z,w.fillRect(0,0,N,B),w.translate(256,256);for(let $=0;$<24;$++){w.rotate(Gn/12);let K=$%6?rt(65,158):236,X=w.createLinearGradient(0,0,0,K);X.addColorStop(0,"#fff5ac"),X.addColorStop(1,"#ffcc5600"),w.fillStyle=X,w.beginPath(),w.moveTo(-3,0),w.lineTo(0,K),w.lineTo(3,0),w.fill()}});function Je(w,N,B,z,$,K){let X=new Ti(new si({map:Oe,transparent:!0,depthWrite:!1,blending:Ai,opacity:K}));return X.position.set(N,B,z),X.scale.set($,$,1),w.add(X),X}let I=Je(U,0,0,-.03,3.5,1);Je(U,0,0,.19,1.1,.73);let Ke=Or(256,256,w=>{let N=w.createRadialGradient(128,128,0,128,128,128);N.addColorStop(0,"#040922fa"),N.addColorStop(.56,"#0b0c34c9"),N.addColorStop(1,"#00092b00"),w.fillStyle=N,w.fillRect(0,0,256,256)});function Ne(w,N,B,z){let $=c(new Fn(B,z),new bt({map:Ke,transparent:!0,depthWrite:!1}),r);$.rotation.x=-Gn/2,$.position.set(w,-.025,N)}Ne(0,0,7.9,4.4);let Ue=[[-1.82,.51,.64,.68,.28,0],[-2.32,.99,.61,.43,-.2,1],[-1.29,1.34,.5,.41,.23,0],[1.7,.92,.71,.62,-.3,0],[2.31,.59,.48,.76,.2,2],[2.32,1.42,.59,.36,-.14,0],[1.1,1.53,.43,.39,.15,1],[-.74,1.6,.32,.32,-.2,2],[.28,1.74,.56,.33,.18,0],[-.2,1.94,.38,.28,-.21,1]];r.add(new vr(16774640,12108543,1.48));let ve=new Xi(16769963,2.4);ve.position.set(-4,8,4),r.add(ve);let Ye=(e?[]:[["#6d0012","#ee1a22","#b80019","#65000d"],["#8d4014","#ffe39b","#ffb933","#a94d0b"],["#b3836c","#fffdeb","#ffeac9","#d89976"]]).map((w,N)=>{let B=Or(256,256,(z,$,K)=>{let X=z.createLinearGradient(0,0,265,56);w.forEach((R,J)=>X.addColorStop([0,.21,.65,1][J],R)),z.fillStyle=X,z.fillRect(0,0,$,K);let ue=z.createLinearGradient(0,0,0,256);ue.addColorStop(0,"#24000890"),ue.addColorStop(.24,"#22000938"),ue.addColorStop(.42,"#1501100a"),ue.addColorStop(1,"#26061575"),z.fillStyle=ue,z.fillRect(0,0,$,K),z.fillStyle=N===2?"#a16936bb":"#fff3a890";for(let R=0;R<7;R++)for(let J=0;J<6;J++){let oe=J*44+17*(R%2),fe=R*42+7;z.beginPath();for(let re=0;re<8;re++){let Q=re%2?1.8:6;z.lineTo(oe+Xt(re*Gn*.25)*Q,fe+jt(re*Gn*.25)*Q)}z.closePath(),z.fill()}});return new Gi({map:B,roughness:.39,metalness:.13})}),Te=(e?[]:[["#7f3d10","#ffe59a","#fff9cb","#eda52c","#ffde84","#7d3804"],["#730518","#e41322","#ff6950","#c0091a","#e6261b","#66001c"]]).map(w=>new bt({map:Or(256,256,(N,B,z)=>{let $=N.createLinearGradient(0,0,B,0);w.forEach((X,ue)=>$.addColorStop(ue/5,X)),N.fillStyle=$,N.fillRect(0,0,B,z);let K=N.createLinearGradient(0,0,0,z);K.addColorStop(0,"#ffed9a80"),K.addColorStop(.245,"#4f180d77"),K.addColorStop(.27,"#44160223"),K.addColorStop(.71,"#fff9d432"),K.addColorStop(1,"#43230077"),N.fillStyle=K,N.fillRect(0,0,B,z)})})),Fe=[];function _t(w){let N=Fe[w].position.clone();return N.y=Ue[w][3]*.42,N}function yt(w){let N=_t(w).project(n);return N.z>1?[-100,-100]:[(N.x+1)*i.clientWidth*.5,(1-N.y)*i.clientHeight*.5]}function C(w){let{origin:N,direction:B}=ce.ray,z=B.x*B.x+B.z*B.z,$=z<1e-6?0:Math.max(0,Math.min(w,-(N.x*B.x+N.z*B.z)/z)),K=N.y+B.y*$;return K>.05&&K<5.9&&Math.hypot(N.x+B.x*$,N.z+B.z*$)<Math.max(.45,.5*(2.57-(K-.32)*.4175))}function y(w,N){ce.setFromCamera({x:w,y:N},n);let B=n.fov>=46,z=ce.intersectObjects(Fe,!0)[0];if(z)return B&&C(z.distance)?-1:Fe.indexOf(z.object.parent);if(B&&ce.ray.distanceToPoint(U.position)<.42)return-1;let $=-1,K=B?Math.min(34,i.clientWidth*.07):Math.min(20,i.clientWidth*.045);for(let X=0;X<Fe.length;X++){let ue=Fe[X].position.clone();if(ue.y=Ue[X][3]*.51,B){ce.ray.direction.copy(ue).sub(ce.ray.origin);let J=ce.ray.direction.length();if(ce.ray.direction.normalize(),C(J))continue}if(ue.project(n),ue.z>1)continue;let R=Math.hypot((ue.x-w)*i.clientWidth*.5,(ue.y-N)*i.clientHeight*.5);R<K&&(K=R,$=X)}return $}Ue.forEach(([w,N,B,z,$,K],X)=>{let ue=new Lt;if(Fe.push(ue),ue.position.set(w,0,N),ue.rotation.y=$,r.add(ue),Ne(w,N,B*2.4,B*2),e)return e.gift(ue,B,z,X);let R=K===0?u:d[0],J=(oe,fe,re,Q,xe)=>{let we=c(new Hs(oe,fe,re,2,.013),xe,ue);we.position.y=Q};J(B,z,B*.86,z/2,Ye[K]),J(B*1.05,z*.21,B*.91,z*.9,Ye[K]),J(B*.175,z*1.035,B*.928,z*.518,Te[K?1:0]),J(B*1.065,z*1.035,B*.153,z*.518,Te[K?1:0]);for(let oe of[-1,1]){let fe=[[0,0,0],[.18,.21,0],[.32,.135,0],[.24,.025,0],[0,0,0]].map(([re,Q])=>new Jo(re*B*oe,z*1.02+Q*B,re*B*.14*oe));c(new Bn(new wn(fe),28,.049*B,8),R,ue)}});let W=0,le=-10,he=2;function ae(w,N){let B=w/N,z=Math.min(devicePixelRatio,he,Math.sqrt(32e5/w/N)),$=Math.max(B<.81?11.65:10.55,5.97/B);t.setPixelRatio(z),t.setSize(w,N,!1),n.fov=2*Math.atan($/40)*180/Gn,n.aspect=B,n.position.set(0,4.95,20),n.lookAt(0,B<.81?$*.288:3.3,0),n.updateProjectionMatrix(),se.uniforms.scale.value=N*z/$}function De(w){let N=t.getPixelRatio();return he=w?N/.85:Math.max(Math.min(N,1.4),N*.85),he===N?!1:(t.setPixelRatio(he),se.uniforms.scale.value*=he/N,!0)}function _e(w,N){pe.rotation.y=-w*.42,s.rotation.y=N,n.fov<46&&U.rotation.set(0,.23*Xt(w*1.8),0),I.material.opacity=(.89+.1*jt(w*2.7))*(e?.62:1),se.uniforms.clock.value=w,se.uniforms.flash.value=(w-le)*5.4,t.render(r,n)}return{renderer:t,lamps:r.children.filter(w=>w.isLight),scene:r,camera:n,canvas:i,setScale(w){se.uniforms.scale.value=t.getPixelRatio()*w},faceStar(){U.lookAt(n.position)},size:ae,soften:De,render:_e,hit:Ae,coverAt:Re,giftAt:y,boxCenter:_t,boxSpot:yt,light(w){le=w},switch(w){return le=w,W=(W+1)%4,e?.setTheme(W),d.forEach((N,B)=>{N.matcap=h[V1[W][B]]}),L&&(L.matcap=d[0].matcap),se.uniforms.colors.value=jd[W].map(N=>new Ve(N)),W}}}var Gn,Br,Xt,jt,Jo,iu,rt,ep,V1,jd,tp=zt(()=>{Ri();tu();Qd();Gn=Math.PI,Br=Gn*2,Xt=Math.sin,jt=Math.cos,Jo=F,iu=225;rt=(i,e)=>i+(e-i)*un();ep=[["#ff9892","#ff1b35","#900014","#35000c","#cd0016","#ff4e3a"],["#fffcca","#ffde78","#bc651b","#602703","#f89d22","#fff3b2"],["#fffcee","#fff2dc","#cf9f7c","#845447","#ffe5d5","#ffffff"],["#fff1ee","#ffa1ba","#ed4977","#710d42","#fb5f95","#ffd8f3"],["#e3ffff","#6fdbff","#1b69d8","#061549","#268aea","#dcffff"],["#f8ffff","#ccdfff","#769ac3","#243653","#bfd6ff","#eefaff"]];V1=[[0,1,2],[3,2,1],[4,5,2],[1,0,3]],jd=[["#ffac36","#ffca6a","#ff8d20"],["#ff4f9c","#ffc8dd","#ff8c6a"],["#45b3ff","#b6edff","#8b8aff"],["#ff3830","#4affac","#589aff"]]});var np=zt(()=>{});function gc(i,e,t,n,r=!1){let s=440*2**((i-69)/12),o=r?[[1,1,1],[2.002,.23,.45],[3.005,.07,.29],[5.01,.028,.2]]:[[1,1,1],[2,.19,.7]];for(let[a,c,l]of o){let h=qt.createOscillator(),u=qt.createGain(),d=e+t*l;h.frequency.value=s*a,h.connect(u),u.connect(zr),u.gain.setValueAtTime(1e-5,e),u.gain.exponentialRampToValueAtTime(c*n,e+.015),u.gain.exponentialRampToValueAtTime(1e-5,d),h.start(e),h.stop(d+.02)}}function sp(){for(ci<qt.currentTime-.5&&(ci=qt.currentTime+.1);ci<qt.currentTime+.28;){let[e,t]=rp[mc];gc(e+12,ci,1.75+t*.27,.069,!0),gc(e,ci,1.92,.047);for(let n=Math.ceil(Xs);n<Xs+t&&n<48;n++){if(n<0)continue;let r=G1[Math.floor(n/3)%16],s=n%3;gc(r[s],ci+(n-Xs)*.53,2.4,.075),gc(r[(s+1)%3]+12,ci+(n-Xs+.5)*.53,1.7,.027,!0)}Xs+=t,ci+=.53*t,mc++,mc===rp.length&&(mc=0,Xs=-1,ci+=.68)}}function op(i){qt&&(i?qt.suspend():qt.resume())}async function ap(){if(!qt){qt=new(window.AudioContext||window.webkitAudioContext),zr=qt.createGain(),zr.gain.value=.001,zr.connect(qt.destination);let i=qt.createDelay(),e=qt.createGain();i.delayTime.value=.315,e.gain.value=.19,zr.connect(i).connect(e),e.connect(i),e.connect(qt.destination)}return await qt.resume(),Ko=!Ko,zr.gain.cancelScheduledValues(qt.currentTime),zr.gain.setTargetAtTime(Ko?.88:1e-5,qt.currentTime,.044),Ko?(ci=qt.currentTime+.06,sp(),ip=setInterval(sp,100)):clearInterval(ip),Ko}var qt,zr,ip,mc,ci,Ko,rp,G1,Xs,lp=zt(()=>{mc=0,ci=0,Ko=!1,rp=[[67,1],[72,1],[72,.5],[74,.5],[72,.5],[71,.5],[69,1],[69,1],[69,1],[74,1],[74,.5],[76,.5],[74,.5],[72,.5],[71,1],[67,1],[67,1],[76,1],[76,.5],[77,.5],[76,.5],[74,.5],[72,1],[69,1],[67,.5],[67,.5],[69,1],[74,1],[71,1],[72,2],[67,1],[72,1],[72,1],[72,1],[71,2],[71,1],[72,1],[71,1],[69,1],[67,2],[74,1],[76,1],[74,.5],[74,.5],[72,.5],[72,.5],[79,1],[67,1],[67,.5],[67,.5],[69,1],[74,1],[71,1],[72,3.5]],G1=[[48,55,64],[41,48,57],[50,57,66],[43,50,59],[48,55,64],[41,48,57],[43,50,59],[48,55,64],[48,55,64],[43,50,59],[45,52,60],[43,50,59],[48,55,64],[41,48,57],[43,50,59],[48,55,64]],Xs=-1});var ey=Ip(()=>{Yd();Jd();tp();np();lp();var lt=i=>document.getElementById(i),Et=lt("scene"),su=lt("flakes"),Ee=su.getContext("2d"),fu=lt("poster"),Ot=(i=0,e=1)=>i+(e-i)*Math.random(),ou=Math.PI,ra=ou*2,xt,at,nt,Qe,Qo,vt=0,au=.12,tr=0,wt=null,Vr=1,Zs=0,H1=60,Ui=matchMedia("(prefers-reduced-motion: reduce)").matches;Ui&&(Vr=0);var W1=["\u7D93\u5178\u6696\u91D1","\u73AB\u7470\u7C89\u96EA","\u51B0\u6676\u85CD","\u7E7D\u7D1B\u5F69\u71C8"],cp;function ia(i){clearTimeout(cp),lt("status").textContent=i,lt("status").style.opacity=1,cp=setTimeout(()=>lt("status").style.opacity=0,1300)}function dp(i){lt("hint").className||(lt("hint").textContent=i)}function du(){xt?.exit(),xt=null,lt("town").hidden=!0,at=null,Et.style.opacity=0,fu.style.display="block",dp("\u8F15\u89F8\u591C\u7A7A\uFF0C\u7DBB\u653E\u661F\u5149"),Et.setAttribute("aria-label","\u8F15\u89F8\u591C\u7A7A\uFF0C\u7DBB\u653E\u661F\u5149")}try{at=ru(Et,null)}catch(i){console.warn("\u555F\u7528\u5E73\u9762\u96EA\u666F",i),du()}Et.addEventListener("webglcontextlost",i=>{i.preventDefault(),du()});Et.addEventListener("webglcontextrestored",()=>{try{at=ru(Et,null),lt("town").hidden=!1;for(let i=0;i<Zs;i++)at.switch(vt);pu(),Et.style.opacity=1,fu.style.display="none",dp("\u5DE6\u53F3\u6ED1\u52D5\uFF0C\u65CB\u8F49\u8056\u8A95\u6A39")}catch{du()}});var lu=[],pp=[],X1=[0,1,2.65,.36],q1=["\u96EA\u505C\u4E86","\u8F15\u8F15\u98C4\u96EA","\u5927\u96EA\u7D1B\u98DB","\u96F6\u661F\u5C0F\u96EA"];function pu(){nt=Et.clientWidth,Qe=Et.clientHeight,Qo=Math.min(devicePixelRatio,2),su.width=nt*Qo,su.height=Qe*Qo,Ee.setTransform(Qo,0,0,Qo,0,0);let i=xt?.active?at.camera.position.clone():null;at?.size(nt,Qe),i&&(at.camera.position.copy(i),xt.resize()),lu=Array.from({length:Math.round((nt*Qe/3700+38)*2.66)},Y1),pp=Array.from({length:Math.ceil(nt*Qe/20800)},()=>[Ot(0,nt),Ot(0,Qe*.83),Ot(.8,3.2),Ot(0,ra)])}function Y1(){let i=Math.random()**2.3;return{x:Ot(0,nt),y:Ot(-10,Qe),s:(.52+i*2.3)*Math.min(1,nt/560+.39),v:Ot(12,28)+i*48,p:Ot(0,ra),o:Ot(.4,.89),blur:Math.random()<.21&&i>.23}}function mp(i,e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),r=n.createRadialGradient(32,32,0,32,32,32);return r.addColorStop(0,e),r.addColorStop(.16,i+"df"),r.addColorStop(.36,i+"62"),r.addColorStop(1,i+"00"),n.fillStyle=r,n.fillRect(0,0,64,64),t}var yc=mp("#b8d8ff","#fff"),gp=["#ffb53f","#ff659e","#ffedb0","#6bb7ff","#ce83ff","#77ffcf"],cu=gp.map(i=>mp(i,"#fff"));function _c(i,e,t,n){Ee.fillStyle=n,Ee.beginPath(),Ee.moveTo(i,e-t),Ee.quadraticCurveTo(i+t*.09,e-t*.08,i+t*.8,e),Ee.quadraticCurveTo(i+t*.08,e+t*.06,i,e+t),Ee.quadraticCurveTo(i-t*.08,e+t*.05,i-t*.8,e),Ee.quadraticCurveTo(i-t*.08,e-t*.08,i,e-t),Ee.fill()}var hu=0;function Z1(i){let e=Math.floor(lu.length*X1[Vr]/2.66);hu*=Math.exp(-i*3.8);for(let t=0;t<e;t++){let n=lu[t];n.y+=n.v*i*(Vr==2?1.32:1),n.x+=i*(Math.sin(vt*1.1+n.p)*12+9+hu*n.s+8*Math.cos(vt*.32)),n.y>Qe+10&&(n.y=-10,n.x=Ot(0,nt)),n.x>nt+10?n.x=-10:n.x<-10&&(n.x=nt+10);let r=n.x,s=n.y,o=n.s;Ee.globalAlpha=n.o*(.84+Math.sin(vt*1.4+n.p)*.16)*(s<Qe*.2?.7:1),n.blur?Ee.drawImage(yc,r-o*3.2,s-o*3.2,o*6.4,o*6.4):(Ee.fillStyle="#f6faff",Ee.beginPath(),Ee.arc(r,s,o,0,ra),Ee.fill())}for(let[t,n,r,s]of pp){let o=r*(1.08+Math.sin(s+vt*1.3));Ee.globalAlpha=.58,Ee.drawImage(s>4?yc:cu[0],t-3*o,n-3*o,o*6,o*6),_c(t,n,o*1.5,"#ffffdf")}Ee.globalAlpha=1}var kr=[],ta=[],hp=3,xc=0;function sa(i,e,t,n,r,s=!1,o=!1){kr.length>1800&&kr.splice(0,kr.length-1400);for(let a=0;a<t;a++){let c=ra*a/t,l=n*Ot(.21,1.2),h=Math.sin(c),u=Math.cos(c),d=h*l,f=u*l;if(s){let x=n*Ot(.94,1.05);d=x*h**3,f=-x*(13*u-5*Math.cos(2*c)-2*Math.cos(3*c)-Math.cos(4*c))/16}let g=o?Ot(.4,.96):Ot(1.2,2.28);kr.push({x:i,y:e,vx:d,vy:f,l:g,life:g,shade:a%5?r:2,size:o?Ot(2,4):Ot(3,6),small:o})}}function oa(){if(ta.length>12)return;let i=nt/Qe<.83,e=Math.min(nt*.18,Qe*.24);[[.23,.38,0],[.79,.32,1],[.12,.55,3],[.84,.52,4],[.32,.26,2],[.68,.3,0],[.5,.37,1]].forEach(([n,r,s],o)=>ta.push({at:vt+.04+o*.39,x:n*nt,y:r*Qe,speed:e*(i?1.6:1.35)*(o==6?1.4:1),col:s,heart:o==6})),at?.light(vt)}var jo=0,ji=lt("hint"),ea=lt("letters"),$s=lt("zoom"),aa=Et.closest("main"),uu;function vc(){xt?.clear(),aa.inert=!1,document.body.classList.remove("reading"),Et.focus({preventScroll:!0})}lt("closeReader").onclick=vc;document.addEventListener("keydown",i=>{i.key==="Escape"&&aa.inert&&!$s.open&&(i.preventDefault(),i.stopPropagation(),vc())});function $1(){xt?.clear(),ea.hidden=!1,document.body.classList.add("open"),ji.className="mail",ji.textContent="\u2709\u3000\u8B80\u4FE1",ji.setAttribute("role","button"),ji.tabIndex=0;let i=()=>{if(clearTimeout(uu),xt?.active){xt.clear(),aa.inert=!0,document.body.classList.add("reading"),ea.scrollTop=0,ea.focus({preventScroll:!0});return}ea.focus({preventScroll:!0}),ea.scrollIntoView({behavior:Ui?"instant":"smooth"})};ji.onclick=i,ji.onkeydown=e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),i())},Ui||oa(),uu=setTimeout(i,Ui?0:800)}function xp(){jo>=5||(jo++,ji.className="progress",ji.textContent="\u2726".repeat(jo)+"\u2727".repeat(5-jo),jo===5&&$1())}lt("returnTree").onclick=()=>{if(aa.inert){vc();return}Et.focus({preventScroll:!0}),scrollTo({top:0,behavior:Ui?"instant":"smooth"})};document.querySelectorAll(".paperclip").forEach(i=>i.onclick=()=>{let e=i.querySelector("img");$s.querySelector("img").src=e.src,$s.querySelector("img").alt=e.alt,$s.showModal()});$s.onclick=()=>$s.close();var er=lt("present"),Js=new Set,Ks,na=0,_p=0,yp=()=>Ks??(Ks=(null?.makeGifts??$d)(lt("prizeScene")));function vp(i,e){if(at)return at.giftAt(i*2/nt-1,1-e*2/Qe);let t=Math.min(Qe*(nt/Qe<.81?.61:.675),nt*1.25),n=Qe*(nt/Qe<.81?.835:.861);if(e>n-.135*t&&e<n&&Math.abs(i-nt/2)<.44*t){let r=(i-nt/2)/t;return[-.286,-.37,-.207,.268,.357,.369,.17,-.124,.045,-.034].reduce((s,o,a)=>Math.abs(r-o)<s.d?{d:Math.abs(r-o),i:a}:s,{d:1,i:0}).i}return-1}function Mp(i,e,t){if(er.open)return;xt?.clear(),na=i;let[n,r]=Fr[i];lt("rewardType").textContent=i===3?"\u8056\u8A95\u5927\u734E":i===8?"\u96B1\u85CF\u7248\u79AE\u7269":"\u8056\u8A95\u9A5A\u559C",lt("rewardTitle").textContent=n,lt("score").textContent="\u5DF2\u62C6\u958B "+new Set([...Js,i]).size+" / "+Fr.length+" \u4EFD",er.dataset.icon={cake:"\u{1F370}",bar:"\u{1F36B}",ice:"\u{1F366}",bear:"\u{1F9F8}",monkey:"\u{1F9A7}"}[r],er.showModal();try{yp().open(i,e*2/nt-1,1-t*2/Qe),Ks.frame(Ui?1.55:0),_p=performance.now()}catch(s){console.warn(s),er.classList.add("simple"),Ks=null}}lt("accept").onclick=()=>er.close();er.onclose=()=>{Js.add(na),sa(nt/2,Qe*.56,68,Qe*.29,0,na===3,!0),(na===3||Js.size===Fr.length)&&oa(),Et.focus({preventScroll:!0})};addEventListener("resize",()=>{er.open&&Ks?.size()});Et.addEventListener("pointermove",i=>{if(!xt?.active&&!wt&&i.pointerType==="mouse"){let e=Et.getBoundingClientRect();Et.style.cursor=vp(i.clientX-e.left,i.clientY-e.top)>=0?"pointer":"grab"}});function Sp(i,e){let t=vp(i,e);if(t>=0){Mp(t,i,e);return}let n=e/Qe,r=n>(nt/Qe<.81?.28:.2)&&n<.81&&Math.abs(i-nt*.5)<Math.min(nt*.46,Qe*.215)*(.14+Math.max(0,n-.25)*1.6);(at?at.hit(2*i/nt-1,1-2*e/Qe):r)&&xp(),sa(i,e,42,Math.min(nt*.31,190),[0,1,3,5][Zs],!1,!0),at?.light(vt),!xt?.active&&Math.abs(i-nt*.5)<Qe*.068&&Math.abs(e-Qe*(nt/Qe<.81?.31:.24))<Qe*.078&&oa()}var qs=[];function J1(){qs=Array.from({length:39},(i,e)=>({x:Ot(.1,1.52),y:Ot(-.24,.29),start:vt+e*.11,duration:Ot(.88,1.86),n:e%3}))}function K1(i){if(qs.length){for(let t of qs){let n=(vt-t.start)/t.duration;if(n<0||n>1)continue;let r=nt*t.x-Qe*.62*n,s=Qe*(t.y+n*.428),o=[1.5,2.9,2][t.n],a=Qe*.12,c=Ee.createLinearGradient(r,s,r+a,s-a*.69);c.addColorStop(0,"#fffdf8"),c.addColorStop(.35,["#ffd388aa","#acdcffcc","#ffaebfaa"][t.n]),c.addColorStop(1,"#ffecb100"),Ee.globalAlpha=Math.sin(ou*n),Ee.strokeStyle=c,Ee.lineWidth=o*.65,Ee.beginPath(),Ee.moveTo(r,s),Ee.lineTo(r+a,s-a*.69),Ee.stroke(),Ee.drawImage(t.n===1?yc:cu[0],r-o*5,s-o*5,o*10,o*10),_c(r,s,o*1.7,"#fff")}Ee.globalAlpha=1,vt>qs[qs.length-1].start+1.9&&(qs=[])}if(vt>hp&&!Ui&&(hp=vt+Ot(6,12),xc=vt),xc>0&&vt-xc<1.1){let t=(vt-xc)/1.1,n=nt*(.89-.34*t),r=Qe*(.17+.22*t),s=Ee.createLinearGradient(n,r,n+nt*.1,r-Qe*.0647);s.addColorStop(0,"#ffeec2"),s.addColorStop(1,"#b4ceff00"),Ee.globalAlpha=Math.sin(t*ou),Ee.lineWidth=1.2,Ee.strokeStyle=s,Ee.beginPath(),Ee.moveTo(n,r),Ee.lineTo(n+nt*.1,r-Qe*.0647),Ee.stroke(),Ee.drawImage(yc,n-10,r-10,20,20),_c(n,r,3,"#fff")}for(let t=ta.length-1;t>=0;t--){let n=ta[t];vt>=n.at&&(sa(n.x,n.y,n.heart?155:112,n.speed,n.col,n.heart),ta.splice(t,1))}Ee.globalCompositeOperation="lighter";let e=0;for(let t of kr){if(t.life-=i,t.life<=0)continue;kr[e++]=t;let n=t.life/t.l;t.x+=i*t.vx,t.y+=i*t.vy,t.vx*=Math.exp(-1.62*i),t.vy=t.vy*Math.exp(-1.62*i)+i*(t.small?87:48);let r=t.size*(.6+.4*n);Ee.globalAlpha=n*(.83+.17*Math.sin(t.l*77+vt*17)),Ee.strokeStyle=gp[t.shade],Ee.lineWidth=r*.31,Ee.beginPath(),Ee.moveTo(t.x,t.y),Ee.lineTo(t.x-t.vx*.071,t.y-t.vy*.071),Ee.stroke(),Ee.drawImage(cu[t.shade],t.x-2*r,t.y-2*r,4*r,4*r),(t.l>1.86||t.small)&&_c(t.x,t.y,r,"#fff5cf")}kr.length=e,Ee.globalAlpha=1,Ee.globalCompositeOperation="source-over"}var up=0,fp=-1,hi={frames:0,late:0,before:0,done:!1};function Q1(i){if(hi.done||i>250||(hi.late+=i>22,++hi.frames<90))return;let e=hi.late/90;if(hi.frames=hi.late=0,hi.before&&e>hi.before*.85){at.soften(!0),hi.done=!0;return}hi.before=e>.3&&at.soften()?e:0}function Ys(i){let e=i-up,t=Math.min(e/1e3,.085);if(up=i,vt+=t,xt?.storytelling){requestAnimationFrame(Ys);return}if(er.open){Ks?.frame(Ui?1.55:(i-_p)/1e3),requestAnimationFrame(Ys);return}if(wt||(au+=t*(tr+(Ui?0:.085)),tr*=Math.exp(-t*3.9)),aa.inert||scrollY>=Qe-1){requestAnimationFrame(Ys);return}if(xt?.active&&xt.motion(vt,t,Vr),xt?.storytelling){requestAnimationFrame(Ys);return}if(null,(vt-fp>=1/H1-.002||wt||xt?.active)&&(at?.render(vt,au),fp=vt),Ee.clearRect(0,0,nt,Qe),Z1(t),K1(t),at&&Js.size&&(!xt?.active||!xt.flying&&at.camera.position.z>2.4)){Ee.save(),Ee.lineCap="round",Ee.lineJoin="round",Ee.lineWidth=1.45;for(let n of Js){if(xt?.active&&xt.hides(at.boxCenter(n)))continue;let[r,s]=at.boxSpot(n);Ee.fillStyle="#1c362bee",Ee.strokeStyle="#fbd693",Ee.beginPath(),Ee.arc(r,s,6.5,0,ra),Ee.fill(),Ee.stroke(),Ee.strokeStyle="#ffedcb",Ee.beginPath(),Ee.moveTo(r-2.9,s),Ee.lineTo(r-1,s+2.1),Ee.lineTo(r+3,s-2.3),Ee.stroke()}Ee.restore()}requestAnimationFrame(Ys)}Et.addEventListener("pointerdown",i=>{xt?.active||wt||i.button!==0||(wt={x:i.clientX,y:i.clientY,last:i.clientX,moved:!1,stamp:i.timeStamp,id:i.pointerId},tr=0,Et.setPointerCapture(i.pointerId))});Et.addEventListener("pointermove",i=>{if(!wt||wt.id!==i.pointerId||(Math.hypot(i.clientX-wt.x,i.clientY-wt.y)>(i.pointerType==="mouse"?5:12)&&(wt.moved=!0,lt("hint").style.opacity=0),!wt.moved))return;let e=i.clientX-wt.last,t=e*5.5/Math.min(nt,Qe*.83);au+=t,tr=Math.max(-5,Math.min(5,t*1e3/Math.max(12,i.timeStamp-wt.stamp))),wt.last=i.clientX,wt.stamp=i.timeStamp,hu=tr*28,(!at||Math.abs(e)>5)&&sa(i.clientX,i.clientY,3,50,0,!1,!0)});Et.addEventListener("pointerup",i=>{if(wt?.id===i.pointerId){if(!wt.moved&&Math.hypot(i.clientX-wt.x,i.clientY-wt.y)<(i.pointerType==="mouse"?9:14)){let e=Et.getBoundingClientRect();Sp(i.clientX-e.left,i.clientY-e.top)}else i.timeStamp-wt.stamp>95&&(tr=0);wt=null}});Et.addEventListener("lostpointercapture",i=>{wt?.id===i.pointerId&&(wt=null)});Et.addEventListener("touchmove",i=>{(xt?.active||!document.body.classList.contains("open"))&&i.preventDefault()},{passive:!1});Et.addEventListener("keydown",i=>{if(!xt?.flying){if(i.key.toLowerCase()==="g"&&!i.repeat){let e=Fr.findIndex((t,n)=>!Js.has(n));Mp(e<0?(na+1)%Fr.length:e,nt/2,Qe*.82);return}xt?.active||((i.key==="ArrowLeft"||i.key==="ArrowRight")&&(i.preventDefault(),tr=i.key==="ArrowLeft"?-2.5:2.5),(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),i.repeat||(xp(),at?.light(vt))))}});var bp=()=>xt??(xt=qd(at,{closeReader:vc,meteors:J1,touch:Sp,note:ia,lights:()=>at.light(vt),pop:sa,fire:oa},null));null?.ready.then(()=>null.shown).then(()=>at&&bp().prepare()).then(()=>yp().prepare()).catch(i=>console.warn("\u9084\u6C92\u6E96\u5099\u597D\uFF0C\u9EDE\u958B\u6642\u518D\u8A66",i));lt("town").onclick=async()=>{at&&(null,clearTimeout(uu),bp(),tr=0,wt=null,xt.start())};lt("lights").onclick=()=>{Zs=at?at.switch(vt):(Zs+1)%4,fu.style.filter="hue-rotate("+[0,-44,189,79][Zs]+"deg)",ia(W1[Zs])};lt("snow").onclick=()=>{Vr=(Vr+1)%4,ia(q1[Vr])};lt("fire").onclick=oa;lt("music").onclick=async()=>{try{let i=await ap();lt("music").setAttribute("aria-pressed",String(i)),ia(i?"\u8056\u8A95\u97F3\u6A02\u76D2":"\u97F3\u6A02\u5DF2\u66AB\u505C")}catch{ia("\u6B64\u700F\u89BD\u5668\u7121\u6CD5\u64AD\u653E\u97F3\u6A02")}};addEventListener("message",i=>{i.origin===location.origin&&typeof i.data?.hush=="boolean"&&op(i.data.hush)});addEventListener("resize",pu);pu();requestAnimationFrame(Ys);var j1=new URL(document.currentScript.src).search;addEventListener("load",async()=>{await null?.shown,setTimeout(()=>{for(let i of[...[lt("winterSky").src],"room.js"+j1,"media/post.glb","media/pipi.glb","media/hong.glb"])fetch(i,{priority:"low"}).catch(()=>{})},800)});location.hash==="#village"&&at&&lt("town").click()});ey();})();
