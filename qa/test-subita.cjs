// Cobertura de condiciones, filtros y reloj sin acceder a las salas.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=file=>fs.readFileSync(__dirname+'/../'+file,'utf8');
const html=read('index.html');
const defs=html.split('\n').filter(line=>/^const (P=RAW|norm=|rng=|h32=|shuffle=|pool=f=>P)/.test(line));
const ctx={};
vm.runInNewContext([read('jugadores.js'),read('datos-extra.js'),...defs,
  html.slice(html.indexOf('const MS_TIT='),html.indexOf('const msGoal=')),
  'this.ms={msBag,msConds,msHit,msTime}'].join('\n'),ctx);
const {msBag,msConds,msHit,msTime}=ctx.ms;
assert.equal(msTime(60000),'1:00');
assert.equal(msTime(59000),'0:59');
assert.equal(msTime(-10),'0:00');
let rounds=0;
for(const f of [0,1,2]){
  const {known}=msBag(f);
  assert.ok(known.length>0&&known.every(p=>!f||p.leg===(f===1)));
  for(let n=2;n<=8;n++)for(let i=0;i<60;i++){
    const seed='partida-'+i,round=i%12+1;
    const list=msConds(seed,round,n,f);
    assert.deepEqual(msConds(seed,round,n,f),list);
    assert.equal(list.length,n);
    assert.equal(new Set(list.map(c=>c.t+':'+c.v)).size,n);
    assert.ok(list.every(c=>known.some(p=>msHit(p,c))));
    assert.ok(known.some(p=>list.filter(c=>msHit(p,c)).length>=2));
    rounds++;
  }
}
console.log(rounds,'rondas con 2–8 jugadores, tres filtros y condiciones combinables OK');
