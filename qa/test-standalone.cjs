const fs=require('fs'),vm=require('vm'),crypto=require('crypto');
const original=(fs.readFileSync(__dirname+'/../salas.js','utf8')+'\n'+fs.readFileSync(__dirname+'/../precio-mercado.js','utf8')+'\n'+[...fs.readFileSync(__dirname+'/../precio-xi.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)][1][1]);
const src=original.split('window.TopoNet?.start(')[0]+'globalThis.api={XI,go:()=>{},setDB:v=>{DB=window.TopoNet.transport(v,cid);dbState="ok"}};}'
const script=new vm.Script(src,{filename:'topo-original.js'});
function assert(x,msg){if(!x)throw Error(msg)}
function make(seed,day=seed){
 let rng=seed+123456789; const rnd=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
 let now=Date.UTC(2026,0,1+day,12),id=0;class D extends Date{constructor(...a){super(...(a.length?a:[now]))}static now(){return now}}
 const mem=new Map(),els=new Map(),timers=new Map();let copied='';
 const el=(id)=>{if(els.has(id))return els.get(id);const e={id,innerHTML:'',textContent:'',value:'',className:'',hidden:false,dataset:{},style:{setProperty(){}},listeners:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(k,f,c){(this.listeners[k]??=[]).push({f,c})},setAttribute(){},getAttribute(){return null},insertAdjacentHTML(pos,s){this.innerHTML=pos==='afterbegin'?s+this.innerHTML:this.innerHTML+s},querySelector(){return null},querySelectorAll(){return[]},contains(){return false},focus(){},blur(){},setSelectionRange(){},setCustomValidity(){},reportValidity(){},getBoundingClientRect(){return{top:0}},remove(){},appendChild(){}};els.set(id,e);return e};
 const doc=el('document');Object.assign(doc,{getElementById:el,body:el('body'),head:el('head'),documentElement:el('html'),activeElement:null,querySelector(){return null},querySelectorAll(){return[]},createElement:()=>el('temp'+(++id))});
 const math=Object.create(Math); math.random=rnd;
 const global={console,document:doc,Math:math,Date:D,crypto:{getRandomValues(a){for(let i=0;i<a.length;i++)a[i]=Math.floor(rnd()*4294967296);return a}},localStorage:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},matchMedia:()=>({matches:true}),navigator:{onLine:true,clipboard:{writeText:async t=>{copied=t}}},location:{hash:''},history:{pushState(){}},addEventListener(){},scrollTo(){},scrollY:0,performance:{now:()=>now},setTimeout(fn,ms){timers.set(++id,{fn,at:now+ms,ms:0});return id},clearTimeout(i){timers.delete(i)},setInterval(fn,ms){timers.set(++id,{fn,at:now+ms,ms});return id},clearInterval(i){timers.delete(i)},requestAnimationFrame(){},TOPO_FIREBASE:null};global.window=global;const ctx=vm.createContext(global);script.runInContext(ctx);
 async function event(root,type,dataset={},extra={}){const target={dataset,closest(sel){const m=sel.match(/\[data-([\w-]+)(?:="([^"]+)")?\]/);if(!m)return null;const k=m[1].replace(/-([a-z])/g,(_,a)=>a.toUpperCase());return Object.hasOwn(dataset,k)&&(!m[2]||String(dataset[k])===m[2])?this:null},classList:{toggle(){},contains(){return false}},setAttribute(){},...extra};let stop=false;const ev={target,preventDefault(){},stopImmediatePropagation(){stop=true}};const list=[...(el(root).listeners[type]||[])].sort((a,b)=>Number(!!b.c)-Number(!!a.c));for(let l of list){if(stop)break;await l.f(ev)}}
 async function click(root,a,x,extra={}){await event(root,'click',{a,...(x===undefined?{}:{x:String(x)}),...extra})}
 function advance(ms){const end=now+ms;let count=0;while(true){let selected=null,at=Infinity;for(let [k,t]of timers){if(t.at<at){at=t.at;selected=k}}if(selected==null||at>end)break;if(++count>20000)throw Error('timer runaway');now=at;const t=timers.get(selected);if(!t)continue;if(t.ms)t.at+=t.ms;else timers.delete(selected);t.fn()}now=end}
 return {a:ctx.api,el,mem,click,event,advance,ctx,now:()=>now,rand:rnd,copied:()=>copied};
}
const checkXI=require('node:assert/strict'), market=require('../market-2026.json');
async function main(){
const x=make(51).a.XI;let rounds=0,bids=0;
for(const p of x.pool)checkXI.equal(p.v,Math.round(market.find(q=>q.n===p.n).v*100));
checkXI.equal(x.read('1,25'),125);for(let v of ['','-1','501','0.111','NaN'])checkXI.equal(x.read(v),null);
let autos=0;
for(let n=2;n<=8;n++){
const names=Array.from({length:n},(_,i)=>'Team '+i);
for(let seed=0;seed<100;seed++){
const g=x.create(names,'test'+seed);
checkXI.equal(new Set(g.deck.map(i=>x.pool[i].n)).size,g.deck.length);checkXI(g.deck.length>=11*n&&g.deck.length<=11*(n+2));
while(g.stage!=='end'){const j=g.round;
let p=x.pool[g.deck[j]],s=g.ds[j];
checkXI.equal(p.role,x.slots[s]);let b=names.map((_,i)=>seed===0?p.v:seed===1?null:seed%7===0&&i===0?'P':(i*1111+j*223+seed*323)%25000);
const before=g.teams.map(t=>t.budget);
let d=b.map((v,i)=>x.eligible(g,i)&&v!=='P'&&v!=null&&before[i]>=p.v?Math.abs(v-p.v):Infinity);
x.resolve(g,b);let h=g.log.at(-1),w=h.w;
if(w>=0){checkXI.equal(d[w],Math.min(...d));checkXI.equal(g.teams[w].xi[s],p.i);checkXI.equal(g.teams[w].budget,before[w]-p.v)}else checkXI(d.every(v=>v===Infinity),'nadie podía o quiso ficharlo');
if(h.auto){autos++;const m=x.pool[h.auto.id];checkXI.equal(m.role,x.slots[s]);checkXI.equal(g.teams[h.auto.w].xi[s],m.i);checkXI.notEqual(h.auto.w,w);checkXI(!g.deck.includes(m.i))}
for(const t of g.teams){checkXI(t.budget>=0,'presupuesto negativo');checkXI.equal(t.budget+t.total,50000)}
rounds++;bids+=n;x.next(g)
}
checkXI.equal(g.stage,'end');for(let t of g.teams){checkXI.equal(t.total,Object.values(t.xi).reduce((v,i)=>v+x.pool[i].v,0));checkXI(t.budget>=0)}
for(const e of g.emer||[])if(e.id<0)checkXI(Object.keys(g.teams[e.i].xi).length<11)
}
if(n===2){checkXI(autos>50,'La regla del malo debe salir a menudo: '+autos)}
console.log(n,'participants, 100 completed')
}
console.log({rounds,bids});
const e=make(35),xi=e.a.XI;e.a.go('precio');await xi.run('shared');await xi.run('count',8);await xi.run('start');
for(let j=0;xi.state()?.stage!=='end'&&j<88;j++){for(let k=0;k<8;k++){e.el('xi-value').value='12,5';await xi.run('send');if(j===11&&k===2){await xi.run('leave');await xi.run('resume')}}checkXI.equal(xi.state()?.stage,'reveal',e.el('xi-error').textContent);await xi.run('next')}
checkXI.equal(xi.state().stage,'end');console.log('shared 8 OK with resume');
const data=new Map,watch=new Map,copy=v=>v&&JSON.parse(JSON.stringify(v));
function snap(p){return p.endsWith('/players')?{docs:[...data.keys()].filter(k=>k.startsWith(p+'/')).map(snap)}:{exists:data.has(p),id:p.split('/').pop(),data:()=>copy(data.get(p))}}
function doc(p){return {get:async()=>snap(p),async set(v){data.set(p,copy(v));for(let k of [p,p.slice(0,p.lastIndexOf('/'))])for(let f of watch.get(k)||[])f(snap(k))},async update(v){checkXI(data.has(p));await this.set({...data.get(p),...v})},onSnapshot(f){if(!watch.has(p))watch.set(p,new Set);watch.get(p).add(f);f(snap(p));return ()=>watch.get(p).delete(f)}}}
const clients=Array.from({length:6},(_,i)=>make(300+i)),h=clients[0].a.XI;
for(let [i,c] of clients.entries()){c.a.setDB({doc,collection:doc});c.a.go('precio');c.el('xiname').value='Test'+i;c.el('xicode').value=i?[...data.keys()][0].slice(6):'';await c.a.XI.run(i?'join':'create');checkXI(!c.el('xi-error').textContent,c.el('xi-error').textContent)}
await h.run('launch');checkXI.equal(h.state()?.names.length,6,clients[0].el('xi-error').textContent);
for(let j=0;h.state()?.stage!=='end'&&j<66;j++){for(let [k,c] of clients.entries()){c.el('xi-value').value=String(10+j+k);await c.a.XI.run('send')}await new Promise(setImmediate);checkXI.equal(h.state().stage,'reveal',clients[0].el('xi-error').textContent);await h.run('next')}
for(let c of clients){checkXI.equal(c.a.XI.state().stage,'end');checkXI.equal(JSON.stringify(h.state()),JSON.stringify(c.a.XI.state()))}
console.log('6 simulated clients synchronized, 66 rounds OK')
}
main().catch(e=>{console.error(e.stack.slice(-1300));process.exitCode=1})