const assert=require('node:assert/strict');require('./partido/tactica.js');const T=global.TACTICA;
assert.equal(T.STYLES.length,5);
const a=T.philosophy('Arsenal',2026,1,0),b=T.philosophy('Arsenal',2026,80,-1),c=T.philosophy('Arsenal',2026,80,1);
assert(b.line>a.line);assert(c.line<a.line);assert(b.press>a.press);
assert(T.offside({x:80,y:34},{x:70,y:34},[{x:101},{x:76},{x:70}]));assert(!T.offside({x:80,y:34},{x:85,y:34},[{x:101},{x:76},{x:70}]));
assert(T.lane({x:20,y:34},{x:60,y:34},[{x:40,y:34}]).risk>.9);
assert(T.lane({x:20,y:34},{x:60,y:34},[{x:40,y:60}]).risk===0);
function resolveAll(s,prefer=true){
 let count=0;while(!s.result&&count++<25){
  const rec=T.recommend(s);assert(rec,'recommendation required');
  if(s.phase==='move')T.runMove(s,prefer?rec.target:T.movementChoices(s).at(-1).target);
  else if(s.phase==='ball')T.evaluate(s,'pass',T.options(s)[0]?.p.id||s.us.find(x=>x!==s.me).id);
  else if(s.phase==='set')T.evaluate(s,prefer?rec.action:s.set.options.at(-1).id);
  else if(s.phase==='follow'||s.phase==='support')T.evaluate(s,s.linkSteps<3?'return':'holdshape');
  else if(s.phase==='defend')T.evaluate(s,prefer?rec.action:s.role==='POR'?'hold':'cover');
  else throw Error(s.phase);
 }
 assert(s.result&&Number.isFinite(s.result.fatigue));assert(Number.isFinite(s.result.trust));return count;
}
let totals={},links=0;
for(const pos of ['DEL','MED','DEF','POR'])for(let i=0;i<60;i++){
 const rival=['Bayern Múnich','Atlético de Madrid','Barcelona','PSG','Arsenal','Chelsea'][i%6];
 const s=T.create({us:'Arsenal',them:rival,year:2026,minute:12+i,diff:0,pos,mode:pos==='POR'?'gk':pos==='DEF'?'block':'pass',tag:'pase',title:'Jugada',index:i,num:9,stats:{ritmo:75,pase:75,tiro:75,defensa:75,reflejos:75},fitness:83});
 assert.equal(s.us.length+s.foes.length,22);assert.equal(s.us.filter(x=>x.me).length,1);
 const n=resolveAll(s,i%2===0);if(n>2)links++;totals[s.result.t]=(totals[s.result.t]||0)+1;
}
assert(links>30);console.log('PASS 240 jugadas encadenadas,',links,'con más de dos decisiones',totals);
assert.equal(T.philosophy('PSG',2026).coach,'Luis Enrique');
assert.equal(T.philosophy('Bayern Múnich',2026).coach,'Vincent Kompany');
assert.equal(T.philosophy('Atlético de Madrid',2026).coach,'Diego Simeone');
assert.notEqual(T.roleFor(T.philosophy('PSG',2026),'DEL'),T.roleFor(T.philosophy('Barcelona',2026),'DEL'));
assert.notEqual(T.roleFor(T.philosophy('PSG',2026),'MED'),T.roleFor(T.philosophy('Bayern Múnich',2026),'MED'));
assert.equal(T.philosophy('Otro club',2026).documented,false);
console.log('PASS perfiles y roles documentados');
const mk=(pos,index=0)=>T.create({us:'PSG',them:'Bayern Múnich',year:2026,minute:24,diff:0,pos,style:0,mode:pos==='DEF'?'block':'pass',tag:'pase',title:'Jugada',index,num:10,stats:{ritmo:78,tiro:78,pase:83,defensa:82,reflejos:82,fisico:77},fitness:83});
assert(T.movementChoices(mk('DEL')).some(x=>x.n==='Arrastre'));
assert(T.movementChoices(mk('MED')).some(x=>x.n==='Tercer hombre'));
assert(T.movementChoices(mk('DEF')).some(x=>x.n==='Seguir al desmarque'));
assert(T.movementChoices(mk('POR')).some(x=>x.n==='Cubrir primer palo'));
assert.equal(mk('POR',1).phase,'ball');
for(const a of ['pass','through','loft','wall','cross','shield','placed','power','chip']){
 const s=mk('DEL');s.phase='ball';s.holder=s.me;s.ball={x:s.me.x,y:s.me.y};s.rng=()=>0;
 const opt=T.options(s)[0];const r=T.evaluate(s,a,opt?.p.id);
 if(!r)resolveAll(s);else assert(Number.isFinite(r.fatigue),a);
}
for(const pos of ['DEF','MED','DEL','POR']){
 const acts=pos==='POR'?['close','hold','sweep','catch','parry']:['press','intercept','delay','mark','block','tackle','cover'];
 for(const a of acts){const s=mk(pos,2);T.runMove(s,T.movementChoices(s)[0].target);assert.equal(s.phase,'defend');T.evaluate(s,a);if(!s.result)resolveAll(s);assert(s.result);}
}
console.log('PASS libertad por posición, distribución, pase y remate, defensa');


