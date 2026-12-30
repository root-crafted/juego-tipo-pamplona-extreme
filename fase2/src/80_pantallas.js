/* ───────────────────────── pantallas ───────────────────────── */
snd.mus=save.op.mus;snd.sfx=save.op.sfx;
const ESTR=(on,i=0)=>`<svg viewBox="0 0 40 40" aria-hidden="true" style="--i:${i}" class="${on?'si':'no'}"><path d="M20 4l5 10.500 11.500 1.500-8.500 8 2.200 11.500L20 30 9.800 35.500 12 24 3.500 16 15 14.500z"/></svg>`;
function show(id){scr=id;for(const s of document.querySelectorAll('.scr'))s.classList.toggle('on',s.id===id);const b=document.body;b.classList.toggle('menu',id==='home'||id==='aj');b.classList.toggle('juega',!id);clearIn();
  const g=GY;mide();GY=g;const f={home:'n0',pause:'pGo',end:'eGo',aj:'aBack'}[id];if(f&&!coarse)$(f).focus({preventScroll:true});else if(document.activeElement)document.activeElement.blur()}
/* la postal se voltea: por delante se juega, por detrás está el resultado */
let girando=false;
function voltea(f){if(calmMotion){const m=$('postal');m.classList.add('funde');setTimeout(()=>{f();m.classList.remove('funde')},160);return}
  if(girando){f();return}girando=true;const m=$('postal');m.classList.add('sale');setTimeout(()=>{f();m.classList.remove('sale');m.classList.add('entra');setTimeout(()=>{m.classList.remove('entra');girando=false},235)},215)}
function limpia(){fx.n=0;for(const q of restos)q.t=9;for(const q of rot_)q.t=9;slow=0;acc=0;ended=false;paused=false;again=false;cam.tr=0;cam.nueva=true;pista('');hud.ap=0;peligro=0;vb=300}
function begin(n){bank();snd.init();const i=(n&3)===2?1:0;espera(i,()=>{usa(i);port.on=false;run=new Run(n,{calm:save.op.calm});decora(i);limpia();guarda(P0,run);chis.pon();chis.dir=1;bomb.pon();nar0=run.x-run.gap;show('');GY=GYt;snd.play(i)},true)}
function title(){bank();const i=noche?1:0;espera(G.T?i:0,()=>{usa(G.T?i:0);port.on=true;port.t=0;port.m=0;port.re=1;run=null;limpia();chis.pon();bomb.pon();decora(noche?1:0);snd.stop();sellos();show('home')})}
function sellos(){for(const n of NIV){const v=save.st[n]||0;$('s'+n).innerHTML=[1,2,4].map((k,i)=>ESTR(v&k,i)).join('');$('n'+n).setAttribute('aria-label',`Nivel ${n+1}: ${PL[0].lv[n]}, ${bits(v)} de 3 estrellas`)}}
/* apunta el resultado en cuanto se decide, aunque salgas antes de ver el panel */
function bank(){const r=run;if(!r||r.banked||r.st!=='win'||auto)return;r.banked=true;const b=1|(r.cups===3?2:0)|(r.hits===0?4:0);save.st[r.n]=(save.st[r.n]||0)|b;save.best[r.n]=Math.max(save.best[r.n]||0,r.got);store()}
const CARTA={gana:['Mamá: he llegado. El toro también, pero le ha abierto una persiana.','Mamá: los churros, bien. El toro, regular. Yo, sudando.','Mamá: dice el toro que qué buena mano tienes.'],pleno:['Mamá: ni un tropiezo. Enséñale esta postal a la vecina.','Mamá: tres tazas, cero golpes. Guárdame una silla.'],pierde:['Mamá: me sigue un toro. Bueno, me seguía. Ahora me lleva.','Mamá: no me esperes a merendar. Ya hemos empezado.','Mamá: el toro es muy cariñoso. Pesa bastante.','Mamá: hoy no llego. Van a llegar los churros antes que yo.']};
const TRUCO=['Con 5 churros en la bandeja puedes parar a Bombón.','Mantén el salto para llegar más alto y más lejos.','Pulsa abajo en el aire para caer antes.','Salta por encima de la embestida: vale un olé y 5 churros.','¿Se te atraganta? En Ajustes tienes el modo tranquilo.'];
function finish(){ended=true;bank();const r=run,win=r.st==='win',b=win?1|(r.cups===3?2:0)|(r.hits===0?4:0):0,q=Math.floor(r.x);
  const L=win?b===7?CARTA.pleno:CARTA.gana:CARTA.pierde;$('eT').textContent=win?b===7?'¡Perfecto!':'¡A salvo!':'¡Te pilló!';$('eC').textContent=L[q%L.length];$('eP').textContent=win?'':TRUCO[(r.n+q)%TRUCO.length];
  $('mt').textContent=`${r.n+1} — MADRID`;$('mr').textContent=win?'LLEGÓ':'DEVUELTA';$('mp').textContent=win?r.t.toFixed(1).replace('.',',')+' s':Math.floor(clamp(r.x/r.end,0,1)*100)+' %';
  $('eS').innerHTML=win?[[1,'Llegar'],[2,r.cups+' de 3 tazas'],[4,r.hits?r.hits+(r.hits>1?' tropiezos':' tropiezo'):'Sin tropiezos']].map(([k,l],i)=>`<li>${ESTR(b&k,i)}<span>${l}</span></li>`).join(''):'';
  $('eD').innerHTML=`<li><b id="eN">0</b> churros</li>${r.n||r.oles?`<li><b>${r.oles}</b> ${r.oles===1?'olé':'olés'}</li>`:''}`;$('eGo').querySelector('span').textContent=win?r.n===0?'Siguiente':'Portada':'Otra vez';$('eGo').dataset.a=win?r.n===0?'sig':'por':'re';$('eRe').hidden=!win;$('eMap').hidden=win&&r.n!==0;
  {const a=$(r.n===2?'i2':'i0'),q=$('iSel');q.width=a.width;q.height=a.height;q.getContext('2d').drawImage(a,0,0)}
  voltea(()=>{show('end');lock=true;$('end').classList.toggle('mal',!win);setTimeout(()=>lock=false,420);
    let i=0;const f=()=>{if(scr!=='end')return;i=Math.min(r.got,i+Math.max(1,r.got/26));$('eN').textContent=Math.floor(i);if(i<r.got)setTimeout(f,28)};calmMotion?$('eN').textContent=r.got:setTimeout(f,300);if(win)[1,2,4].forEach((k,i)=>{if(b&k)setTimeout(()=>{if(scr==='end')snd.estrella(i)},480+i*260)})})}
