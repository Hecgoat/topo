// Partido por decisiones dentro de la carrera: motor determinista, guion y consecuencias.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const C=require('../../partido/campo-motor.js'),SIT=require('../../partido/momentos.js');globalThis.CAMPO=C;globalThis.MOMENTOS=SIT;
const D=require('../../partido/desmarque.js');
const riv={linea:'alta',hombre:true,presion:true,junto:false};
for(const pos of ['DEL','MED','DEF','POR'])for(let i=1;i<=60;i++){
 const tipo=['organizado','banda','fondo','contra','robo','frontal'][i%6],o={tipo,pos,def:riv,ata:{},semilla:i,vel:1,nivel:1+i%5,hab:{ritmo:60+i%35,tiro:70,pase:70,defensa:70,reflejos:80}};
 const corre=()=>{const S=C.crea(o),y=C.yo(S),pts=[{x:Math.min(104,y.x+4),y:y.y+3},{x:Math.min(104,y.x+9),y:y.y-2}];return pos==='DEL'||pos==='MED'?C.desmarque(S,pts):C.defiendes(S,pts)};
 const a=corre(),b=corre();assert.equal(JSON.stringify(a.S.P),JSON.stringify(b.S.P));assert.equal(a.k,b.k);assert.equal(a.S.P.length,22);
 for(const p of a.S.P)assert(p.x>=-1&&p.x<=106&&p.y>=-1&&p.y<=69,pos+tipo+i);
}
console.log('PASS 240 jugadas: misma decisión, mismo resultado, nadie fuera del campo.');
for(const pos of ['DEL','MED','DEF','POR']){
 const j=D.nuevo({pos,vistas:SIT.filter(s=>s.pos===pos).slice(0,3).map(s=>s.id),sin:['penal'],riv,mio:riv,molestia:72});
 assert(j.guion.length>=(pos==="DEL"?19:pos==="MED"?21:20)&&j.guion.length<=23);assert.equal(j.guion.filter(x=>x.q==='molestia').length,1);assert(j.guion.every((x,i,a)=>!i||x.min>=a[i-1].min));
 assert(!j.orden.includes('penal'));assert.equal(new Set(j.orden).size,j.orden.length);assert(j.orden.length>=3);assert.deepEqual(JSON.parse(JSON.stringify(j)),j);
 const s=D.nuevo({pos,riv,mio:riv,desde:68});assert(s.guion[0].min===68&&s.guion.every(x=>x.min>=68)&&s.guion.length>=4);
}
console.log('PASS guion completo, entrada desde el banquillo, molestia y guardado.');
const h=fs.readFileSync(__dirname+'/../../carrera.html','utf8'),js=h.match(/<script>\s*\{[\s\S]*?<\/script>/)[0].slice(8,-9),window={addEventListener(){}};
const ctx={console,window,matchMedia:()=>({matches:true}),localStorage:{getItem:()=>null,setItem(){},removeItem(){}},document:{getElementById:()=>null},location:{protocol:'http:'},AbortController,AbortSignal,setTimeout,clearTimeout,crypto:crypto.webcrypto,fetch:async()=>{throw Error('offline')}};
vm.createContext(ctx);for(const f of ['jugadas','tactica'])vm.runInContext(fs.readFileSync(__dirname+'/../../partido/'+f+'.js','utf8'),ctx);ctx.TACTICA=window.TACTICA;ctx.JUGADAS=window.JUGADAS;ctx.ESPECIALIDAD=window.ESPECIALIDAD;vm.runInContext(js.replace(/render\(\);\s*\}\s*$/,'}'),ctx);
const c=window.__car;c.S={v:1,code:'ABCDE',rs:9,q:[],p:{name:'T',nat:'Argentina',club:'Barcelona',pos:'DEL',style:0,foot:'Diestro',dorsal:9,age:19,year:2026,ovr:74,form:75,moral:70,fame:15,cash:.05,ctr:3,clubs:[],yearsClub:1,height:182,body:'fuerte'},hist:[],tro:[],hl:[],flags:{},cur:{week:3,extraRisk:0},mode:'intensa',fin:false};
const nuevo=()=>{const m=c.matchInit({t:'km',ctx:'liga',opponent:'Getafe'});m.mode='interactive';return m},R=(m,r)=>c.matchPlay(m,{tactical:true,vivo:true,nombre:'Contraataque',t:'x',txt:'y',fatigue:0,trust:0,tag:'definicion',impact:{},...r});
let m=nuevo();R(m,{goal:true,ok:true});assert.deepEqual([...m.score],[1,0]);assert.equal(m.goals,1);const n=m.rating;R(m,{assist:true,ok:true,tag:'pase'});assert.equal(m.assists,1);assert(m.rating>n);
R(m,{teamGoal:true,ok:true});assert.deepEqual([...m.score],[3,0]);assert.equal(m.goals,1);R(m,{conceded:true,lost:true});assert.deepEqual([...m.score],[3,1]);R(m,{yellow:true});assert(!m.sub);R(m,{yellow:true});assert(m.red&&m.sub);assert.equal(c.S.cur.susp,1);
console.log('PASS goles, asistencias, nota, segunda amarilla y sanción en la carrera.');
{
 // Temporada: pocos partidos grandes, todas las jornadas cubiertas y las copas en su sitio.
 for(const [club,rival] of [['Barcelona','Real Madrid'],['River Plate','Boca Juniors'],['Wolfsburgo','']]){
  c.S.p.club=club;c.S.p.pos='MED';c.S.cur={week:1,extraRisk:0,weekly:true,totalWeeks:0};c.S.q=[{t:'schedule'}];c.STEPS.schedule(c.S.q[0]);
  const q=c.S.q.slice(1),W=c.S.cur.totalWeeks,dias=q.flatMap(x=>x.t==='hub'?[x.w]:x.t==='tramo'?Array.from({length:x.a-x.de+1},(_,i)=>x.de+i):[]);
  assert.deepEqual(dias,Array.from({length:W},(_,i)=>i+1));const g=q.filter(x=>x.t==='hub');assert(g.length>=5&&g.length<=8,club+g.length);assert(g.every(x=>x.clave));assert.equal(g.at(-1).w,W);
  if(rival)assert(g.some(x=>x.clave==='clasico'||x.clave==='ultima'));assert.equal(q.filter(x=>x.t==='cup').length,4);assert.equal(q.at(-1).t,'sim');
 }
 console.log('PASS temporadas con 5 a 8 partidos grandes y sin jornadas perdidas.');
}
{
 const hab={ritmo:75,tiro:80,pase:75,defensa:75,reflejos:75,fisico:75},n={gol:0,fallo:0};
 for(let i=1;i<=200;i++){const S=C.parado({tipo:i%2?'penal':'directa',semilla:i,nivel:3,hab}),y=C.yo(S),o={y:34+(i%4<2?2.8:-2.8),z:1.2,c:i%3-1,g:'colocado'},a=C.remate(S,y,o),b=C.remate(S,y,o);assert.equal(JSON.stringify(a.f),JSON.stringify(b.f));assert.equal(a.gol,b.gol);a.gol?n.gol++:n.fallo++;
  assert.equal(C.remate(S,y,{y:39,z:3.4,c:0,g:'colocado'}).gol,undefined);const A=C.amenaza({semilla:i,hab,nivel:3,T:.55,gy:34});assert(Math.hypot(A.y-A.zy,A.z-A.zz)<=A.ru+.35);}
 assert(n.gol>40&&n.fallo>40);
 for(let i=1;i<=100;i++)for(const m of ['pie','apoyo','espacio','palo','banda',{x:80,y:30}]){const S=C.crea({tipo:'organizado',pos:'DEL',def:riv,ata:{},semilla:i,hab,nivel:3}),a=C.pide(S,m);assert(['recibes','pierde','niega'].includes(a.k));assert.equal(a.k,C.pide(S,m).k)}
 console.log('PASS tiros dibujados, paradas y pedir el balón: sin azar oculto.');
}
