/* ───────────────────────── partida: cámara, avisos y bucle ───────────────────────── */
const cv=$('cv'),NIV=[0,2]; // niveles que trae esta muestra
let run=null,scr='carga',paused=false,ended=false,lock=false,slow=0,acc=0,last=0,again=false,auto=false,port={on:true,t:0,m:0,re:1},pistaT=0,peligro=0,lanz=0,frT=0;
const P0={x:0,y:0,gap:0,L:0,ph:0},P1={x:0,y:0,gap:0,L:0,ph:0},guarda=(p,r)=>{p.x=r.x;p.y=r.y;p.gap=r.gap;p.L=r.L;p.ph=r.ph};
/* ── calidad y tamaño ── */
const cali={d:1,n:0,s:0,ok:0,lista:new Float32Array(90)};
const dprM=()=>Math.min(devicePixelRatio||1,{baja:1,media:1.5,alta:2.5,auto:2.5}[save.op.cal])*(save.op.cal==='auto'?cali.d:1);
function mide(){
  const iw=innerWidth,ih=innerHeight;if(!iw||!ih)return false;const a=iw/ih;alto=a<1.05;const b=document.body;b.classList.toggle('alto',alto);b.classList.toggle('dedo',coarse);
  if(alto){W=900;H=W/a}else{H=600;W=H*a;if(W>1400){W=1400;H=W/a}else if(W<960){W=960;H=W/a}}
  const d=Math.max(.6,dprM());cv.width=Math.round(Math.min(iw*d,2300));cv.height=Math.round(cv.width/a);K=cv.width/W;G.W=W;G.H=H;G.K=K;G.cal=save.op.cal==='baja'||cali.d<.55?0:2;E=alto?1.42:1;
  HY=(parseFloat(getComputedStyle(b).getPropertyValue('--arriba'))||0)*W/iw;
  const port_=scr==='home'||scr==='carga'||scr==='aj';
  GYt=alto?(port_?Math.max(H*.3,Math.min(H*.53,H-172-322*W/iw)):H*.585):port_?H*.66:coarse?H-Math.max(128,Math.min(H*.27,96*H/ih)):H*.775;b.style.setProperty('--casa',(GYt+196)/W*iw+'px');return true}
function layout(){const w=W;if(!mide())return;GY=GYt;if(Math.abs(w-W)>1){tLej.pon(-W*.3+(cam.x*tLej.par));tMed.pon(-W*.6+cam.x*tMed.par)}rehaz()}
/* ── piezas: cada lugar se hornea una vez, por ratos, y solo en los menús ── */
const temas=[null,null],viejos=[];let turno=[];
const kH=()=>clamp(Math.round(K*10)/10,.7,2.3);
function rehaz(){for(let i=0;i<2;i++){const T=temas[i];if(T&&Math.abs(T.k-kH())/T.k>.13&&!turno.some(q=>q.i===i)){turno.push({i,T:null})}}}
const pide=i=>{if(!temas[i]&&!turno.some(q=>q.i===i))turno.unshift({i,T:null})};
function hornada(ms){const q=turno[0];if(!q){for(let i=0;i<2;i++)if(!snd.lista(i)){snd.prepara(i,ms);return false}return true}if(!q.T){const k=kH();G.amb.fijo=q.i?.9:1;q.T=madrid(k,!!q.i).coloca();q.T.k=k;return false}
  G.amb.fijo=q.i?.9:1;if(!temas[q.i]){if(q.T.hornea(ms,0))temas[q.i]=q.T;return false} // con esto ya hay portada
  if(q.T.hornea(ms)){turno.shift();const v=temas[q.i];temas[q.i]=q.T;if(G.T===v)G.T=q.T;if(v&&v!==q.T)v.libera()}return false}
