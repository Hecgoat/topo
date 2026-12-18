const fs=require('fs'),vm=require('vm'),crypto=require('crypto');
const original=(fs.readFileSync(__dirname+'/../jugadores.js','utf8')+'\n'+fs.readFileSync(__dirname+'/../precio-mercado.js','utf8')+'\n'+[...fs.readFileSync(__dirname+'/../index.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)][1][1]);
const src=original.replace(/\}\s*$/,`globalThis.api={clues,P, S, L, I, T, A, NAT, PF, get G(){return G}, get stk(){return stk}, get today(){return today}, clubs, pool, parse, roundData, mk, codeView, topo, tnew, tray, inew, intruso, reto, share, getC:()=>C,setC:v=>{C=v},carrera,pts,grade, natOf, startClubs, aQ,aT,aRank,aPts, aAnswerI,aAnswerT, liveClose,liveStart, liveTick, setDB:v=>{DB=v;dbState='ok'},getDB:()=>DB, cid, gst, earn, go, store, pval,dtOffers, Cstates:()=>({EV,UNX,DTE}),tm:TM, stats:()=>gst(), getDay:()=>dayN};\n}`);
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
(async()=>{for(let i=0;i<100;i++){
const {a,el,event}=make(i+17);a.go('reto');
const list=a.P.filter(p=>p.n!==a.today.n);
for(let j=0;j<5;j++){
const p=list[(i*13+j*17)%list.length];el('ri').value=p.n;await event('reto','submit');
const history=a.clues(true);assert((history.match(/class="scan"/g)||[]).length===j+1,'faltan comparaciones');
assert(history.includes('País')&&history.includes('Posición')&&history.includes('Letras')&&history.includes('Inicial'),'atributos');
assert(!a.clues().includes('Club oculto'),'club');
if(j===0)assert(a.clues().includes(['Portero','Defensa','Centrocampista','Delantero'][['POR','DEF','MED','DEL'].indexOf(a.today.p)]),'pista posición');
if(j===2)assert(a.clues().includes(a.today.c),'pista país')
}
el('ri').value=a.today.n;await event('reto','submit');assert(a.G.end===1,'último intento')
}console.log('100 partidas de deducción correctas')})().catch(e=>{console.error(e.message);process.exitCode=1})
