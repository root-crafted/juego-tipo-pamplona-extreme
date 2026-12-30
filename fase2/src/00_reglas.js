/* ───────────────────────── utilidades ───────────────────────── */
const INK='#241037',TAU=Math.PI*2,$=i=>document.getElementById(i);
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
const calmMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
const coarse=matchMedia('(pointer:coarse)').matches;

/* ───────────────────────── lugares y niveles ───────────────────────── */
// sky: [arriba, medio, abajo, astro x, astro y, color astro, tinte de decorados, clima, noche]
const PL=[
{name:'La verbena',where:'Madrid',lv:['Churros para llevar','Ropa tendida','Verbena a medianoche','Zanjas y más zanjas'],allow:'lotwpf',
 g:['#e7c4b0','#fff0df','#b98a86','#a27274'],pit:['#5a3440','#7d4b50'],kind:'adoquin',
 sky:[['#37b6e9','#8fdcf0','#ffe9c9',.72,.2,'#fff6c9','',''],['#f2557a','#ff9a6b','#ffe08a',.3,.42,'#fff1b0','rgba(240,70,90,.2)','confeti'],['#1b1450','#4a2a86','#c4569a',.75,.2,'#fdf3d0','rgba(32,18,96,.58)','confeti',1],['#6d86a8','#a9b9c9','#f0d9c4',.5,.3,'','rgba(90,90,130,.28)','polvo']],
 song:[126,57,'phr',[0,0,1,0,3,1,2,0]]},
{name:'La huerta',where:'Valencia',lv:['Zumo recién hecho','Saltar la acequia','Luna de azahar','La gran cosecha'],allow:'lowpPmr',
 g:['#d9925a','#8ecb4b','#b06a42','#96552f'],pit:['#1b7fb0','#4cc3e6'],kind:'tierra',
 sky:[['#1fa5dc','#83dcf2','#e9fbe4',.25,.2,'#fff7c4','','petalos'],['#ff7a45','#ffb04f','#ffeaa0',.62,.4,'#fff4bd','rgba(255,120,30,.2)','petalos'],['#10214f','#22528a','#6fb3b4',.3,.2,'#fdf6d8','rgba(14,28,90,.56)','luces',1],['#12a08f','#8fdcae','#fff1a8',.7,.25,'#fff','rgba(255,220,60,.12)','petalos']],
 song:[118,60,'maj',[0,3,4,0,5,3,4,0]]},
{name:'Los molinos',where:'La Mancha',lv:['Molinos, no gigantes','Queso rodante','Girasoles a oscuras','Viento en contra'],allow:'lotwprm',
 g:['#eec25a','#fbe08a','#c48c3a','#a87229'],pit:['#6b4320','#8f5f2e'],kind:'tierra',
 sky:[['#3d9be0','#a6dcf0','#fff3c4',.6,.18,'#fffbe0','','polvo'],['#d8437a','#ff8a5c','#ffd56b',.35,.45,'#fff0a0','rgba(230,70,90,.2)','polvo'],['#1a1746','#3b3b8c','#a77fb8',.7,.2,'#fdf3d0','rgba(24,20,88,.56)','luces',1],['#8c5a86','#d98a86','#f5cf8f',.4,.35,'#ffe9c0','rgba(150,60,90,.2)','viento']],
 song:[132,62,'dor',[0,6,0,6,3,4,0,0]]},
{name:'La feria',where:'Sevilla',lv:['Bajo los farolillos','El tablao saltarín','Encendido general','La última sevillana'],allow:'lotsWrfp',
 g:['#f5b942','#ffe08c','#d18a2c','#b8731f'],pit:['#6e3a1c','#8f4f26'],kind:'albero',
 sky:[['#2a9fe5','#8adbf5','#fff0c9',.3,.2,'#fff9d6','','confeti'],['#e8456f','#ff9070','#ffdc8a',.7,.42,'#fff0b0','rgba(240,60,100,.18)','confeti'],['#220f4d','#5b2487','#e0559a',.25,.18,'#fdf3d0','rgba(40,14,92,.5)','luces',1],['#a62a6e','#f0586a','#ffb35c',.5,.38,'#ffe9a0','rgba(190,40,100,.22)','confeti',1]],
 song:[138,57,'phr',[0,1,2,1,0,3,1,0]]},
{name:'La costa',where:'Cádiz',lv:['Arena en los zapatos','Levante fuerte','Luna llena, marea llena','Operación salida'],allow:'lotpPmsWf',
 g:['#f7dfa0','#fff4cf','#dcb872','#c79f58'],pit:['#0f8fb8','#54d3e3'],kind:'arena',
 sky:[['#0fa3e0','#6fdcf0','#eafcf4',.7,.18,'#fffce0','',''],['#f0705a','#ffb070','#fff0b0',.45,.46,'#fffbd0','rgba(255,110,70,.16)','viento'],['#0b1f4f','#1c5a94','#7cc7d0',.55,.24,'#fffbe6','rgba(10,26,90,.52)','',1],['#14b4b0','#9be8cf','#ffe9b0',.25,.24,'#fff','rgba(20,170,170,.12)','polvo']],
 song:[124,64,'mix',[0,0,6,6,3,3,0,4]]},
{name:'Los picos',where:'Asturias',lv:['Orbayu','Manzanas a la fuga','Niebla en el hórreo','Tormenta en el puerto'],allow:'lotwPmrfp',
 g:['#6cc04a','#a8e26a','#7a5a3c','#664a30'],pit:['#2a7f9e','#6cc6d6'],kind:'hierba',
 sky:[['#7fb4c9','#bfdcd9','#eef5dc',.5,.2,'','rgba(120,160,180,.12)','lluvia'],['#f08a5d','#f9c27a','#f5f0b8',.3,.4,'#fff6c9','rgba(250,130,50,.16)','hojas'],['#16314a','#2f6472','#93bfae',.7,.2,'#eef6e0','rgba(12,40,70,.52)','niebla',1],['#2b3550','#56647e','#97a6a4',.5,.2,'','rgba(28,34,70,.46)','tormenta',1]],
 song:[116,55,'mix',[0,6,3,0,0,6,4,0]]},
{name:'La sierra',where:'Sierra Nevada',lv:['Primera nevada','¡Bola va!','Aurora imposible','Avalancha'],allow:'lotrfPpw',
 g:['#f4fbff','#ffffff','#a9cbe6','#8fb5d6'],pit:['#2a5f9e','#5d9fd6'],kind:'nieve',
 sky:[['#3aa0e6','#a9def7','#f3fbff',.68,.2,'#fffef0','','nieve'],['#e86a92','#ffab9a','#ffe9d0',.35,.42,'#fff7d8','rgba(240,90,140,.18)','nieve'],['#0c1440','#1b3a78','#3f8f9c',.7,.18,'#f4fbff','rgba(14,24,96,.46)','aurora',1],['#6c84a6','#a8bccf','#dfeaf2',.5,.2,'','rgba(90,110,150,.3)','ventisca']],
 song:[128,59,'min',[0,5,3,4,0,5,4,0]]},
{name:'El volcán',where:'Canarias',lv:['Tierra negra','Dragos y cardones','Río de lava','El último churro'],allow:'lotwpPrfsWm',
 g:['#5b4660','#8a6a86','#3d2c45','#2f2036'],pit:['#ff5a1f','#ffc23a'],kind:'lava',
 sky:[['#1f9ad6','#8fdbe6','#ffe9c4',.25,.2,'#fffbe0','',''],['#d13a5e','#ff7a4a','#ffd070',.6,.42,'#fff0a8','rgba(220,40,60,.22)','ascuas'],['#1a0c30','#5a1840','#e0482f',.3,.2,'#ffe6c0','rgba(50,8,50,.45)','ascuas',1],['#2a0a22','#9a1c34','#ff8a2a',.5,.3,'','rgba(110,10,30,.38)','ascuas',1]],
 song:[144,57,'phr',[0,1,0,1,3,2,1,0]]}
];
const N=32;