const cuantoVa=s=>{const q=turno[0];return !q?1:!q.T?0:Math.min(1,(q.T.imp.i+q.T.sed.i)/(s?q.T.tot:q.T.imp.nb+q.T.sed.nb))};
function usa(i){if(!temas[i])return false;G.T=temas[i];return true}
G.vuelve=()=>{for(let i=0;i<2;i++)temas[i]=null;turno=[];const i=noche?1:0;if(!scr)pauseIt();espera(i,()=>{usa(i)},true)};
/* pantalla de espera: solo aparece si el lugar aún no está cosido */
let trasEspera=null;
const puesto=(i,s)=>temas[i]&&(!s||temas[i].listo&&snd.lista(i));
function espera(i,f,s){if(puesto(i,s)){f();return}pide(i);const j=turno.findIndex(q=>q.i===i);if(j>0)turno.unshift(turno.splice(j,1)[0]);trasEspera={i,f,s};$('carga').classList.add('on')}
/* ── avisos de la simulación → imagen y sonido ── */
const C_H=[[.71,.12,.17],[.98,.95,.85],[.66,.38,.06]],C_AZ=[[1,1,1],[1,.97,.88]],C_O=[[1,.8,.35],[1,.93,.7]],C_BO=[[.36,.2,.13],[.98,.95,.85]],C_TE=[[.12,.42,.37],[.66,.38,.06],[.98,.95,.85]];
const pan=x=>clamp((x-cam.x)/600,-.7,.7);
const polvo=(x,n,f=1)=>{const c=noche?[.55,.62,.66]:[.86,.78,.62];for(let i=0;i<n;i++)echa(POL,x+(Math.random()-.5)*26,4+Math.random()*8,-40-Math.random()*70*f,20+Math.random()*50,.35+Math.random()*.3,16+Math.random()*16*f,c);lluvia(HEB,n,x,4,120*f,90,noche?[[.62,.7,.72],[.8,.7,.5]]:[[.62,.5,.34],[.45,.33,.2],[.9,.84,.7]],2.2,.5)};
const IDO={l:'sifones',t:'organillo',w:'botijo',o:'manton',f:'macetaRota'};
function avisos(r){const cola=r.ev;for(let q=0;q<cola.length;q++){const e=cola[q],n=e[0],x=r.x,y=r.y;
  if(n==='jump'){polvo(x-6,3);chis.sq.v+=1.6;chis.by.v+=150;snd.salto()}
  else if(n==='jump2'){lluvia(HEB,9,x,y+20,190,-40,C_H,2.6,.6);chis.sq.v+=1.4;snd.salto(1);vibra(8)}
  else if(n==='down'){if(r.st==='run'){polvo(x,2);chis.tSu=.11;chis.sq.v-=2.6;chis.by.v+=190;snd.baja()}}
  else if(n==='slide'){polvo(x+14,4);snd.desliza()}
  else if(n==='c'){lluvia(AZU,5,e[1],e[2]+12,130,60,C_AZ,2.6,.5);hud.cs.v+=5;chis.pop.v+=5;snd.churro(pan(e[1]))}
  else if(n==='q'){lluvia(CHI,12,e[1],e[2]+14,260,60,C_O,3,.6);hud.q[r.cups-1].v+=13;dice(r.cups>2?'tTaza3':r.cups>1?'tTaza2':'tTaza1',x+20,y+190,1.3);snd.taza();vibra(18)}
  else if(n==='smash'){const o=e[2],id=IDO[o.k]||'botijo',k=o.k==='w'?3:1;for(let i=0;i<k;i++)vuela(id,e[1]+(i-(k-1)/2)*30,o.k==='o'?30:8,120+Math.random()*160,330+Math.random()*160);lluvia(HEB,12,e[1],o.k==='o'?90:34,300,170,C_TE,3,.8);snd.rompe(0,pan(e[1]))}
  else if(n==='hit'||n==='horn'){const big=n==='horn';tira(e[1],x,y+110);temb(big?.75:.5);slow=big?.14:.1;dice(big?'tEmb':'tAy',x+(big?30:70),y+185);lluvia(HEB,14,x,y+50,320,120,C_H,3,.7);chis.br.v+=big?9:6;snd.golpe(big);vibra(big?[40,30,60]:45);if(big){bomb.sq.v+=4}}
  else if(n==='shield'){temb(.4);lluvia(HEB,14,x,y+50,320,120,C_TE,3);snd.rompe(1)}
  else if(n==='fall')snd.cae();else if(n==='splash'){lluvia(HEB,16,e[1],6,330,330,noche?[[.95,.7,.35],[.8,.86,.88]]:[[.98,.95,.88],[.8,.7,.5]],3,.8);snd.chof();vibra(40)}
  else if(n==='land'){temb(.2);lluvia(HEB,10,e[1],10,230,130,[[.66,.32,.17],[.17,.35,.16],[.71,.12,.17]],3);snd.rompe(1,pan(e[1]))}
  else if(n==='throw'){lanz=.001;chis.tLan=.42;chis.br.v-=5;for(let i=0;i<5;i++)vuela('churro',x-14-i*5,y+120+i*5,-120-i*52,240+i*46);snd.lanza()}
  else if(n==='nope'){dice('tFaltan',x,y+176,.9);chis.br.v+=3;snd.no()}
  else if(n==='stop')dice('tMer',x-r.gap,214);
  else if(n==='warn'){snd.aviso();vibra([20,60,20,60,20])}
  else if(n==='dash'){temb(.35);snd.muge();polvo(x-r.gap-150,7,1.6);polvo(x-r.gap-60,5,1.4)}
  else if(n==='ole'){dice('tOle',x-165,y+215,1.4);lluvia(CON,46,x,y+130,460,330,CONF,5,2.2);chis.tOle=1;bomb.tR=.9;snd.ole();vibra([12,40,12])}
  else if(n==='hint')pista(e[1]);
  else if(n==='caught'){temb(.8);slow=.18;tira(Math.min(10,r.ammo+4),x,130);lluvia(HEB,20,x,90,420,300,C_BO,3.4,1);snd.pierde();vibra([60,40,90]);pista('')}
  else if(n==='bonk'){temb(.7);bomb.sq.v+=11;bomb.cap.v+=16;lluvia(CHI,14,r.end-20,110,320,90,C_O,3.4,.7);lluvia(HEB,12,r.end-24,90,280,140,C_BO,3);snd.porton();vibra(60)}
  else if(n==='win'){lluvia(CON,60,x+70,240,540,320,CONF,5.4,2.6);snd.gana();pista('')}
 }cola.length=0}
