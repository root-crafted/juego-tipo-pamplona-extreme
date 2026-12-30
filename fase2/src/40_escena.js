/* ───────────────────────── escena ───────────────────────── */
let W=1067,H=600,GY=440,GYt=440,PX=440,K=1,alto=false,E=1,HY=0;
const suave=x=>{const i=Math.floor(x),f=x-i;return lerp(hash(i),hash(i+1),ease(f))*2-1}; // ruido continuo para la cámara
/* decorado sin fin: los módulos se reparten con su propio azar y no se repite ningún tramo */
class Tira{constructor(par,an,sem,sep){this.par=par;this.an=an;this.sem=sem;this.sep=sep;this.i=new Int16Array(64);this.x=new Float64Array(64);this.s=new Float32Array(64)}
  pon(x){this.a=this.b=0;this.fin=x;this.r=rng(this.sem);this.u=this.v=-1}
  cubre(iz,de){while(this.fin<de){let k,g=0;do k=this.r()*this.an.length|0;while((k===this.u||k===this.v)&&g++<9);this.v=this.u;this.u=k;const j=this.b++&63;this.i[j]=k;this.x[j]=this.fin;this.s[j]=this.r();this.fin+=this.an[k]+this.sep(this.r())}while(this.a<this.b&&this.x[this.a&63]+this.an[this.i[this.a&63]]+60<iz)this.a++}}
const LEJ=[118,92,140,86,126,104,150];
const tLej=new Tira(.1,LEJ,11,r=>r*26-14),tMed=new Tira(.36,CASA.map(c=>c[0]),23,r=>r>.86?58:0);
const CONF=[[.78,.2,.22],[.93,.66,.2],[.16,.5,.45],[.98,.93,.82],[.3,.4,.62]];
/* partículas: una reserva fija, nunca se crean objetos en marcha */
const FXN=260,fx={n:0,k:new Uint8Array(FXN),d:new Float32Array(FXN*13)};// x y vx vy t vida r w a va R G B
const HEB=0,AZU=1,CHI=2,CON=3,POL=4,VAP=5;
const echa=(k,x,y,vx,vy,vida,w,c,va=0)=>{const i=fx.n<FXN?fx.n++:Math.random()*FXN|0,o=i*13,d=fx.d;fx.k[i]=k;d[o]=x;d[o+1]=y;d[o+2]=vx;d[o+3]=vy;d[o+4]=0;d[o+5]=vida;d[o+6]=Math.random()*TAU;d[o+7]=w;d[o+9]=va;d[o+10]=c[0];d[o+11]=c[1];d[o+12]=c[2]};
const lluvia=(k,n,x,y,v,up,cs,w,vida=.7)=>{for(let i=0;i<n;i++){const a=Math.random()*TAU,q=v*(.35+Math.random()*.65);echa(k,x,y,Math.cos(a)*q,Math.sin(a)*q+up,vida*(.6+Math.random()*.6),w*(.7+Math.random()*.6),cs[i%cs.length],(Math.random()-.5)*16)}};
const fxPaso=dt=>{const d=fx.d;for(let i=0;i<fx.n;i++){const o=i*13,k=fx.k[i];d[o+4]+=dt;if(d[o+4]>=d[o+5]){const j=--fx.n;if(j!==i){fx.k[i]=fx.k[j];d.copyWithin(o,j*13,j*13+13)}i--;continue}
  const g=k===CON?-260:k===POL?-20:k===VAP?60:k===CHI?-500:-880,dr=k===CON?2.4:k===POL?3.2:k===HEB?1.6:.8;d[o+2]-=d[o+2]*dr*dt;d[o+3]+=(g-d[o+3]*dr*(k===CON?.9:.3))*dt;d[o]+=d[o+2]*dt;d[o+1]+=d[o+3]*dt;d[o+6]+=d[o+9]*dt;if(d[o+1]<1&&k!==POL&&d[o+3]<0&&k!==VAP){d[o+1]=1;d[o+3]*=-.3;d[o+2]*=.6}}};
