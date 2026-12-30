/* ───────────────────────── bordado ─────────────────────────
   Cada puntada se dibuja dos veces: en el color y en el mapa del hilo (dirección y relieve). */
const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
const tono=(s,k)=>{const[a,b,c]=rgb(s),f=v=>Math.max(0,Math.min(255,v*k))|0;return`rgb(${f(a)},${f(b)},${f(c)})`};
const tonoH=(s,k)=>'#'+rgb(s).map(v=>(Math.min(255,v*k)|0).toString(16).padStart(2,'0')).join('');
const curva=(p,n=22)=>{const o=[];for(let i=0;i<=n;i++){const t=i/n,m=1-t;o.push(p.length===4?[0,1].map(k=>m*m*m*p[0][k]+3*m*m*t*p[1][k]+3*m*t*t*p[2][k]+t*t*t*p[3][k]):[0,1].map(k=>m*m*p[0][k]+2*m*t*p[1][k]+t*t*p[2][k]))}return o};
const linea=pts=>{const q=new Path2D;for(const v of pts)q.lineTo(v[0],v[1]);q.pts=pts;return q};
const paralela=(p,d)=>{const q=new Path2D,a=p.pts;a.forEach((v,i)=>{const b=a[Math.min(i+1,a.length-1)],c=a[Math.max(0,i-1)],m=Math.hypot(b[0]-c[0],b[1]-c[1])||1;q.lineTo(v[0]-(b[1]-c[1])/m*d,v[1]+(b[0]-c[0])/m*d)});return q};
const camino=p=>typeof p==='string'?new Path2D(p):p;
const circ=(x,y,r,s=r)=>`M${x-r} ${y}a${r} ${s} 0 1 1 ${2*r} 0a${r} ${s} 0 1 1 ${-2*r} 0Z`;
class Hilo{
  constructor(A,T,k,sem=7){this.A=A;this.T=T;this.k=k;this.rot=0;this.R=rng(sem);this.g=Math.max(1,1.62/k)} // en pantallas pequeñas, hebra más gorda
  // lista de puntadas [x0,y0,x1,y1,brillo,ángulo] → pocos trazos grandes
  lote(L,w,col){const n=L.length,B=Math.max(1,Math.min(14,Math.ceil(n/90))),A=this.A,T=this.T;A.lineWidth=w;
    for(let b=0;b<B;b++){const tn=new Map,an=new Map;for(let i=b*n/B|0,f=(b+1)*n/B|0;i<f;i++){const s=L[i],k=Math.round(s[4]*24),a=((Math.round((s[5]+this.rot)/Math.PI*18)%18)+18)%18;let p=tn.get(k);if(!p)tn.set(k,p=new Path2D);p.moveTo(s[0],s[1]);p.lineTo(s[2],s[3]);p=an.get(a);if(!p)an.set(a,p=new Path2D);p.moveTo(s[0],s[1]);p.lineTo(s[2],s[3])}
      for(const [k,p] of tn){A.strokeStyle=tono(col,k/24);A.stroke(p)}
      for(const [a,p] of an){const t=a/18*Math.PI,r=(Math.cos(2*t)*.5+.5)*255|0,g=(Math.sin(2*t)*.5+.5)*255|0;T.lineWidth=w;T.strokeStyle=`rgb(${r},${g},90)`;T.stroke(p);T.lineWidth=w*.5;T.strokeStyle=`rgb(${r},${g},255)`;T.stroke(p)}}}
  fondo(p,col,a){const A=this.A,T=this.T;a+=this.rot;A.fillStyle=tono(col,.64);A.fill(p);T.fillStyle=`rgb(${(Math.cos(2*a)*.5+.5)*255|0},${(Math.sin(2*a)*.5+.5)*255|0},60)`;T.fill(p)}
  campo(bb,f,{len=20,w=1.35,j=.05,sh=null}={}){const R=this.R,W=w*this.g,sx=W*2.2,sy=W*1.1,L=[];for(let y=bb[1]-4;y<bb[1]+bb[3]+4;y+=sy)for(let x=bb[0]-4;x<bb[0]+bb[2]+4;x+=sx){const px=x+(R()-.5)*sx,py=y+(R()-.5)*sy,a=f(px,py)+(R()-.5)*j,l=len*(.7+R()*.6)/2,dx=Math.cos(a)*l,dy=Math.sin(a)*l;L.push([px-dx,py-dy,px+dx,py+dy,[.92,1,1.07][R()*3|0]*(sh?sh(px,py):1),a])}
    for(let i=L.length-1;i>0;i--){const k=R()*(i+1)|0,t=L[i];L[i]=L[k];L[k]=t}return[L,W]}
  seda(p,bb,col,th,op){const f=typeof th==='function'?th:()=>th;p=camino(p);this.A.save();this.T.save();this.A.clip(p);this.T.clip(p);this.fondo(p,col,f(bb[0]+bb[2]/2,bb[1]+bb[3]/2));const[L,W]=this.campo(bb,f,op);this.lote(L,W,col);this.A.restore();this.T.restore()}
  // punto de satén a lo largo de una línea; sl lo tumba y sale un cordón
  sat(pts,w0,w1,c,{sp=1.05,sl=0,w=1.35}={}){const R=this.R,W=w*Math.min(this.g,1.35);sp*=Math.min(this.g,1.35);let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}
    const S=[];for(let d=0;d<=L;d+=sp){let i=0,q=d;while(i<seg.length-1&&q>seg[i]){q-=seg[i];i++}const u=seg[i]?q/seg[i]:0,a=pts[i],b=pts[i+1],x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u,t=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2+sl,l=Math.max(1,(w0+(w1-w0)*(L?d/L:0))-W)/2;S.push([x-Math.cos(t)*l,y-Math.sin(t)*l,x+Math.cos(t)*l,y+Math.sin(t)*l,[.93,1,1.06][R()*3|0],t])}this.lote(S,W,c)}
  en(x,y,r,f,s=1){for(const c of[this.A,this.T]){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)}const o=this.rot;this.rot+=r;f(this);this.rot=o;this.A.restore();this.T.restore()}
  texto(s,x,y,font,col,th,bb,op){ // letras rellenas de puntadas
    const[L,W]=this.campo(bb,()=>th,op);const f=new Path2D;f.rect(bb[0],bb[1],bb[2],bb[3]);this.fondo(f,col,th);this.lote(L,W,col);const A=this.A;A.globalCompositeOperation='destination-in';A.font=font;A.fillStyle='#000';A.fillText(s,x,y);A.globalCompositeOperation='source-over'}
}
/* agujeros de aguja alrededor de una silueta: de noche dejan pasar la luz */
const agujeros=(c,sil,noche)=>{c.setLineDash([.01,4.6]);c.lineWidth=3;c.lineCap='round';c.strokeStyle=noche?'#ffd08a':'rgba(74,48,28,.62)';for(const[p,lw]of sil){const q=lw?p:camino(p);if(!lw)c.stroke(q);else{c.stroke(paralela(q,lw/2));c.stroke(paralela(q,-lw/2))}}c.setLineDash([])};
class Taller{ // un tema completo: lo impreso y lo bordado de un lugar a una hora
  constructor(k,noche){this.noche=noche;this.imp=new Piezas(k,false);this.sed=new Piezas(k,true);this.ps=[];this.n=0}
  // bb = [x0,y0,x1,y1] y pivote en las mismas coordenadas; la pieza queda con el origen en el pivote
  borda(id,bb,piv,sil,f,op={}){const[x,y]=piv,sem=this.ps.length*13+5;this.ps.push(id);
    this.sed.mas(id,bb[0]-x,bb[1]-y,bb[2]-x,bb[3]-y,(A,T,k)=>{for(const c of[A,T])c.translate(-x,-y);f(new Hilo(A,T,k,sem))},op);
    if(sil&&sil.length)this.imp.mas(id+'_o',bb[0]-x-3,bb[1]-y-3,bb[2]-x+3,bb[3]-y+3,c=>{c.translate(-x,-y);agujeros(c,sil,this.noche)},{imp:0});return this}
  // cintas de seda: brazos, patas, trenza
  cinta(id,col,sl=0,L=64,W=24,op={}){this.ps.push(id);this.sed.mas(id,0,-W/2,L,W/2,(A,T,k)=>new Hilo(A,T,k,id.length*7+W).sat([[-2,0],[L+2,0]],W,W,col,Object.assign({sl},op)),{media:col,anc:W});
    this.imp.mas(id+'_o',0,-W/2-3,L,W/2+3,c=>agujeros(c,[[linea([[0,0],[L,0]]),W]],this.noche),{imp:0,media:'transparent',anc:W});return this}
  imprime(id,x0,y0,x1,y1,f,op){this.imp.mas(id,x0,y0,x1,y1,f,op);return this}
  coloca(){this.imp.coloca();this.sed.coloca();for(const id of this.ps){const s=this.sed.m.get(id);s.o=this.imp.m.get(id+'_o')||null}
    this.px=this.imp.m.get('px');this.L={};for(const n of['lejos','casa','nube','vecino','brazo','ropa','farol','ban','pie'])for(let i=0;;i++){const s=this.imp.m.get(n+i);if(!s)break;(this.L[n]||(this.L[n]=[])).push(s)}this.tot=this.imp.cola.length+this.sed.cola.length;return this}
  hornea(ms,pr=9){ // hornea durante «ms» lo que tenga prioridad ≤ pr. Devuelve true cuando está todo
    const t=performance.now();for(const s of[this.imp,this.sed])while(s.i<s.cola.length&&(s.cola[s.i].pr||0)<=pr){const q=s.cola[s.i++];s.una(q);q.fn=null;if(performance.now()-t>ms)return false}
    if(pr>=9){this.imp.cola.length=this.sed.cola.length=0;this.listo=true}return true}
  // busca la pieza una vez y la recuerda
  get(id){return this.sed.m.get(id)||this.imp.m.get(id)}
  libera(){G.libera(this.imp);G.libera(this.sed);this.listo=false}
}
