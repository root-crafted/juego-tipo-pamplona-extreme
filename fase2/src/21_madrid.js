/* ───────────────────────── Madrid: paletas y piezas ───────────────────────── */
const PAL=[ // día, noche
 {s0:'#3a9fb0',s1:'#f7e6c6',far:'#b7cfca',far2:'#cddad0',m:['#eec3a0','#f3dcb4','#e9b79c','#f0d0a0'],roof:'#cf9a80',win:'#cba489',near:'#a99f8c',card:'#f8f0de',card2:'#e9dcc0',cen:'#1c5a52',cap:'#7d6a56',astro:'#fff7df',velo:[252,243,222],
  car:'#b51f2b',car2:'#861420',bom:'#4c2517',bom2:'#33170e',hair:'#1b2836',skin:'#a8683f',skin2:'#8c5232',cream:'#fbf1d8',cream2:'#d8caa8',gold:'#a8620f',gold2:'#7d460a',teal:'#14564c',indigo:'#20417a',horn:'#b98f4e',horn2:'#93703a',muz:'#d49a7c',glass:'#1f5f5c',plata:'#7d8a90',laton:'#9a6a14',barro:'#a8522a',hoja:'#2c5a2a',tinta:'#1a0e08',txt:'#b51f2b'},
 {s0:'#0a1424',s1:'#1b3a4c',far:'#14273a',far2:'#182f40',m:['#1c3342','#20303a','#182b3c','#243640'],roof:'#122230',win:'#0d1a26',near:'#0c1824',card:'#33424b',card2:'#222f38',cen:'#2f7f72',cap:'#a5b3b2',astro:'#e9e4cf',velo:[10,20,32],
  car:'#d8403c',car2:'#a82a30',bom:'#9c5c3a',bom2:'#6d3b26',hair:'#49657c',skin:'#d99a6c',skin2:'#b87a50',cream:'#f3e6c8',cream2:'#cbbf9f',gold:'#f0ae36',gold2:'#c4822a',teal:'#3d9c88',indigo:'#6f97d2',horn:'#f6e7c4',horn2:'#cfbd92',muz:'#e0a98a',glass:'#7fc7bd',plata:'#c9d3d6',laton:'#eab84a',barro:'#d98a58',hoja:'#6fae62',tinta:'#1a0e08',txt:'#f0ae36'}];