const tira=(n,x,y)=>{for(let i=0;i<Math.min(n,8);i++)vuela('churro',x-10+i*4,y,-190+i*64+Math.random()*50,300+Math.random()*200)};
let pis='';const pista=s=>{pistaT=s?4.4:0;if(s!==pis){pis=s;const p=$('pista');if(s)p.textContent=s;p.classList.toggle('on',!!s)}};
/* ── poses ── */
let nar0=0,vb=0;
function animar(dt,r){const vx=r.pit?60:r.v,vy=r.gr?0:r.vy;chis.paso(dt,r,r.st==='win'||r.st==='lose'?r.v:vx,r.pit?-330:vy);
  const nar=r.x-r.gap+r.L;if(dt>0){const v=clamp((nar-nar0)/dt,-60,1100);vb+=(v-vb)*Math.min(1,dt*18)}nar0=nar;let p=0,c=r.ch;
  if(r.st==='win')p=r.bonk?6:2;else if(r.st==='lose')p=7;else if(c)p=c.t<.95?1:c.t<1.57?2:3;else if(bomb.tR>0)p=5;else if(r.eat>0)p=4;else if(r.gap<130)p=0;
  bomb.paso(dt,Math.max(0,p===7?Math.max(vb,150):vb),p);const o=bomb.mz.o;
  if(p===0&&r.gap<140)o[14]=1.35;if(bomb.pasos>0&&r.st==='run'){const q=clamp(1-(r.gap-r.L)/230,0,1);if(vb>150){temb(.07+q*.13);snd.cencerro(clamp(-r.gap/600,-.6,0),.018+q*.05);if(q>.25)polvo(nar-120,1,1.1)}}
  if(p===3&&vb<160&&Math.random()<dt*40)polvo(nar-20,1,1.5);
  if(p===1&&Math.random()<dt*9){for(const s of[-1,1])echa(VAP,nar+4,95-(o[6]||0),30+Math.random()*70,60+s*30,.5,2.6,noche?[.85,.88,.86]:[1,1,1],3)}
  const f=Math.floor(r.ph/Math.PI);if(f!==chis.pas){chis.pas=f;if(r.gr&&!r.sl&&r.st==='run'){echa(POL,r.x-12,4,-60,24,.28,10,noche?[.5,.57,.6]:[.88,.8,.65]);snd.paso(0)}}}
/* ── cámara ── */
function camara(dt,r,x){const e=1-Math.exp(-dt*3.2),g=clamp((r.gap-r.L*.35)/230,0,1);
  // adelanta la mirada cuando Bombón está cerca y deja sitio cuando se queda atrás
  let p=alto?lerp(300,372,g):lerp(W*.33,Math.min(W*.44,470),g),z=1+(1-g)*(alto?.02:.045);if(r.st==='win'){p=W*(alto?.6:.62);z=1.04}else if(r.st==='lose'){p=W*.5;z=1.07}
  if(calmMotion)z=1;cam.px+=(p-cam.px)*(cam.nueva?1:e*.8);cam.z+=(z-cam.z)*(cam.nueva?1:e);const yt=alto?0:Math.max(0,r.y-(GY-250))*.8;cam.y+=(yt-cam.y)*Math.min(1,dt*9);cam.nueva=false;cam.x=x;cam.t+=dt;cam.tr=Math.max(0,cam.tr-dt*1.5);
  const s=cam.tr*cam.tr*(save.op.calm?.4:1),t=cam.t*17;cam.sx=suave(t)*15*s;cam.sy=suave(t+90)*11*s;cam.sr=suave(t+190)*.018*s;
  // color: calienta con la embestida y se cierra cuando Bombón está encima
  const pe=r.st==='run'?clamp(1-(r.gap-r.L-60)/120,0,1):0;peligro+=(pe-peligro)*Math.min(1,dt*5);const A=G.amb,ch=r.ch?1:0;A.vin+=((noche?.62:.24)+peligro*.5+ch*.18-A.vin)*Math.min(1,dt*5);cam.cal+=(ch-cam.cal)*Math.min(1,dt*6);const w=cam.cal*.06;A.gan[0]=1+w;A.gan[1]=1-w*.35;A.gan[2]=1-w*1.500;
  snd.tension(r.st==='run'?r.ch?1:clamp((205-r.gap)/130,0,.6):0)}
