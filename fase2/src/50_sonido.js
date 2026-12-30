/* ───────────────────────── sonido ─────────────────────────
   Buses: música (4 capas) y efectos → mezcla → compresor → limitador. Todo sintetizado. */
const snd=(()=>{
  let ac,mus,sfx,duck,sala,capas=[],ruido,ona,vivas=0,tema=null,paso=0,sig=0,suena=false,tension=0,obj=[0,0,0,0],fil,pend=[];
  const o={mus:true,sfx:true},VOCES=28,buf=new Map,hz=m=>440*2**((m-69)/12);
  const V_MUS=.17,V_SFX=.34;
  /* ── instrumentos horneados como muestras: cuerda pulsada, organillo, cajón, palmas ── */
  const datos=(seg,f,ven=.22,niv=.24)=>{const sr=32000,b=new AudioBuffer({length:Math.ceil(seg*sr),sampleRate:sr,numberOfChannels:1}),d=b.getChannelData(0);f(d,sr);let p=0;const q=Math.min(d.length,sr*ven|0);for(let i=0;i<q;i++)p+=d[i]*d[i];p=Math.sqrt(p/q);if(p)for(let i=0;i<d.length;i++)d[i]=Math.tanh(d[i]*niv/p)*.95;const n=Math.min(d.length,sr*.03|0);for(let i=0;i<n;i++)d[d.length-1-i]*=i/n;return b};
  const az=rng(4242); // azar propio del sonido, no toca el de los niveles
  const cuerda=(d,sr,f,{brillo=.5,cae=.9965,pua=.18,largo=1}={})=>{const L=sr/f,n=Math.floor(L-.6),fr=L-.5-n,l=new Float32Array(n+2);let p=0;for(let i=0;i<n;i++){p=p*(1-brillo)+(az()*2-1)*brillo;l[i]=p}
    const q=Math.max(1,Math.floor(n*pua)),e=l.slice();for(let i=0;i<n;i++)l[i]=e[i]-e[(i+q)%n]; // punto de pulsación
    let i=0,ant=0,ap=0,ax=0;const g=(1-fr)/(1+fr);for(let k=0;k<d.length*largo;k++){const x=l[i],y=(x+ant)*.5*cae;ant=x;const z=g*y+ax-g*ap;ax=y;ap=z;l[i]=z;d[k]+=x;i=i+1>=n?0:i+1}};
  const caja=(d,sr,fs)=>{for(const [f,q,g] of fs){const w=TAU*f/sr,r=Math.exp(-Math.PI*f/q/sr),a=2*r*Math.cos(w),b=-r*r,h=1-r,n=d.length;let y1=0,y2=0;for(let i=0;i<n;i++){const x=d[i],y=x*h+a*y1+b*y2;y2=y1;y1=y;d[i]=x+y*g}}}; // resonancias de la madera
  const INS={
    guit:m=>datos(1.5,(d,sr)=>{cuerda(d,sr,hz(m),{brillo:.42,cae:.9962,pua:.16});caja(d,sr,[[102,14,2.2],[205,18,1.3],[410,12,.6]])}),
    bajo:m=>datos(1.3,(d,sr)=>{cuerda(d,sr,hz(m),{brillo:.2,cae:.9972,pua:.3});caja(d,sr,[[70,8,1.6],[140,10,.8]])}),
    // organillo: tres cuerdas percutidas un poco desafinadas y un golpe de martillo
    orga:m=>datos(1.25,(d,sr)=>{for(const c of [-5,0,6])cuerda(d,sr,hz(m)*2**(c/1200),{brillo:.86,cae:.9935,pua:.09});for(let i=0;i<sr*.012;i++)d[i]+=(az()*2-1)*.5*(1-i/(sr*.012));caja(d,sr,[[480,9,.7],[1250,10,.35]])}),
    cajG:()=>datos(.32,(d,sr)=>{let f=0;for(let i=0;i<d.length;i++){const t=i/sr;f+=TAU*(62+70*Math.exp(-t*38))/sr;d[i]=Math.sin(f)*Math.exp(-t*13)+(az()*2-1)*.35*Math.exp(-t*90)}},.06,.3),
    cajA:()=>datos(.2,(d,sr)=>{let p=0;for(let i=0;i<d.length;i++){const t=i/sr,r=az()*2-1,h=r-p;p=r;d[i]=(h*.7+Math.sin(TAU*210*t)*.6)*Math.exp(-t*34)+h*.35*Math.exp(-t*17)}},.06,.3),
    palma:()=>datos(.17,(d,sr)=>{for(let i=0;i<d.length;i++){const t=i/sr;let e=0;for(const a of [0,.007,.013])if(t>=a)e+=Math.exp(-(t-a)*85);d[i]=(az()*2-1)*e}caja(d,sr,[[1150,3,6],[2100,4,3]])},.06,.3),
    pitoP:()=>datos(.1,(d,sr)=>{for(let i=0;i<d.length;i++){const t=i/sr;d[i]=(az()*2-1)*Math.exp(-t*140)}caja(d,sr,[[2600,6,8]])},.06,.3),
    // máquina de coser: aguja que baja y palanca que sube
    maq:()=>datos(.075,(d,sr)=>{for(let i=0;i<d.length;i++){const t=i/sr;d[i]=(az()*2-1)*Math.exp(-t*170)+(t>.026?(az()*2-1)*.5*Math.exp(-(t-.026)*210):0)}caja(d,sr,[[3300,7,5],[1450,9,3],[620,6,1.6]])},.06,.3),
    // clarinete: armónicos impares, soplo y un vibrato que llega tarde
    clar:m=>datos(1.7,(d,sr)=>{const f=hz(m),O=new Float32Array(1025),n=d.length;for(const[h,a]of[[1,1],[2,.05],[3,.5],[4,.05],[5,.27],[6,.04],[7,.14],[9,.07]])if(f*h<sr*.45)for(let i=0;i<1025;i++)O[i]+=a*Math.sin(TAU*h*i/1024);let fa=0,so=0,e=1;const c=Math.exp(-.55/sr);for(let i=0;i<n;i++){const t=i/sr,vb=t<.22?0:Math.min(1,(t-.22)*4)*.0045*Math.sin(TAU*5.1*t);fa+=1024*f*(1+vb)/sr;if(fa>=1024)fa-=1024;const k=fa|0,v=O[k]+(O[k+1]-O[k])*(fa-k);so=so*.8+(az()*2-1)*.2;e*=c;d[i]=(v+so*.16)*e*(t<.035?t/.035:1)}}),
    ruido:()=>datos(1,(d)=>{for(let i=0;i<d.length;i++)d[i]=az()*2-1})
  };
  const saca=(n,m=0)=>{const k=n+m;let b=buf.get(k);if(!b){b=INS[n](m);buf.set(k,b)}return b};
  const init=()=>{if(ac){if(ac.state!=='running')ac.resume().catch(()=>{});return}
    const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{ac=new A({latencyHint:'interactive'})}catch(e){ac=null;return}
    const g=v=>{const n=ac.createGain();n.gain.value=v;return n},cp=ac.createDynamicsCompressor(),li=ac.createDynamicsCompressor(),mez=g(1),sal=g(SAL);
    cp.threshold.value=-16;cp.ratio.value=1.8;cp.knee.value=12;cp.attack.value=.012;cp.release.value=.2;li.threshold.value=-7;li.ratio.value=20;li.knee.value=0;li.attack.value=.001;li.release.value=.09;
    mez.connect(cp).connect(li).connect(sal).connect(ac.destination);
    mus=g(o.mus?V_MUS:0);duck=g(1);fil=ac.createBiquadFilter();fil.type='lowpass';fil.frequency.value=18000;mus.connect(duck).connect(fil).connect(mez);
    sfx=g(o.sfx?V_SFX:0);sfx.connect(mez);
    // una plaza pequeña: eco corto y difuso
    sala=ac.createConvolver();const sr=ac.sampleRate,b=ac.createBuffer(2,sr*.75|0,sr);for(let c=0;c<2;c++){const d=b.getChannelData(c);let p=0;for(let i=0;i<d.length;i++){const t=i/sr;p=p*.55+(az()*2-1)*.45;d[i]=p*Math.exp(-t*7.5)*(t<.011?0:1)}}sala.buffer=b;const env=g(.3);sala.connect(env).connect(mez);const em=g(.32);duck.connect(em).connect(sala);const es=g(.16);sfx.connect(es).connect(sala);
    capas=[1,1,0,0].map(v=>{const n=g(v);n.connect(mus);return n});
    if(ac.state==='suspended')ac.resume().catch(()=>{})};
  /* voz: una muestra con altura, volumen y panorama. Si no caben más, la más floja no suena */
  const voz=(b,t,v,{out=sfx,pan=0,vel=1,filtro=0,corta=0,q=1,tipo='lowpass'}={})=>{if(!ac||vivas>=VOCES&&v<.5)return null;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=vel;g.gain.setValueAtTime(v,t);let n=s;if(filtro){const f=ac.createBiquadFilter();f.type=tipo;f.frequency.value=filtro;f.Q.value=q;n.connect(f);n=f}n.connect(g);n=g;if(pan){const p=ac.createStereoPanner();p.pan.value=clamp(pan,-.8,.8);n.connect(p);n=p}n.connect(out);
    if(corta){g.gain.setValueAtTime(v,t+corta*.6);g.gain.exponentialRampToValueAtTime(.001,t+corta)}vivas++;s.onended=()=>{vivas--;n.disconnect()};s.start(t);if(corta)s.stop(t+corta+.02);return s};
  const ton=(f0,f1,d,ty,v,at=0,pan=0,ata=.006)=>{if(!ac||vivas>=VOCES)return;const t=ac.currentTime+at,q=ac.createOscillator(),g=ac.createGain();q.type=ty;q.frequency.setValueAtTime(f0,t);q.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+ata);g.gain.exponentialRampToValueAtTime(.0008,t+d);let n=q.connect(g);if(pan){const p=ac.createStereoPanner();p.pan.value=pan;n.connect(p);n=p}n.connect(sfx);vivas++;q.onended=()=>{vivas--;n.disconnect()};q.start(t);q.stop(t+d+.02)};
  const soplo=(d,f,v,at=0,{tipo='bandpass',q=1.1,f1=0,pan=0}={})=>{if(!ac||vivas>=VOCES)return;const t=ac.currentTime+at,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=saca('ruido');s.loop=true;b.type=tipo;b.frequency.setValueAtTime(f,t);if(f1)b.frequency.exponentialRampToValueAtTime(f1,t+d);b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);let n=s.connect(b).connect(g);if(pan){const p=ac.createStereoPanner();p.pan.value=pan;n.connect(p);n=p}n.connect(sfx);vivas++;s.onended=()=>{vivas--;n.disconnect()};s.start(t,az()*.8);s.stop(t+d+.02)};
  const agacha=(p,s)=>{if(!ac)return;const t=ac.currentTime,g=duck.gain;g.cancelScheduledValues(t);g.setTargetAtTime(p,t,.012);g.setTargetAtTime(1,t+s,.16)};
  const var_=(a=.05)=>1+(Math.random()-.5)*2*a;
  /* ── secuenciador: los temas son listas de compases; cada capa entra o sale al empezar un compás ── */
  const tic=()=>{if(!ac||!tema||!suena||ac.state!=='running')return;const T=tema,sp=60/T.bpm/T.div;if(sig<ac.currentTime)sig=ac.currentTime+.06;
    while(sig<ac.currentTime+.22){const i=paso%T.n,e=i%T.comp;
      if(e===0){obj=[1,1,tension>.12?.55+.45*Math.min(1,tension*1.3):0,tension>.62?1:0];capas.forEach((c,k)=>c.gain.setTargetAtTime(obj[k]*T.g[k],sig,.05))}
      const hum=()=>sig+(az()-.5)*.008;
      for(const [ins,m,v,c,pan,off,dur] of T.ev[i]||[])if(obj[c]>0)voz(saca(ins,m),Math.max(ac.currentTime,hum()+(off||0)*sp),v*(.9+az()*.2),{out:capas[c],pan,corta:dur?dur*sp:0});
      paso++;sig+=e%2?sp*(2-T.swing*2):sp*T.swing*2}};
  setInterval(tic,60);
  /* afina por adelantado todas las notas de un tema y las de los efectos, a ratos y nunca durante la carrera */
  const NE=[['guit',57],['guit',61],['guit',62],['guit',64],['guit',65],['guit',66],['guit',67],['guit',69],['guit',71],['guit',74],['cajG',0],['cajA',0],['palma',0],['pitoP',0],['maq',0],['ruido',0],...[69,71,72,74,76,78,79,80,81,83,84,86,88,90,93,95,98,100,102].map(n=>['orga',n])],hechos=[];
  const prepara=(k,ms)=>{if(hechos[k])return true;if(pend.k!==k){const s=new Set;pend=[];pend.k=k;const y=(n,m)=>{if(!s.has(n+m)){s.add(n+m);if(!buf.has(n+m))pend.push([n,m])}};for(const[n,m]of NE)y(n,m);for(const q of FANF)for(const[m]of q)y(q===FANF[0]?'orga':'guit',m);for(const e of TEMAS(k).ev)for(const[n,m=0]of e)y(n,m);pend.t=pend.length}
    const t=performance.now();while(pend.length){const[n,m]=pend.pop();try{saca(n,m)}catch(e){pend.length=0}if(performance.now()-t>ms)return false}hechos[k]=1;return true};
  let cn=0,ct=0,mt=0,pf=[.55,-.05];
  Object.defineProperties(o,{ac:{get:()=>ac},voces:{get:()=>vivas},muestras:{get:()=>buf}});
  return Object.assign(o,{init,prepara,lista:k=>!!hechos[k],
    set(){if(ac){const t=ac.currentTime;mus.gain.setTargetAtTime(o.mus?V_MUS:0,t,.03);sfx.gain.setTargetAtTime(o.sfx?V_SFX:0,t,.03)}},
    play(k){const T=TEMAS(k);if(tema!==T){tema=T;paso=0;}suena=true;sig=0;if(fil)fil.frequency.setTargetAtTime(18000,ac.currentTime,.05)},
    stop(){suena=false},hold(){suena=false},tension(v){tension=v},
    sordina(si){if(ac)fil.frequency.setTargetAtTime(si?700:18000,ac.currentTime,.06)},
    salto(b){const v=var_();if(b)[69,71,72,74].forEach((n,i)=>voz(saca('orga',n),(ac?.currentTime||0)+i*.045,.2,{corta:.2}));ton((b?420:290)*v,(b?900:640)*v,.15,'triangle',.26);soplo(.09,b?2600:1800,.08)},
    baja(){voz(saca('cajG'),ac?.currentTime,.3,{vel:var_(.08)*1.3})},desliza(){soplo(.34,1500,.62,0,{f1:500})},
    paso(p){voz(saca('pitoP'),ac?.currentTime,.09,{vel:.45*var_(.12),pan:p})},
    churro(p){const t=performance.now();cn=t-ct<700?Math.min(cn+1,12):0;ct=t;const e=[0,2,4,7,9,12,14,16,19,21,24,26,28][cn];voz(saca('orga',74+e),ac?.currentTime,.52,{pan:p,corta:.35})},
    taza(){[0,4,7,12].forEach((n,i)=>voz(saca('orga',76+n),(ac?.currentTime||0)+i*.07,.5,{corta:.6}));agacha(.6,.35)},poder(){ton(260,1040,.4,'triangle',.2);[0,5,9,12].forEach((n,i)=>voz(saca('guit',62+n),(ac?.currentTime||0)+i*.045,.55))},
    rompe(q,p=0){const t=performance.now();if(t-mt<60)return;mt=t;soplo(.18,q?420:900,.7,0,{f1:200,pan:p});voz(saca('cajA'),ac?.currentTime,.4,{vel:var_(.12)*.8,pan:p})},
    golpe(b){agacha(.35,.4);voz(saca('cajG'),ac?.currentTime,.95,{vel:.8});ton(b?320:420,90,.28,'triangle',.24);soplo(.2,300,.4,0,{tipo:'lowpass'})},
    cae(){ton(700,140,.4,'sine',.2)},chof(){soplo(.42,1100,.8,0,{f1:300});ton(180,520,.2,'sine',.14)},bota(){ton(170,760,.32,'sine',.36);voz(saca('cajG'),ac?.currentTime,.7,{vel:1.5})},
    lanza(){ton(520,980,.18,'triangle',.3);soplo(.16,2600,.36,0,{f1:900})},no(){ton(200,160,.14,'triangle',.3);ton(160,120,.16,'triangle',.3,.12)},
    aviso(){agacha(.55,.8);for(let i=0;i<4;i++)voz(saca('cajG'),(ac?.currentTime||0)+i*.21,.62+i*.1,{pan:-.5,vel:.9});soplo(.3,700,.2,.1,{pan:-.5})},
    muge(){ton(150,205,.24,'sawtooth',.13,0,-.4,.03);ton(205,105,.5,'sawtooth',.14,.2,-.3,.03);voz(saca('cajG'),ac?.currentTime,.9)},
    resopla(){soplo(.26,900,.2,0,{f1:380,pan:-.4,q:.7});soplo(.3,800,.16,.3,{f1:320,pan:-.4,q:.7})},
    cencerro(p,v=.1){ton(820*var_(.02),800,.16,'square',v*.6,0,p);ton(1210*var_(.02),1190,.12,'triangle',v*1.7,0,p)},
    ole(){agacha(.5,.5);[0,4,7,12].forEach((n,i)=>voz(saca('guit',57+n),(ac?.currentTime||0)+i*.018,.5));[.1,.2,.3,.38,.46].forEach(a=>voz(saca('palma'),(ac?.currentTime||0)+a,.42,{vel:var_(.06)}))},
    porton(){agacha(.3,.5);voz(saca('cajG'),ac?.currentTime,1,{vel:.6});soplo(.3,170,.7,0,{tipo:'lowpass'})},
    gana(){suena=false;FANF[0].forEach(([n,a,v])=>voz(saca('orga',n),(ac?.currentTime||0)+a,v*.62));FANF[1].forEach(([n,a,v])=>voz(saca('guit',n),(ac?.currentTime||0)+a,v*.5));for(let i=0;i<8;i++)voz(saca('palma'),(ac?.currentTime||0)+.12+i*.15,.3,{vel:var_(.06),pan:(i%2-.5)*.6})},
    pierde(){suena=false;[67,66,65,64,57].forEach((n,i)=>voz(saca('guit',n),(ac?.currentTime||0)+.25+i*.17,.45));ton(150,210,.4,'sawtooth',.12,0,0,.05)},
    toca(){voz(saca('pitoP'),ac?.currentTime,.4)},estrella(i){voz(saca('orga',74+i*5),ac?.currentTime,.6);voz(saca('palma'),ac?.currentTime,.4)}
  });
})();