const LT='Molle,"Brush Script MT",cursive',LX='Jost,"Century Gothic",Futura,sans-serif';
const caja_=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
/* fachadas: ancho, alto, columnas, rótulo de la tienda, tipo de hueco */
const CASA=[[196,262,4,'MERCERÍA',0],[232,302,4,'ULTRAMARINOS',1],[176,232,3,'BOTONES',2],[262,276,5,'CHURRERÍA',0],[208,286,4,'SOMBREROS',1],[186,250,3,'POSTALES',2],[240,240,5,'VERMÚ DE GRIFO',0],[168,312,3,'HILOS',1]];
function madrid(k,noche){
  const T=new Taller(k,noche),P=PAL[+noche],R=rng(41);T.P=P;T.vent=[];
  /* ── impreso ── */
  T.imprime('px',0,0,8,8,c=>caja_(c,-2,-2,14,14,'#fff'),{imp:0,liso:true});
  T.imprime('cielo',0,0,8,256,c=>{const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,P.s0);g.addColorStop(noche?1:.82,P.s1);caja_(c,-4,-4,20,266,g)},{imp:0,e:1/k});
  T.imprime('velo',0,0,8,210,c=>{const g=c.createLinearGradient(0,0,0,210),q=P.velo.join();g.addColorStop(0,`rgba(${q},0)`);g.addColorStop(.45,`rgba(${q},${noche?.6:.56})`);g.addColorStop(1,`rgba(${q},${noche?.72:.68})`);caja_(c,-4,0,20,214,g)},{imp:0,e:1/k});
  T.imprime('som',0,0,8,64,c=>{const g=c.createLinearGradient(0,0,0,64);g.addColorStop(0,noche?'rgba(0,0,0,.42)':'rgba(120,90,50,.26)');g.addColorStop(1,'rgba(0,0,0,0)');caja_(c,-4,0,20,64,g)},{imp:0,e:1/k});
  T.imprime('halo',-64,-64,64,64,c=>{const g=c.createRadialGradient(0,0,0,0,0,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.22,'rgba(255,255,255,.5)');g.addColorStop(.55,'rgba(255,255,255,.14)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-64,-64,128,128)},{imp:0,e:.7/k});
  const ra=noche?27:35;T.imprime('astro',-50,-50,50,50,c=>{if(!noche){c.strokeStyle='#fff3d0';c.lineWidth=2.2;for(let i=0;i<24;i++){const a=i/24*TAU,q=i%2?47:43;c.beginPath();c.moveTo(Math.cos(a)*39,Math.sin(a)*39);c.lineTo(Math.cos(a)*q,Math.sin(a)*q);c.stroke()}}c.fillStyle=P.astro;c.beginPath();c.arc(0,0,ra,0,TAU);c.fill();if(noche){c.fillStyle='rgba(120,140,150,.28)';for(const[x,y,r]of[[-8,-6,6],[9,7,8],[7,-12,3.5],[-10,11,4]]){c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}}},{imp:noche?.3:.4});
  if(noche)T.imprime('estrellas',0,0,480,230,c=>{const Q=rng(9);for(let i=0;i<54;i++){c.fillStyle=`rgba(235,238,224,${.35+Q()*.6})`;const x=6+Q()*468,y=4+Q()*Q()*222,r=.55+Q()*.75;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();if(i%11===0){c.fillRect(x-4,y-.35,8,.7);c.fillRect(x-.35,y-4,.7,8)}}},{imp:0});
  [[1.2,0],[.86,1],[1.02,2]].forEach(([q,i])=>T.imprime('nube'+i,-84*q,-34*q,84*q,18*q,c=>{for(const[dy,f]of[[3.5,noche?'#1d3547':'#dfe3d2'],[0,noche?'#2a4457':'#fdf5e2']]){c.fillStyle=f;c.beginPath();for(const[a,b,r,e]of[[[0,0,64,12],[-14,-10,30,16],[22,-7,24,12],[-40,-3,20,9]],[[0,0,70,10],[8,-10,26,15],[-24,-6,24,11]],[[0,0,58,12],[-6,-13,24,16],[20,-9,20,14],[44,-1,18,8]]][i]){c.moveTo((a+r)*q,b*q+dy);c.ellipse(a*q,b*q+dy,r*q,e*q,0,0,TAU)}c.fill()}}));
  // perfil lejano a dos tintas: cúpulas, torres y chimeneas
  for(let i=0;i<7;i++){const w=[118,92,140,86,126,104,150][i],h=[232,268,214,300,246,224,206][i];T.imprime('lejos'+i,-6,-h-70,w+6,4,c=>{const f=i%2?P.far:P.far2,g=i%2?P.far2:P.far;caja_(c,0,-h,w,h+4,f);caja_(c,w-13,-h,13,h+4,tono(f,noche?.86:.95));
    if(i===0||i===4){c.fillStyle=f;c.beginPath();c.ellipse(w/2,-h,w*.27,w*.3,0,Math.PI,0);c.fill();caja_(c,w/2-4,-h-w*.3-12,8,14,f);c.fillStyle=g;for(let q=-2;q<3;q++)c.fillRect(w/2+q*w*.09-.7,-h-w*.26+Math.abs(q)*4,1.4,w*.24-Math.abs(q)*4)}
    else if(i===1||i===3){c.fillStyle=tono(f,noche?1.15:.93);c.beginPath();c.moveTo(w*.18,-h);c.lineTo(w*.5,-h-58);c.lineTo(w*.82,-h);c.fill();caja_(c,w*.5-.8,-h-68,1.6,12,f)}
    else{for(let q=0;q<3;q++){caja_(c,14+q*w*.3,-h-12-q%2*8,9,14+q%2*8,f)}}
    c.fillStyle=noche?tono(f,.72):tono(f,.9);for(let y=-h+22;y<-150;y+=26)for(let x=12;x<w-20;x+=17)c.fillRect(x,y,6,11)})}
  // fachadas
  CASA.forEach(([w,h,n,rot,tp],i)=>{const f=P.m[i%4],V=[];T.vent.push(V);const g0=(w-n*44)/2;
    T.imprime('casa'+i,-6,-h-30,w+6,4,c=>{caja_(c,0,-h,w,h+4,f);
      {const g=c.createLinearGradient(0,-h,0,0);g.addColorStop(0,noche?'rgba(255,190,110,.10)':'rgba(255,250,230,.38)');g.addColorStop(1,noche?'rgba(0,0,0,.22)':'rgba(170,96,70,.20)');caja_(c,0,-h,w,h+4,g)}
      // sombra diagonal del edificio vecino
      c.fillStyle=noche?'rgba(0,0,0,.2)':'rgba(126,86,96,.18)';c.beginPath();c.moveTo(w,-h+26);c.lineTo(w-74,-h+102);c.lineTo(w-74,4);c.lineTo(w,4);c.fill();
      // cornisa, alero y chimeneas
      caja_(c,-3,-h-9,w+6,12,P.roof);caja_(c,-5,-h-11,w+10,3.5,tono(P.roof,noche?1.3:.9));for(let q=0;q<w/9;q++)caja_(c,q*9+2,-h+3,4,5,tono(f,.88));if(i%2)for(const q of[.2,.74]){caja_(c,w*q,-h-26,13,18,P.roof);caja_(c,w*q-2,-h-28,17,4,tono(P.roof,.86))}
      caja_(c,0,-h+15,w,1.6,tono(f,.9));
      for(let r=0;r<4;r++)for(let q=0;q<n;q++){const X=g0+q*44+10,Y=-h+30+r*62;if(Y>-108)continue;V.push(X,Y);
        const arco=tp===1;c.fillStyle=tono(f,noche?1.25:1.06);c.beginPath();c.roundRect(X-3,Y-3,30,44,arco?[14,14,0,0]:2);c.fill();c.fillStyle=P.win;c.beginPath();c.roundRect(X,Y,24,41,arco?[12,12,0,0]:1);c.fill();caja_(c,X+11,Y,2,41,f);caja_(c,X,Y+13,24,1.6,f);
        if(tp===2){const p=tono(P.roof,noche?1.1:.95);for(const s of[-10,25]){caja_(c,X+s,Y-1,9,42,p);for(let z=3;z<40;z+=4.5)caja_(c,X+s+1.5,Y+z,6,1.4,tono(P.roof,.78))}}
        // balcón
        const bc=tono(P.roof,noche?.8:.72);for(let z=0;z<9;z++)caja_(c,X-6+z*4.5,Y+25,1.2,17,bc);caja_(c,X-7,Y+23.5,38,1.9,bc);caja_(c,X-8,Y+41,40,3,tono(f,.82));
        if((q*7+r*3+i)%4===1){for(let z=0;z<4;z++){c.fillStyle=noche?'#2c4a40':'#8fa37c';c.beginPath();c.arc(X-1+z*9,Y+25,4.6,0,TAU);c.fill();c.fillStyle=noche?'#5a3140':'#d98a78';c.beginPath();c.arc(X+z*8.5,Y+22,2.6,0,TAU);c.fill()}}
        if((q*5+r*7+i*3)%6===2){c.fillStyle=tono(P.m[(i+1)%4],noche?1.4:.94);c.beginPath();c.roundRect(X+2,Y+26,13,21,1);c.fill();c.fillStyle=tono(f,noche?1.3:.8);c.fillRect(X+2,Y+31,13,2)}}
      // bajo comercial
      caja_(c,0,-94,w,3,tono(f,.86));caja_(c,12,-78,w-24,80,tono(f,noche?.78:.93));const a=w*.56;caja_(c,20,-62,a-12,66,P.win);caja_(c,w*.68,-66,w*.2,70,tono(P.roof,noche?.9:.86));caja_(c,w*.68+w*.1-.6,-66,1.2,70,f);
      c.fillStyle=tono(P.roof,noche?1.25:1);c.beginPath();c.moveTo(16,-76);c.lineTo(a+12,-76);c.lineTo(a+18,-56);for(let q=0;q<6;q++){const x1=a+18-(a+8)/6*(q+1);c.quadraticCurveTo(x1+(a+8)/12,-49,x1,-56)}c.fill();c.fillStyle=noche?'rgba(255,235,200,.12)':'rgba(255,248,228,.5)';for(let q=0;q<6;q+=2){const s=(a-4)/6;c.beginPath();c.moveTo(16+q*s,-76);c.lineTo(16+(q+1)*s,-76);c.lineTo(10+(q+1)*(a+8)/6,-56);c.lineTo(10+q*(a+8)/6,-56);c.fill()}
      c.fillStyle=noche?'#8fa0a4':tono(P.roof,.62);c.font=`600 ${Math.min(13,w/rot.length*.72)}px ${LX}`;c.textAlign='center';c.letterSpacing='1.500px';c.fillText(rot,w/2,-82);c.letterSpacing='0px'})});
  // luces de ventana recortadas en la cartulina
  if(noche){T.imprime('ventA',0,0,24,41,c=>{const g=c.createLinearGradient(0,0,0,41);g.addColorStop(0,'#ffdf9f');g.addColorStop(1,'#e79a44');c.fillStyle=g;c.beginPath();c.roundRect(0,0,24,41,[12,12,0,0]);c.fill();c.globalCompositeOperation='destination-out';caja_(c,11,0,2,41,'#000');caja_(c,0,13,24,1.6,'#000');for(let z=0;z<6;z++)caja_(c,-1+z*4.5+4.5*.67,25,1.2,17,'#000')},{imp:.4});
    T.imprime('ventB',0,0,24,41,c=>{const g=c.createLinearGradient(0,0,0,41);g.addColorStop(0,'#ffcf86');g.addColorStop(1,'#d9843a');c.fillStyle=g;c.fillRect(0,0,24,41);c.globalCompositeOperation='destination-out';caja_(c,11,0,2,41,'#000');caja_(c,0,13,24,1.6,'#000');for(let z=0;z<6;z++)caja_(c,-1+z*4.5+4.5*.67,25,1.2,17,'#000');c.beginPath();c.arc(8,24,4,0,TAU);c.fill();c.fillRect(4,27,8,14)},{imp:.4})}
  // vecinos que saludan (cuerpo y brazo aparte)
  for(let i=0;i<4;i++){const f=noche?['#7a5a4a','#4f7068','#8a7452','#5b6580'][i]:['#b8695a','#5f8f88','#c4934a','#77809a'][i],s=noche?'#b98a66':['#c98f6a','#a9714c','#dcab84','#8a5a3c'][i];T.imprime('vecino'+i,-10,-34,10,2,c=>{c.fillStyle=f;c.beginPath();c.roundRect(-7,-16,14,18,[6,6,0,0]);c.fill();c.fillStyle=s;c.beginPath();c.arc(0,-22,6,0,TAU);c.fill();c.fillStyle=tono(f,.6);c.beginPath();if(i%2){c.arc(0,-24.5,6.2,Math.PI,0);c.fill();c.beginPath();c.arc(0,-31,3,0,TAU)}else{c.roundRect(-8,-27.5,16,3,1.5);c.roundRect(-5,-32,10,6,2)}c.fill()});T.imprime('brazo'+i,-2.5,-17,3.5,2,c=>{c.strokeStyle=f;c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(0,-10);c.stroke();c.fillStyle=s;c.beginPath();c.arc(.5,-13,2.8,0,TAU);c.fill()})}
  // farola, farolillos y ropa
  T.imprime('farola',-24,-250,24,6,c=>{const f=P.near;caja_(c,-2.5,-226,5,232,f);c.fillStyle=f;c.beginPath();c.moveTo(-8,6);c.lineTo(-5,-34);c.lineTo(5,-34);c.lineTo(8,6);c.fill();c.beginPath();c.arc(0,-40,5,0,TAU);c.arc(0,-150,4,0,TAU);c.fill();c.strokeStyle=f;c.lineWidth=2.4;c.beginPath();c.moveTo(-15,-206);c.quadraticCurveTo(0,-190,15,-206);c.stroke();c.fillStyle=noche?'#ffe0a0':'#f3e6c4';c.beginPath();c.moveTo(-8,-226);c.lineTo(8,-226);c.lineTo(6,-206);c.lineTo(-6,-206);c.fill();c.fillStyle=f;c.beginPath();c.moveTo(-11,-226);c.lineTo(0,-242);c.lineTo(11,-226);c.fill();caja_(c,-7,-207,14,3,f)});
  const FC=noche?['#ffcf7a','#ff9a5a','#9fe0c8','#f7e3b2']:['#c4574a','#e0a33c','#3f8f86','#f2e2c0'];
  FC.forEach((f,i)=>T.imprime('farol'+i,-11,-3,11,28,c=>{c.fillStyle=f;c.beginPath();c.ellipse(0,12,9.5,11,0,0,TAU);c.fill();c.strokeStyle=noche?'rgba(70,40,20,.75)':'rgba(70,40,20,.32)';c.lineWidth=.9;for(const q of[1,4.5,8]){c.beginPath();c.ellipse(0,12,q,11,0,0,TAU);c.stroke()}caja_(c,-4,-1,8,3,noche?'#4a3a2c':'#7a5a40');caja_(c,-4,22,8,3,noche?'#4a3a2c':'#7a5a40')},{imp:noche?.35:.8}));
  const RC=noche?['#3e5a6b','#6b4a4c','#4d6a5e','#76694f']:['#f6ecd6','#d99a86','#9fc0b4','#e9c98a'];
  RC.forEach((f,i)=>T.imprime('ropa'+i,0,0,34,44,c=>{c.fillStyle=f;c.beginPath();if(i%2)c.roundRect(1,0,32,43,1);else{c.moveTo(9,0);c.lineTo(25,0);c.lineTo(33,9);c.lineTo(28,15);c.lineTo(25,13);c.lineTo(25,43);c.lineTo(9,43);c.lineTo(9,13);c.lineTo(6,15);c.lineTo(1,9)}c.fill();c.fillStyle=tono(f,.86);if(i%2)for(let y=6;y<43;y+=9)c.fillRect(1,y,32,3);else c.fillRect(16.4,4,1.2,38)}));
  const BC=noche?['#6b3338','#80602a','#245c56','#6a706a']:['#c44a40','#e6ad4c','#45918a','#f7e6c2'];BC.forEach((f,i)=>T.imprime('ban'+i,-9,0,9,24,c=>{c.fillStyle=f;c.beginPath();c.moveTo(-9,0);c.lineTo(9,0);c.lineTo(0,23);c.fill();c.fillStyle=tono(f,.84);c.fillRect(-9,0,18,3.500)}));
  T.imprime('cuerda',0,-1.2,64,1.2,c=>caja_(c,-2,-.8,70,1.6,P.near),{imp:0,media:P.near});
  // borde roto de la postal
  for(const s of[0,1])T.imprime('roto'+s,-16,-8,16,170,c=>{const Q=rng(5+s),d=s?-1:1,b=[];let y=8;while(y<172){b.push([(Q()*9-3)*d,y]);y+=5+Q()*7}
    c.fillStyle=noche?'#8e9ba0':'#fffdf6';c.beginPath();c.moveTo(-1*d,-1);c.lineTo(3*d,-1);b.forEach(([x,q])=>c.lineTo(x+5*d,q));c.lineTo(-1*d,174);c.fill();c.fillStyle=P.card;c.beginPath();c.moveTo(-2*d,-2);c.lineTo(-1*d,-2);b.forEach(([x,q],i)=>c.lineTo(x-3*d+(i%2?1.5:-1.5),q));c.lineTo(-2*d,174);c.fill();c.strokeStyle=noche?'rgba(220,230,230,.35)':'rgba(190,170,130,.6)';c.lineWidth=.6;for(let i=0;i<26;i++){const q=6+Q()*160,x=5*d;c.beginPath();c.moveTo(x,q);c.lineTo(x+(3+Q()*5)*d,q+(Q()-.5)*5);c.stroke()}},{imp:.5});
  T.imprime('hondo',0,0,8,128,c=>{const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,noche?'#5c3a1e':'#4a3226');g.addColorStop(noche?.5:.3,noche?'#a5652a':'#2a1b14');g.addColorStop(1,noche?'#e89a45':'#1c110c');caja_(c,-4,-4,16,136,g)},{imp:0,e:1/k});
  // pie impreso de la postal
  const pie=(id,a,b,w)=>T.imprime(id,0,-18,w,28,c=>{c.fillStyle=P.cap;c.letterSpacing='1.800px';c.font=`600 17px ${LX}`;c.fillText(a,0,0);c.letterSpacing='.800px';c.font=`500 14px ${LX}`;c.fillText(b,0,21)},{imp:.25});
  T.pies=noche?[['3 — MADRID. Verbena a medianoche.','Mírese al trasluz.',352],['Prohibido correr con la bandeja llena.','El toro no figura en el precio.',352],['Depósito legal: un churro.','Impreso y cosido en España.',250],['Se ruega no dar de merendar al toro.','Firmado: el resto de la postal.',352],['No doblar.','Bueno, un poco.',150]]
    :[['1 — MADRID. Churros para llevar.','Prohibido correr con la bandeja llena.',332],['Depósito legal: un churro.','Edición numerada. Falta el número.',300],['El fotógrafo también echó a correr.','Disculpen las molestias.',330],['Recuerdo de Madrid.','Del toro no se acuerda nadie.',250],['Escriba aquí su mensaje:','«Mamá: me sigue un toro».',250]];
  T.pies.forEach((q,i)=>pie('pie'+i,...q));
  /* ── bordado: suelo y objetos ── */
  T.borda('cenefa',[0,-1,96,22],[0,0],null,h=>{h.sat([[-6,4],[102,4]],9,9,P.cen,{sl:.5});for(let x=0;x<96;x+=24)h.seda(`M${x} 9h24q-3 11-12 11t-12-11z`,[x,9,24,12],P.cen,Math.PI/2,{len:8})});
  const lazo=curva([[9,14],[-20,4],[-13,-14],[0,-14]],18).concat(curva([[0,-14],[13,-14],[20,4],[-9,14]],18).slice(1));
  T.borda('churro',[-21,-22,21,22],[0,0],[[linea(lazo),noche?7:11]],h=>{if(!noche)h.sat(lazo,12.5,12.5,P.bom,{sl:.2});h.sat(lazo,8,8,noche?P.gold:'#b56c12',{sl:.62,sp:1.3,w:1.7})});
  const taza='M-17-12H17L12 13Q0 20-12 13Z';
  T.borda('taza',[-19,-32,28,20],[0,0],[[taza]],h=>{const as=curva([[14,-7],[27,-8],[24,8],[11,7]]);h.sat(as,5,5,noche?P.cream2:'#15305f');h.seda(taza,[-18,-13,36,32],noche?P.cream:P.indigo,0,{len:9});h.sat([[-16,-11],[16,-11]],5,5,tonoH(P.bom,.9),{sl:.4});h.sat(curva([[-10,0],[-2,8],[8,0]]),3,3,noche?P.car:P.cream);for(const x of[-6,5])h.sat(curva([[x,-17],[x-7,-22],[x+6,-25],[x,-31]]),2.4,1.8,noche?P.cream:P.indigo,{sl:.5})});
  T.imprime('tazaVacia',-22,-34,30,22,c=>agujeros(c,[[taza]],noche),{imp:0});
  // cafés y botijo no salen en estos dos niveles
  const mon=(id,f)=>T.borda(id,[-18,-18,18,18],[0,0],[[circ(0,0,17)]],h=>{h.seda(circ(0,0,17),[-17,-17,34,34],P.laton,(x,y)=>Math.atan2(y,x)+Math.PI/2,{len:9,w:1.3});h.sat(curva([[-13,0],[-13,-17.300],[13,-17.300],[13,0]],16).concat(curva([[13,0],[13,17.300],[-13,17.300],[-13,0]],16)),2.2,2.2,P.gold2,{sl:.5});f(h)});
  mon('fichaA',h=>{h.sat([[0,8],[0,-3]],6,6,P.cream);h.seda('M-9-1L0-11L9-1Z',[-9,-11,18,11],P.cream,Math.PI/2,{len:6})});
  mon('fichaM',h=>{h.seda('M-7 0H7L5 10H-5Z',[-7,0,14,10],P.barro,0,{len:6});h.seda(circ(0,-5,6),[-6,-11,12,12],P.car,.6,{len:5})});
  // caja de sifones (46×44)
  {const bx='M-23 0V-24H23V0Z',bot=x=>`M${x-7}-20V-34Q${x-7}-39 ${x-3}-41H${x+3}Q${x+7}-39 ${x+7}-34V-20Z`,s=[-15,0,15];
   T.borda('sifones',[-25,-50,27,2],[0,0],[[bx],...s.map(x=>[bot(x)])],h=>{s.forEach(x=>{h.seda(bot(x),[x-8,-42,16,24],P.glass,0,{len:9,w:1.2});h.sat([[x-1,-41],[x-1,-46],[x+6,-46]],5,4,P.plata);h.sat([[x-4,-35],[x-4,-26]],1.8,1.8,P.cream)});h.seda(bx,[-23,-24,46,24],P.teal,0,{len:16});for(const y of[-22.5,-12,-1.5])h.sat([[-23,y],[23,y]],4.4,4.4,P.gold,{sl:.5})})}
  // organillo (48×92)
  {const cu='M-24-14V-78Q-24-84-18-84H18Q24-84 24-78V-14Z',te='M-27-82H27L22-92H-22Z';
   T.borda('organillo',[-32,-95,34,3],[0,0],[[cu],[te],[circ(-13,-9,9)],[circ(13,-9,9)]],h=>{h.seda(cu,[-24,-84,48,70],P.car,0,{len:16,sh:(x)=>x>14?.82:1});h.seda(te,[-27,-92,54,10],P.teal,0,{len:12});h.seda('M-18-74H18V-44H-18Z',[-18,-74,36,30],P.cream,Math.PI/2,{len:9});for(let i=0;i<5;i++)h.sat([[-14+i*7,-70],[-14+i*7,-48-(i%2)*6]],4.4,3,i%2?P.indigo:P.gold);h.sat([[-24,-40],[24,-40]],4,4,P.gold,{sl:.5});h.sat([[-24,-17],[24,-17]],4,4,P.gold,{sl:.5});for(const[x,r]of[[0,8]])for(let i=0;i<6;i++){const a=i/6*TAU;h.sat([[x,-29],[x+Math.cos(a)*r,-29+Math.sin(a)*r]],2,5,P.cream)}h.sat([[-1,-29],[1,-29]],4,4,P.gold);
     for(const x of[-13,13]){h.seda(circ(x,-9,9),[x-9,-18,18,18],P.bom2,(a,b)=>Math.atan2(b+9,a-x)+Math.PI/2,{len:6});for(let i=0;i<6;i++){const a=i/6*TAU;h.sat([[x,-9],[x+Math.cos(a)*7,-9+Math.sin(a)*7]],1.8,1.8,P.gold)}}h.sat([[24,-60],[31,-60],[31,-68]],3.4,3.4,P.plata)})}
  // mantón tendido: hueco de 58
  {const po=[-46,46].map(x=>linea([[x,0],[x,-168]])),m='M-42-160Q0-146 42-160L40-92Q0-80-40-92Z';
   T.borda('manton',[-53,-172,53,2],[0,0],[[po[0],9],[po[1],9],[m]],h=>{for(const x of[-46,46]){h.sat([[x,0],[x,-168]],10,10,P.teal);h.sat([[x-1,-168],[x+1,-168]],12,12,P.gold)}h.sat([[-46,-162],[0,-152],[46,-162]],4,4,P.gold2,{sl:.6});
     h.seda(m,[-42,-162,84,82],noche?P.cream:P.car,(x)=>Math.PI/2+x*.006,{len:18});const F=noche?P.car:P.cream,F2=noche?P.indigo:P.gold;
     for(const[x,y,r,c]of[[-20,-126,12,F],[16,-116,14,F],[0,-140,7,F2],[27,-140,7,F2],[-31,-104,6,F2]]){for(let i=0;i<6;i++){const a=i/6*TAU;h.sat([[x,y],[x+Math.cos(a)*r,y+Math.sin(a)*r]],3,9,c)}h.sat([[x-2,y],[x+2,y]],4,4,P.gold)}
     for(const[a,b]of[[[-34,-112],[-26,-118]],[[31,-98],[21,-104]],[[2,-100],[7,-108]]])h.sat([a,b],2,7,P.teal)});
   T.cinta('fleco',noche?P.car:P.gold,.9,34,4,{sp:1.3,w:1.2})}
  // botijo
  {const b='M-13-6Q-15-24-5-28L-4-32H4L5-28Q15-24 13-6Q9 0 0 0T-13-6Z';T.borda('botijo',[-17,-41,19,2],[0,0],[[b]],h=>{h.sat(curva([[-6,-28],[-9,-42],[9,-42],[6,-28]]),4,4,P.barro,{sl:.3});h.sat([[8,-25],[15,-31]],6,4,P.barro);h.seda(b,[-15,-33,30,34],P.barro,(x,y)=>x*.05,{len:9,sh:(x)=>x>5?.84:1});h.sat(curva([[-12,-15],[0,-9],[12,-15]]),3,3,P.cream,{sl:.4})})}
  // maceta de geranios, entera y rota
  {const m='M-17-26H17L12 0H-12Z',fl=[[-10,-34],[2,-40],[12,-33],[-2,-30]];T.borda('maceta',[-23,-52,23,2],[0,0],[[m]],h=>{for(const[x,y]of[[-16,-28],[16,-28],[0,-34]])h.sat([[0,-24],[x,y]],3,9,P.hoja);h.seda(m,[-17,-26,34,26],P.barro,0,{len:10,sh:x=>x>7?.84:1});h.sat([[-18,-24],[18,-24]],7,7,P.barro);for(const[x,y]of fl){for(let i=0;i<5;i++){const a=i/5*TAU+x;h.sat([[x,y],[x+Math.cos(a)*7,y+Math.sin(a)*7]],2.5,6,P.car)}h.sat([[x-1.500,y],[x+1.500,y]],3,3,P.gold)}});
   const r1='M-26 0L-20-17L-8-10L-4 0Z',r2='M4 0L9-15L22-19L26 0Z';T.borda('macetaRota',[-30,-36,30,2],[0,0],[[r1],[r2]],h=>{for(const[x,y]of[[-9,-20],[8,-24],[-2,-14]])h.sat([[0,-3],[x,y]],3,8,P.hoja);h.seda(r1,[-26,-18,24,18],P.barro,.5,{len:8});h.seda(r2,[4,-20,22,20],P.barro,-.5,{len:8});for(const[x,y]of[[-8,-21],[9,-26]])for(let i=0;i<5;i++){const a=i/5*TAU+x;h.sat([[x,y],[x+Math.cos(a)*6,y+Math.sin(a)*6]],2.5,6,P.car)}})}
  // la churrería: meta con persiana
  {const lado='M-84 0V-190H-56V0Z',lad2='M56 0V-190H84V0Z',to='M-96-186H96L80-240H-80Z';T.borda('puesto',[-104,-300,104,2],[0,0],[[lado],[lad2],[to]],h=>{for(const[s,x]of[[lado,-84],[lad2,56]]){h.seda(s,[x,-190,28,190],P.teal,0,{len:12});for(let y=-176;y<-10;y+=42)h.sat([[x+14,y],[x+14,y+28]],10,10,P.cream2);h.sat([[x,-4],[x+28,-4]],8,8,P.gold,{sl:.4})}
     h.seda(to,[-96,-240,192,54],P.car,Math.PI/2,{len:22});for(let i=0;i<7;i+=2){const a=-96+i*27.400,b=-80+i*22.900;h.seda(`M${a}-186H${a+27.400}L${b+22.900}-240H${b}Z`,[a-4,-240,40,54],P.cream,Math.PI/2,{len:22})}for(let i=0;i<8;i++)h.seda(`M${-96+i*24}-187h24q-3 13-12 13t-12-13z`,[-96+i*24,-188,24,14],i%2?P.cream:P.car,Math.PI/2,{len:9});
     h.en(0,-266,0,h=>h.sat(lazo.map(([x,y])=>[x*1.7,y*1.7]),13,13,P.gold,{sl:.62,sp:1.300,w:1.700}))});
   T.borda('persiana',[-56,-190,56,2],[0,0],null,h=>{for(let y=-184;y<0;y+=12)h.sat([[-56,y],[56,y]],12,12,(y/12|0)%2?P.plata:tonoH(P.plata,.86),{});h.sat([[-20,-8],[20,-8]],7,7,P.gold,{sl:.5})})}
  /* ── Chispa ── */
  T.cinta('cPiel',P.skin,0,48,8).cinta('cPiel2',P.skin2,0,48,8).cinta('cMedia',P.indigo,0,48,10).cinta('cMedia2',tonoH(P.indigo,.8),0,48,10).cinta('cTrenza',P.hair,.62,64,11,{sp:1.4,w:1.8}).cinta('cPata',P.bom,0,64,24).cinta('cPata2',P.bom2,0,64,24).cinta('cRabo',P.bom,.6,48,8).cinta('cCap',P.cream,0,40,14).cinta('cCap2',P.cream2,0,40,14).cinta('cRoja',P.car,0,24,10).cinta('cNegra',P.bom2,0,24,8).cinta('cOro',P.gold,.55,48,8);
  T.borda('zapato',[-7,-7,14,5],[0,0],[['M-5-5H4Q13-4 12 4H-6Z']],h=>h.seda('M-5-5H4Q13-4 12 4H-6Z',[-6,-5,19,9],P.car2,0,{len:7,w:1.2}));
  T.borda('mano',[-4,-4,4,4],[0,0],[[circ(0,0,3.6)]],h=>h.seda(circ(0,0,3.6),[-4,-4,8,8],P.skin,.6,{len:4,w:1.1}));
  {const sk='M-7-56H9Q12-44 24-30Q20-24 14-27Q10-21 3-25Q-3-19-9-24Q-15-19-20-25Q-26-24-27-30Q-12-44-7-56Z';
   T.borda('falda',[-29,-58,27,-17],[1,-56],[[sk]],h=>{h.seda(sk,[-28,-58,54,40],P.car,(x)=>Math.PI/2-x*.022,{len:10,w:1.2});h.sat(curva([[-15,-42],[0,-36],[17,-43]]),4.6,4.6,P.cream,{sl:.4});h.sat(curva([[-24,-31],[0,-24],[21,-32]]),4.6,4.6,P.cream,{sl:.4})})}
  T.borda('torso',[-10,-72,12,-52],[1,-56],[['M-8-70H9L10-54H-8Z']],h=>{h.seda('M-8-70H9L10-54H-8Z',[-9,-71,20,18],P.cream,0,{len:8,w:1.2});h.sat([[1,-68],[1,-56]],2,2,P.car,{sl:.5});h.sat([[-8,-55],[10,-55]],3.4,3.4,P.gold,{sl:.5})});
  {const hd='M-11.500-83A13 13.500 0 1 1 14.500-83A13 13.500 0 1 1-11.500-83Z';
   T.borda('cabeza',[-17,-114,18,-68],[1,-71],[[hd],[circ(-4,-103,7.500)]],h=>{h.seda(hd,[-13,-98,29,30],P.skin,.2,{len:7,w:1.2});h.seda('M-13-78C-18-101 7-106 16-92C9-92 3-93-1-85C-3-78-9-71-13-78Z',[-18,-104,36,34],P.hair,(x)=>.5+x*.03,{len:9,w:1.9});h.seda(circ(-4,-103,7.200),[-12,-111,16,16],P.hair,(x,y)=>Math.atan2(y+103,x+4)+1.57,{len:7,w:1.7});for(let i=0;i<6;i++){const a=i/6*TAU;h.sat([[-12,-95],[-12+Math.cos(a)*5,-95+Math.sin(a)*5]],2,5,P.car)}h.sat([[-13,-95],[-11,-95]],2.600,2.600,P.gold);h.sat([[-1,-79],[-1,-76]],3,3,P.gold);h.sat([[1,-77],[4,-77]],3,3,tonoH(P.skin,1.12))})}
  T.borda('ojo',[-6,-7,6,7],[0,0],null,h=>h.seda(circ(0,0,4.600,5.600),[-5,-6,10,12],P.cream,1.5,{len:4,w:1}));
  T.borda('pupila',[-3.500,-4,3.500,4],[0,0],null,h=>h.seda(circ(0,0,2.500,3.300),[-3,-4,6,8],P.tinta,0,{len:3,w:1}));
  T.borda('ojoG',[-10,-12,10,12],[0,0],null,h=>{h.seda(circ(0,0,8.500,10.500),[-9,-11,18,22],P.cream,1.5,{len:7,w:1.1})});
  T.borda('pupilaG',[-6,-7,6,7],[0,0],null,h=>{h.seda(circ(0,0,4.600,5.800),[-5,-6,10,12],P.tinta,0,{len:5,w:1.1});h.sat([[-1.500,-2.500],[-.5,-2.500]],2.600,2.600,P.cream)});
  T.borda('bocaO',[-5,-5,5,5],[0,0],null,h=>h.seda(circ(0,0,3.400,3.800),[-4,-4,8,8],P.car2,0,{len:4,w:1}));
  T.borda('bocaR',[-8,-3,8,7],[0,0],null,h=>h.seda('M-6-1Q0 1 6-1Q5 6 0 6T-6-1Z',[-6,-1,12,8],P.car2,0,{len:5,w:1}));
  T.borda('bocaS',[-6,-3,6,4],[0,0],null,h=>h.sat(curva([[-4,-1],[0,2],[4,-1]]),2.400,2.400,P.car2));
  T.borda('bandeja',[-37,-5,37,5],[0,0],[[linea([[-34,0],[34,0]]),6]],h=>{h.sat([[-35,0],[35,0]],7,7,P.plata,{sl:.15});h.sat([[-24,-1.500],[4,-1.500]],1.800,1.800,P.cream)});
  /* ── Bombón: hocico en x=0, suelo en y=0 ── */
  {const body='M-216-62C-224-120-196-164-138-166C-96-168-64-150-50-122C-42-100-44-70-62-54C-92-34-176-32-200-44C-212-50-215-56-216-62Z',flow=(x,y)=>Math.atan2((y+92)*1.25,x+130)+Math.PI/2;
   T.borda('cuerpo',[-222,-169,-44,-33],[-130,-60],[[body]],h=>{h.seda(body,[-226,-170,190,142],P.bom,flow,{len:26,w:1.5,sh:(x,y)=>y>-62?.8:y<-140?1.2:1});const a=[];for(let i=0;i<70;i++){const t=i/70*TAU*1.6,r=4+i*.42;a.push([-150+Math.cos(t)*r*1.25,-108+Math.sin(t)*r*.86])}h.sat(a,6,4,P.cream,{sl:.5})})}
  {const head='M-66-112C-70-140-44-150-22-140C-6-132-2-118 4-108C12-94 4-72-16-70C-44-66-62-84-66-112Z',mz='M-14-112C-2-118 13-106 11-90C9-73-10-69-21-75C-31-84-28-106-14-112Z';
   T.borda('testa',[-84,-152,14,-66],[-56,-104],[[head]],h=>{h.seda(head,[-70,-150,80,86],P.bom,(x,y)=>Math.atan2(y+108,x+34)+Math.PI/2,{len:18,w:1.35,sh:(x,y)=>y<-130?1.2:1});h.sat([[-56,-134],[-78,-143]],14,5,P.bom2);h.sat([[-58,-135],[-72,-141]],6,2,P.muz);h.seda(mz,[-30,-118,42,50],P.muz,1.2,{len:9});h.sat([[-7,-102],[-6,-97]],4,4,P.bom2);h.sat([[3,-101],[4,-96]],3.600,3.600,P.bom2);for(const[x,y]of[[-42,-142],[-32,-147],[-22,-143]])h.sat(curva([[x-5,y+4],[x-6,y-8],[x+5,y-6],[x+3,y+5]],14),6,6,P.gold)});
   T.borda('sonrisa',[-24,-88,8,-70],[-56,-104],null,h=>h.sat(curva([[-20,-84],[-8,-74],[4,-85]]),3.400,3,P.bom2));
   T.borda('morro',[-24,-90,10,-62],[-56,-104],null,h=>{const m='M-21-84Q-8-80 6-85Q4-65-8-64Q-20-66-21-84Z';h.seda(m,[-22,-86,30,24],P.car2,0,{len:8});h.sat([[-13,-69],[-3,-69]],7,7,P.car)});
   const cb=curva([[-24,-138],[-14,-158],[-2,-160],[4,-178]]),cf=curva([[-46,-140],[-54,-164],[-38,-174],[-34,-192]]);
   T.borda('cuernoB',[-32,-182,12,-134],[-56,-104],[[linea(cb),9]],h=>h.sat(cb,11,4,P.horn2,{sl:.35}));T.borda('cuernoF',[-60,-196,-26,-134],[-56,-104],[[linea(cf),10]],h=>h.sat(cf,12,4.500,P.horn,{sl:.35}))}
  T.borda('pezu',[-12,-8,14,8],[0,0],[['M-10-6H9L12 6H-11Z']],h=>h.seda('M-10-6H9L12 6H-11Z',[-11,-6,24,13],P.horn,0,{len:8}));
  T.borda('mecha',[-10,-14,10,14],[0,0],[['M0-12Q10 0 6 12Q0 15-6 12Q-10 0 0-12Z']],h=>h.seda('M0-12Q10 0 6 12Q0 15-6 12Q-10 0 0-12Z',[-10,-12,20,27],P.bom2,1.570,{len:12}));
  T.borda('cencerro',[-11,-4,11,24],[0,0],[['M-6 0H6L10 18H-10Z']],h=>{h.seda('M-6 0H6L10 18H-10Z',[-10,0,20,18],P.laton,0,{len:8});h.sat([[-1.500,20],[1.500,20]],4.500,4.500,P.gold2);h.sat([[-9,16],[9,16]],3,3,P.gold2)});
  T.borda('corazon',[-11,-11,11,11],[0,0],null,h=>h.seda('M0 9C-14-1-8-10-1-5C6-11 13-2 0 9Z',[-11,-10,22,20],P.car,.8,{len:7}));
  /* ── aguja, botón y rótulos ── */
  T.borda('aguja',[-22,-4,22,4],[0,0],null,h=>{h.sat([[-20,0],[20,0]],4.400,1.600,P.plata,{sl:.2});h.sat([[-17,0],[-13,0]],1.600,1.600,P.tinta)});
  T.borda('boton',[-13,-13,13,13],[0,0],[[circ(0,0,12)]],h=>{h.seda(circ(0,0,12),[-12,-12,24,24],P.bom,(x,y)=>Math.atan2(y,x)+1.570,{len:8});for(const[x,y]of[[-3.500,-3.500],[3.500,-3.500],[-3.500,3.500],[3.500,3.500]])h.sat([[x-.8,y],[x+.8,y]],2.800,2.800,P.cream)});
  T.borda('puntada',[-6,-2.500,6,2.500],[0,0],null,h=>h.sat([[-5,0],[5,0]],3.600,3.600,P.car,{sl:1.200}));
  T.borda('bandera',[-3,-34,22,2],[0,0],null,h=>{h.sat([[0,0],[0,-32]],3.400,3.400,P.gold,{});h.seda('M1-32L20-25L1-17Z',[0,-32,21,16],P.car,0,{len:8})});
  const mide=nuevoLienzo(8,8),rot=(id,s,z,col,f=LT,pr=0)=>{const fo=`${f===LT?'italic 400':'800'} ${z}px ${f}`;mide.font=fo;const w=mide.measureText(s).width,b=[-w/2-z*.12,-z*.92,w/2+z*.2,z*.36];
    T.ps.push(id);T.sed.mas(id,b[0],b[1],b[2],b[3],(A,H,k)=>{A.textAlign='center';new Hilo(A,H,k,z|0).texto(s,0,0,fo,col,1.2,[b[0],b[1],b[2]-b[0],b[3]-b[1]],{len:z*.34,w:z>36?1.75:1.4})},{pr});
    T.imp.mas(id+'_o',b[0]-3,b[1]-3,b[2]+3,b[3]+3,c=>{c.textAlign='center';c.font=fo;c.lineJoin='round';c.strokeStyle=noche?'rgba(6,12,20,.86)':'rgba(255,250,236,.94)';c.lineWidth=z*.2;c.strokeText(s,0,0);c.setLineDash([.01,4.600]);c.lineCap='round';c.lineWidth=2.600;c.strokeStyle=noche?'#ffd08a':'rgba(74,48,28,.6)';c.strokeText(s,0,0)},{imp:0,pr});T['w_'+id]=w};
  T.rot=rot;for(let i=0;i<10;i++)rot('n'+i,String(i),36,P.txt,LX);
  for(const[id,s,z]of[['tOle','¡Olé!',66],['tAy','¡Ay!',46],['tEmb','¡Embestida!',46],['tFaltan','Te faltan churros',32],['tMer','¡A merendar!',38],['tSalta','¡Salta!',50],['tTaza1','Una taza',36],['tTaza2','¡Dos tazas!',38],['tTaza3','¡Las tres tazas!',42],['tPor','¡Por los pelos!',36]])rot(id,s,z,P.txt,LT,1);
  portadaPiezas(T,P,noche,rot);
  return T}