/* ── un fotograma ── */
const mundo=()=>{G.mueve(cam.px+cam.sx,GY+cam.sy+cam.y);G.gira(cam.sr);G.escala(cam.z);G.mueve(-cam.px,-GY)};
const mundoL=k=>{G.mueve(W/2+cam.sx*k,GY+cam.sy*k+cam.y*k);G.escala(1+(cam.z-1)*k);G.mueve(-W/2,-GY)};
function luces(r,cx,ox,t){if(!noche)return;const D=330,o=cx*.7,e=alto?1.3:1;
  if(r){const c=cam.px-40;for(let i=Math.floor((o+c)/D)-1,n=0;n<4&&G.nl<3;n++){const x=(i+n)*D-o;if(x>-260&&x<W+200&&Math.abs(x-c)<560)G.luz(x,GY-216*e,390,1.05,1,.66,.32)}}
  for(const h of hoyos)if(G.nl<4)G.luz(h.x-cx+ox,GY+70,230,.9,1,.6,.24)}
function pinta(dt){const r=run,t=cam.t;G.empieza();const cx=cam.x,ox=cam.px;
  G.mete();mundoL(.45);fondo(t,cx);G.saca();
  G.mete();mundo();suelo(r,cx,ox);luces(r,cx,ox,t);G.saca();hudFondo(r);
  G.usa&&G.gl&&(G.vacia(),G.usa(G.P));
  G.borda(()=>{G.mete();mundo();cenefa(cx,ox);objetos(r,cx,ox,t);
    const lleva=r.st==='lose'&&r.ride,nb=r.x-r.gap+r.L-cx+ox;
    G.mete();G.mueve(nb,GY);bomb.dib();G.saca();
    const inv=r.inv>0&&r.st==='run'?calmMotion?.2:.16-.16*Math.cos(r.inv*17):0;G.mete();G.mueve(r.x-cx+ox,GY-r.y+(lleva?-bomb.mz.o[1]*.7:0));if(G.fase===2&&inv)G.modo(0,0,inv);chis.dib();G.modo();G.saca();
    if(r.ch&&r.ch.t<1.5&&r.st==='run'){const u=clamp(r.ch.t*5,0,1);G.mete();G.mueve(r.x-cx+ox+4,GY-r.y-196+Math.sin(t*10)*4);G.escala(u*1.3);pz('fichaA');G.saca()}
    rotulos(cx,ox);G.saca();hudSeda(r)});
  G.mete();mundo();particulas(cx,ox);G.saca();G.vacia()}
/* ── portada: Bombón se come la última letra del título y Chispa vigila desde arriba ── */
function pintaPortada(dt){port.t+=dt;const t=port.t;cam.t+=dt;cam.x=300+ (calmMotion?0:t*7);cam.px=W*.4;cam.z=1;cam.tr=0;cam.y=cam.sx=cam.sy=cam.sr=0;const A=G.amb;A.vin=noche?.62:.24;A.gan[0]=A.gan[1]=A.gan[2]=1;
  const T=G.T,an=T.wt+T.wa,s=Math.min(alto?1.12:1.02,(W-46)/(an+212)),x0=(W-(an+212)*s)/2+4,ciclo=9,u=t%ciclo,fa=calmMotion?1:u<1.6?0:u<3.4?1:u<5.2?2:3,mu=!calmMotion&&(u>1.2&&u<5.6),by=GY-8;
  if(fa!==port.m){port.m=fa;if(fa>0){lluvia(HEB,14,cam.x-cam.px+x0+an*s-8,90*s,240,140,[c3(T.P.txt)],3.4,.8);bomb.sq.v+=1.6}else port.re=0}port.re=Math.min(1,port.re+dt*1.4);
  bomb.rasca=0;bomb.paso(dt,0,fa===3?8:mu?9:8);chis.dir=1;const r=PR;r.ph+=dt*2;r.ammo=6;chis.mz.w[10]||chis.mz.corta(10);chis.paso(dt,r,60,0,10);
  G.empieza();fondo(t,cam.x);suelo(null,cam.x,cam.px);if(noche){G.luz(x0+an*s*.25,GY-260,460,.9,1,.66,.32);G.luz(x0+an*s,GY-250,460,.95,1,.66,.32)}hoyos.length=0;G.vacia();if(G.gl)G.usa(G.P);
  G.borda(()=>{cenefa(cam.x,cam.px);G.mete();G.mueve(x0,by);G.escala(s);pz('titulo',T.wt/2,-34);if(fa<3){const e=ease(port.re);G.mete();G.mueve(T.wt+T.wa/2,-34);G.escala(e,e);pz('a'+fa);G.saca()}G.saca();
    G.mete();G.mueve(x0+(an+(fa===3?-10:fa*-26)*0+4)*s,GY);G.escala(-s,s);bomb.dib();G.saca();
    G.mete();G.mueve(x0+T.wt*.215*s,by-(34+T.alC)*s);G.escala(s*.95);chis.dib();G.saca()});
  particulas(cam.x,cam.px);G.vacia()}