/* ───────────────────────── generador de niveles ───────────────────────── */
/* l bajo · t alto · w fila larga · o por encima (agacharse) · p/P zanja · r rueda · f cae · sW trampolín+foso · m barro
   cada punto es una pausa de u segundos */
const CH=[
 ['l.....','o......','l.....l.....','p......','l.....o......','o.....l......'],
 ['t......','w......','p.....l.....','o.....l......','l.....o.....l.....','m......','w.....o......','l.....p......'],
 ['r.......','f.......','t......o......','P.......','l....l....l.....','r.....l......','o...o......','p.....t.......','m.....l......','sW..........'],
 ['r....r.....o......','f.....f.......','P......t......','sW..........l.....','o.....t......o.....','m.....w......','w......r......','p....p....p......','t......t......'],
 ['P......P......','t......r.....o......','f....f....f.......','w......o.....w......','sW..........o.....r......','r...r....l......','o....w......o......','P......o.....l......','m....t......p......']
];
function gen(n,x0,secs,o){
  const place=o.place,stage=o.stage,R=rng(n*7919+101+(o.seed||0)),k=o.calm?.86:1;
  const V=(330+n*5.6+(stage===3?10:0))*k,u=(.215-n*.0014)*(o.calm?1.12:1),ob=[];
  let t=o.first?2.1:o.lead||.9;const X=()=>x0+t*V;
  const add=(k,x,y,e)=>{const q=Object.assign({k,x,y:y||0,w:0,h:0,place,V},e);ob.push(q);return q};
  const arc=(xc,span,lo,hi,c)=>{for(let i=0;i<c;i++){const a=c>1?i/(c-1)*2-1:0;add('c',xc+a*span*V,lo+(hi-lo)*(1-a*a))}};
  const wide=(k,w)=>{const x=X();add(k,x+w/2,0,{w});t+=w/V;return x+w/2};
  const run=s=>{for(const c of s){let x;
    if(c==='.')t+=u;
    else if(c==='l'){x=wide('l',46);if(R()<.6)arc(x,.2,95,150,3)}
    else if(c==='t'){x=wide('t',48);if(R()<.7)arc(x,.24,130,200,5)}
    else if(c==='w'){x=wide('w',Math.round(.25*V));if(R()<.7)arc(x,.26,110,175,5)}
    else if(c==='o'){x=wide('o',88);if(R()<.75)for(let i=-1;i<2;i++)add('c',x+i*42,26)}
    else if(c==='p'){x=wide('p',Math.round(.34*V));arc(x,.22,100,160,4)}
    else if(c==='P'){x=wide('p',Math.round(.52*V));arc(x,.3,105,190,6)}
    else if(c==='r'){x=wide('r',44);if(R()<.5)arc(x,.2,100,155,3)}
    else if(c==='f')wide('f',50);
    else if(c==='s')wide('s',66);
    else if(c==='W'){t+=8/V;x=wide('p',Math.round(.6*V));arc(x,.36,170,285,7)}
    else if(c==='m')wide('m',Math.round(.46*V));
    else if(c==='C'){add('C',X());t+=2.45}
    else if(c==='q'){t+=.6;x=X();add('c',x-.26*V,120);add('c',x-.13*V,205);add('q',x,292);t+=.95}
    else if(c==='K'||c==='B'){t+=.35;add(c,X(),125);t+=.55}
    else if(c==='='){for(let i=0;i<5;i++)add('c',X()+i*46,38+Math.sin(i*.8)*14);t+=230/V+.12}
  }};
  const hint=(s,x)=>add('H',x??X(),0,{s});
  // tutorial
  if(o.first&&n===0){
    hint(coarse?'Toca Saltar. Si mantienes, llegas más alto':'Salta con Espacio. Si mantienes, llegas más alto');t+=1.3;run('=l.......l.......');
    hint(coarse?'Agáchate con el botón o deslizando abajo':'Agáchate con ↓');t+=1.1;run('o.......o.......');
    hint('Salta otra vez en el aire para coger la taza');t+=.9;run('q..');
    hint('Cuidado con las zanjas');t+=.8;run('p.......p.......');
  }
  if(o.first&&n===1){hint(coarse?'Con 5 churros: Lanzar, y Bombón se para a merendar':'Con 5 churros: → para lanzar, y Bombón se para a merendar');t+=1}
  if(o.first&&n===8)hint('Los quesos ruedan hacia ti');
  if(o.first&&n===13){hint('El tambor te lanza por encima del foso')}
  const top=n<2?1:n<5?2:n<11?3:n<20?4:5,low=Math.max(1,top-2),pool=[];
  for(let q=low;q<=top;q++)for(const s of CH[q-1])if([...s].every(c=>c==='.'||PL[place].allow.includes(c)))pool.push(s);
  if(o.first&&n===13)run('sW..........');
  const nC=(n<2?0:n<6?1:n<12?2:n<20?3:4)+(n>2&&stage===3?1:0),sp=[];
  for(let i=0;i<nC;i++)sp.push([lerp(.24,.93,(i+.5)/nC),'C']);
  sp.push([.52,'q'],[.82,'q']);if(n)sp.push([.2,'q']);
  if(n>2)sp.push([.4,'K']);if(n>3)sp.push([.64,'B']);
  sp.sort((a,b)=>a[0]-b[0]);
  let last='',seenC=0;
  while(t<secs||sp.length){
    if(sp.length&&t/secs>=sp[0][0]){const s=sp.shift()[1];
      if(s==='C'&&o.first&&n===2&&!seenC++){hint('Espera a que Bombón se lance y salta por encima');t+=1.2}
      run(s);continue}
    let s;let g=0;do s=pool[R()*pool.length|0];while(s===last&&g++<8);last=s;run(s);if(R()<.55||ob.filter(q=>q.k==='c').length<t*2)run('=');
  }
  return{ob,V,u,end:x0+(t+1)*V};
}
function level(n,calm){const s=n&3;return gen(n,0,38+n*.85+(s===3?5:0),{place:n>>2,stage:s,first:true,calm})}