// ===== Beta 9.1: variedad, memoria del rival, lecturas y balón parado =====
require('node:vm');global.window=global;require('./partido/jugadas.js');
const base={us:'Arsenal',year:2026,diff:0,style:0,num:9,stats:{ritmo:75,pase:75,tiro:75,defensa:75,reflejos:75,fisico:72},fitness:84,strength:4,rivalStrength:4};
const rivals=['Bayern Múnich','Atlético de Madrid','Barcelona','PSG','Chelsea','Getafe','Boca Juniors','Porto'];
const seen=new Set();let same=0,pairs=0,truth=0,tells=0;const inside=p=>p.x>=0&&p.x<=105&&p.y>=0&&p.y<=68;
for(const pos of ['DEL','MED','DEF','POR'])for(let g=0;g<120;g++){
 let mem={},prev=null;
 for(let i=0;i<5;i++){
  const k=global.JUGADAS[pos][(g*5+i*3)%global.JUGADAS[pos].length];
  const s=T.create({...base,them:rivals[g%8],minute:8+i*18,pos,mode:k.s.mode,clear:k.s.clear,tag:k.tag,title:k.n,index:i,memory:mem});
  assert([...s.us,...s.foes].every(inside),'jugador fuera del campo en '+s.scenario);assert.equal(new Set(s.us.map(p=>p.n)).size,11);
  if(s.attack&&!s.set)assert(!T.offside(s.me,s.ball,s.foes)||s.me.x<=s.ball.x,'empieza en fuera de juego: '+s.scenario);
  if(s.intent){tells++;if(s.told===s.intent)truth++;}
  resolveAll(s,g%2===0);assert([...s.us,...s.foes].every(inside),'fuera del campo al terminar '+s.scenario0);
  assert(s.result.mission&&typeof s.result.mission.ok==='boolean');
  if(!s.set){seen.add(s.scenario0);if(prev){pairs++;if(prev===s.scenario0)same++}prev=s.scenario0}
  for(const h in s.result.habits)mem[h]=[...(mem[h]||[]),...s.result.habits[h]].slice(-8);
 }
}
assert(seen.size>=18,'pocas situaciones: '+seen.size);assert(same/pairs<.06,'se repite '+same/pairs);assert(truth/tells>.62&&truth/tells<.8,'pistas '+truth/tells);
console.log('PASS variedad:',seen.size,'situaciones, repetición seguida',(100*same/pairs).toFixed(1)+'%, pistas ciertas',(100*truth/tells).toFixed(0)+'%');
// Leer bien el gesto rinde más que leerlo mal, desde la misma posición.
const d=mk('DEF',2);d.intent='espacio';const good=T.defenseQuality(d,'cover');d.intent='tiro';assert(T.defenseQuality(d,'cover')<good);
// Repetir el mismo desmarque cuesta; cambiar premia.
const rep=(mem,n=400)=>{let ok=0,t=0;for(let i=0;i<n;i++){const s=T.create({...base,them:'Barcelona',minute:i%90,pos:'DEL',mode:'shoot',tag:'definicion',title:'J'+i,index:0,memory:{move:mem}});const c=T.rankChoices(s).find(c=>T.preview(s,c.target).len>3&&c.family==='profundidad'&&!c.info.offside);if(!c)continue;t++;T.runMove(s,c.target,'temprano');if(s.phase==='ball')ok++}return ok/t};
const usual=rep(['profundidad','profundidad','profundidad']),fresh=rep(['apoyo','apoyo','apoyo']);assert(fresh>usual+.08,usual+' '+fresh);console.log('PASS el rival aprende: recibes',(usual*100).toFixed(0)+'% si repites y',(fresh*100).toFixed(0)+'% si cambias');
for(const [pos,tag,title,kind] of [['DEL','penal','Penal a favor','penal'],['DEL','cabeza','Córner al primer palo','corner'],['MED','falta','Tiro libre directo','falta'],['POR','penal','Penal en contra','penal-contra'],['POR','parada','Tiro libre en contra','falta-contra'],['POR','reflejos','Córner cerrado','corner-contra']]){
 const s=T.create({...base,them:'PSG',minute:30,pos,mode:'shoot',tag,title,index:1});assert.equal(s.set.kind,kind);assert.equal(s.mission.id,s.attack?'ensayo':'orden');assert.equal(s.phase,'set');for(const o of s.set.options)assert(Object.keys(T.SETS[kind].reals).every(k=>o.p[k]>=0&&o.p[k]<=1));assert(T.evaluate(s,s.set.options[0].id));}