/* trozos de obstáculo que salen volando y rótulos cosidos */
const restos=Array.from({length:10},()=>({id:'',x:0,y:0,vx:0,vy:0,a:0,va:0,t:9})),rot_=Array.from({length:7},()=>({id:'',x:0,y:0,t:9,d:1}));
let _ri=0,_ro=0;
const vuela=(id,x,y,vx,vy)=>{const q=restos[_ri++%restos.length];q.id=id;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.a=0;q.va=(Math.random()-.4)*14;q.t=0};
const dice=(id,x,y,d=1.1)=>{const q=rot_[_ro++%rot_.length];q.id=id;q.x=x;q.y=y;q.t=0;q.d=d};
const cam={x:0,tr:0,z:1,px:0,y:0,t:0,vin:.35,cal:0,sx:0,sy:0,sr:0},temb=v=>{if(!calmMotion)cam.tr=Math.min(1,Math.max(cam.tr,v))};
const chis=new Chispa,bomb=new Bombon;
let noche=false,lugar=null;
function decora(n){noche=!!n;document.body.classList.toggle('noche',noche);const A=G.amb;if(noche)Object.assign(A,{luz:[.74,.84,.95],bri:.8,som:[0,0,0,.5],dx:-3});else Object.assign(A,{luz:[1,.96,.88],bri:.62,som:[.16,.08,.05,.42],dx:3});A.vela=noche?[.35,.25,.147]:[0,0,0];A.vin=.24;tLej.pon(-W*.3);tMed.pon(-W*.6)}
/* ── fondo impreso ── */
const px=()=>G.T.px,tinte=(c,a=1)=>G.color(c[0],c[1],c[2],a),hx3=new Map,c3=s=>{let v=hx3.get(s);if(!v){v=rgb(s).map(q=>q/255);hx3.set(s,v)}return v};
function fondo(t,cx){const T=G.T,P=T.P,A=G.amb,vi=calmMotion?.25:1;
  G.modo(0,0,0,1);G.color();G.color(...c3(P.s0));G.rect(px(),-60,-420,W+120,421);G.color();G.rect(T.get('cielo'),-60,0,W+120,GY+14);G.modo();
  const ax=W*(noche?.74:.7),ay=alto?H*.2:noche?92:104;A.sol[0]=ax;A.sol[1]=ay;
  if(noche){const q=T.get('estrellas');G.color(1,1,1,.9);for(let i=0;i<Math.ceil(W/480);i++)for(let j=0;j<(alto?3:1);j++){G.mete();G.mueve(i*480+(j%2)*-160,j*230+(alto?40:0));G.pon(q);G.saca()}G.color()}
  G.modo(1);G.color(1,noche?.9:.96,noche?.66:.8,noche?.3:.22);G.mete();G.mueve(ax,ay);G.escala(noche?2:2.5);G.pon(T.get('halo'));G.saca();G.modo();G.color();G.pon(T.get('astro'),ax,ay);
  for(let i=0;i<5;i++){const s=.75+hash(i+3)*.5,w=W+320,x=(((i*w/5+hash(i)*120+t*(5+i%3*2.500)*vi-cx*.03*s)%w)+w)%w-160;G.mete();G.mueve(x,(alto?H*.09+i*H*.05:62+hash(i*7+1)*96));G.escala(s*(alto?1.4:1));G.pon(T.L.nube[i%3]);G.saca()}G.color();
  // perfil lejano
  const el=alto?1.75:1.12;G.mete();G.mueve(-cx*tLej.par*1,GY+(alto?-30:30));G.escala(el);tLej.cubre(cx*tLej.par/el-140,(cx*tLej.par+W)/el+40);for(let j=tLej.a;j<tLej.b;j++){const q=j&63;G.pon(T.L.lejos[tLej.i[q]],tLej.x[q],tLej.s[q]*56)}G.saca();
  if(!noche)palomas(t,cx);
  // fachadas
  G.mete();G.mueve(-cx*tMed.par,GY+2);G.escala(E);tMed.cubre(cx*tMed.par/E-80,(cx*tMed.par+W)/E+40);if(noche)G.modo(0,.5);
  for(let j=tMed.a;j<tMed.b;j++){const q=j&63;G.pon(T.L.casa[tMed.i[q]],tMed.x[q],0)}G.modo();
  for(let j=tMed.a;j<tMed.b;j++){const q=j&63,i=tMed.i[q],x=tMed.x[q],s=tMed.s[q],V=T.vent[i],n=V.length/2,arco=CASA[i][4]===1;
    if(noche){for(let v=0;v<n;v++){if(hash(s*91+v*3.7)>.42)continue;const wx=x+V[v*2],wy=V[v*2+1];G.color(1,1,1,1);G.pon(T.get(arco?'ventA':'ventB'),wx,wy);G.modo(1);G.color(1,.68,.3,.2);G.mete();G.mueve(wx+12,wy+20);G.escala(.72,.8);G.pon(T.get('halo'));G.saca();G.modo()}G.color()}
    for(let v=0;v<n;v++){const h=hash(s*37+v*5.3);if(h>.16)continue;const wx=x+V[v*2]+12,wy=V[v*2+1]+27,k=(h*100|0)%4;G.mete();G.mueve(wx,wy);G.escala(.84);G.pon(T.L.vecino[k]);G.mueve(6,-13);G.gira(.45+Math.sin(t*7+v)*.4*vi);G.pon(T.L.brazo[k]);G.saca()}
    if((j&1)===0&&!noche||noche&&j%3===0){ // ropa tendida entre fachadas
      const L=tMed.an[i],y=-CASA[i][1]+96,x0=x+L-64,n2=3;G.color(...c3(P.near),.9);for(let v=0;v<9;v++){const u=v/8;BP[v*2]=x0+u*128;BP[v*2+1]=y+u*(1-u)*36}G.cinta(px(),BP,9,1.3,1.3,0,1);G.color();
      for(let v=0;v<n2;v++){const u=(v+.6)/n2,w=Math.sin(t*2.6+x*.01+v*.9)*.16*vi+.1*vi;G.mete();G.mueve(x0+u*128-20,y+u*(1-u)*36);G.escala(.86);G.incl(-w);G.pon(T.L.ropa[(v+j)%4]);G.saca()}}}
  G.saca();
  // farolas, banderines y farolillos
  const D=330,pf=.7,o=cx*pf,i0=Math.floor((o-60)/D),i1=Math.ceil((o+W+60)/D),e=alto?1.3:1;let nl=0;
  for(let i=i0-1;i<=i1;i++){const x=i*D-o,ty=GY-232*e;
    G.color(...c3(P.near));const m=noche?7:11;for(let v=0;v<15;v++){const u=v/14;BP[v*2]=x+u*D;BP[v*2+1]=ty+18+u*(1-u)*184+Math.sin(t*1.5+i+u*5)*2.5*vi}G.cinta(px(),BP,15,1.5,1.5,0,1);if(!noche)G.color();
    for(let v=0;v<m;v++){const u=(v+.6)/m,bx=x+u*D,by=ty+18+u*(1-u)*4*46+Math.sin(t*1.5+i+u*5)*2.5*vi,k=((v+i*3)%4+4)%4,w=Math.sin(t*2.3+v*.8+i)*.12*vi;
      if(noche){G.mete();G.mueve(bx,by);G.gira(w);G.modo(1);const f=k===2?[.5,1,.85]:k===1?[1,.55,.3]:[1,.76,.4];G.color(f[0],f[1],f[2],.42);G.mueve(0,12);G.escala(.8);G.pon(T.get('halo'));G.escala(1.25);G.mueve(0,-12);G.modo();G.color();G.pon(T.L.farol[k]);G.saca()}
      else{G.mete();G.mueve(bx,by);G.incl(Math.sin(t*4+v*1.1+i)*.22*vi);G.pon(T.L.ban[k]);G.saca()}}
    G.color();G.mete();G.mueve(x,GY);G.escala(e);G.pon(T.get('farola'));if(noche){G.modo(1);G.color(1,.8,.45,.85);G.mueve(0,-216);G.escala(1.5);G.pon(T.get('halo'));G.modo();G.color()}G.saca()}
  G.color();G.rect(T.get('velo'),-60,GY-(alto?250:206),W+120,(alto?250:206)+2);
}
const linea2=(x0,y0,x1,y1,w)=>{const dx=x1-x0,dy=y1-y0,l=Math.sqrt(dx*dx+dy*dy)||1,a=-dy/l*w/2,b=dx/l*w/2;G.cuad(px(),x0+a,y0+b,x1+a,y1+b,x1-a,y1-b,x0-a,y0-b)};
function palomas(t,cx){if(calmMotion)return;for(let i=0;i<5;i++){const w=W+500,x=(((i*37+t*44-cx*.05+(i>2?300:0))%w)+w)%w-120,y=(alto?H*.3:170)+Math.sin(t*.7+i)*10+i%3*13,a=Math.sin(t*11+i*1.7)*7;G.color(.98,.95,.87);G.cuad(px(),x-9,y-a,x,y-1.6,x,y+1.6,x-7,y-a+2);G.cuad(px(),x,y-1.600,x+9,y-a,x+7,y-a+2,x,y+1.600)}G.color()}
/* ── suelo: el margen de la postal ── */
let hoyos=[];
function suelo(r,cx,ox){const T=G.T,P=T.P,al=alto?172:H-GY+90;
  if(alto){const c=c3(noche?'#0b151d':'#b99a72');G.color(...c);G.modo(0,0,0,1);G.rect(px(),-60,GY+al-2,W+120,H-GY-al+90);G.modo();G.color();G.rect(T.get('som'),-60,GY+al-1,W+120,46)}
  G.color(...c3(P.card));G.modo(0,0,0,1);G.rect(px(),-60,GY-1,W+120,al);G.modo();G.color();G.rect(T.get('som'),-60,GY+8,W+120,40);
  if(alto){G.color(...c3(P.card2));for(let x=-((cx%13)+13)%13;x<W+13;x+=13)G.cuad(px(),x,GY+al-9,x+6,GY+al-9,x+6,GY+al-7.500,x,GY+al-7.500);G.color()}
  hoyos.length=0;if(r)for(const o of r.ob)if(o.k==='p'&&o.x+o.w/2>cx-ox-60&&o.x-o.w/2<cx-ox+W+60)hoyos.push(o);
  const n=T.pies.length;if(r)for(let i=Math.floor((cx-ox-400)/620);i*620<cx-ox+W;i++){if(i<0)continue;const x=i*620+90,k=i%n,w=T.pies[k][2];let ok=true;for(const o of hoyos)if(x+w>o.x-o.w/2-20&&x<o.x+o.w/2+20)ok=false;if(ok)G.pon(T.L.pie[k],x-cx+ox,GY+58)}
  for(const o of hoyos){const a=o.x-o.w/2-cx+ox,b=a+o.w;G.color();G.rect(T.get('hondo'),a,GY+1,b-a,al-2);if(noche){G.modo(1);G.color(1,.62,.25,.5);G.mete();G.mueve((a+b)/2,GY+al*.55);G.escala((b-a)/80,1.8);G.pon(T.get('halo'));G.saca();G.modo();G.color()}G.pon(T.get('roto0'),a,GY+3);G.pon(T.get('roto1'),b,GY+3)}
}
/* ── lo bordado ── */
function cenefa(cx,ox){const s=G.T.get('cenefa');if(!s||G.fase===1)return;const x0=cx-ox-60,x1=x0+W+120;let a=x0;const tr=(p,q)=>{for(let i=Math.floor(p/96);i*96<q;i++)G.trozo(s,i*96-cx+ox,GY,Math.max(0,p-i*96),Math.min(96,q-i*96))};
  for(const o of hoyos){const l=o.x-o.w/2,r=o.x+o.w/2;if(l>a)tr(a,Math.min(l,x1));a=Math.max(a,r)}if(a<x1)tr(a,x1)}
