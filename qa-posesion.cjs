const assert=require('node:assert/strict');
require('./partido/tactica.js');
const T=global.TACTICA;
const opts={viva:true,reto:'pared',us:'PSG',them:'Bayern Múnich',pos:'MED',mode:'pass',drill:'entre-lineas',title:'Toca y rompe',year:2026,tag:'reto',style:0,num:10,minute:73,diff:0,index:0,fitness:87,prep:{chemistry:72},stats:{pase:87,tiro:82,ritmo:86,fisico:81,defensa:82,reflejos:68}};
const clone=x=>JSON.parse(JSON.stringify(x));
const view=s=>clone([s.us,s.foes,s.me,s.holder,s.ball,s.attack,s.phase,s.turn,s.linkSteps,s.notes,s.flags,s.result]);
const state=T.create(opts);
const nine=state.us.find(p=>p.n===9),old=clone(nine),oldRivals=clone(state.foes);
T.step(state,{action:'runner',id:nine.id,target:{x:87,y:22}});
assert(nine.run&&nine.x>old.x&&nine.y>old.y);assert.notDeepEqual(state.foes,oldRivals);
assert.equal(state.flags.routes,1);assert.equal(state.holder,state.me);
assert(T.passInfo(state,'through',nine).dest.x===nine.run.x);
const right=T.finishInfo(state,{y:36.4,z:.3}),mid=T.finishInfo(state,{y:34,z:1.2});assert.notEqual(mid.quality,right.quality);
const wall=T.create(opts),steps=[];
function apply(s,e){
 const evt={...e,phase:s.phase};steps.push(evt);T.step(s,evt);
 assert.deepEqual(view(s),view(T.replay(opts,clone(steps))));
}
apply(wall,{action:'wall',target:nine.id});
assert.equal(wall.phase,'move');assert.equal(wall.holder.n,9);assert.equal(wall.attack,1);
let rec=T.recommend(wall);apply(wall,{target:rec.target,call:'return',timing:T.bestTiming(wall,rec.target)});
assert.equal(wall.phase,'ball');assert.equal(wall.holder,wall.me);
apply(wall,{action:'aim',target:{y:36.5,z:.45}});
assert(wall.result.mission.ok&&wall.result.received===1&&wall.result.passes===1);
console.log('PASS ruta señalada, ajuste de marca, pared con devolución, remate y repetición.');
for(const after of ['press','cover']){
 const s=T.create(opts);s.rng=()=>.9999;
 T.step(s,{action:'through',target:nine.id});
 assert(s.flags.transition&&!s.attack&&!s.result);
 assert.equal(s.phase,'move');assert(s.foes.includes(s.holder));
 const who=s.holder;
 T.step(s,{target:{x:who.x-1,y:who.y}});
 assert.equal(s.phase,'defend');s.rng=()=>after==='press'?0:.99;
 T.step(s,{action:after});
 if(after==='press'){
  assert.equal(s.phase,'ball');assert(s.attack&&s.flags.wonBack);assert.equal(s.holder,s.me);
  T.step(s,{action:'aim',target:{y:32,z:1.8}});
  assert(s.result.wonBack&&s.result.steal&&s.result.goal);
 }else assert(s.result?.transition&&!s.result.wonBack);
}
console.log('PASS misma pérdida, contragolpe, recuperación con remate o pérdida definitiva.');
let events=0,transitions=0,won=0,total=0,direct=0,all=0;
const rivals=['Bayern Múnich','Barcelona','Arsenal','PSG','Atlético de Madrid'];
for(const pos of ['DEL','MED','DEF','POR'])for(let i=0;i<100;i++){
 const o={...opts,reto:null,drill:null,index:i,pos,mode:pos==='POR'?'gk':pos==='DEF'?'block':'pass',them:rivals[i%5],minute:i%87+1,title:'Prueba'+i};
 const s=T.create(o),h=[];
 while(!s.result&&h.length<30){
  const r=T.recommend(s);assert(r);let e={phase:s.phase,action:r.action,target:r.type==='pass'?r.id:r.target,timing:r.timing};
  if(s.phase==='move'){
   const p=i%2?r.target:T.movementChoices(s)[i%T.movementChoices(s).length].target;
   e={phase:'move',target:p,timing:T.bestTiming(s,p),call:i%11===0?'decoy':'return'};
  }
  if(s.phase==='ball'){
   const options=T.options(s),p=options.find(c=>c.p.role!=='POR')?.p;
   if(p&&!s.turn&&!s.flags.routes&&i%3===0)e={phase:'ball',action:'runner',id:p.id,target:{x:Math.min(104,p.x+11),y:Math.min(65,p.y+4)}};
   else if(!s.build&&s.me.x>81&&i%2===0)e={phase:'ball',action:'aim',target:{y:31+(i%6),z:1.95}};
   else if(p&&i%5===1)e={phase:'ball',action:'pass',target:p.id};
   else if(!s.build&&i%7===1&&s.turn<s.turnMax)e={phase:'ball',action:'carry',target:{x:Math.min(s.me.x+7,103),y:s.me.y}};
  }
  h.push(clone(e));T.step(s,e);events++;
  assert(!['follow','support'].includes(s.phase));
  assert([...s.us,...s.foes].every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.x<=105&&p.y>=0&&p.y<=68));
  assert.deepEqual(view(T.replay(o,h)),view(s));
 }
 assert(s.result&&h.length<30,'posesión sin salida '+i);
 assert(Number.isFinite(s.result.fatigue));assert(s.us.length===11&&s.foes.length===11);
 if(s.result.transition)transitions++;if(s.result.wonBack)won++;
 if(h.length>=3)direct++;total++;all+=s.result.received;
}
assert(transitions>0&&direct>40);
console.log('PASS',total,'posesiones',events,'gestos restaurados',direct,'de 3 o más intervenciones',transitions,'transiciones',won,'recuperaciones',all,'recepciones');
const punta={...opts,reto:'ruptura',us:'Arsenal',them:'Barcelona',pos:'DEL',mode:'shoot',drill:'linea-alta',title:'Ataca la espalda',num:9,index:24};
const central={...opts,reto:'robo',us:'Bayern Múnich',them:'PSG',pos:'DEF',mode:'block',drill:'contra-rival',title:'Roba y sal jugando',num:4};
for(const timing of ['temprano','normal','tarde'])for(const y of [31.6,34,36.4]){
 const s=T.create(punta),target=T.recommend(s).target,ev=[{phase:'move',target,call:'space',timing}];
 T.step(s,ev[0]);assert.equal(s.impact.offside,timing==='temprano'?0:1);
 if(timing==='temprano'){
  assert.equal(s.phase,'ball');assert(s.flags.breakLine);ev.push({phase:'ball',action:'aim',target:{y,z:.61}});T.step(s,ev[1]);
  assert(s.result.mission.ok);assert.match(s.result.txt,/raso/);assert.equal(s.result.goal,y<34);
 }else assert(s.lastMoveOff&&s.holder!==s.me);
 assert.deepEqual(view(s),view(T.replay(punta,ev)));
}
const back=T.create(central);
T.step(back,{target:T.rankChoices(back)[0].target});T.step(back,{action:'intercept'});
assert(back.priorSteal);T.step(back,{action:'pass',target:T.options(back)[0].p.id});
assert(back.result.mission.ok&&back.result.passes===1);
for(const dir of ['fuera','dentro','freno']){
 const a=T.create(opts),end=T.dribbleTarget(a,dir);
 const e={phase:'ball',action:'dribble',target:dir};T.step(a,e);
 if(dir==='fuera'){assert.equal(a.phase,'ball');assert.equal(a.me.x,end.x);assert.equal(a.me.y,end.y)}
 else assert(a.flags.transition&&!a.attack);
 assert.deepEqual(view(a),view(T.replay(opts,[e])));
}
console.log('PASS los 3 retos, regates, momento de ruptura y dirección de tiro.');
