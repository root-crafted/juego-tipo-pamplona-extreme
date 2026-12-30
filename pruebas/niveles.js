// estado inicial: resultado de juego.sim en los 32 niveles (normal y tranquilo) + huella del generador y de la física
const path=require('path'),fs=require('fs'),G=require('./reglas')(path.resolve(process.argv[2]||path.join(__dirname,'../fase2/carrerilla.html')));const {Run,bot,level,DT}=G;
const fnv=()=>{let h=0x811c9dc5;return{a(s){for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)}},get v(){return(h>>>0).toString(16).padStart(8,'0')}}};
const lev=(n,calm)=>{const l=level(n,calm),h=fnv();for(const o of l.ob)if(o.k!=='H')h.a(`${o.k},${o.x.toFixed(4)},${o.y.toFixed(4)},${o.w};`);h.a(l.end.toFixed(4));return h.v};
const sim=(n,o)=>{const r=new Run(n,o),h=fnv();let i=0,minGap=1e9;while(r.st==='run'&&i++<24000){r.step(bot(r));minGap=Math.min(minGap,r.gap);h.a(`${r.x.toFixed(3)},${r.y.toFixed(3)},${r.gap.toFixed(3)}`);for(const e of r.ev.splice(0))if(e[0]!=='hint')h.a(e[0])}
 return{n:n+1,st:r.st,t:+r.t.toFixed(2),hits:r.hits,cups:r.cups,got:r.got,tot:r.tot,oles:r.oles,x:Math.round(r.x),minGap:Math.round(minGap),nivel:lev(n,!!o.calm),traza:h.v}};
const out={normal:[],tranquilo:[],sinFin:[]};for(let n=0;n<32;n++){out.normal.push(sim(n,{}));out.tranquilo.push(sim(n,{calm:true}))}
for(const seed of [1,2,3]){const r=new Run(0,{mode:'end',seed}),h=fnv();while(r.sN<12)r.more();for(const o of r.ob)if(o.k!=='H')h.a(`${o.k},${o.x.toFixed(4)},${o.y},${o.w};`);out.sinFin.push({seed,orden:r.order.join(''),huella:h.v})}
const ini=JSON.parse(fs.readFileSync(path.join(__dirname,'../auditoria/datos/niveles.json'),'utf8')),dif=Object.keys(ini).flatMap(k=>ini[k].filter((q,i)=>JSON.stringify(q)!==JSON.stringify(out[k][i])).map(q=>k+' '+(q.n||q.seed)));
const f=a=>({gana:a.filter(q=>q.st==='win').length,tropiezos:a.reduce((s,q)=>s+q.hits,0),tazas:a.reduce((s,q)=>s+q.cups,0),oles:a.reduce((s,q)=>s+q.oles,0),segundos:Math.round(a.reduce((s,q)=>s+q.t,0))});console.log('normal',f(out.normal),'tranquilo',f(out.tranquilo),out.sinFin);
console.log(dif.length?'CAMBIAN: '+dif.join(', '):'idéntico al estado inicial');process.exitCode=dif.length?1:0;
