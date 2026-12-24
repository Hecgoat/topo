const fs=require('fs'),vm=require('vm'),crypto=require('crypto'),assert=require('assert');
const s=fs.readFileSync(__dirname+'/../../carrera.html','utf8'),js=s.match(/<script>\s*\{[\s\S]*?<\/script>/)[0].slice(8,-9);
const storage=new Map(),window={addEventListener(){},__TOPO_REFERENCE:JSON.parse(fs.readFileSync(__dirname+'/../../football-reference.json'))};
const ctx={console,matchMedia:()=>({matches:true}),localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},window,document:{getElementById:()=>null},location:{protocol:'http:'},AbortController,AbortSignal,setTimeout,clearTimeout,crypto:crypto.webcrypto,fetch:async u=>{throw Error('offline')}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+'/../../partido/jugadas.js','utf8'),ctx);vm.runInContext(fs.readFileSync(__dirname+'/../../partido/tactica.js','utf8'),ctx);ctx.TACTICA=window.TACTICA;ctx.JUGADAS=window.JUGADAS;ctx.ESPECIALIDAD=window.ESPECIALIDAD;vm.runInContext(js.replace(/render\(\);\s*\}\s*$/, '}'),ctx);const c=window.__car;
(async()=>{for(const [l,n] of [['eng','Arsenal'],['esp','Barcelona'],['bra','Flamengo'],['arg','River Plate']]){let d=await c.loadOpenLeague(l,n);assert(d.fixtures.length);console.log(n,d.seasonLabel,d.fixtures.length)}
const base={v:1,code:'ABCDE',rs:123,q:[],p:{name:'Test',nat:'Inglaterra',club:'Arsenal',pos:'DEL',style:0,foot:'Zurdo',dorsal:9,age:19,year:2026,ovr:72,form:75,moral:70,fame:15,cash:.05,ctr:3,clubs:[],yearsClub:1,height:188,body:'fuerte'},hist:[],tro:[],hl:[],flags:{},cur:{week:3,extraRisk:0},mode:'intensa',fin:false};c.S=base;assert(c.save());base.p.form=71;assert(c.save());assert(JSON.parse(storage.get('topo2:car2-backup')).p.form===75);
const week={w:3,opponent:'Bayern Múnich'};assert(c.prepHTML(week).includes('Sala de vídeo'));assert(c.choosePrep(week,'analysis','scout'));assert(c.choosePrep(week,'training','team'));assert(c.choosePrep(week,'life','friends'));assert(!c.choosePrep(week,'life','unknown'));const prep=c.applyMatchPrep(week);assert.equal(prep.chemistry,59);assert.equal(prep.scout,'presion');assert.equal(prep.energy,-3);assert.equal(c.life().clubChemistry.Arsenal,59);const stp={t:'km',ctx:'liga',opponent:'Bayern Múnich',prep};const mp=c.matchInit(stp);assert.equal(mp.prep.chemistry,59);assert.equal(mp.fitness,Math.max(35,Math.min(100,base.p.form+12)));assert(c.save());assert.equal(JSON.parse(storage.get('topo2:car2')).p.life.clubChemistry.Arsenal,59);for(const pos of ['DEL','MED','DEF','POR']){base.p.pos=pos;const w={w:4,opponent:'Atlético de Madrid'};assert(c.choosePrep(w,'training','role'));const f=c.applyMatchPrep(w);assert.equal(f.stat,({DEL:'tiro',MED:'pase',DEF:'defensa',POR:'reflejos'})[pos]);assert.equal(f.boost,5)} console.log('PASS preparación semanal, conexión persistente, energía, roles y guardado.');
// A real reload can render the match before escudos-prev.js has finished.
const savedMatch=JSON.parse(JSON.stringify(stp));
savedMatch.match.mode='interactive';savedMatch.match.us='Vélez';savedMatch.match.them='Instituto';
savedMatch.match.minute=13;savedMatch.match.score=[0,0];
assert(c.STEPS.km(savedMatch).includes('Partido en marcha'));
assert(c.clubBadge('Vélez').includes('logo-fallback'));
assert(!c.clubBadge('Vélez').includes('base64,undefined'));
assert(c.clubBadge('Arsenal',42).includes('teams/42.png'));
vm.runInContext(fs.readFileSync(__dirname+'/../../escudos-prev.js','utf8'),ctx);
assert(c.clubBadge('Vélez').includes('data:image/webp;base64,Ukl'));
assert(c.STEPS.km(savedMatch).includes('data:image/webp;base64,Ukl'));
console.log('PASS partido guardado sin escudos, fallback y carga diferida de los escudos de club.');
for(const pos of ['DEL','MED','DEF','POR']){
 base.p.pos=pos;
 for(const [w,opponent] of ['Bayern Múnich','Barcelona','PSG','Atlético de Madrid','Getafe','Arsenal'].entries()){
  const st={w:w+1,opponent},o=c.drillOptions(st),T=ctx.TACTICA,drill=T.create(o);
  assert.equal(drill.scenario,o.drill);assert.equal(drill.mission.id,'drill');assert.equal(drill.us.length+drill.foes.length,22);
  assert(c.prepHTML(st).includes('data-practice="drill"'));
  const career=JSON.stringify(base);
  const record=c.clipRecord(o,{mission:{ok:false},lost:true,t:'Intercepción'});
  o.prep.chemistry=10;assert.notEqual(record.o.prep.chemistry,10);
  assert.equal(JSON.stringify(base),career);
  st.mastered=true;st.attempts=8;
  const f=c.applyMatchPrep(st);assert.equal(f.boost,3);
  assert.equal(T.preparedStats({...o,prep:f})[f.stat],Math.min(99,o.stats[f.stat]+3));
  assert.equal(c.applyMatchPrep({w:st.w+1,opponent}).boost,0);
  const w2={...st};assert(c.choosePrep(w2,'training','role'));assert.equal(c.applyMatchPrep(w2).boost,8);
 }
}
console.log('PASS 24 ensayos por posición y rival. Bonificación única, revisión aislada y cambio de jornada.');
{
 const original=c.S;c.S=JSON.parse(JSON.stringify(original));const T=ctx.TACTICA;
 let scheduled=0;
 for(const pos of ['DEL','MED','DEF','POR']){
  c.S.p.pos=pos;
  for(let n=0;n<100;n++){
   const m=c.matchInit({t:'km',ctx:'liga',opponent:'Barcelona'});
   const scenes=m.queue.filter(e=>!e.inj).map(e=>c.JUGADAS[pos][e.k]);
   const count=scenes.filter(k=>T.setKind({pos,tag:k.tag,title:k.n})).length;
   assert(count<=1);assert(scenes.length-count>=2);scheduled+=count;
  }
 }
 c.S=original;
 const rightRole=c.clipRecord({pos:'DEL'},{goal:true,t:'¡Gol!',mission:{id:'ensayo',ok:false}});
 assert(rightRole.note.includes('Marcaste'));
 assert(scheduled>0);console.log('PASS 400 partidos con un máximo de una jugada programada a balón parado.');
}
const strong=c.traits(base.p);base.p.body='ligero';const quick=c.traits(base.p);assert(strong.fisico>quick.fisico);assert(quick.ritmo>strong.ritmo);console.log('attributes',strong,quick);
for(let pos of ['DEL','MED','DEF','POR']){base.p.pos=pos;let st={t:'km',ctx:'liga'};let m=c.matchInit(st);m.queue[0].plan='control';let scene=c.matchScene(m);if(scene.s){const x=c.playCtx(m,scene);m.queue[0].plan='bold';const y=c.playCtx(m,scene);assert(x.time>y.time);assert(x.skill>=y.skill);assert(x.power<y.power)}c.matchAuto(m);assert(m.finished);assert(Number.isFinite(m.rating));console.log(pos,m.score,m.log.length,m.rating)}
console.log('PASS')})().catch(e=>{console.error(e);process.exit(1)});
