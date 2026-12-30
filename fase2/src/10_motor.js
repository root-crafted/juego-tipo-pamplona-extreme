/* ───────────────────────── motor de dibujo ─────────────────────────
   Dos materiales: «impreso» (cartulina, mate) y «seda» (bordado, brilla según gira el hilo).
   Cada pieza se hornea una vez a resolución de pantalla; luego todo se pinta por lotes con WebGL2.
   Sin WebGL2, las mismas piezas se pintan con Canvas 2D y la luz ya puesta. */
const PAGE=2048,SEDA=64;
class Hoja{ // reparte rectángulos en páginas, por estantes
  constructor(){this.p=[]}
  hueco(w,h){
    for(let i=0;i<this.p.length;i++)for(const s of this.p[i].s)if(h<=s.h&&h>s.h*.62&&s.x+w<=PAGE){const r=[i,s.x,s.y];s.x+=w;return r}
    for(let i=0;i<this.p.length;i++){const q=this.p[i];if(q.y+h<=PAGE){q.s.push({x:w,y:q.y,h});const r=[i,0,q.y];q.y+=h;return r}}
    this.p.push({y:h,s:[{x:w,y:0,h}]});return[this.p.length-1,0,0]}
}
const nuevoLienzo=(w,h)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv.getContext('2d',{willReadFrequently:true})};
let _lz=[];
const lienzo=(i,w,h)=>{let c=_lz[i];if(!c||c.canvas.width<w||c.canvas.height<h)c=_lz[i]=nuevoLienzo(Math.max(w,c?c.canvas.width:512),Math.max(h,c?c.canvas.height:512));c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.setLineDash([]);c.lineCap=c.lineJoin='round';c.textAlign='left';c.letterSpacing='0px';c.clearRect(0,0,w,h);return c};
/* desenfoque de caja del canal alfa, dos pasadas */
function borra(a,w,h,r){const b=new Float32Array(w*h),n=2*r+1;for(let p=0;p<2;p++){
  for(let y=0;y<h;y++){let s=0,o=y*w;for(let x=-r;x<w;x++){if(x+r<w)s+=a[o+x+r];if(x-r-1>=0)s-=a[o+x-r-1];if(x>=0)b[o+x]=s/n}}
  for(let x=0;x<w;x++){let s=0;for(let y=-r;y<h;y++){if(y+r<h)s+=b[(y+r)*w+x];if(y-r-1>=0)s-=b[(y-r-1)*w+x];if(y>=0)a[y*w+x]=s/n}}}return a}
