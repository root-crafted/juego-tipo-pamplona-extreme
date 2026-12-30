/* ───────────────────────── personajes ─────────────────────────
   Cada pose escribe una lista de números; se mezclan por pesos y nunca hay saltos.
   Lo que cuelga (trenza, rabo, bandeja, churros, cencerro, lengua) va con muelles. */
const pz=(id,x=0,y=0)=>{const s=G.T.get(id);if(!s)return;if(G.fase===1){if(s.o)G.pon(s.o,x,y)}else G.pon(s,x,y)};
const ci=(id,p,n,w0,w1,u0=0,u1=1)=>{const s=G.T.get(id);if(!s)return;if(G.fase===1){if(s.o)G.cinta(s.o,p,n,w0,w1,u0,u1)}else G.cinta(s,p,n,w0,w1,u0,u1)};
const BP=new Float32Array(80); // línea de trabajo compartida
const curvaEn=(ax,ay,cx,cy,bx,by,n)=>{for(let i=0;i<n;i++){const t=i/(n-1),m=1-t;BP[i*2]=m*m*ax+2*m*t*cx+t*t*bx;BP[i*2+1]=m*m*ay+2*m*t*cy+t*t*by}};
let _kx=0,_ky=0;const codo=(ax,ay,bx,by,l,s)=>{const dx=bx-ax,dy=by-ay,d=Math.sqrt(dx*dx+dy*dy)||1,h=Math.sqrt(Math.max(0,l*l-d*d/4));_kx=(ax+bx)/2+dy/d*h*s;_ky=(ay+by)/2-dx/d*h*s};
class Muelle{constructor(k=180,c=14){this.k=k;this.c=c;this.p=this.v=0}paso(m,dt){this.v+=((m-this.p)*this.k-this.v*this.c)*dt;this.p+=this.v*dt;return this.p}pon(p=0){this.p=p;this.v=0}}
class Cadena{ // n puntos unidos a un ancla; el viento la empuja
  constructor(n,l){this.n=n;this.l=l;this.p=new Float32Array(n*2);this.q=new Float32Array(n*2)}
  pon(x,y,dx=-1,dy=0){for(let i=0;i<this.n;i++){this.p[i*2]=this.q[i*2]=x+dx*i*this.l;this.p[i*2+1]=this.q[i*2+1]=y+dy*i*this.l}}
  paso(x,y,vx,vy,g,k,dt){const{p,q,n,l}=this,am=Math.max(0,1-k*dt);p[0]=q[0]=x;p[1]=q[1]=y;for(let i=1;i<n;i++){const j=i*2,ax=k*vx,ay=k*vy+g,ux=(p[j]-q[j])*am,uy=(p[j+1]-q[j+1])*am;q[j]=p[j];q[j+1]=p[j+1];p[j]+=ux+ax*dt*dt;p[j+1]+=uy+ay*dt*dt}
    for(let r=0;r<3;r++)for(let i=1;i<n;i++){const j=i*2,dx=p[j]-p[j-2],dy=p[j+1]-p[j-1],d=Math.sqrt(dx*dx+dy*dy)||1,e=(d-l)/d;if(i===1){p[j]-=dx*e;p[j+1]-=dy*e}else{p[j]-=dx*e*.5;p[j+1]-=dy*e*.5;p[j-2]+=dx*e*.5;p[j-1]+=dy*e*.5}}}
}
class Mezcla{ // mezcla de poses con pesos que se persiguen
  constructor(n,poses){this.n=n;this.ps=poses;this.w=new Float32Array(poses.length);this.o=new Float32Array(n);this.b=new Float32Array(n);this.i=0;this.w[0]=1}
  a(i,dt,vel=16){this.i=i;const f=1-Math.exp(-dt*vel);let s=0;for(let k=0;k<this.w.length;k++){this.w[k]+=((k===i?1:0)-this.w[k])*f;if(this.w[k]<.004)this.w[k]=0;s+=this.w[k]}this.o.fill(0);for(let k=0;k<this.w.length;k++){const w=this.w[k]/s;if(!w)continue;this.ps[k](this.b);for(let j=0;j<this.n;j++)this.o[j]+=this.b[j]*w}return this.o}
  corta(i){this.w.fill(0);this.w[i]=1}
}
const esc_=(b,...v)=>{for(let i=0;i<v.length;i++)b[i]=v[i]};

