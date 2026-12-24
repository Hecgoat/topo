// Compañeros y rivales con criterio, y acciones nuevas: mismo dato, mismo resultado; nadie fuera del campo.
const C=require('../../partido/campo-motor.js');let mal=0,n=0;const k={};
const T=['organizado','banda','fondo','contra','robo','frontal','salida','cerrado'];
for(let i=1;i<=80;i++){const o={tipo:T[i%8],pos:i%2?'DEL':'MED',def:{linea:'media',dibujo:'4-4-2'},ata:{dibujo:'4-3-3'},semilla:i,nivel:3,hab:{},con:true,iq:{mios:3,ellos:4,lazos:{u7:-.8},lee:i%3?null:'fondo'}},S=C.crea(o),m=C.yo(S),q=S.P.find(p=>p.id==='u4');
 for(const f of [()=>C.hueco(S,{x:Math.min(102,m.x+14),y:m.y}),()=>C.pared(S,q.id),()=>C.conduce(S,[{x:Math.min(103,m.x+12),y:m.y}])]){let a=f(),b=f();if(a.k==='pierde'&&a.S.own!==m.id){a=C.muerde(a.S);b=C.muerde(b.S)}n++;k[a.k]=(k[a.k]||0)+1;if(a.k!==b.k||JSON.stringify(a.S.P)!==JSON.stringify(b.S.P))mal++;if(a.S.P.some(p=>!(p.x>=0&&p.x<=105&&p.y>=0&&p.y<=68)))mal++}
 const D=C.crea({...o,pos:'DEF',con:false,iq:{mios:3,ellos:3}}),y=C.yo(D),g=C.gira({...D,own:y.id},{linea:'media'},{dibujo:'4-3-3'}).S;if(C.yo(g).t!==0||g.own!==y.id||g.P.filter(p=>!p.t).length!==11)mal++}
console.log(mal?'FALLA '+mal:'PASS '+n+' '+JSON.stringify(k));process.exit(mal?1:0);