function objetos(r,cx,ox,t){const vi=calmMotion?.3:1;
  const O=r.ob,xa=cx-ox-140,xb=xa+W+280;for(let i=0;i<O.length;i++){const o=O[i];if(o.dead||o.x<xa||o.x>xb)continue;const k=o.k;if(k==='C'||k==='H'||k==='p')continue;const x=o.x-cx+ox;
    if(k==='c'){G.mete();G.mueve(x,GY-o.y-10+Math.sin(t*3.4+o.x*.02)*3*vi);G.gira(Math.sin(t*2.2+o.x*.013)*.3);pz('churro');G.saca()}
    else if(k==='q'){G.mete();G.mueve(x,GY-o.y-14+Math.sin(t*2.4)*5*vi);G.gira(Math.sin(t*1.9)*.1);G.escala(1.25);pz('taza');G.saca()}
    else if(k==='l')pz('sifones',x,GY);
    else if(k==='t'){G.mete();G.mueve(x,GY);G.escala(1,1+Math.sin(t*9)*.012*vi);pz('organillo');G.saca()}
    else if(k==='w'){const n=Math.max(2,Math.round(o.w/33)),s=o.w/n;for(let i=0;i<n;i++)pz('botijo',x-o.w/2+s*(i+.5),GY)}
    else if(k==='o'){pz('manton',x,GY);for(let i=0;i<17;i++){const fx=-37+i*4.6,y0=GY-91+8*(1-(fx/40)**2),w=Math.sin(t*3.2+i*.5+o.x)*3.4*vi+vi*2;curvaEn(x+fx,y0,x+fx+w*.2,y0+16,x+fx-w,GY-60+Math.cos(t*3.200+i*.5)*1.2,5);ci('fleco',BP,5,4.4,3)}}
    else if(k==='f'){const p=pos(o,r.x),d=(o.x-r.x)/o.V;if(o.land||p[1]<=0)pz('macetaRota',x,GY);
      else{if(d<2.3){const u=clamp((2.3-d)*3,0,1),y=GY-168+Math.sin(t*4)*3*vi;if(G.fase===2&&!G.sombra){G.color(...c3(G.T.P.gold2));linea2(x,-20,x,y-16,1.6);G.color()}G.mete();G.mueve(x,y);G.gira(Math.sin(t*5)*.16*vi);G.escala(u*(1+.06*Math.sin(t*9)*vi));pz('fichaM');G.saca()}
        if(p[1]<GY+80){G.mete();G.mueve(x,GY-p[1]);G.mueve(0,-24);G.gira(p[1]/620*2.4);G.mueve(0,24);pz('maceta');G.saca()}}}}
  if(r.mode==='lv'){const x=r.end+58-cx+ox;if(x<W+160&&x>-160){pz('puesto',x,GY);if(r.st==='win'){const u=clamp(r.wt/.26,0,1),c=u<1?u*u:1+Math.sin((r.wt-.26)*26)*.03*Math.exp(-(r.wt-.26)*7);G.mete();G.mueve(x,GY-188);G.escala(1,c);G.mueve(0,188);pz('persiana');G.saca()}}}
  for(const q of restos)if(q.t<1.2){G.mete();G.mueve(q.x-cx+ox,GY-q.y);G.gira(q.a);G.mueve(0,20);if(G.fase!==1){G.alfa(clamp((1.2-q.t)*3,0,1));pz(q.id);G.alfa(1)}G.saca()}
}
function rotulos(cx,ox){if(G.fase===undefined)return;for(const q of rot_)if(q.t<q.d){const u=q.t/q.d,s=(u<.16?1.18*ease(u/.16):lerp(1.18,1,clamp((u-.16)*7,0,1)))*(alto?1.25:1),w=(G.T['w_'+q.id]||100)*s/2+14;G.mete();G.mueve(clamp(q.x-cx+ox,w,W-w),Math.max(alto?250:pistaT>0?172:96,GY-q.y-u*26));G.gira(-.05);G.escala(s);G.alfa(clamp((1-u)*5,0,1));pz(q.id);G.alfa(1);G.saca()}}
/* ── partículas ── */
function particulas(cx,ox){const T=G.T,d=fx.d,pxl=px(),h=T.get('halo');for(let i=0;i<fx.n;i++){const o=i*13,k=fx.k[i],u=d[o+4]/d[o+5],x=d[o]-cx+ox,y=GY-d[o+1],w=d[o+7],a=d[o+6];if(x<-40||x>W+40)continue;
    if(k===POL){G.color(d[o+10],d[o+11],d[o+12],.5*(1-u));G.mete();G.mueve(x,y);G.escala(w*(.5+u)/40);G.pon(h);G.saca();continue}
    const al=clamp((1-u)*3,0,1);let c=Math.cos(a),s=Math.sin(a),l=w,b=w;if(k===HEB){l=w*3.4;b=w*.5}else if(k===CHI){const q=Math.hypot(d[o+2],d[o+3])||1;c=d[o+2]/q;s=-d[o+3]/q;l=w*3;b=w*.5;G.modo(noche?1:0)}else if(k===CON){l=w*1.5;b=w*Math.cos(a*1.7+d[o+4]*9)}else if(k===VAP){l=w*3;b=w*.5}
    G.color(d[o+10],d[o+11],d[o+12],al);const X=c*l/2,Y=s*l/2,U=-s*b/2,V=c*b/2;G.cuad(pxl,x-X-U,y-Y-V,x+X-U,y+Y-V,x+X+U,y+Y+V,x-X+U,y-Y+V);if(k===CHI)G.modo()}G.color()}