/* ───────── Chispa: origen entre los pies ───────── */
// 0 cadera x · 1 cadera alto · 2 torso · 3 cabeza · 4-5 vuelo de falda · 6 giro falda · 7-9 pie de atrás · 10-12 pie de delante
// 13-15 bandeja · 16-17 mano libre · 18 ojos · 19-20 mirada · 21 pila de churros · 22 estirón
const CH_=Object.freeze({corre:0,sube:1,cima:2,baja:3,suelo:4,agacha:5,tropieza:6,ole:7,gana:8,monta:9,quieta:10,hoyo:11,lanza:12});
const paso_=(f,am,al,st,k)=>{let u=f/TAU;u-=Math.floor(u);if(u<st){const t=u/st;_kx=am-2*am*t;_ky=0;return t>.7?(t-.7)*2.2:-(.25-t)*.8*(t<.25)}const t=(u-st)/(1-st),e=ease(t);_kx=-am+2*am*e;_ky=al*Math.sin(Math.PI*Math.pow(t,.8))*(1+k*(1-t));return lerp(1.05,-.35,e)};
class Chispa{
  constructor(){this.t=0;this.ph=0;this.tr=new Cadena(8,8.2);this.bx=new Muelle(150,13);this.by=new Muelle(260,17);this.br=new Muelle(170,11);this.fa=new Muelle(150,10);this.fr=new Muelle(120,9);this.pop=new Muelle(420,15);this.sq=new Muelle(320,18);this.mira=0;this.parp=2;this.pv=0;this.tOle=this.tSu=this.tLan=0;this.dir=1;
    this.mz=new Mezcla(23,[
      b=>{const p=this.ph,r1=paso_(p+Math.PI,23,17,.31,.5),x1=_kx,y1=_ky,r2=paso_(p,23,17,.31,.5),s=Math.cos(2*p-.9);esc_(b,0,55+s*3.2,.13,.05,1+.03*s,1,Math.sin(p)*.07,x1,y1,r1,_kx,_ky,r2,1+Math.sin(p)*1.5,115+s*2.2,Math.sin(p)*.025,17+Math.sin(p)*8,57+Math.cos(p*2)*3,1,.7,0,1,1)},
      b=>esc_(b,1,58,.06,-.12,.86,1.12,.04,-16,-3,.9,13,20,-.2,2,114,-.05,20,76,1.1,.7,-.5,1,1.05),
      b=>esc_(b,0,57,.02,.02,1.12,.88,0,-13,15,.8,10,19,.1,0,117,.02,24,66,1,.8,.1,1,1),
      b=>esc_(b,-1,56,-.05,.14,1.24,.72,-.04,-9,9,.5,13,3,-.3,-1,121,.04,23,80,1.15,.8,.6,1,1.02),
      b=>esc_(b,2,45,.24,.16,1.14,.86,.03,-17,0,.1,19,0,-.05,4,103,.03,24,52,.8,.8,.2,.9,1),
      b=>{const v=Math.sin(this.t*26)*.6;esc_(b,-9,20+v*.4,-1.12,-.58,.88,.5,-1.02,30,9+v,-.35,25,3,-.15,20,29+v,.03,8,26,1.2,.7,-.3,.4,1)},
      b=>{const v=Math.sin(this.t*34);esc_(b,5,50,.5,.3,1.1,.92,.22,-22,8+v*3,1,12,2-v*2,.2,14,102+v*2,.28+v*.05,30,60+v*6,1.45,.9,.2,1,1)},
      b=>{const v=Math.sin(this.t*9)*.04;esc_(b,-2,57,-.24+v,-.2,1.2,.92,-.1,-12,0,.5,12,this.aire?14:0,.05,-22,112,-.12,24,104,.16,.4,-.4,1,1.03)},
      b=>{const v=Math.sin(this.t*8),s=Math.abs(v)*2;esc_(b,0,55+s,-.04,-.05+v*.04,1,1,v*.03,-9,0,0,9,0,0,-3,115+s,v*.03,24+v*7,99+v*2,1,-.6,0,1,1)},
      b=>{const v=Math.sin(this.t*11);esc_(b,0,42+Math.abs(v)*3,-.1,-.08,1.18,.7,0,-15,10,.7,17,10,.2,0,104+v*2,v*.08,26,86+v*4,1.5,-.4,.5,1,1)},
      b=>{const v=Math.sin(this.t*2.4);esc_(b,0,55+v*.6,0,.03+v*.02,1,1,v*.02,-7,0,0,8,0,0,0,115+v*.7,v*.012,13+v,49,1,.5,-.1,1,1)},
      b=>{const v=Math.sin(this.t*40)*3;esc_(b,0,56,-.1,-.25,1.3,.6,0,-12,12+v,.6,13,14-v,.2,0,126,.05,26,96,1.6,.2,.8,1,1.04)},
      b=>{const p=this.ph,r1=paso_(p+Math.PI,23,17,.31,.5),x1=_kx,y1=_ky,r2=paso_(p,23,17,.31,.5);esc_(b,0,54,-.12,-.5,1.05,1,-.04,x1,y1,r1,_kx,_ky,r2,-20,109,-.42,-14,92,1.1,-1,.1,1,1)}]);
    this.pon()}
  pon(){for(const m of[this.bx,this.by,this.br,this.fa,this.fr,this.pop,this.sq])m.pon();this.tr.pon(-10,-84);this.mz.corta(0);this.tOle=this.tSu=this.tLan=0;this.n=0;this.vy0=0;this.spin=0}
  paso(dt,r,vx,vy,pose){ // r: estado interpolado de la carrera
    this.t+=dt;this.tOle=Math.max(0,this.tOle-dt);this.tSu=Math.max(0,this.tSu-dt);this.tLan=Math.max(0,this.tLan-dt);this.ph=r.ph;this.aire=!r.gr;
    let i=pose;if(i==null){if(r.st==='win')i=this.tOle>0?7:vx>60?0:8;else if(r.st==='lose')i=9;else if(r.pit)i=11;else if(r.sl>0)i=5;else if(r.stun>0)i=6;else if(this.tLan>0)i=12;else if(this.tOle>0)i=7;else if(!r.gr)i=vy>260?1:vy>-230?2:3;else if(this.tSu>0)i=4;else i=0}
    const o=this.mz.a(i,dt,i===5||i===4?26:i===0?15:20),ay=clamp((vy-this.vy0)/Math.max(dt,.004),-9000,9000);this.vy0=vy;
    const h=Math.min(dt,.033),pasos=h>.012?2:1,q=h/pasos;for(let k=0;k<pasos;k++){
      this.by.paso(clamp(-ay*.0016-vy*.006,-9,10),q);this.bx.paso(clamp(-vx*.004-o[2]*4,-6,6),q);this.br.paso(clamp(o[2]*.16-vy*.00016+Math.sin(this.ph)*.02,-.3,.3),q);this.fa.paso(clamp(-vy*.00055,-.3,.42),q);this.fr.paso(clamp(vx*.00022,0,.09)+Math.sin(this.ph)*.03,q);this.pop.paso(0,q);this.sq.paso(0,q);
      const ca=Math.cos(o[3]),sa=Math.sin(o[3]),nx=o[0]+1+Math.sin(o[2])*15,ny=-o[1]-Math.cos(o[2])*15,fl=Math.sin(this.t*13)*70+Math.sin(this.t*7.3)*50;this.tr.paso(nx-9*ca+13*sa,ny-13*ca-9*sa,-Math.max(vx,30)*1.05,vy*.75+fl-30,820,6.5,q)}
    this.spin=r.spin;this.parp-=dt;if(this.parp<-.13)this.parp=1.6+hash(this.t)*3;this.n=r.ammo}
  dib(){const o=this.mz.o,p=this.mz.i,T=this;let gx=1;if(T.spin>0){const t=1-T.spin/.42;gx=Math.cos(ease(t)*TAU);if(Math.abs(gx)<.34)gx=gx<0?-.34:.34}
    G.mete();const sq=T.sq.p;G.escala(gx*T.dir*(1-sq*.5),(1+sq)*o[22]);
    const hx=o[0],hy=-o[1],st=Math.sin(o[2]),ct=Math.cos(o[2]),nx=hx+1+st*15,ny=hy-ct*15,Y=-o[14]+T.by.p,X=o[13]+T.bx.p*.5,R=o[15]+T.br.p;
    // brazo de la bandeja, por detrás
    {const sx=hx+st*12,sy=hy-ct*12,bx=X-Math.cos(R)*4,by=Y+3;codo(sx,sy,bx,by,Math.max(26,Math.hypot(bx-sx,by-sy)*.52),1);curvaEn(sx,sy,_kx,_ky,bx,by,8);ci('cPiel2',BP,8,6.4,5.8)}
    ci('cTrenza',T.tr.p,8,10,6.4);{const q=T.tr.p;BP[0]=q[12];BP[1]=q[13];BP[2]=q[14];BP[3]=q[15];ci('cRoja',BP,2,6,6,0,.3)}
    const lg=(fx,fy,fr,id,d)=>{const ax=hx+d+st*-4,ay=hy+21,bx=fx-Math.sin(fr)*3,by=-fy-6;codo(ax,ay,bx,by,Math.max(17,Math.hypot(bx-ax,by-ay)*.51),1);const kx=_kx,ky=_ky;curvaEn(ax,ay,kx,ky,bx,by,8);ci(id,BP,8,9.4,7.2);if(d>0&&G.fase===2&&!G.sombra){curvaEn(lerp(ax,kx,.5)+2.2,lerp(ay,ky,.5),kx+2.200,ky,lerp(kx,bx,.6)+1.5,lerp(ky,by,.6),6);ci('cPiel2',BP,6,1.7,1.7)}G.mete();G.mueve(bx,by+1);G.gira(fr);pz('zapato');G.saca()};
    if(p===5){lg(o[7],o[8],o[9],'cMedia2',-3);lg(o[10],o[11],o[12],'cMedia',3)}else{lg(o[7],o[8],o[9],'cMedia2',-3);lg(o[10],o[11],o[12],'cMedia',3)}
    const vu=T.fa.p,flare=T.spin>0?.28*Math.sin(T.spin/.42*Math.PI):0;G.mete();G.mueve(hx+1,hy);G.gira(o[6]+T.fr.p);G.escala(o[4]+Math.max(0,vu)*.7+flare,Math.max(.4,o[5]-vu*.75-flare*.5));pz('falda');G.saca();
    G.mete();G.mueve(hx+1,hy);G.gira(o[2]);pz('torso');G.saca();
    // cabeza
    G.mete();G.mueve(nx,ny);G.gira(o[3]);pz('cabeza');
    if(G.fase===2&&!G.sombra){const ab=T.parp<0?.12:o[18],mx=o[19]*1.5,my=o[20]*1.8;for(let i=0;i<2;i++){G.mete();G.mueve(i?10.600:3.300,-14);const e=i?.8:1;if(ab<.3){G.escala(e,1);BP[0]=-4.500;BP[1]=1;BP[2]=0;BP[3]=-1.800;BP[4]=4.500;BP[5]=1;ci('cNegra',BP,3,2.6,2.6,0,.3)}else{G.escala(e*(1+(ab-1)*.35),e*ab);pz('ojo');G.mueve(mx,my);G.escala(1,1/Math.max(.7,ab));pz('pupila')}G.saca()}
      const bo=p===6||p===9||p===11||p===3?'bocaO':p===7||p===8||p===12?'bocaR':'bocaS';G.mete();G.mueve(9.500,-4.500);G.escala(.8);pz(bo);G.saca()}
    G.saca();
    // mano libre
    {const sx=hx+3+st*11,sy=hy-ct*10,bx=o[16],by=-o[17];codo(sx,sy,bx,by,Math.max(15,Math.hypot(bx-sx,by-sy)*.52),-1);curvaEn(sx,sy,_kx,_ky,bx,by,7);ci('cPiel',BP,7,6.2,5.5);pz('mano',bx,by)}
    // bandeja y churros
    G.mete();G.mueve(X,Y);G.gira(R);let k=T.n,f=0;const pi=o[21];for(let n=5;k>0&&n>0;n--,f++){const c=Math.min(n,k);for(let i=0;i<c;i++){G.mete();const ult=k-c<=0&&i===c-1,e=.6*(ult?1+T.pop.p:1);G.mueve((i-(n-1)/2)*13.4+T.bx.p*-.22*(f+.6),-13-f*10.500*pi-T.by.p*.13*(f+1));G.gira(Math.sin(i*2.3+f)*.4+T.br.p*(f+1)*.8);G.escala(e,e*lerp(.6,1,pi));pz('churro');G.saca()}k-=c}pz('bandeja');pz('mano',-Math.cos(R)*4,5);G.saca();
    G.saca()}
}