class Piezas{ // un juego de piezas de un mismo material
  constructor(k,seda){this.k=k;this.seda=seda;this.m=new Map;this.cola=[];this.i=0;this.pag=0;this.tex=this.hil=null}
  mas(id,x0,y0,x1,y1,fn,op={}){this.cola.push(Object.assign({id,x0,y0,x1,y1,fn},op));return this}
  coloca(){const h=new Hoja,pad=this.seda?6:1.5,k=this.k;this.cola.sort((a,b)=>(b.y1-b.y0)-(a.y1-a.y0));
    for(const q of this.cola){const K=q.k=k*(q.e||1);q.x0-=pad;q.y0-=pad;q.x1+=pad;q.y1+=pad;q.w=Math.min(PAGE,Math.ceil((q.x1-q.x0)*K));q.h=Math.min(PAGE,Math.ceil((q.y1-q.y0)*K));[q.l,q.px,q.py]=h.hueco(Math.min(PAGE,q.w+2),Math.min(PAGE,q.h+2));
      this.m.set(q.id,{x0:q.x0,y0:q.y0,x1:q.x0+q.w/K,y1:q.y0+q.h/K,u0:q.px/PAGE,v0:q.py/PAGE,u1:(q.px+q.w)/PAGE,v1:(q.py+q.h)/PAGE,l:q.l+(this.seda?SEDA:0),cv:null,ok:false,media:q.media||'#888',pad,liso:!!q.liso,anc:q.anc||q.y1-q.y0-2*pad})}
    for(const q of this.cola)if(TARDE.test(q.id))q.pr=1;this.cola.sort((a,b)=>(a.pr||0)-(b.pr||0));this.nb=this.cola.filter(q=>!q.pr).length;this.pag=h.p.length;G.reserva(this);return this}
  hornea(ms=1e9){const t=performance.now();while(this.i<this.cola.length){const q=this.cola[this.i++];this.una(q);q.fn=null;if(performance.now()-t>ms)return false}this.cola.length=0;this.i=0;return true}
  una(q){const s=this.m.get(q.id),c=lienzo(0,q.w,q.h),pon=c=>c.setTransform(q.k,0,0,q.k,-q.x0*q.k,-q.y0*q.k);
    if(!this.seda){pon(c);q.fn(c,q.k);const im=c.getImageData(0,0,q.w,q.h);if(q.imp!==0)impreso(im,q.w,q.h,q.k,q.imp||1);G.sube(this,q,im,null,s);return}
    const t=lienzo(1,q.w,q.h);t.fillStyle='rgb(128,128,0)';t.fillRect(0,0,q.w,q.h);pon(c);pon(t);q.fn(c,t,q.k);
    const im=c.getImageData(0,0,q.w,q.h),th=t.getImageData(0,0,q.w,q.h),a=new Float32Array(q.w*q.h);for(let i=0,j=3;i<a.length;i++,j+=4)a[i]=im.data[j];borra(a,q.w,q.h,Math.max(1,Math.round(2.6*q.k)));for(let i=0,j=3;i<a.length;i++,j+=4)th.data[j]=a[i];G.sube(this,q,im,th,s)}
}
/* lo que no sale en la portada se borda después, mientras el jugador la mira */
const TARDE=/^(t[A-Z]|n\d|pie\d|tazaVacia|taza|sifones|organillo|manton|fleco|botijo|maceta|macetaRota|fichaM|puesto|persiana|roto|hondo|aguja|boton|puntada|bandera|corazon)(_o|\w)?$/;
/* tinta de imprenta: trama de puntos a 15°, grano y las planchas un poco corridas */
function impreso(im,w,h,k,f){const d=im.data,s=d.slice(),des=Math.round(.8*k),per=Math.max(2.6,3.3/k),ca=.966/k/per,sa=.259/k/per;
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){const al=s[i+3];if(!al)continue;
    const r=x+des<w&&s[i+des*4+3]>200?s[i+des*4]:s[i],b=x-des>=0&&s[i-des*4+3]>200?s[i-des*4+2]:s[i+2],g=s[i+1];
    let u=x*ca-y*sa,v=x*sa+y*ca;u-=Math.floor(u);v-=Math.floor(v);u-=.5;v-=.5;const lum=(r*.3+g*.6+b*.1)/255,D=Math.sqrt(u*u+v*v)-(.5-lum)*.16,pr=lum>.9?.05:lum<.25?.17:.17-(lum-.25)*.185,q=(D<.34?1:D>.44?1-pr:1-(D-.34)*10*pr)*(.985+((x*73856093^y*19349663)>>>0)%97/97*.03);
    d[i]=lerp(s[i],r*q,f);d[i+1]=lerp(g,g*q,f);d[i+2]=lerp(s[i+2],b*q,f)}}