/* ── marcador: pespunte con la aguja (Chispa) y el botón de chocolate (Bombón) ── */
const hud={c:0,cs:new Muelle(300,14),q:[new Muelle(260,13),new Muelle(260,13),new Muelle(260,13)],n:0,ap:0,li:0};
const hudGeo=()=>{const e=alto?1.5:1,w=W/e,m=alto?w-150:Math.min(W*.38,440),x0=alto?112:(W-m)/2+62,y=HY/e+(alto?104:34);return[x0,x0+m,y,e]};
const hudPon=()=>{G.escala(alto?1.5:1);G.mueve(0,-(1-hud.ap)*130)};
function hudFondo(r){const P=G.T.P,[x0,x1,y]=hudGeo();if(hud.ap<=0)return;const c=c3(noche?'#22303a':P.card),X=30,yy=alto?y-56:y;G.mete();hudPon();G.color(c[0],c[1],c[2],.95);G.rect(px(),x0-88,y-20,x1-x0+118,40);G.rect(px(),X-22,yy-24,236,48);G.color(...c3(noche?'#3c4d58':P.card2));G.rect(px(),x0-88,y+18,x1-x0+118,2);G.rect(px(),X-22,yy+22,236,2);
  G.color(...c3(noche?'#ffd08a':'#7a5a3a'),.75);for(let x=x0;x<x1;x+=14)G.rect(px(),x-1.2,y-1.2,2.4,2.4);G.color();G.saca()}
