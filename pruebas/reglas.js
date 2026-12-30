// extrae la lógica pura (utilidades, niveles, Run y piloto automático) de un HTML del juego
const fs=require('fs');
module.exports=f=>{const L=fs.readFileSync(f,'utf8').split('\n');
 const a=L.findIndex(l=>l==="'use strict';"),b=L.findIndex(l=>/pinceles|motor de dibujo/.test(l));
 return new Function('matchMedia','document',L.slice(a,b).join('\n')+';return{PL,CH,gen,level,Run,bot,pos,HT,DT,rng,N,lerp,clamp}')(()=>({matches:false}),{})};
