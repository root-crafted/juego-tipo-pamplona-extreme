/* ───────────────────────── partida guardada ─────────────────────────
   Esquema 2. Lee partidas del juego anterior (esquema 1, sin número de versión) y nunca las modifica. */
const VER=2,obj_=(v)=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
const NUEVA=()=>({v:VER,st:{},best:{},far:0,op:{calm:false,mus:true,sfx:true,vib:true,all:false,cal:'auto'},tec:{}});
function migra(d){ // cualquier cosa → esquema actual, sin perder progreso y sin fiarse de los datos
  const s=NUEVA();d=obj_(d);const o=d.v>=2?obj_(d.op):d;
  for(const [k,v] of Object.entries(obj_(d.st)))if(+k>=0&&+k<N&&Number.isInteger(+k))s.st[+k]=(v|0)&7;
  for(const [k,v] of Object.entries(obj_(d.best)))if(+k>=0&&+k<N&&Number.isInteger(+k))s.best[+k]=Math.max(0,v|0);
  s.far=Math.max(0,Math.floor(+d.far)||0);
  for(const k of ['calm','mus','sfx','vib','all'])if(typeof o[k]==='boolean')s.op[k]=o[k];
  if(['auto','baja','media','alta'].includes(o.cal))s.op.cal=o.cal;
  for(const [k,v] of Object.entries(obj_(d.tec)))if('jst'.includes(v)&&/^[A-Za-z0-9]{1,20}$/.test(k))s.tec[k]=v;
  return s}
const lee=k=>{try{const t=localStorage.getItem(k);return t?JSON.parse(t):null}catch(e){return null}};
let save=migra(lee(CLAVE)||lee(CLAVE_VIEJA));
const store=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(save))}catch(e){}};
const done=n=>(save.st[n]||0)&1,bits=v=>(v&1)+(v>>1&1)+(v>>2&1);

/* ───────────────────────── controles ───────────────────────── */
const inp={j:false,jp:false,s:false,thr:false},held={j:new Set,s:new Set};
const clearIn=()=>{held.j.clear();held.s.clear();inp.j=inp.s=inp.jp=inp.thr=false;for(const b of document.querySelectorAll('#deck button'))b.classList.remove('on')};
const press=(k,id)=>{if(k==='t'){inp.thr=true;return}if(k==='j'&&!held.j.has(id))inp.jp=true;held[k].add(id);inp[k]=true};
const rel=(k,id)=>{if(k==='t')return;held[k].delete(id);inp[k]=held[k].size>0};
const KM0={Space:'j',ArrowUp:'j',KeyW:'j',ArrowDown:'s',KeyS:'s',ArrowRight:'t',KeyD:'t',KeyX:'t',Enter:'t'};
const tecla=c=>save.tec[c]||KM0[c];
const vibra=p=>{if(save.op.vib&&!calmMotion&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}};
/* mando: A o cruceta arriba salta, B o abajo se agacha, X o gatillo lanza, Start pausa */
const gp={};
function mando(){const L=navigator.getGamepads?navigator.getGamepads():null;if(!L)return;let q=null;for(const g of L)if(g&&g.connected&&g.mapping==='standard'){q=g;break}if(!q)return;
  const b=i=>!!(q.buttons[i]&&q.buttons[i].pressed),y=q.axes[1]||0,x=q.axes[0]||0,e={j:b(0)||b(12)||y<-.6,s:b(1)||b(13)||y>.6,t:b(2)||b(5)||b(7),p:b(9),a:b(0),l:b(14)||x<-.6,r:b(15)||x>.6};
  const nue=k=>e[k]&&!gp[k];
  if(scr){if(nue('a')&&!lock&&document.activeElement&&document.activeElement.click)document.activeElement.click();else if(nue('l')||nue('r')||nue('s')&&!b(1)||nue('j')&&!b(0)){const f=[...document.querySelectorAll('.scr.on button:not([disabled]):not([hidden]),.scr.on input')].filter(n=>n.offsetParent),i=f.indexOf(document.activeElement);if(f.length)f[(i+(e.l||e.j&&!e.a?-1:1)+f.length)%f.length].focus()}else if(nue('p')&&scr==='pause')resume()}
  else{if(nue('j'))press('j','gp');if(!e.j&&gp.j)rel('j','gp');if(nue('s'))press('s','gp');if(!e.s&&gp.s)rel('s','gp');if(nue('t'))press('t');if(nue('p'))pauseIt()}
  Object.assign(gp,e)}
