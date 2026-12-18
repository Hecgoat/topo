const fs=require('fs'),vm=require('vm'),crypto=require('crypto');
const original=(fs.readFileSync(__dirname+'/../jugadores.js','utf8')+'\n'+fs.readFileSync(__dirname+'/../precio-mercado.js','utf8')+'\n'+[...fs.readFileSync(__dirname+'/../index.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)][1][1]);
const src=original.replace(/\}\s*$/,`globalThis.api={MOMENTS,MARKET,marketFind,competitionPlan,clubOf,eligible,qualPlaces,dtPts,finishCareer,P, S, L, I, T, A, NAT, PF, get G(){return G}, get stk(){return stk}, get today(){return today}, clubs, pool, parse, roundData, mk, codeView, topo, tnew, tray, inew, intruso, reto, share, getC:()=>C,setC:v=>{C=v},carrera,pts,grade, natOf, startClubs, aQ,aT,aRank,aPts, aAnswerI,aAnswerT, liveClose,liveStart, liveTick, setDB:v=>{DB=v;dbState='ok'},getDB:()=>DB, cid, gst, earn, go, store, pval,dtOffers, Cstates:()=>({EV,UNX,DTE}),tm:TM, stats:()=>gst(), getDay:()=>dayN};\n}`);
const script=new vm.Script(src,{filename:'topo-original.js'});
function assert(x,msg){if(!x)throw Error(msg)}
function make(seed,day=seed){
 let rng=seed+123456789; const rnd=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
 let now=Date.UTC(2026,0,1+day,12),id=0;class D extends Date{constructor(...a){super(...(a.length?a:[now]))}static now(){return now}}
 const mem=new Map(),els=new Map(),timers=new Map();let copied='';
 const el=(id)=>{if(els.has(id))return els.get(id);const e={id,innerHTML:'',textContent:'',value:'',className:'',hidden:false,dataset:{},style:{setProperty(){}},listeners:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(k,f,c){(this.listeners[k]??=[]).push({f,c})},setAttribute(){},getAttribute(){return null},insertAdjacentHTML(pos,s){this.innerHTML=pos==='afterbegin'?s+this.innerHTML:this.innerHTML+s},querySelector(){return null},querySelectorAll(){return[]},contains(){return false},focus(){},blur(){},setSelectionRange(){},setCustomValidity(){},reportValidity(){},getBoundingClientRect(){return{top:0}},remove(){},appendChild(){}};els.set(id,e);return e};
 const doc=el('document');Object.assign(doc,{getElementById:el,body:el('body'),head:el('head'),documentElement:el('html'),activeElement:null,querySelector(){return null},querySelectorAll(){return[]},createElement:()=>el('temp'+(++id))});
 const math=Object.create(Math); math.random=rnd;
 const global={console,document:doc,Math:math,Date:D,crypto:{getRandomValues(a){for(let i=0;i<a.length;i++)a[i]=Math.floor(rnd()*4294967296);return a}},localStorage:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},matchMedia:()=>({matches:false}),navigator:{onLine:true,clipboard:{writeText:async t=>{copied=t}}},location:{hash:''},history:{pushState(){}},addEventListener(){},scrollTo(){},scrollY:0,performance:{now:()=>now},setTimeout(fn,ms){timers.set(++id,{fn,at:now+ms,ms:0});return id},clearTimeout(i){timers.delete(i)},setInterval(fn,ms){timers.set(++id,{fn,at:now+ms,ms});return id},clearInterval(i){timers.delete(i)},requestAnimationFrame(){},TOPO_FIREBASE:null};global.window=global;const ctx=vm.createContext(global);script.runInContext(ctx);
 async function event(root,type,dataset={},extra={}){const target={dataset,closest(sel){const m=sel.match(/\[data-([\w-]+)(?:="([^"]+)")?\]/);if(!m)return null;const k=m[1].replace(/-([a-z])/g,(_,a)=>a.toUpperCase());return Object.hasOwn(dataset,k)&&(!m[2]||String(dataset[k])===m[2])?this:null},classList:{toggle(){},contains(){return false}},setAttribute(){},...extra};let stop=false;const ev={target,preventDefault(){},stopImmediatePropagation(){stop=true}};const list=[...(el(root).listeners[type]||[])].sort((a,b)=>Number(!!b.c)-Number(!!a.c));for(let l of list){if(stop)break;await l.f(ev)}}
 async function click(root,a,x,extra={}){await event(root,'click',{a,...(x===undefined?{}:{x:String(x)}),...extra})}
 function advance(ms){const end=now+ms;let count=0;while(true){let selected=null,at=Infinity;for(let [k,t]of timers){if(t.at<at){at=t.at;selected=k}}if(selected==null||at>end)break;if(++count>20000)throw Error('timer runaway');now=at;const t=timers.get(selected);if(!t)continue;if(t.ms)t.at+=t.ms;else timers.delete(selected);t.fn()}now=end}
 return {a:ctx.api,el,mem,click,event,advance,ctx,now:()=>now,rand:rnd,copied:()=>copied};
}
const modeNames=['Topo','Intruso','Trayectoria','Reto','Carrera','Sala_Intruso','Sala_Trayectoria','Topo_live'];
const out=Object.fromEntries(modeNames.map(x=>[x,{pass:0,fail:0,errors:{},issues:{},metrics:{}}]));const details=[];
function inc(o,k,n=1){o[k]=(o[k]||0)+n}
function metric(m,k,n=1){inc(out[m].metrics,k,n)}
function issue(m,k,detail){inc(out[m].issues,k);if(details.filter(x=>x.key===k&&x.mode===m).length<3)details.push({mode:m,key:k,detail})}
async function test(m,i,f){try{await f();out[m].pass++}catch(e){out[m].fail++;inc(out[m].errors,e.message);if(details.filter(x=>x.key===e.message&&x.mode===m).length<3)details.push({mode:m,key:e.message,case:i,stack:e.stack.split('\n').slice(0,5).join('\n')})}}
function btns(h,allowed){return [...h.matchAll(/<button\b([^>]*)>/g)].map(m=>{let t=m[1],a=t.match(/data-a="([^"]+)"/)?.[1],x=t.match(/data-x="([^"]+)"/)?.[1],p=t.match(/data-p="([^"]+)"/)?.[1],hh=t.match(/data-h="([^"]+)"/)?.[1];return {a,x,p,h:hh,disabled:/\bdisabled\b/.test(t)}}).filter(b=>b.a&&allowed.includes(b.a)&&!b.disabled)}
const sel=(a,r)=>a[Math.floor(r()*a.length)];
const totals={careers:0,seasons:0,chapters:0,finals:0,wonFinals:0,lostFinals:0,actions:0,coaches:0,coachSeasons:0,invalidNames:0,budgetChecks:0};

async function testPrecision(){
let hits=0,misses=0,autos=0;
for(let i=0;i<20;i++){
const e=make(867+i),{a,click,el}=e;a.setC({ph:'setup',name:'Precisión',country:'España',pos:['DEL','MED','POR','DEF'][i%4]});await click('carrera','cgo');
let n=0;
while(a.getC().ph!=='end'&&n++<60){
let c=a.getC();const choices=btns(el('carrera').innerHTML,['storypick','cstart','mtgo','mtpen','mtend','cpick','cnext','auto','hit']);
if(c.ph==='precision'){
const t=c.story,mode=(i+c.k)%3;
el('needle').parentNode={getBoundingClientRect:()=>({left:10,width:200})};
el('needle').getBoundingClientRect=()=>({left:8+(mode===0?t.target*2:0),width:4});
const save=a.store.get('v16:guest:car5',{});a.setC(save);a.carrera();assert(a.getC().story.id===t.id,'Recarga cambió la jugada');
await click('carrera',mode===2?'auto':'hit');
if(mode!==2){assert(a.getC().stories.at(-1).success===(mode===0),'Fallo al leer la zona');if(mode===0)hits++;else misses++}else autos++;
}else{const o=c.ph==='story'?choices.find(o=>o.x==='1'):choices[0];await click('carrera',o.a,o.x,{p:o.p})}
}
assert(a.getC().ph==='end','Sin retirada');
}
assert(hits+misses+autos===80,'Cantidad de retos incorrecta');console.log({hits,misses,autos})
}
testPrecision().catch(e=>{console.error(e.stack);process.exitCode=1});
