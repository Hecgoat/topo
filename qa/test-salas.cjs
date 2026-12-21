// Identidad de los códigos y respuestas válidas para un solo turno.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const stream=[0,1,2];
const env={window:{},crypto:{getRandomValues:arr=>arr.fill(stream.shift())}};
vm.runInNewContext(fs.readFileSync(__dirname+'/../salas.js','utf8'),env);
const data=new Map([['rooms/AAAA',{host:'a'}],['arena/BBBB',{host:'b'}]]);
const storage={
  doc:path=>({path}),
  runTransaction:callback=>callback({
    get:({path})=>({exists:data.has(path),data:()=>data.get(path)}),
    set:({path},value)=>data.set(path,value),
    update:({path},patch)=>Object.assign(data.get(path),patch)
  })
};
async function test(){
  const db=env.window.TopoNet.transport(storage,'c');
  assert.equal(await db.createRoom('rooms',{host:'c',round:1},'ABC'),'CCCC');
  assert.equal(data.get('rooms/AAAA').host,'a');
  assert.equal(data.get('arena/BBBB').host,'b');
  const player={};
  data.set('rooms/CCCC/players/c',player);
  const vote=round=>db.submit('rooms/CCCC','c',(r,p)=>r.round===round&&p.vr!==round,{vr:round});
  await vote(1);
  await assert.rejects(vote(1));
  data.get('rooms/CCCC').round=2;
  await assert.rejects(vote(1));
  assert.equal(player.vr,1);
  await vote(2);
  assert.equal(player.vr,2);
  console.log('Colisiones de códigos, voto repetido y envío de ronda anterior OK');
}
test().catch(e=>{console.error(e);process.exitCode=1});