const PR={ph:0,ammo:6,gr:true,sl:0,stun:0,st:'run',spin:0,pit:null};
/* ── bucle ── */
let quieto=false;
function frame(now){requestAnimationFrame(frame);const br=(now-last)/1000||0;last=now;mando();if(!quieto)avanza(br)}
function avanza(br,mudo){const dt=Math.min(.05,br);
  if(G.perdido)return;
  const men=!!scr||trasEspera;if(men){if(trasEspera&&temas[trasEspera.i]&&temas[trasEspera.i].listo&&!puesto(trasEspera.i,trasEspera.s))snd.prepara(trasEspera.i,28);else hornada(trasEspera?28:4)}
  if(trasEspera){const q=trasEspera;$('va').style.setProperty('--va',temas[q.i]&&temas[q.i].listo?1:cuantoVa(q.s));if(puesto(q.i,q.s)){trasEspera=null;$('carga').classList.remove('on');q.f()}else return}
  if(!G.T)return;GY+=(GYt-GY)*(calmMotion?1:1-Math.exp(-dt*5));
  if(port.on){if(document.hidden)return;fxPaso(dt);hud.ap=0;pintaPortada(dt);regula(br);return}
  const r=run;if(!r)return;if(pistaT>0&&!paused){pistaT-=dt;if(pistaT<=0)pista('')}
  if(paused)return;
  let k=1;if(slow>0){slow-=dt;k=.15}if(ended){k=r.st==='win'?0:k}
  acc+=dt*k;while(acc>=DT){acc-=DT;if(r.st==='lose'&&r.wt>.6&&inp.jp&&!scr)again=true;guarda(P0,r);r.step(auto?bot(r):inp);inp.jp=inp.thr=false}
  avisos(r);if(again){again=false;begin(r.n);return}
  if(!ended&&(r.st==='win'&&r.wt>2.3||r.st==='lose'&&r.wt>1.9))finish();
  guarda(P1,r);const a=clamp(acc/DT,0,1);r.x=lerp(P0.x,P1.x,a);r.y=lerp(P0.y,P1.y,a);r.gap=lerp(P0.gap,P1.gap,a);r.L=lerp(P0.L,P1.L,a);r.ph=lerp(P0.ph,P1.ph,a);
  const da=dt*k;animar(da,r);camara(dt,r,r.x);fxPaso(dt*(k<1?.3:1));for(const q of restos)if(q.t<9){q.t+=da;q.vy-=1250*da;q.x+=q.vx*da;q.y+=q.vy*da;q.a+=q.va*da}for(const q of rot_)if(q.t<9)q.t+=dt;
  hud.ap=Math.min(1,hud.ap+dt*2.2);hud.cs.paso(0,Math.min(dt,.02));for(const q of hud.q)q.paso(0,Math.min(dt,.02));
  if(!mudo)pinta(dt);r.x=P1.x;r.y=P1.y;r.gap=P1.gap;r.L=P1.L;r.ph=P1.ph;regula(br)}
/* resolución dinámica: si el móvil no llega, baja puntos antes que fluidez */
function regula(dt){if(save.op.cal!=='auto'||dt<=0||dt>.25)return;cali.lista[cali.n++]=dt;if(cali.n<90)return;cali.n=0;const l=cali.lista.slice().sort(),m=l[60];if(m>.0205&&cali.d>.36){cali.d*=.84;const g=GY;mide();GY=g}}