/* ───────── Bombón: hocico en x=0, suelo en y=0 ───────── */
// 0 cabeceo · 1 altura · 2-3 estirón · 4 giro cabeza · 5-6 cabeza dx,dy · 7 boca · 8 cápsula · 9 ojos · 10-11 mirada · 12 ceño · 13 derrape · 14 lengua · 15 zancada
const BO_=Object.freeze({trota:0,acecha:1,embiste:2,frena:3,come:4,rabia:5,choque:6,lleva:7,goloso:8,muerde:9});
class Bombon{
  constructor(){this.t=0;this.ph=0;this.ra=new Cadena(6,9.5);this.ca=new Muelle(130,7);this.le=new Muelle(120,8);this.cu=new Muelle(140,9);this.cap=new Muelle(170,10);this.sq=new Muelle(240,13);this.parp=3;this.pisa=null;this.tR=0;this.v0=0;this.rasca=0;
    this.mz=new Mezcla(16,[
      b=>{const p=this.ph,s=Math.cos(2*p),f=Math.sin(p);esc_(b,f*.045,5+5*s,1+.03*s,1-.03*s,-.03+f*.07,0,-2*s,.1,.05,1,.8,-.2,0,0,1,1)},
      b=>{const v=Math.sin(this.t*30);esc_(b,.075,0,.95,1.03,.42+v*.012,-9,24,0,.3,.62,.9,-.35,1,0,0,.34)},
      b=>{const s=Math.cos(2*this.ph);esc_(b,.05,6+4*s,1.1,.93,.34,14,22,.55,-.05,.8,1,-.2,1,0,.5,1.5)},
      b=>{const v=Math.sin(this.t*38)*.01;esc_(b,-.13+v,0,.93,1.05,-.2,-10,-4,.75,1,1.35,.9,-.1,0,1,.6,0)},
      b=>{const v=Math.sin(this.t*15);esc_(b,.03,2+v*1.5,1.01,.99,.36+v*.05,2,30+v*4,.35+.35*v,.15,.1,.2,.8,0,0,0,.2)},
      b=>{const v=Math.sin(this.t*24);esc_(b,0,3,1,1,.04+v*.12,v*4,0,.2,.35,.9,.2+v*.6,.1,.8,0,0,.8)},
      b=>{const v=Math.sin(this.t*5);esc_(b,-.03,0,1,1,-.12+v*.07,-6,2,.4,.7,1.3,Math.cos(this.t*7)*.8,Math.sin(this.t*7)*.8,0,.4,1.1,0)},
      b=>{const p=this.ph,s=Math.cos(2*p),f=Math.sin(p);esc_(b,f*.04,6+5*s,1+.02*s,1-.02*s,-.16+f*.05,0,-4,.65,.1,.12,-.4,-.6,0,0,.9,1)},
      b=>{const v=Math.sin(this.t*2.6);esc_(b,0,v*1.2,1+v*.008,1-v*.008,-.1+v*.03,0,0,.22,.05,1.12,1,-.4,0,0,1.1,0)},
      b=>{const v=Math.sin(this.t*11);esc_(b,.02,1,1,1,.05+v*.06,6+v*3,4,.35+.4*v,.1,.1,.5,.2,0,0,.2,0)}]);
    this.pon()}
  pon(){for(const m of[this.ca,this.le,this.cu,this.cap,this.sq])m.pon();this.ra.pon(-212,-108);this.mz.corta(0);this.tR=0;this.v0=0;this.pasos=0}
  paso(dt,v,pose){this.t+=dt;this.tR=Math.max(0,this.tR-dt);const o=this.mz.a(pose,dt,pose===2?20:pose===1?11:14),am=o[15];
    const a0=this.ph;if(am>.02)this.ph+=dt*v/(178*Math.max(.55,am))*TAU;this.pasos=Math.floor(this.ph/Math.PI+.2)-Math.floor(a0/Math.PI+.2);
    const ac=clamp((v-this.v0)/Math.max(dt,.004),-3000,3000);this.v0=v;const h=Math.min(dt,.033),n=h>.012?2:1,q=h/n;for(let k=0;k<n;k++){this.ca.paso(clamp(-ac*.0002-o[0]*1.5+Math.sin(this.ph*2)*.16*am,-.9,.9),q);this.le.paso(Math.sin(this.ph*2+1)*.35*am-o[4]*.5,q);this.cu.paso(Math.sin(this.ph)*.1*am,q);this.cap.paso(o[8],q);this.sq.paso(0,q);this.ra.paso(-211,-112-o[1],-v*.55-20,Math.sin(this.t*9)*160+Math.sin(this.t*3.1)*60-60,260,5,q)}
    this.parp-=dt;if(this.parp<-.14)this.parp=2+hash(this.t*3)*3}
  dib(){const o=this.mz.o,T=this,sq=T.sq.p,sx=o[2]*(1+sq),sy=o[3]*(1-sq),pi=o[0],sp=Math.sin(pi),cp=Math.cos(pi),am=o[15],de=o[13],pat=T.rasca;
    const lg=(x,f,id,del)=>{const r=paso_(T.ph+f,33*Math.min(1.25,am),19*Math.min(1,am),.4,.2);let fx=_kx,fy=_ky,fr=r*.6*Math.min(1,am);
      const X=(x+130)*sx,hx=-130+X*cp,hy=-(54*sy+o[1])+X*sp;fx=hx+fx+de*(del?34:12)+4;fy=fy*(1-de);if(del===2&&pat>0){const u=(T.t*2.6)%1,k=pat;fx=lerp(fx,hx+26-46*u,k);fy=lerp(fy,u<.45?13*Math.sin(u/.45*Math.PI):0,k)}if(del&&de>.05)fr=lerp(fr,-.45,de);
      const by=-fy-9;codo(hx,hy,fx,by,Math.max(26,Math.hypot(fx-hx,by-hy)*.52),del?-1:1);curvaEn(hx,hy,_kx,_ky,fx,by,9);ci(id,BP,9,24,16);G.mete();G.mueve(fx+2,by+3);G.gira(fr);pz('pezu');G.saca()};
    lg(-190,.35+Math.PI,'cPata2',0);lg(-84,.35,'cPata2',2);
    ci('cRabo',T.ra.p,6,7.5,5.9);{const q=T.ra.p;G.mete();G.mueve(q[10],q[11]);G.gira(Math.atan2(q[11]-q[9],q[10]-q[8])-Math.PI/2);pz('mecha',0,8);G.saca()}
    G.mete();G.mueve(-130,-o[1]);G.gira(pi);G.escala(sx,sy);G.mueve(130,0);pz('cuerpo',-130,-60);G.saca();
    lg(-168,Math.PI,'cPata',0);lg(-104,0,'cPata',1);
    // cuello, cápsula rizada y cabeza
    G.mete();G.mueve(-130,-o[1]);G.gira(pi);G.escala(sx,sy);G.mueve(130,0);
    const dx=o[5],dy=o[6],hr=o[4]+T.cu.p,ab=T.cap.p;
    
    G.mete();G.mueve(-56+dx,-104+dy);G.gira(hr);pz('cuernoB');G.saca();
    for(let i=0;i<9;i++){const u=i/8,x=-60-Math.sin(u*2.6)*10+u*14+dx*.45,y=-146+u*92+dy*(.55-u*.35),j=(i%2?1:-1)*ab,ex=x-20-Math.sin(u*3.1)*8-ab*13+j*5,ey=y+4-10*(1-u)+(u-.5)*ab*26;BP[0]=x+6+ab*5;BP[1]=y;BP[2]=ex;BP[3]=ey;ci(i%2?'cCap':'cCap2',BP,2,ab>.4?17.5:14.5,ab>.4?17.5:14.5,0,.7)}
    G.mete();G.mueve(-52+dx*.3,-56+dy*.12);G.gira(T.ca.p);pz('cencerro');G.saca();
    G.mete();G.mueve(-56+dx,-104+dy);G.gira(hr);
      const bo=o[7];if(bo>.16){G.mete();G.mueve(48,20);G.escala(1,.35+bo);G.mueve(-48,-20);pz('morro');G.saca()}
      pz('testa');if(bo<=.16)pz('sonrisa');
      const le=o[14];if(le>.12){const a=T.le.p,L=(bo>.16?9:15)*le+4,x=50,y=bo>.16?30+bo*6:27;curvaEn(x,y,x+1,y+L*.5,x+2-Math.sin(a)*L*.9,y+L*Math.cos(a*.7),6);ci('cRoja',BP,6,8,10.4,0,.7)}
      if(G.fase===2&&!G.sombra){const e=T.parp<0&&o[9]>.3?.1:o[9];for(let i=0;i<2;i++){G.mete();G.mueve(i?39:20,-16);if(e<.22){curvaEn(-9,2,0,-10,9,2,7);ci('cNegra',BP,7,3.6,3.6,0,.7)}else{G.escala(i?.94:1,e*(i?.94:1));pz('ojoG');G.mueve(o[10]*3.4,o[11]*3.8);G.escala(1,1/Math.max(.65,e));pz('pupilaG')}G.saca();
        const c=o[12];if(c>.05||e>.3){const y=-16-11*Math.max(.4,e)-1;BP[0]=(i?39:20)-10;BP[1]=y+(i?c*7:-c*1)+2;BP[2]=(i?39:20);BP[3]=y-2+c*2.5;BP[4]=(i?39:20)+10;BP[5]=y+(i?-c*1:c*7)+2;ci('cPata',BP,3,6.4,6.4,0,.3)}}}
      pz('cuernoF');G.mete();G.mueve(20,-79);G.gira(1.1+T.le.p*.35);G.escala(.78);pz('churro');G.saca();G.saca();
    G.saca()}
}