const NV=12288,VB=28;
const VS=`#version 300 es
layout(location=0)in vec2 aP;layout(location=1)in vec3 aU;layout(location=2)in vec4 aC;layout(location=3)in vec4 aF;
uniform vec2 uV;out vec3 vU;out vec4 vC;flat out vec4 vF;out vec2 vP;
void main(){vU=aU;vC=aC;vF=aF;vP=aP;gl_Position=vec4(aP.x*uV.x-1.,1.-aP.y*uV.y,0.,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DArray;
in vec3 vU;in vec4 vC;flat in vec4 vF;in vec2 vP;out vec4 o;
uniform sampler2DArray uI,uS,uH;uniform vec2 uSol,uTam;uniform vec3 uLuz,uVela,uGan;uniform vec4 uL[4];uniform vec3 uLC[4];uniform float uBri,uVin,uFino,uPer;
vec3 final(vec3 c){vec2 v=vP/uTam-.5;return c*uGan*(1.-uVin*dot(v,v));}
void main(){
  if(vF.w>.75){ // cielo: degradado con la trama de imprenta calculada aquí
    vec4 c=textureLod(uI,vU,0.)*vC;vec2 q=mat2(.966,-.259,.259,.966)*vP/uPer;float d=length(fract(q)-.5);float lum=dot(c.rgb,vec3(.3,.6,.1));float pr=mix(.17,.045,smoothstep(.25,.9,lum));c.rgb*=1.-pr+pr*smoothstep(.44,.34,d-(.5-lum)*.16);o=vec4(final(c.rgb),1.);return;}
  if(vU.z<${SEDA}.-.5){vec4 c=textureLod(uI,vU,0.);c.rgb=mix(c.rgb*vC.rgb,vC.rgb*c.a,vF.z);c*=vC.a;if(vF.y>0.){float w=exp(-pow((vP.y-uTam.y*.4)/260.,2.));c.rgb+=c.rgb*uVela*w*vF.y;}o=vec4(final(c.rgb),c.a*(1.-vF.x));return;}
  vec3 u=vec3(vU.xy,vU.z-${SEDA}.);vec4 t=textureLod(uH,u,0.);
  vec4 c=textureLod(uS,u,0.);if(c.a<.01)discard;
  vec2 jx=dFdx(vU.xy),jy=-dFdy(vU.xy);vec3 al=c.rgb/c.a*vC.rgb;al*=al;
  vec2 d2=t.rg*2.-1.;float th=.5*atan(d2.y,d2.x);vec2 tv=vec2(cos(th),sin(th)),ts=vec2(dot(tv,jx),dot(tv,jy));ts/=max(length(ts),1e-7);vec3 tg=vec3(ts,0.);
  vec3 l=normalize(vec3((uSol-vP)/vec2(520.,420.),.75)),H=normalize(l+vec3(0.,0.,1.));
  float tl=dot(tg,l),hh=dot(tg,H),dif=sqrt(max(0.,1.-tl*tl)),sp=pow(max(0.,1.-hh*hh),11.);
  // volumen: la altura del bordado un poco más hacia la luz
  vec2 lx=normalize(l.xy+1e-5)*3.2*uFino;float h1=textureLod(uH,vec3(u.xy+jx*lx.x+jy*lx.y,u.z),0.).a;
  float vol=clamp(.86+(t.a-h1)*2.3,.42,1.42),rel=vol*mix(.7,1.08,smoothstep(.2,1.,t.b));
  vec3 lam=uVela*exp(-pow((vP.y-uTam.y*.32)/330.,2.));
  for(int i=0;i<4;i++){float r=uL[i].z;if(r<=0.)break;vec2 q=(uL[i].xy-vP)/r;float f=max(0.,1.-dot(q,q));lam+=uLC[i]*uL[i].w*f*f*(.55+.6*clamp((t.a-h1)*0.+vol-.6,0.,1.));}
  vec3 s=al*(.36+.8*dif)*rel*uLuz+al*lam*rel+(al*1.25+.07)*sp*uBri*rel*uLuz;
  s=s/(1.+max(vec3(0.),s-.8)*.6);vec3 k=sqrt(s);k=mix(k,vC.rgb,vF.z);float a=c.a*vC.a;o=vec4(final(k)*a,a*(1.-vF.x));}`;