assert.equal(T.adjustFit('espalda',T.philosophy('Barcelona',2026)),1);assert.equal(T.adjustFit('presion',T.philosophy('Atlético de Madrid',2026)),-1);
console.log('PASS balón parado y ajustes de descanso');

// Beta 9.2. Resume after every confirmed choice, including the final animation.
const resumeView=s=>JSON.stringify([s.phase,s.me.id,s.holder.id,s.ball,s.us,s.foes,s.result,s.notes,s.flags,s.intent,s.told,s.adviceCount,s.adviceTaken,s.fatigue,s.impact]);
let checks=0,plays=0;
for(const pos of ['DEL','MED','DEF','POR'])for(let i=0;i<60;i++){
 const k=global.JUGADAS[pos][i%global.JUGADAS[pos].length],events=[];
 const o={...base,them:rivals[i%8],minute:5+i,pos,mode:k.s.mode,clear:k.s.clear,tag:k.tag,title:k.n,index:i,memory:{move:['apoyo','apoyo','apoyo']}};
 const s=T.create(o);
 while(!s.result&&events.length<25){
  const rec=T.recommend(s);assert(rec);const e={phase:s.phase,action:rec.action,target:rec.type==='pass'?rec.id:rec.target,timing:rec.timing};
  if(e.phase==='move')T.runMove(s,e.target,e.timing);else T.evaluate(s,e.action,e.target);
  events.push(e);
  const resumed=T.replay(JSON.parse(JSON.stringify(o)),JSON.parse(JSON.stringify(events)));
  assert.equal(resumeView(resumed),resumeView(s));checks++;
 }
 assert(s.result&&s.result.mission);plays++;
}
for(const [timing,off] of [['temprano',false],['normal',true],['tarde',true]]){
 const s=T.create({...base,pos:'DEL',mode:'pass',minute:34,them:'Barcelona',index:0,tag:'pase'});
 s.me.x=70;s.me.y=34;s.ball.x=62;s.budget=20;
 s.foes.forEach((f,i)=>{f.x=i===0?103:80});
 const to={x:85,y:34},v=T.preview(s,to,timing);
 assert.equal(v.release.off,off);
 T.runMove(s,to,timing);
 assert.equal(s.run.release.x,v.release.at.x);assert.equal(s.impact.offside,Number(off));
}
console.log('PASS',checks,'decisiones restauradas en',plays,'jugadas. Tres momentos del pase correctos.');

{
 const s=T.create({...base,pos:'DEL',mode:'shoot',tag:'definicion',them:'Barcelona',minute:12,index:0});
 s.foes=[{x:103,y:34,role:'POR'}];s.me.y=34;
 const chance=d=>{s.me.x=105-d;return T.shotInfo(s,'power').quality};
 assert(chance(12)>chance(24)&&chance(24)>chance(35)&&chance(35)<.1);
 Object.assign(s.me,{x:66,y:34});s.ball={x:77,y:39};const end={x:82,y:34};
 assert(T.releaseInfo(s,end,'temprano').sync<T.releaseInfo(s,end,'normal').sync);
 s.ball={x:46,y:34};
 assert(T.releaseInfo(s,end,'temprano').sync>T.releaseInfo(s,end,'tarde').sync);
 console.log('PASS distancia de remate y sincronización de pases cortos y largos.');
}