/* ───────────────────────── simulación ───────────────────────── */
const DT=1/120;
function pos(o,x){
  if(o.k==='r')return[o.x+(o.x-x)*.45,0];
  if(o.k==='f'){const d=(o.x-x)/o.V,a=1.3,b=.62;return[o.x,d>a?620:d<b?0:620*(1-((a-d)/(a-b))**2)]}
  return[o.x,o.y];
}
const MAX=15; // churros que caben en la bandeja
const HT={l:46,t:96,w:42,r:42,f:30};
class Run{
  constructor(n,o={}){
    this.n=n;this.mode=o.mode||'lv';this.calm=!!o.calm;this.ev=[];
    this.place=n>>2;this.stage=n&3;
    if(this.mode==='lv'){const l=level(n,this.calm);Object.assign(this,l)}
    else{this.ob=[];this.seg=[];this.end=0;this.sN=0;this.seed=o.seed||1;this.order=[0,1,2,3,4,5,6,7];
      if(this.mode==='end'){const R=rng(this.seed);this.order.sort(()=>R()-.5)}
      this.more();this.more();const s=this.seg.shift();this.place=s.place;this.stage=s.stage;this.V=s.V}
    this.x=0;this.y=0;this.vy=0;this.v=this.V;this.t=0;this.gr=true;this.coy=0;this.buf=0;this.dj=true;this.sl=0;this.spin=0;this.jt=0;
    this.gmax=(this.mode==='end'?215:232-n*1.7)+(this.calm?20:0);this.gapT=this.gap=this.gmax-8;this.L=0;this.ch=null;this.eat=0;
    this.ammo=0;this.got=0;this.cups=0;this.hits=0;this.oles=0;this.stun=0;this.inv=0;this.sh=false;this.tb=0;this.st='run';this.wt=0;this.pit=null;this.ph=0;this.god=o.god;this.sg=0;
    this.tot=this.ob.filter(q=>q.k==='c').length;
  }
  // cuánto se frena el toro al merendar y cuánto terreno recuperas por segundo: baja según avanzas
  get gain(){return this.calm?105:this.mode==='lv'?98-this.n*1.35:Math.max(38,95-6*this.sg)}
  get rec(){return this.calm?13:this.mode==='lv'?9.5-this.n*.15:Math.max(2,9.5-.8*this.sg)}
  more(){ // modo sin fin: añade un tramo
    const i=this.sN++,n=Math.min(31,4+i*3),place=this.order[i%8],stage=(i*3+(i/8|0))%4;
    const g=gen(n,this.end,26+Math.min(i,8)*2,{place,stage,seed:this.seed+i*977,calm:this.calm,lead:1.7});
    this.seg.push({x:this.end,place,stage,V:g.V});for(const q of g.ob)this.ob.push(q);this.end=g.end;
  }
  hurt(c,big){
    if(this.god){this.inv=1;return}
    if(this.sh){this.sh=false;this.inv=1.1;this.ev.push(['shield']);return}
    const lost=Math.min(5,this.ammo);this.hits++;this.ammo-=lost;this.inv=1.3;this.stun=.42;this.gapT=Math.min(this.gapT,this.gap+30)-c*(this.calm?.72:1);this.ev.push([big?'horn':'hit',lost]);
  }
  step(i){
    const d=DT;this.t+=d;
    if(this.st==='win'){ // Chispa frena tras la puerta; Bombón choca con ella (o entra a merendar en el último nivel)
      const fin=this.n===31;this.wt+=d;if(this.wt>.3)this.v=Math.max(0,this.v-(fin?900:760)*d);
      const b0=this.x-this.gap;this.x+=this.v*d;this.ph+=d*this.v/34;this.fly({},d);
      const goal=fin?this.x-52:this.end-30,b=Math.min(b0+this.V*1.25*d,goal);
      if(!this.bonk&&b>=goal-1&&(!fin||this.v<1)){this.bonk=true;this.ev.push([fin?'amigos':'bonk'])}this.gap=this.x-b;this.L=0;return}
    if(this.st==='lose'){this.wt+=d;this.y+=this.vy*d;this.vy-=1700*d;if(this.vy<0&&this.y<118){if(this.y>-900&&!this.ride){this.ride=true;this.ev.push(['ride'])}this.y=118;this.vy=0}
      this.v=Math.max(0,this.v-900*d);this.x+=this.v*d*.4;this.gap=lerp(this.gap,-96,Math.min(1,d*5));this.L=Math.max(0,this.L-400*d);return}
    // velocidad
    this.stun=Math.max(0,this.stun-d);this.inv=Math.max(0,this.inv-d);this.eat=Math.max(0,this.eat-d);
    if(this.tb>0){this.tb-=d;if(this.tb<=0&&this.over(this.x))this.tb=.01;else if(this.tb<=0){this.tb=0;this.inv=Math.max(this.inv,.7)}}
    const mud=this.gr&&!this.tb&&this.ob.some(q=>q.k==='m'&&Math.abs(q.x-this.x)<q.w/2-4);
    if(mud!==this.mud){this.mud=mud;if(mud)this.ev.push(['mud'])}
    if(mud&&!this.god)this.gapT-=(this.calm?55:80)*d;
    const sp=this.V*(this.tb?1.36:this.stun?.62:mud?.8:1);this.v+=(sp-this.v)*Math.min(1,d*10);
    this.x+=(this.pop?Math.max(this.v,this.pop):this.v)*d;this.ph+=d*(8.5+this.v/62);
    // tramos (sin fin)
    if(this.mode!=='lv'){
      if(this.seg.length&&this.x>this.seg[0].x){const s=this.seg.shift();this.place=s.place;this.stage=s.stage;this.V=s.V;this.sg++;this.ev.push(['place'])}
      if(this.x>this.end-3200)this.more();
      if(this.ob.length>500&&this.ob[0].x<this.x-900)this.ob=this.ob.filter(q=>q.x>this.x-900);
    }
    this.fly(i,d);
    // tirar churros
    if(i.thr){if(this.ammo>=5&&!this.eat){this.ammo-=5;this.eat=1.7;this.gapT=Math.min(330,Math.max(this.gapT,this.gap)+this.gain);if(this.ch){this.ch=null;this.ev.push(['stop'])}this.ev.push(['throw'])}else if(!this.eat)this.ev.push(['nope'])}
    // objetos
    const x=this.x,low=this.sl>0,top=this.y+(low?46:88),nose=x-this.gap+this.L;
    for(const o of this.ob){
      if(o.dead||o.x>x+1500||o.x<x-700)continue;
      const k=o.k;
      if(k==='c'||k==='q'||k==='K'||k==='B'){
        const r=k==='c'?24:28;if(Math.abs(o.x-x)<r+14&&o.y>this.y-r&&o.y<top+r){o.dead=true;
          if(k==='c'){this.ammo=Math.min(MAX,this.ammo+1);this.got++}else if(k==='q')this.cups++;else if(k==='K')this.tb=2.7;else this.sh=true;this.ev.push([k,o.x,o.y])}
        continue}
      if(k==='C'){if(x>=o.x){o.dead=true;if(!this.eat&&!this.tb&&!this.god){this.ch={t:0};this.ev.push(['warn'])}}continue}
      if(k==='H'){if(x>=o.x){o.dead=true;this.ev.push(['hint',o.s])}continue}
      if(k==='p'||k==='m')continue;
      const p=pos(o,x),hw=o.w/2-5;
      if(k==='f'&&!o.land&&p[1]===0){o.land=true;this.ev.push(['land',o.x])}
      if(p[0]<nose-6&&p[1]<120&&k!=='s'){o.dead=true;this.ev.push(['smash',p[0],o]);continue}
      if(Math.abs(p[0]-x)>hw+15)continue;
      if(k==='s'){if(this.y<24&&this.vy<=0&&this.st==='run'&&!this.pit){this.y=24;this.vy=1040;this.gr=false;this.spr=true;this.dj=true;this.sl=0;this.jt=0;o.b=this.t;this.ev.push(['spring'])}continue}
      const b0=k==='o'?58:p[1],b1=k==='o'?150:p[1]+HT[k]-7;
      if(this.y<b1&&top>b0){
        if(this.tb||this.sh||!this.inv){o.dead=true;this.ev.push(['smash',p[0],o])}
        if(this.tb||this.inv)continue;
        if(this.gr){this.vy=260;this.gr=false;this.y=1;this.cut=true}this.sl=0;this.hurt(88+this.n*.5);
      }
    }
    // embestida
    const T1=.95,T2=.5,T3=.12,T4=.6;
    if(this.ch){const c=this.ch;c.t+=d;const reach=this.gap-8;
      if(c.t<T1)this.L=-14*Math.sin(Math.min(1,c.t/T1)*Math.PI/2);
      else if(c.t<T1+T2){if(!c.go){c.go=1;this.ev.push(['dash'])}this.L=lerp(-14,reach,ease((c.t-T1)/T2))}
      else if(c.t<T1+T2+T3)this.L=reach;
      else if(c.t<T1+T2+T3+T4)this.L=lerp(reach,0,ease((c.t-T1-T2-T3)/T4));
      else{this.L=0;if(c.up&&!c.hit){this.oles++;this.ammo=Math.min(MAX,this.ammo+5);this.got+=5;this.ev.push(['ole'])}this.ch=null}
      if(c.go&&this.gap-this.L<34&&this.y>=56)c.up=1;
      if(this.ch&&c.go&&!c.hit&&this.gap-this.L<34&&this.y<56&&!this.tb&&!this.inv){c.hit=1;this.hurt(104+this.n*.5,1);this.vy=760;this.gr=false;this.y=Math.max(this.y,1);this.cut=true;this.dj=true;this.sl=0}
    }else this.L=Math.abs(this.L)<1?0:this.L-this.L*Math.min(1,d*7);
    // distancia al toro
    if(this.tb)this.gapT=Math.min(340,this.gapT+70*d);
    else if(this.gapT<this.gmax)this.gapT+=this.rec*d;else this.gapT-=13*d;
    this.gap+=(this.gapT-this.gap)*Math.min(1,d*3.2);
    if(this.god)this.gap=this.gapT=Math.max(this.gapT,190);
    if(this.gap<50&&!this.tb){this.st='lose';this.wt=0;this.vy=880;this.sl=0;this.y=Math.max(0,this.y);this.ch=null;this.ev.push(['caught']);return}
    if(this.mode==='lv'&&x>=this.end){this.st='win';this.wt=0;this.ch=null;this.tb=0;this.sl=0;this.ev.push(['win'])}
  }
  over(x){for(const q of this.ob)if(q.k==='p'&&q!==this.skip&&x>q.x-q.w/2+9&&x<q.x+q.w/2-7)return q;return null}
  fly(i,d){
    this.buf=i.jp?.13:Math.max(0,this.buf-d);this.coy=this.gr?.09:Math.max(0,this.coy-d);this.spin=Math.max(0,this.spin-d);
    if(this.pit){ // cayendo a la zanja
      this.pt+=d;this.y-=330*d;this.v*=.985;
      if(this.pt>.3){const p=this.pit;this.pit=null;this.skip=p;if(!this.inv)this.hurt(88+this.n*.5);this.vy=930;this.cut=true;this.dj=true;this.gr=false;this.pop=(p.x+p.w/2+34-this.x)/.5;this.ev.push(['splash',this.x])}
      return}
    if(this.buf>0&&this.st==='run'){
      if(this.gr||this.coy>0){this.vy=760;this.gr=false;this.coy=0;this.buf=0;this.jt=0;this.cut=false;this.spr=false;this.sl=0;this.ev.push(['jump'])}
      else if(this.dj&&!(this.vy<0&&this.y<30)){this.vy=670;this.dj=false;this.buf=0;this.jt=0;this.cut=false;this.spr=false;this.spin=.42;this.ev.push(['jump2'])}
    }
    if(i.s&&!this.ps&&!this.gr&&!this.pop){this.ff=true;this.vy=Math.min(this.vy,this.jt<.25?-1800:-700)}if(!i.s||this.gr)this.ff=false;this.ps=i.s;
    if(!this.gr){
      this.jt+=d;if(this.vy>0&&!i.j&&!this.cut&&!this.spr&&this.jt>.12){this.vy*=.6;this.cut=true}
      let g=this.spr?2150:this.vy>0&&i.j&&!this.cut?1700:2600;if(this.ff)g+=4200;
      this.vy-=g*d;this.y+=this.vy*d;
      if(this.y<=0&&this.vy<=0){const p=!this.tb&&this.over(this.x);
        if(p&&this.coy>0){this.y=0;this.vy=0}
        else if(p&&!this.pop&&this.st==='run'){this.pit=p;this.pt=0;this.ev.push(['fall'])}
        else{this.y=0;this.vy=0;this.gr=true;this.dj=true;this.spr=false;this.pop=0;this.ev.push(['down'])}}
    }else{
      const p=!this.tb&&this.st==='run'&&this.over(this.x);if(p){this.gr=false;this.vy=-20;this.jt=1;this.cut=true}
    }
    // agacharse
    if(this.gr&&i.s&&this.st==='run'){if(!this.sl)this.ev.push(['slide']);this.sl=Math.max(this.sl,this.sl?.1:.36)}
    else if(this.sl>0&&this.gr&&this.ob.some(q=>q.k==='o'&&!q.dead&&Math.abs(q.x-this.x)<q.w/2+16))this.sl=Math.max(this.sl,.06);
    this.sl=this.gr?Math.max(0,this.sl-d):0;
  }
}
/* piloto automático: portada y pruebas */
function bot(r){
  const i={j:false,jp:false,s:false,thr:false},b=r.bot||(r.bot={h:0});
  if(r.st!=='run')return i;
  const tap=h=>{if(r.gr){i.jp=true;b.h=h}};
  for(const o of r.ob){
    if(o.dead||o.x>r.x+900||o.x+o.w/2<r.x-20)continue;
    const p=pos(o,r.x),tt=(p[0]-o.w/2-r.x-16)/(r.v*(o.k==='r'?1.45:1));
    if(o.k==='o'){if(tt<(r.y>0?.3:.15)&&p[0]+o.w/2>r.x-18)i.s=true}
    else if(o.k==='l'||o.k==='r'||o.k==='f'){if(tt<.16&&tt>-.05)tap(.16)}
    else if(o.k==='t'){if(tt<.2&&tt>-.05)tap(.5)}
    else if(o.k==='w'){if(tt<.13&&tt>-.05)tap(.5)}
    else if(o.k==='p'){if(tt<.05&&!r.spr)tap(.5)}
    else if(o.k==='m'){if(tt<.05&&tt>-.1)tap(.5)}
    else if(o.k==='q'){const e=(o.x-r.x)/r.v;if(e<.5&&e>.3)tap(.5);if(e<.2&&!r.gr&&r.dj&&r.y>90&&r.vy<120){i.jp=true;b.h=.5}}
  }
  if(r.ch&&r.ch.t>1&&r.ch.t<1.3)tap(.5);
  if(i.s&&r.gr)i.jp=false;
  if(b.h>0){b.h-=DT;i.j=true}
  if(r.gap<120&&r.ammo>=5&&!r.eat)i.thr=true;
  return i;
}