function hudSeda(r){if(hud.ap<=0||G.fase===0)return;const[x0,x1,y]=hudGeo();G.mete();hudPon();
  const u=r.mode==='lv'?clamp(r.x/r.end,0,1):0,X=lerp(x0,x1,u),n=Math.floor((X-x0)/14);if(G.fase===2)for(let i=0;i<n;i++)pz('puntada',x0+i*14+7,y);pz('bandera',x1+4,y+14);
  const bx=X-24-clamp((r.gap-r.L)/230,.12,1.1)*50;G.mete();G.mueve(bx,y);G.gira(r.x*.02);G.escala(r.ch?1.15+Math.sin(r.t*20)*.05:.95);pz('boton');G.saca();G.mete();G.mueve(X,y);G.gira(Math.sin(r.ph)*.1);pz('aguja');G.saca();
  const yy=alto?y-56:y,xx=30;G.mete();G.mueve(xx+6,yy);G.escala(.92*(1+hud.cs.p));pz('churro');G.saca();
  const v=r.ammo;G.mete();G.mueve(xx+44,yy+12);G.escala(1+hud.cs.p*.6);if(v>9){pz('n'+(v/10|0),-9,0);pz('n'+v%10,11,0)}else pz('n'+v,0,0);G.saca();
  for(let i=0;i<3;i++){const s=.82*(1+hud.q[i].p);G.mete();G.mueve(xx+94+i*42,yy+2);G.escala(s);if(i<r.cups)pz('taza');else if(G.fase===2)G.pon(G.T.get('tazaVacia'));G.saca()}G.saca()}
