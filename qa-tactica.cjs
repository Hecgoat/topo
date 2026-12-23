const assert=require('node:assert/strict');require('./partido/tactica.js');const T=global.TACTICA;
assert.equal(T.STYLES.length,5);
const a=T.philosophy('Arsenal',2026,1,0),b=T.philosophy('Arsenal',2026,80,-1),c=T.philosophy('Arsenal',2026,80,1);
assert(b.line>a.line);assert(c.line<a.line);assert(b.press>a.press);
assert(T.offside({x:80,y:34},{x:70,y:34},[{x:101},{x:76},{x:70}]));assert(!T.offside({x:80,y:34},{x:85,y:34},[{x:101},{x:76},{x:70}]));
assert(T.lane({x:20,y:34},{x:60,y:34},[{x:40,y:34}]).risk>.9);
assert(T.lane({x:20,y:34},{x:60,y:34},[{x:40,y:60}]).risk===0);
function resolveAll(s,prefer=true){
 let count=0;while(!s.result&&count++<15){
  const rec=T.recommend(s);assert(rec,'recommendation required');
  if(s.phase==='move')T.runMove(s,prefer?rec.target:T.movementChoices(s).at(-1).target);
  else if(s.phase==='ball')T.evaluate(s,'pass',T.options(s)[0]?.p.id||s.us.find(x=>x!==s.me).id);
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

const hi=mk('MED');const low=T.create({us:'PSG',them:'Atlético de Madrid',year:2026,minute:24,diff:0,pos:'MED',mode:'pass',tag:'pase',title:'Jugada',index:0,num:9,stats:{ritmo:75,pase:75,tiro:75,defensa:75,reflejos:75},fitness:83});assert.notEqual(hi.scenario,low.scenario);assert.notEqual(T.situation(hi)[0],T.situation(low)[0]);console.log('PASS contexto rival y recomendaciones');