const FSS=`#version 300 es
precision mediump float;precision mediump sampler2DArray;in vec3 vU;in vec4 vC;flat in vec4 vF;in vec2 vP;out vec4 o;uniform sampler2DArray uH;
void main(){if(vU.z<${SEDA}.-.5)discard;o=vec4(textureLod(uH,vec3(vU.xy,vU.z-${SEDA}.),0.).a*vC.a);}`;
const VT=`#version 300 es
in vec2 aP;out vec2 u;void main(){u=aP*.5+.5;gl_Position=vec4(aP,0.,1.);}`;
const FT=`#version 300 es
precision mediump float;in vec2 u;out vec4 o;uniform sampler2D uM;uniform vec2 uD;uniform vec4 uC;void main(){float s=texture(uM,u+uD).r;o=vec4(uC.rgb*uC.a*s,uC.a*s);}`;
const G={
  gl:null,c:null,cv:null,W:960,H:540,K:1,llam:0,trz:0,sombra:false,
  buf:new ArrayBuffer(NV*VB),n:0,ni:0,ix:new Uint16Array(NV*3),
  a:1,b:0,cc:0,d:1,e:0,f:0,pila:new Float32Array(6*40),sp:0,col:0xffffffff,fx:0,
  luces:new Float32Array(16),lcol:new Float32Array(12),nl:0,
  T:null, // juego de piezas activo {imp,sed}
  amb:{sol:[600,90],luz:[1,.96,.88],vela:[0,0,0],bri:.62,vin:.5,gan:[1,1,1],som:[.16,.08,.05,.42],dx:3},
  ini(cv){this.cv=cv;this.f32=new Float32Array(this.buf);this.u32=new Uint32Array(this.buf);
    let gl=null;if(!/\b2d\b/.test(location.hash))try{gl=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'})}catch(e){}
    if(gl){this.gl=gl;try{this.progs()}catch(e){if(!gl.isContextLost())throw e}
      cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.perdido=true});cv.addEventListener('webglcontextrestored',()=>{this.progs();this.perdido=false;this.vuelve&&this.vuelve()})}
    else this.c=cv.getContext('2d',{alpha:false})},
  prog(v,f,at){const gl=this.gl,p=gl.createProgram(),hs=[];for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h);hs.push(h)}if(at)gl.bindAttribLocation(p,0,'aP');gl.linkProgram(p);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw new Error((gl.getShaderInfoLog(hs[0])||'')+(gl.getShaderInfoLog(hs[1])||'')+(gl.getProgramInfoLog(p)||''));
    const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const q=gl.getActiveUniform(p,i);u[q.name.replace('[0]','')]=gl.getUniformLocation(p,q.name)}return{p,u}},
  progs(){const gl=this.gl;this.P=this.prog(VS,FS);this.PS=this.prog(VS,FSS);this.PT=this.prog(VT,FT,1);this.fb=null;
    this.vao=gl.createVertexArray();gl.bindVertexArray(this.vao);this.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.vb);gl.bufferData(gl.ARRAY_BUFFER,NV*VB,gl.DYNAMIC_DRAW);
    const at=(i,n,t,nr,o)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,t,nr,VB,o)};at(0,2,gl.FLOAT,false,0);at(1,3,gl.FLOAT,false,8);at(2,4,gl.UNSIGNED_BYTE,true,20);at(3,4,gl.UNSIGNED_BYTE,true,24);
    this.ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,this.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,NV*6,gl.DYNAMIC_DRAW);
    this.vt=gl.createVertexArray();gl.bindVertexArray(this.vt);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
    gl.disable(gl.DEPTH_TEST)},
  capa(j,n){const gl=this.gl,t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.RGBA8,PAGE,PAGE,n);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,v);return t},
  reserva(j){if(!this.gl)return;const n=Math.max(1,j.pag);j.tex=this.capa(j,n);if(j.seda)j.hil=this.capa(j,n)},
  libera(j){if(this.gl){if(j.tex)this.gl.deleteTexture(j.tex);if(j.hil)this.gl.deleteTexture(j.hil)}j.tex=j.hil=null;j.m.clear();j.cola.length=0},
  sube(j,q,im,th,s){s.ok=true;const gl=this.gl;
    if(!gl){if(th){const d=im.data,t=th.data;for(let i=0;i<d.length;i+=4){const f=(.66+.42*t[i+2]/255)*(.8+.28*t[i+3]/255)*this.amb.fijo;d[i]*=f;d[i+1]*=f;d[i+2]*=f}}const c=nuevoLienzo(q.w,q.h);c.putImageData(im,0,0);s.cv=c.canvas;return}
    gl.activeTexture(gl.TEXTURE7);const sub=(t,d,p)=>{gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,q.px,q.py,q.l,q.w,q.h,1,gl.RGBA,gl.UNSIGNED_BYTE,d)};
    sub(j.tex,im,true);if(th)sub(j.hil,th,false)},
  // matriz de dibujo
  mete(){const p=this.pila,i=this.sp;p[i]=this.a;p[i+1]=this.b;p[i+2]=this.cc;p[i+3]=this.d;p[i+4]=this.e;p[i+5]=this.f;this.sp=i+6},
  saca(){const p=this.pila,i=this.sp-=6;this.a=p[i];this.b=p[i+1];this.cc=p[i+2];this.d=p[i+3];this.e=p[i+4];this.f=p[i+5]},
  ident(){this.a=this.d=1;this.b=this.cc=this.e=this.f=0;this.sp=0},
  mueve(x,y){this.e+=this.a*x+this.cc*y;this.f+=this.b*x+this.d*y},
  gira(r){if(!r)return;const s=Math.sin(r),c=Math.cos(r),a=this.a,b=this.b,q=this.cc,d=this.d;this.a=a*c+q*s;this.b=b*c+d*s;this.cc=q*c-a*s;this.d=d*c-b*s},
  escala(x,y=x){this.a*=x;this.b*=x;this.cc*=y;this.d*=y},
  incl(k){this.cc+=this.a*k;this.d+=this.b*k}, // inclina en horizontal
  color(r=1,g=1,b=1,a=1){const f=v=>v<=0?0:v>=1?255:v*255+.5|0;this.col=(f(a)<<24|f(b)<<16|f(g)<<8|f(r))>>>0},
  alfa(a){const f=a<=0?0:a>=1?255:a*255+.5|0;this.col=(this.col&0xffffff|f<<24)>>>0},
  modo(suma=0,luz=0,tapa=0,cielo=0){const f=v=>v<=0?0:v>=1?255:v*255+.5|0;this.fx=(f(cielo)<<24|f(tapa)<<16|f(luz)<<8|f(suma))>>>0},
  de(id){return this.T.sed.m.get(id)||this.T.imp.m.get(id)},
  cd(k){const q=this.c;q.setTransform(this.a*k,this.b*k,this.cc*k,this.d*k,this.e*k,this.f*k);q.globalAlpha=(this.col>>>24)/255;q.globalCompositeOperation=(this.fx&255)>127?'lighter':'source-over';return q},
  pon(s,x=0,y=0){ // pinta una pieza con su origen en (x,y)
    if(!s||!s.ok||!(this.col>>>24))return;if(this.sombra&&s.l<SEDA)return;this.trz++;const x0=s.x0+x,y0=s.y0+y,x1=s.x1+x,y1=s.y1+y;
    if(!this.gl){this.cd(this.K).drawImage(s.cv,x0,y0,x1-x0,y1-y0);return}
    const a=this.a,b=this.b,c=this.cc,d=this.d,e=this.e,f=this.f,ax=a*x0+c*y0+e,bx=a*x1+c*y0+e,gx=a*x1+c*y1+e,hx=a*x0+c*y1+e;
    if((ax<0&&bx<0&&gx<0&&hx<0)||(ax>this.W&&bx>this.W&&gx>this.W&&hx>this.W))return;
    if(this.n+4>NV)this.vacia();const i=this.n;
    this.vert(ax,b*x0+d*y0+f,s.u0,s.v0,s.l);this.vert(bx,b*x1+d*y0+f,s.u1,s.v0,s.l);this.vert(gx,b*x1+d*y1+f,s.u1,s.v1,s.l);this.vert(hx,b*x0+d*y1+f,s.u0,s.v1,s.l);this.caras(i)},
  caras(i){const t=this.ix,k=this.ni;t[k]=i;t[k+1]=i+1;t[k+2]=i+2;t[k+3]=i;t[k+4]=i+2;t[k+5]=i+3;this.ni=k+6},
  vert(x,y,u,v,l){const o=this.n*7,f=this.f32;f[o]=x;f[o+1]=y;f[o+2]=u;f[o+3]=v;f[o+4]=l;this.u32[o+5]=this.col;this.u32[o+6]=this.fx;this.n++},
  /* cinta: malla que sigue una línea de n puntos con la pieza a lo largo. anchura de w0 a w1 */
  cinta(s,p,n,w0,w1,u0,u1){if(!s||!s.ok||n<2||!(this.col>>>24))return;if(this.sombra&&s.l<SEDA)return;this.trz++;
    if(!this.gl){const q=this.cd(this.K);if(!s.liso&&s.l<SEDA&&s.media==='transparent')return;q.lineCap=q.lineJoin='round';q.strokeStyle=s.liso?`rgb(${this.col&255},${this.col>>8&255},${this.col>>16&255})`:s.media;for(let i=1;i<n;i++){q.lineWidth=Math.max(.5,lerp(w0,w1,i/(n-1)));q.beginPath();q.moveTo(p[i*2-2],p[i*2-1]);q.lineTo(p[i*2],p[i*2+1]);q.stroke()}return}
    if(this.n+n*2>NV)this.vacia();const a=this.a,b=this.b,c=this.cc,d=this.d,e=this.e,f=this.f,st=this.n,pu=s.pad/(s.x1-s.x0)*(s.u1-s.u0),A=s.u0+pu,B=s.u1-pu,q=(s.y1-s.y0)/s.anc;
    for(let i=0;i<n;i++){const i0=Math.max(0,i-1)*2,i1=Math.min(n-1,i+1)*2;let tx=p[i1]-p[i0],ty=p[i1+1]-p[i0+1];const L=Math.sqrt(tx*tx+ty*ty)||1,t=i/(n-1),w=(w0+(w1-w0)*t)*.5*q/L;tx*=w;ty*=w;const x=p[i*2],y=p[i*2+1],u=lerp(A,B,lerp(u0,u1,t)),xa=x+ty,ya=y-tx,xb=x-ty,yb=y+tx;
      this.vert(a*xa+c*ya+e,b*xa+d*ya+f,u,s.v0,s.l);this.vert(a*xb+c*yb+e,b*xb+d*yb+f,u,s.v1,s.l)}
    const t=this.ix;let k=this.ni;for(let i=0;i<n-1;i++){const o=st+i*2;t[k++]=o;t[k++]=o+2;t[k++]=o+3;t[k++]=o;t[k++]=o+3;t[k++]=o+1}this.ni=k},
  cuad(s,x0,y0,x1,y1,x2,y2,x3,y3){if(!s||!s.ok||this.sombra)return;this.trz++;
    if(!this.gl){const q=this.cd(this.K),v=this.col;q.fillStyle=s.liso?`rgb(${v&255},${v>>8&255},${v>>16&255})`:s.media;q.beginPath();q.moveTo(x0,y0);q.lineTo(x1,y1);q.lineTo(x2,y2);q.lineTo(x3,y3);q.fill();return}
    if(this.n+4>NV)this.vacia();const a=this.a,b=this.b,c=this.cc,d=this.d,e=this.e,f=this.f,m=1.5/PAGE,i=this.n;
    this.vert(a*x0+c*y0+e,b*x0+d*y0+f,s.u0+m,s.v0+m,s.l);this.vert(a*x1+c*y1+e,b*x1+d*y1+f,s.u1-m,s.v0+m,s.l);this.vert(a*x2+c*y2+e,b*x2+d*y2+f,s.u1-m,s.v1-m,s.l);this.vert(a*x3+c*y3+e,b*x3+d*y3+f,s.u0+m,s.v1-m,s.l);this.caras(i)},
  rect(s,x,y,w,h){if(!s||!s.ok)return;if(!this.gl){if(this.sombra)return;this.trz++;const q=this.cd(this.K);if(s.liso){const v=this.col;q.fillStyle=`rgb(${v&255},${v>>8&255},${v>>16&255})`;q.fillRect(x,y,w,h)}else q.drawImage(s.cv,3,3,s.cv.width-6,s.cv.height-6,x,y,w,h);return}this.cuad(s,x,y,x+w,y,x+w,y+h,x,y+h)},
  trozo(s,x,y,xa,xb){ // solo la franja [xa,xb] de una pieza (en sus coordenadas)
    if(!s||!s.ok||xb<=xa)return;this.trz++;const f=(xb-xa)/(s.x1-s.x0);
    if(!this.gl){this.cd(this.K).drawImage(s.cv,(xa-s.x0)/(s.x1-s.x0)*s.cv.width,0,f*s.cv.width,s.cv.height,x+xa,y+s.y0,xb-xa,s.y1-s.y0);return}
    if(this.n+4>NV)this.vacia();const a=this.a,b=this.b,c=this.cc,d=this.d,e=this.e,g=this.f,i=this.n,X0=x+xa,X1=x+xb,Y0=y+s.y0,Y1=y+s.y1,U0=lerp(s.u0,s.u1,(xa-s.x0)/(s.x1-s.x0)),U1=lerp(s.u0,s.u1,(xb-s.x0)/(s.x1-s.x0));
    this.vert(a*X0+c*Y0+e,b*X0+d*Y0+g,U0,s.v0,s.l);this.vert(a*X1+c*Y0+e,b*X1+d*Y0+g,U1,s.v0,s.l);this.vert(a*X1+c*Y1+e,b*X1+d*Y1+g,U1,s.v1,s.l);this.vert(a*X0+c*Y1+e,b*X0+d*Y1+g,U0,s.v1,s.l);this.caras(i)},
  luz(x,y,r,i,R,V,B){if(this.nl>=4||i<=0)return;const n=this.nl++;this.luces[n*4]=this.a*x+this.cc*y+this.e;this.luces[n*4+1]=this.b*x+this.d*y+this.f;this.luces[n*4+2]=r;this.luces[n*4+3]=i;this.lcol[n*3]=R;this.lcol[n*3+1]=V;this.lcol[n*3+2]=B},
  vacia(){const gl=this.gl;if(gl&&this.ni){gl.bindBuffer(gl.ARRAY_BUFFER,this.vb);gl.bufferData(gl.ARRAY_BUFFER,NV*VB,gl.DYNAMIC_DRAW);gl.bufferSubData(gl.ARRAY_BUFFER,0,this.f32,0,this.n*7);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,NV*6,gl.DYNAMIC_DRAW);gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER,0,this.ix,0,this.ni);gl.drawElements(gl.TRIANGLES,this.ni,gl.UNSIGNED_SHORT,0);this.llam++}this.n=this.ni=0},
  empieza(){this.ident();this.n=this.ni=this.nl=0;this.llam=this.trz=0;this.color();this.modo();this.sombra=false;const gl=this.gl;
    if(!gl){this.c.globalAlpha=1;this.c.globalCompositeOperation='source-over';return}
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,this.cv.width,this.cv.height);gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    const T=this.T;[[0,T.imp.tex],[1,T.sed.tex],[2,T.sed.hil]].forEach(([i,t])=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t)});this.usa(this.P)},
  usa(P){const gl=this.gl,u=P.u,A=this.amb;gl.useProgram(P.p);gl.bindVertexArray(this.vao);gl.uniform2f(u.uV,2/this.W,2/this.H);gl.uniform1i(u.uH,2);
    if(P===this.P){gl.uniform1i(u.uI,0);gl.uniform1i(u.uS,1);gl.uniform2f(u.uSol,A.sol[0],A.sol[1]);gl.uniform2f(u.uTam,this.W,this.H);gl.uniform3fv(u.uLuz,A.luz);gl.uniform3fv(u.uVela,A.vela);gl.uniform3fv(u.uGan,A.gan);gl.uniform1f(u.uBri,A.bri);gl.uniform1f(u.uVin,A.vin);gl.uniform1f(u.uFino,this.K);gl.uniform1f(u.uPer,Math.max(2.6,3.3/this.K));this.luces.fill(0,this.nl*4);gl.uniform4fv(u.uL,this.luces);gl.uniform3fv(u.uLC,this.lcol)}},
  /* pinta «f» dos veces: primero su sombra sobre la cartulina y luego la seda */
  borda(f){const gl=this.gl;if(!gl){for(this.fase=1;this.fase<3;this.fase++){this.color();this.modo();f()}return}
    this.vacia();
    if(this.cal>0){const w=Math.ceil(this.cv.width/3),h=Math.ceil(this.cv.height/3);if(!this.fb||this.fb.w!==w||this.fb.h!==h){if(this.fb){gl.deleteTexture(this.fb.t);gl.deleteFramebuffer(this.fb.f)}const t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,w,h);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);const q=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,q);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);this.fb={t,f:q,w,h}}
      gl.bindFramebuffer(gl.FRAMEBUFFER,this.fb.f);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.blendEquation(gl.MAX);this.usa(this.PS);this.sombra=true;this.fase=0;this.color();this.modo();f();this.vacia();this.sombra=false;
      gl.blendEquation(gl.FUNC_ADD);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,this.cv.width,this.cv.height);gl.useProgram(this.PT.p);gl.bindVertexArray(this.vt);gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,this.fb.t);const u=this.PT.u,A=this.amb;gl.uniform1i(u.uM,7);gl.uniform2f(u.uD,-A.dx/this.W,4/this.H);gl.uniform4fv(u.uC,A.som);gl.drawArrays(gl.TRIANGLES,0,3);this.llam++;this.usa(this.P)}
    for(this.fase=1;this.fase<3;this.fase++){this.color();this.modo();f()}this.vacia()},
  cal:2,fase:2
};