let vuelveA='home';
function pauseIt(){if(port.on||paused||!run||run.st!=='run'||scr||auto)return;paused=true;snd.hold();show('pause')}
function resume(){paused=false;show('');acc=0;snd.init();snd.play(noche?1:0)}
/* ── ajustes ── */
const NOMT={Space:'Espacio',ArrowUp:'↑',ArrowDown:'↓',ArrowRight:'→',ArrowLeft:'←',Enter:'Intro'},nomT=c=>NOMT[c]||c.replace(/^Key|^Digit/,'');let captura='';
const teclas=a=>{const m=Object.assign({},KM0,save.tec);return Object.keys(m).filter(c=>m[c]===a).map(nomT)};
function ajustes(){vuelveA=scr;for(const[i,k]of[['oMus','mus'],['oSfx','sfx'],['oVib','vib'],['oCalm','calm']])$(i).checked=save.op[k];$('oCal').value=save.op.cal;pintaTec();show('aj')}
const pintaTec=()=>{for(const a of'jst')$('k_'+a).textContent=captura===a?'Pulsa una tecla':teclas(a).slice(0,3).join(' · ')};
const guardaOp=()=>{snd.mus=save.op.mus;snd.sfx=save.op.sfx;snd.set();store();icoM()};
let prevS=[true,true];function mute(){const o=save.op;if(o.mus||o.sfx){prevS=[o.mus,o.sfx];o.mus=o.sfx=false}else[o.mus,o.sfx]=prevS;guardaOp()}
const icoM=()=>{const on=save.op.mus||save.op.sfx;$('bMute').innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l6-5v16l-6-5H3z"/><path d="${on?'M16 8q3 4 0 8M19 5q5 7 0 14':'M16 9l6 6M22 9l-6 6'}" class="l"/></svg>`;$('bMute').setAttribute('aria-label',on?'Quitar el sonido':'Poner el sonido')};
/* ── dibujos cosidos de los sellos ── */
function icono(id,f,b=60){const c=$(id);if(!c)return;const k=2.4,w=Math.round(b*k),A=nuevoLienzo(w,w),T=nuevoLienzo(w,w);T.fillStyle='rgb(128,128,0)';T.fillRect(0,0,w,w);for(const q of[A,T]){q.lineCap=q.lineJoin='round';q.setTransform(k,0,0,k,w/2,w/2)}f(new Hilo(A,T,k,3));const im=A.getImageData(0,0,w,w),t=T.getImageData(0,0,w,w).data,d=im.data;for(let i=0;i<d.length;i+=4){const q=.7+.42*t[i+2]/255+(t[i]-128)/900;d[i]*=q;d[i+1]*=q;d[i+2]*=q}c.width=c.height=w;c.getContext('2d').putImageData(im,0,0)}
function iconos(){const P=PAL[0],fle=(h,c)=>{h.sat([[0,20],[0,-4]],12,12,c);h.seda('M-17-2L0-23L17-2Z',[-17,-23,34,22],c,Math.PI/2,{len:9})};
  icono('iJump',h=>fle(h,P.car));icono('iSlide',h=>h.en(0,0,Math.PI,h=>fle(h,P.indigo)));
  const lz=curva([[9,14],[-20,4],[-13,-14],[0,-14]],18).concat(curva([[0,-14],[13,-14],[20,4],[-9,14]],18).slice(1));
  icono('iThrow',h=>{h.en(6,0,.5,h=>h.sat(lz,8,8,P.gold,{sl:.62,sp:1.3,w:1.7}));for(const y of[-12,-1,10])h.sat([[-26,y],[-15,y]],3,3,P.car)});
  icono('i0',h=>{for(let i=0;i<12;i++){const a=i/12*TAU;h.sat([[Math.cos(a)*17,Math.sin(a)*17],[Math.cos(a)*26,Math.sin(a)*26]],4,2,P.gold)}h.seda(circ(0,0,14),[-14,-14,28,28],'#e0a33c',(x,y)=>Math.atan2(y,x)+1.57,{len:8})});
  icono('i2',h=>{h.seda('M8-24A24 24 0 1 0 22 12A19 19 0 1 1 8-24Z',[-26,-26,52,52],'#8a9aa8',(x,y)=>Math.atan2(y,x)+1.57,{len:8});h.en(11,1,.1,h=>{h.seda(circ(0,0,9,10),[-9,-10,18,20],'#e08a3c',1.57,{len:7});h.sat([[-3,-11],[3,-11]],3,3,P.bom2);h.sat([[-3,11],[3,11]],3,3,P.bom2)})})}
/* ── entradas ── */
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(captura){e.preventDefault();if(e.code!=='Escape'&&e.code!=='KeyP'&&/^[A-Za-z0-9]{1,20}$/.test(e.code)){for(const c in save.tec)if(save.tec[c]===captura)delete save.tec[c];save.tec[e.code]=captura;store()}captura='';pintaTec();return}
  if(scr||trasEspera){if((e.repeat||lock)&&(e.code==='Space'||e.code==='Enter'))e.preventDefault();if(lock||trasEspera)return;
    if(e.code==='Escape'){if(scr==='pause')resume();else if(scr==='aj')$('aBack').click();else if(scr==='end')voltea(title)}else if(e.code==='KeyP'&&scr==='pause')resume();else if(e.code==='KeyR'&&(scr==='end'||scr==='pause'))begin(run.n);
    else if(/^Arrow/.test(e.code)&&e.target.type!=='range'&&e.target.tagName!=='SELECT'){const f=[...document.querySelectorAll('.scr.on button:not([hidden]),.scr.on input,.scr.on select')].filter(n=>n.offsetParent),i=f.indexOf(document.activeElement);if(f.length){e.preventDefault();f[(i+(e.code==='ArrowLeft'||e.code==='ArrowUp'?-1:1)+f.length)%f.length].focus()}}return}
  if(e.code==='KeyP'||e.code==='Escape'){e.preventDefault();pauseIt();return}
  const k=tecla(e.code);if(!k){if(e.code==='KeyR')begin(run.n);else if(e.code==='KeyM')mute();return}e.preventDefault();if(!e.repeat)press(k,e.code)});
