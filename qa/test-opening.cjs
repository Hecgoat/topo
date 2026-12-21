const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
assert(html.indexOf('id="intro"')<html.indexOf('<header>'));
assert(!/<div id="intro"[^>]* hidden>/.test(html));
const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(a=>a[1].includes('window.replayIntro=playIntro'))[1];
let n=0;
for(const hash of ['','#inicio','#carrera','#topo'])for(const reduced of [true,false])for(const seen of [true,false])for(const action of ['skip','timer']){
 const nodes={},timers=new Map();let seq=0,board=0;
 const el=id=>nodes[id]??={hidden:false,classes:new Set(),classList:{add(...keys){keys.forEach(k=>el(id).classes.add(k))},remove(...keys){keys.forEach(k=>el(id).classes.delete(k))}},setAttribute(k,v){this[k]=v},focus(){},contains:()=>false,addEventListener(k,f){this[k]=f}};
 const ctx={document:{getElementById:el,referrer:'',documentElement:{style:{overflow:''}}},location:{hash,origin:'https://topo.test'},localStorage:{getItem:()=>seen?'1':null,setItem(){}},sessionStorage:{getItem:()=>seen?'1':null,setItem(){}},window:{onboard:()=>board++,__noIntro:seen},URL,matchMedia:()=>({matches:reduced}),setTimeout:(fn,ms)=>{timers.set(++seq,{fn,ms});return seq},clearTimeout:k=>timers.delete(k)};
 vm.runInNewContext(script,ctx);
 const it=el('intro');
 if(seen){assert(it.hidden&&!it.classes.has('playing')&&board===0&&timers.size===0)}else{
 assert(it.classes.has('playing')&&!it.hidden&&board===0);assert.equal(timers.get(1).ms,reduced?1400:4800);
 if(action==='skip')el('skip').click();else timers.get(1).fn();
 assert(it.classes.has('out'));for(const t of [...timers.values()])t.fn();
 assert(it.hidden&&board===0&&ctx.location.hash===hash)}ctx.window.replayIntro();assert(!it.hidden&&it.classes.has('playing'));el('skip').click();n++;
}
console.log(n,'casos correctos');
