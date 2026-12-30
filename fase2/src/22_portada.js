/* ───────────────────────── portada: el título y los tres mordiscos de la última «a» ───────────────────────── */
function portadaPiezas(T,P,noche,rot){
  const z=150;rot('titulo','Carrerill',z,P.txt,LT,0);
  const m=nuevoLienzo(8,8);m.font=`italic 400 ${z}px ${LT}`;const w=m.measureText('a').width;T.wa=w;T.wt=T.w_titulo;T.alC=m.measureText('C').actualBoundingBoxAscent;
  const M=[[],[[.98,-.30,.17],[.92,-.52,.13]],[[.98,-.30,.17],[.92,-.52,.13],[.72,-.22,.17],[.7,-.5,.16],[.95,-.02,.12]]];
  for(let i=0;i<3;i++){const b=[-w/2-18,-z*.92,w/2+30,z*.36],muerde=c=>{c.globalCompositeOperation='destination-out';for(const[x,y,r]of M[i]){c.beginPath();for(let q=0;q<4;q++){const a=q/4*TAU;c.moveTo(x*z*.62-w/2+Math.cos(a)*r*z*.34+r*z*.8,y*z+Math.sin(a)*r*z*.34);c.arc(x*z*.62-w/2+Math.cos(a)*r*z*.34,y*z+Math.sin(a)*r*z*.34,r*z*.8,0,TAU)}c.fill()}c.globalCompositeOperation='source-over'},id='a'+i;
    T.ps.push(id);T.sed.mas(id,b[0],b[1],b[2],b[3],(A,H,k)=>{A.textAlign='center';new Hilo(A,H,k,150).texto('a',0,0,m.font,P.txt,1.2,[b[0],b[1],b[2]-b[0],b[3]-b[1]],{len:50,w:1.75});muerde(A)});
    T.imp.mas(id+'_o',b[0]-3,b[1]-3,b[2]+3,b[3]+3,c=>{c.textAlign='center';c.font=m.font;c.strokeStyle=noche?'rgba(6,12,20,.86)':'rgba(255,250,236,.94)';c.lineWidth=z*.2;c.strokeText('a',0,0);c.setLineDash([.01,4.6]);c.lineWidth=2.6;c.strokeStyle=noche?'#ffd08a':'rgba(74,48,28,.6)';c.strokeText('a',0,0);c.setLineDash([]);muerde(c)},{imp:0})}
}