addEventListener('keyup',e=>{const k=tecla(e.code);if(k)rel(k,e.code)});
for(const[id,k]of[['bJump','j'],['bSlide','s'],['bThrow','t']]){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();if(scr||e.button)return;try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.add('on');press(k,'p'+e.pointerId)});for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,e=>{b.classList.remove('on');rel(k,'p'+e.pointerId)});b.addEventListener('contextmenu',e=>e.preventDefault());b.tabIndex=-1}
const tp=new Map;
cv.addEventListener('pointerdown',e=>{if(scr||e.button)return;e.preventDefault();window.focus();try{cv.setPointerCapture(e.pointerId)}catch(_){}tp.set(e.pointerId,{x:e.clientX,y:e.clientY});press('j','c'+e.pointerId)});
cv.addEventListener('pointermove',e=>{const p=tp.get(e.pointerId);if(!p||p.d)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(dy>14&&dy>Math.abs(dx)){p.d='s';rel('j','c'+e.pointerId);press('s','c'+e.pointerId)}else if(dx>40&&dx>Math.abs(dy)){p.d='t';press('t')}});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{tp.delete(e.pointerId);rel('j','c'+e.pointerId);rel('s','c'+e.pointerId)});
cv.addEventListener('contextmenu',e=>e.preventDefault());
const clic=(id,f)=>$(id).addEventListener('click',()=>{if(lock)return;snd.init();snd.toca();f()});
clic('n0',()=>voltea(()=>begin(0)));clic('n2',()=>voltea(()=>begin(2)));clic('hAj',ajustes);clic('pGo',resume);clic('pRe',()=>begin(run.n));clic('pAj',ajustes);clic('pMap',()=>voltea(title));
clic('eGo',()=>{const a=$('eGo').dataset.a;voltea(()=>a==='sig'?begin(2):a==='por'?title():begin(run.n))});clic('eRe',()=>voltea(()=>begin(run.n)));clic('eMap',()=>voltea(title));
clic('aBack',()=>{captura='';if(vuelveA==='pause'){show('pause')}else show('home')});
$('bMute').onclick=()=>{snd.init();mute();$('bMute').blur()};$('bPause').onclick=()=>{$('bPause').blur();pauseIt()};
for(const[i,k]of[['oMus','mus'],['oSfx','sfx'],['oVib','vib'],['oCalm','calm']])$(i).onchange=e=>{save.op[k]=e.target.checked;guardaOp();if(k==='vib'&&e.target.checked)vibra(30)};
$('oCal').onchange=e=>{save.op.cal=e.target.value;cali.d=1;cali.n=0;store();layout()};for(const a of'jst')$('t_'+a).onclick=()=>{captura=a;pintaTec()};$('tRe').onclick=()=>{save.tec={};store();pintaTec()};
addEventListener('pagehide',bank);addEventListener('blur',()=>{clearIn();pauseIt()});document.addEventListener('visibilitychange',()=>{if(document.hidden){clearIn();pauseIt();if(snd.ac&&snd.ac.state==='running')snd.ac.suspend().catch(()=>{})}else if(snd.ac)snd.ac.resume().catch(()=>{})});
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const p=paused;layout();if(p&&run&&G.T){hud.ap=1;pinta(0)}},90)});
/* ── arranque ── */
G.ini(cv);icoM();document.body.classList.toggle('sinteclas',coarse&&!matchMedia('(any-pointer:fine)').matches);$('hTxt').innerHTML=coarse?'Toca para saltar, desliza abajo para agacharte y lanza churros para parar al toro.':'<kbd>Espacio</kbd> saltar · <kbd>↓</kbd> agacharse · <kbd>→</kbd> lanzar churros · <kbd>P</kbd> pausa · también con mando';mide();GY=GYt;
const boot=d=>{if(d&&d.save)save=migra(d.save);const ya=()=>{iconos();espera(0,()=>{title();pide(1)});requestAnimationFrame(frame)};
  Promise.race([Promise.all([document.fonts.load('italic 40px Molle','Carrerilla'),document.fonts.load('600 20px Jost','Hola')]),new Promise(f=>setTimeout(f,1500))]).then(ya,ya)};
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>({save}));if(hot&&hot.ready)hot.ready(boot);else boot(hot&&hot.data);
/* para probar: juega un nivel entero con el piloto automático, sin dibujar */
window.juego={sim(n,o={}){const r=new Run(n,o);let i=0;while(r.st==='run'&&i++<120*(o.max||200)){r.step(bot(r));r.ev.length=0}return{n,st:r.st,t:+r.t.toFixed(1),pc:Math.round(r.x/r.end*100),hits:r.hits,cups:r.cups,got:r.got,tot:r.tot,oles:r.oles,x:Math.round(r.x)}},get run(){return run},begin,level,Run,bot,title,snd,get save(){return save},
  auto(v=true){auto=v},quieto(v=true){quieto=v},avanza,rng(){fx.n=0},salta(s){const r=run;for(let i=0;i<s*120&&r.st==='run';i++){r.step(bot(r));r.ev.length=0}guarda(P0,r);cam.nueva=true;nar0=r.x-r.gap+r.L},get motor(){return{llamadas:G.llam,trozos:G.trz,webgl:!!G.gl,puntos:cali.d,ancho:cv.width,alto:cv.height,listos:temas.map(t=>!!t),scr}}};
