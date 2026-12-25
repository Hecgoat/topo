/* TOPO · Partido por decisiones. Tú dibujas las carreras; la táctica cambia el partido.
   Motor en campo-motor.js, momentos clave en momentos.js. La carrera (index.html) pone marcador, nota y consecuencias. */
(function(root){
'use strict';
const C=root.CAMPO,SIT=root.MOMENTOS,LIN=['baja','media','alta'];
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),azar=a=>a[Math.floor(Math.random()*a.length)],mezcla=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const luz=h=>{const n=parseInt(String(h).slice(1),16);return (n>>16)*.3+(n>>8&255)*.59+(n&255)*.11};
const VAL={gol:10,asis:10,ocasion:6,robo:9,evita:8,para:9,bien:6,neutro:4,falta:3,fuera:3,perdida:2,contra:0,roja:0,sigue:8};
const TIT={gol:'¡Gol!',asis:'¡Gol, y el pase es tuyo!',ocasion:'Ocasión, pero no entra',robo:'¡Se la quitas!',evita:'Peligro resuelto',para:'¡Paradón!',bien:'El equipo sigue con el balón',neutro:'La jugada se apaga',falta:'Tarjeta amarilla',fuera:'Fuera de juego',perdida:'Pierdes el balón',contra:'Gol en contra',roja:'Tarjeta roja'};
const valor=r=>r.sig?Math.max(...r.sig.op.map(o=>valor(o.r[0]))):(r.val??VAL[r.f]);

// Estado del partido. Solo datos sueltos: se guarda tal cual dentro de la carrera.
function nuevo(o){
 const pool=SIT.filter(s=>s.pos===o.pos&&!(o.sin||[]).includes(s.id)).map(s=>s.id),vis=o.vistas||[],orden=[...mezcla(pool.filter(id=>!vis.includes(id))),...vis.filter(id=>pool.includes(id))];
 const G=['previa','viva','clave','viva','tac','viva','clave','viva','tac','descanso','viva','tac','clave','viva','viva','tac','clave','viva','tac','viva'],M=[0,5,10,15,20,25,30,36,41,45,49,54,58,62,67,71,75,79,83,87],d=o.fuerza||0,desde=o.desde||0;
 const atras=o.pos==='DEF'||o.pos==='POR';let g=G.map((q,i)=>({q,min:M[i]+(q==='viva'||q==='clave'?Math.floor(Math.random()*3):0)})).filter((x,i)=>!(atras?[5,14]:o.pos==='DEL'?[3,14,16]:[14]).includes(i));{const R=Math.random(),q=atras?(o.pos==='POR'&&R<.3?'penalcontra':''):R<.22&&!(o.sin||[]).includes('penal')?'penal':R<.62?'directa':'';if(q)g.push({q:'fijo',tipo:q,min:28+Math.floor(Math.random()*52)});g.sort((a,b)=>a.min-b.min)}g.push({q:'ultima',min:92});if(desde)g=[{q:'previa',min:desde},...g.filter(x=>x.min>desde&&x.q!=='descanso')];
 if(o.molestia){const i=g.findIndex(x=>x.min>=o.molestia);g.splice(i<0?g.length:i,0,{q:'molestia',min:o.molestia})}
 return {gf:o.gf||0,gc:o.gc||0,en:o.en??100,amar:!!o.amar,lu:d>=1?1:0,lr:d<=-1?1:0,riesgo:0,dec:0,min:desde,orden,usadas:[],riv:{...o.riv},mio:{...o.mio},foco:{},cuenta:{},diez:false,guion:g,prog:null,tec:o.orden?{id:o.orden,si:0,no:0,pac:o.paciencia||3}:null,rel:{},manias:[]};
}
const planDe=b=>({linea:b.line>=7?'alta':b.line<=0?'baja':'media',hombre:b.mark>.72,presion:b.press>=.78,junto:b.compact>=.92,ancho:b.width>=1.1,estilo:b.width>1.08?'ancho':b.direct>.75?'contra':'directo',dibujo:b.formation});
const DIBUJOS={'4-3-3':'tres arriba y extremos abiertos','4-4-2':'dos líneas de cuatro y dos puntas','4-2-3-1':'doble pivote y un mediapunta','4-1-4-1':'un pivote por delante de la defensa','5-3-2':'cinco atrás y dos puntas','5-4-1':'cinco atrás y uno arriba','3-4-3':'tres atrás y tres arriba','3-5-2':'tres centrales y carrileros'};
// ───── Órdenes del técnico. Cada acción tuya tiene una etiqueta: unas cumplen la orden y otras la rompen.
const ORDENES={
 fondo:{n:'Atacar la espalda',d:'Corre al hueco. No bajes a buscarla al pie.',si:['fondo'],no:['pie'],pos:['DEL'],foco:{contra:1.5,organizado:1.2}},
 llega:{n:'Llegar desde atrás',d:'Rompe al hueco desde el medio. No la pidas parado.',si:['fondo'],no:['pie'],pos:['MED'],foco:{contra:1.4,frontal:1.3}},
 asocia:{n:'Venir a jugar',d:'Acércate y dale una salida al que la tiene. No te vayas al hueco.',si:['pie'],no:['fondo'],pos:['DEL','MED'],foco:{organizado:1.6,salida:1.3}},
 abre:{n:'Abrir el campo',d:'Pídela en la banda. No te metas por dentro.',si:['banda'],no:['pie'],pos:['DEL','MED'],foco:{banda:1.6}},
 rapida:{n:'Soltarla rápido',d:'Pase, pared o tiro. No conduzcas ni la escondas.',si:['suelta','tira'],no:['lleva','aguanta'],pos:['DEL','MED'],foco:{robo:1.4}},
 firme:{n:'No salir de tu sitio',d:'Cierra el hueco y espera. No vayas a por el balón.',si:['quieto','cubre'],no:['salta'],pos:['DEF','POR'],foco:{}},
 salta:{n:'Salir a por ellos',d:'Ve a por el que la tiene. No esperes plantado.',si:['salta'],no:['quieto'],pos:['DEF','POR'],foco:{}},
 juega:{n:'Salir jugando',d:'Cuando robes, juégala. No la revientes.',si:['juega','suelta'],no:['despeja'],pos:['DEF','POR'],foco:{}},
 seguro:{n:'Balón fuera',d:'Cuando robes, despeja. Nada de inventos atrás.',si:['despeja'],no:['juega'],pos:['DEF'],foco:{}},
 libre:{n:'Rol libre',d:'El técnico confía en ti: juega como lo veas.',si:[],no:[],pos:['DEL','MED','DEF','POR'],foco:{}}};
const enfado=o=>o.no-o.si*.6-(o.gol||0)*3,limite=o=>3+(o.pac||3);
function montar(box,cfg){
 const o=cfg,atacante=()=>cfg.pos==='DEL'||cfg.pos==='MED';let J=null,E=null,V=null,turno=0,listoFin=null;const KU=cfg.kits.us,KT=cfg.kits.them;
 box.classList.add('ds');box.innerHTML='<div class="ds-est"><span>Energía <b data-k="en"></b></span><span>Llegadas <b data-k="ll"></b></span><span>Rival <b data-k="lr"></b></span><span data-k="tj" class="ama" hidden>Amarilla</span></div><div class="ds-cuerpo"><canvas data-k="cv" role="img" aria-label="Campo visto desde arriba. Arrastra desde tu ficha para dibujar una carrera."></canvas><canvas data-k="pt" hidden role="img" aria-label="Portería. Arrastra desde el balón hasta donde quieres tirar."></canvas><div class="ds-panel" data-k="panel"><p class="ds-orden" data-k="or" hidden></p><section data-k="dec" hidden><header><p class="kic" data-k="kic"></p><h2 data-k="nom"></h2><p data-k="txt"></p></header><p data-k="pista"></p><div data-k="ops" class="ds-ops"></div></section><section data-k="juego" hidden><header><p class="kic" data-k="vn"></p><h2 data-k="vh"></h2><p data-k="vd"></p></header><div class="seg" data-k="seg" hidden></div><button type="button" data-k="ir" class="ppal"></button><div data-k="vops"></div><p class="ds-sit"><span data-k="vt"></span></p></section><section data-k="res" hidden aria-live="polite"><h2 data-k="rt"></h2><p data-k="rx"></p><p data-k="rm"></p><div data-k="ef"></div><div data-k="fx"></div><div data-k="sig"></div></section></div></div>';
 const N_={};for(const e of box.querySelectorAll('[data-k]'))N_[e.dataset.k]=e;const $=k=>N_[k];
 const boton=(t,d,fn,c='')=>{const b=document.createElement('button');b.type='button';b.className=c;const s=document.createElement('b');s.textContent=t;b.append(s);if(d){const m=document.createElement('small');m.textContent=d;b.append(m)}b.onclick=fn;return b};
 function barra(){$('en').textContent=Math.round(J.en)+' %';$('en').className=J.en<40?'mal':'';$('ll').textContent='●'.repeat(J.lu)+'○'.repeat(4-J.lu);$('lr').textContent='●'.repeat(J.lr)+'○'.repeat(4-J.lr);$('lr').className=J.lr>2?'mal':'';$('tj').hidden=!J.amar;cfg.marca?.(J)}
// ───── Campo
const cv=$('cv'),X=cv.getContext('2d');let W=0,H=0,DPR=1,k=1,port=true,raf=0;const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;let rapido=false;const calma=()=>quieto||rapido;
function mide(){const r=cv.getBoundingClientRect();if(!r.width)return;DPR=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;port=W<H*1.65;k=port?W/71:Math.min(W/110,H/71)}
const vista=()=>port?H/k:W/k,bola=()=>E.bola||E.suelto||balonDe(E.own);
function balonDe(id){const p=E.P[id];return {x:p.x+(p.t?-1.1:1.1),y:p.y+.5}}
function camara(foco){const v=vista();if(v>=108)return 52.5;const b=foco||bola(),y=E.P.yo;let c=(b.x+y.x)/2;const at=E.cerca?0:E.s.pos==='DEF'||E.s.pos==='POR'?-9:9;return cl(c+at,v/2-4,109-v/2)}
const xy=p=>port?{x:W/2+(p.y-34)*k,y:H/2-(p.x-E.cam)*k}:{x:W/2+(p.x-E.cam)*k,y:H/2+(p.y-34)*k};
function dibuja(){
 if(!E||!W)return;X.setTransform(DPR,0,0,DPR,0,0);const caja=(x,y,w,h,f)=>{const a=xy({x,y}),b=xy({x:x+w,y:y+h}),q=[Math.min(a.x,b.x),Math.min(a.y,b.y),Math.abs(a.x-b.x),Math.abs(a.y-b.y)];if(f){X.fillStyle=f;X.fillRect(...q)}else X.strokeRect(...q)};
 X.fillStyle='#1d4f33';X.fillRect(0,0,W,H);for(let i=0;i<12;i++)caja(i*8.75,0,8.75,68,i%2?'#2c7348':'#286a42');
 X.strokeStyle='#e3f3e4b8';X.lineWidth=1.5;caja(0,0,105,68);let a=xy({x:52.5,y:0}),b=xy({x:52.5,y:68});X.beginPath();X.moveTo(a.x,a.y);X.lineTo(b.x,b.y);X.stroke();a=xy({x:52.5,y:34});X.beginPath();X.arc(a.x,a.y,9.15*k,0,7);X.stroke();
 for(const e of [0,1]){const z=(x,w)=>e?105-x-w:x;caja(z(0,16.5),13.84,16.5,40.32);caja(z(0,5.5),24.84,5.5,18.32);caja(z(-2,2),30.34,2,7.32,'#ffffff38');caja(z(-2,2),30.34,2,7.32);const q=xy({x:e?94:11,y:34});X.fillStyle='#fff';X.beginPath();X.arc(q.x,q.y,2,0,7);X.fill()}
 const r=Object.keys(E.P).length>16?cl(k*1.7,8.5,14):cl(k*1.95,9.5,15),L=Object.values(E.P).sort((p,q)=>(p.yo?1:0)-(q.yo?1:0)).map(p=>({p,...xy(p)}));
 for(let n=0;n<3;n++)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const u=L[i],v=L[j];let dx=v.x-u.x,dy=v.y-u.y,d=Math.hypot(dx,dy);if(d>=r*2||d<.01)continue;const z=(r*2-d)/d*(v.p.yo?1:.5);u.x-=dx*z;u.y-=dy*z;if(!v.p.yo){v.x+=dx*z;v.y+=dy*z}}
 if(!E.pinta&&!V&&!$('dec').hidden&&!$('pista').hidden&&!E.anim&&$('res').hidden&&(E.s.pos==='DEL'||E.s.pos==='MED')&&E.own!=='r0'){const xs=Object.values(E.P).filter(p=>p.t).map(p=>p.x).sort((p,q)=>q-p),l=Math.max(52.5,bola().x,xs[1]);a=xy({x:l,y:0});b=xy({x:l,y:68});X.setLineDash([5,6]);X.strokeStyle='#ffd23cb0';X.beginPath();X.moveTo(a.x,a.y);X.lineTo(b.x,b.y);X.stroke();X.setLineDash([])}
 if(E.pinta)E.pinta(X,xy);
 for(const c of L){const p=c.p,q=p.t?KT:KU,f=p.gk?(p.t?'#1fae7c':'#f2a730'):q.a;X.fillStyle='#0005';X.beginPath();X.ellipse(c.x+1,c.y+3,r,r*.9,0,0,7);X.fill();if(p.yo){X.strokeStyle='#ffd23c';X.lineWidth=3.5;X.beginPath();X.arc(c.x,c.y,r+4.5,0,7);X.stroke()}
  X.fillStyle=f;X.beginPath();X.arc(c.x,c.y,r,0,7);X.fill();if(q.rayas&&!p.gk){X.save();X.clip();X.fillStyle=q.b;X.fillRect(c.x-r*.33,c.y-r,r*.66,r*2);X.restore()}X.strokeStyle=p.gk?'#14181f':q.b;X.lineWidth=2;X.beginPath();X.arc(c.x,c.y,r,0,7);X.stroke();
  X.font=`800 ${Math.round(r)}px system-ui,sans-serif`;X.textAlign='center';X.textBaseline='middle';if(q.rayas&&!p.gk){X.lineJoin='round';X.lineWidth=3.5;X.strokeStyle=luz(f)>150?'#fff':'#10151b';X.strokeText(p.n,c.x,c.y+.5)}X.fillStyle=luz(f)>150?'#10151b':'#fff';X.fillText(p.n,c.x,c.y+.5);
  if(p.yo){X.fillStyle='#ffd23c';X.beginPath();X.moveTo(c.x-6,c.y-r-16);X.lineTo(c.x+6,c.y-r-16);X.lineTo(c.x,c.y-r-8);X.fill()}}
 const q=!E.bola&&!E.suelto?L.find(c=>c.p===E.P[E.own]):null,m=q?{x:q.x+r*.85,y:q.y-r*.85}:xy(bola()),z=(E.bola?.z||0);X.fillStyle='#0006';X.beginPath();X.arc(m.x+1+z*5,m.y+3+z*9,5,0,7);X.fill();X.fillStyle='#fff';X.strokeStyle='#15181d';X.lineWidth=1.5;X.beginPath();X.arc(m.x,m.y,5.5+z*3.5,0,7);X.fill();X.stroke();
}
// Interpreta la animación de cada desenlace.
function etapa(txt){
 const mov={},P=E.P,Y=E.Y;let bal=null;
 for(const m of txt.split('+')){const w=m.trim().split(/\s+/),pt=s=>{const q=Y(s.split(',').map(Number));return {x:q[0],y:q[1]}};
  if(P[w[0]])mov[w[0]]=pt(w[1]);else bal=w}
 const fin=id=>mov[id]||P[id];let B=null;
 if(bal){const [c,d,e]=bal,s0=bola();
  if(c==='robas')B={to:'yo',own:'yo'};
  else if(c==='pase'||c==='alto'||c==='corta'){if(P[d]){if(e)mov[d]=(q=>({x:q[0],y:q[1]}))(Y(e.split(',').map(Number)));B={to:d,own:d,alto:c==='alto'}}else{const q=Y(d.split(',').map(Number));B={pt:{x:q[0],y:q[1]},alto:true}}}
  else{const con=c==='tirocontra',gx=con?0:105,gk=con?(P.gkn?'gkn':'yo'):'gk',g=fin(gk),lado=g.y>=34?-1:1,alto=c==='vaselina'||c==='tirolejos';
   if(d==='gol'){B={pt:{x:gx+(con?-1.4:1.4),y:34+lado*(c==='vaselina'?.6:2.7)},alto,tiro:1};mov[gk]=mov[gk]||{x:g.x,y:cl(g.y+lado*(c==='vaselina'?-.4:1.6),30.5,37.5)}}
   else if(d==='para'){const y=cl(34-lado*-2.2,31,37),q={x:gx+(con?1:-1),y};if(Math.abs(g.x-gx)>6)B={to:gk,own:gk,tiro:1,alto};else{mov[gk]=q;B={to:gk,own:gk,tiro:1,alto}}}
   else if(d==='palo')B={pt:{x:gx,y:34+lado*3.7},rebote:{x:gx+(con?9:-9),y:34+lado*9},tiro:1,alto:true};
   else if(d==='fuera')B={pt:{x:gx+(con?-3:3),y:34+lado*6.2},tiro:1};
   else{const f=Object.values(P).filter(p=>p.t&&!p.gk&&p.x>s0.x).sort((p,q)=>Math.hypot(p.x-s0.x,p.y-s0.y)-Math.hypot(q.x-s0.x,q.y-s0.y))[0]||P.gk;B={pt:{x:f.x-.8,y:f.y},rebote:{x:f.x-7,y:f.y+(f.y>34?7:-7)},tiro:1}}}
 }
 return {mov,B};
}
function anima(a,fin){
 const L=a.split('|');let i=0;const t=turno;const sig=()=>{if(t!==turno)return;if(i>=L.length){E.anim=null;dibuja();return fin()}
  const {mov,B}=etapa(L[i++]),de={};for(const id in E.P)de[id]={x:E.P[id].x,y:E.P[id].y};const b0={...bola()},own0=E.own,llega=B?(B.to?null:B.pt):null;
  const dm=Math.max(0,...Object.entries(mov).map(([id,q])=>Math.hypot(q.x-de[id].x,q.y-de[id].y))),fB=B?(B.to?(mov[B.to]||E.P[B.to]):B.pt):null,db=B?Math.hypot(fB.x-b0.x,fB.y-b0.y):0;
  const dur=calma()?1:cl(Math.max(dm*62,B?(B.tiro?db*17:db*24)+(dm?250:0):0),B?.tiro?380:420,1300)+(B?.rebote?320:0),cam0=E.cam,ini=performance.now();E.anim=true;
  const quad=ahora=>{if(t!==turno)return;const u=cl((ahora-ini)/dur,0,1),s=u<.5?2*u*u:1-2*(1-u)*(1-u);
   for(const id in mov){E.P[id].x=de[id].x+(mov[id].x-de[id].x)*s;E.P[id].y=de[id].y+(mov[id].y-de[id].y)*s}
   if(B){const sale=dm&&!B.tiro?.28:0,q=cl((u-sale)/(1-sale),0,1);if(q<=0&&!E.suelto)E.bola=null;else{const to=B.to?balonDe(B.to):B.pt,h=B.rebote?.62:1;if(q<h){const w=q/h;E.bola={x:b0.x+(to.x-b0.x)*w,y:b0.y+(to.y-b0.y)*w,z:B.alto?Math.sin(w*Math.PI):0}}else{const w=(q-h)/(1-h||1);E.bola=B.rebote?{x:to.x+(B.rebote.x-to.x)*w,y:to.y+(B.rebote.y-to.y)*w}:{...to}}}}
   else if(E.suelto){const to=balonDe(own0);E.bola={x:b0.x+(to.x-b0.x)*s,y:b0.y+(to.y-b0.y)*s}}
   const meta=cam0+(camara(E.bola)-cam0)*Math.min(1,u*1.3);E.cam=meta;dibuja();
   if(u<1)raf=requestAnimationFrame(quad);else{if(B?.own){E.own=B.own;E.bola=null}else if(!B){E.bola=null}E.suelto=null;setTimeout(sig,calma()?0:130)}};
  if(calma()||document.hidden)quad(ini+dur+1);else raf=requestAnimationFrame(quad)};
 sig();
}
function monta(s,g){
 turno++;V=null;const v=g?g.v:Math.floor(Math.random()*s.v.length); const f=g?g.f:Math.random()<.5,Y=p=>[p[0],f?68-p[1]:p[1]],P={},Lv=s.v[v],num=[2,3,4,5,6,7,8,9,10,11].filter(n=>n!==o.num);
 const put=(id,p,t,n,gk)=>{const q=Y(Lv.m[id]||p);P[id]={x:q[0],y:q[1],t,n,gk,yo:id==='yo'}};
 put('yo',s.yo,0,o.num,s.pos==='POR');if(s.pos!=='POR')put('gkn',[3,34],0,o.num===1?13:1,true);put('gk',[102.5,34],1,1,true);
 const orden=s.pos==='DEF'||s.pos==='POR'?num:[...num].reverse();s.mios.forEach((p,i)=>put('m'+i,p,0,orden[i]));s.ellos.forEach((p,i)=>put('r'+i,p,1,s.balon==='r0'&&(s.pos==='DEF'||s.pos==='POR')?[9,10,11,7,8][i]:[4,5,3,6,8][i]));
 E={s,v,V:Lv,Y,P,own:s.balon,suelto:Lv.suelto?{x:Y(Lv.suelto)[0],y:Y(Lv.suelto)[1]}:null,bola:null,anim:null,ops:s.op,paso:0,camino:[]};
 if(!g){J.prog={q:'clave',id:s.id,v,f,path:[]};o.guarda()}cola=g?g.path.slice():[];rapido=cola.length>0;barra();$('juego').hidden=true;$('kic').textContent='Momento clave';$('nom').textContent=s.n;$('txt').textContent=s.txt;$('pista').textContent=Lv.p;$('pista').hidden=false;$('res').hidden=true;$('dec').hidden=false;pregunta(s.op,v);mide();E.cam=camara();dibuja();
}
let cola=[];
function pregunta(ops,v){
 $('ops').replaceChildren(...mezcla(ops).map(o=>{const notas=[];let no='';
  if(J){if(o.fis){notas.push('Mucho esfuerzo');if(J.en<22)no='No te quedan piernas para esto'}if(o.tarj)notas.push(J.amar?'Otra tarjeta y te expulsan':'Riesgo de tarjeta')}
  const b=boton(o.n,no||o.d+(notas.length?' · '+notas.join(' · '):''),()=>elige(o,v));if(no)b.disabled=true;if(o.tarj&&J?.amar)b.classList.add('peligro');return b}));
 if(cola.length){const n=cola.shift(),q=ops.find(x=>x.n===n);if(q)return elige(q,v,true)}rapido=false;
}
function elige(o,v,otra){
 if(E.anim)return;for(const b of $('ops').children)b.disabled=true;const r=o.r[v]??o.r[0],t=turno,op=E.ops;E.camino.push({o,r,ops:op,v});
 if(!otra){J.dec++;if(o.fis)J.en=Math.max(0,J.en-14);J.prog.path.push(o.n);cfg.guarda()}barra();
 anima(r.a,()=>{if(t!==turno)return;
  if(r.sig){E.ops=r.sig.op;if(r.sig.gk){const q=E.Y(r.sig.gk);const g=E.P.gk;g.x=q[0];g.y=q[1]}$('nom').textContent=E.s.n;$('txt').textContent=r.t;$('pista').textContent=r.sig.q;pregunta(r.sig.op,0);dibuja();$('panel').scrollTop=0;return}
  rapido=false;acaba(r,o)});
}
function acaba(r,o){
 const Vv=valor(r);let tit=r.h||TIT[r.f];const p0=E.camino[0],mejor=E.s.op.map(q=>({q,v:valor(q.r[E.v])})).sort((a,b)=>b.v-a.v)[0];
 const ult=E.camino.at(-1),mejor2=E.camino.length>1?ult.ops.map(q=>({q,v:valor(q.r[0])})).sort((a,b)=>b.v-a.v)[0]:null;
 let cons='';if(valor(p0.r)<mejor.v)cons='Aquí lo mejor era «'+mejor.q.n+'». '+(mejor.q.r[E.v].sig?'':mejor.q.r[E.v].t);else if(mejor2&&Vv<mejor2.v)cons='Empezaste bien. Después lo mejor era «'+mejor2.q.n+'».';
 const f=r.f,x={gol:f==='gol',asis:f==='asis',gc:f==='contra',lleg:f==='ocasion'?1:0,pierde:f==='perdida'?1:0,rec:f==='robo'?1:0,amarilla:!!o.tarj&&f==='falta',roja:f==='roja',fuera:f==='fuera',para:f==='para',
  tag:{penal:'penal',falta:'falta',centro:'cabeza',lejos:'lejano'}[E.s.id]||(cfg.pos==='POR'?'parada':cfg.pos==='DEF'?(f==='robo'?'robo':'bloqueo'):f==='asis'||f==='bien'?'pase':'definicion')};
 J.en=Math.max(0,J.en-4);cierra(tit,r.t,Vv,x,cons,E.s.n,E.camino.map(c=>c.o.n).join(' → '));
}
const describe=d=>[d.linea==='alta'?'defiende muy arriba':d.linea==='baja'?'se encierra cerca de su área':'defiende a media altura',d.hombre?'marca al hombre':'marca en zona',d.presion?'aprieta al que tiene el balón':'espera sin apretar',d.junto?'cierra el centro':'deja huecos entre sus hombres'];
// ───── Decisiones tácticas. Cada una mueve algo que luego ves en el campo.
const mueve=(d,n)=>{d.linea=LIN[cl(LIN.indexOf(d.linea)+n,0,2)]};
const T_=(n,d,f,r)=>({n,d,f,r});
const TAC=[
 {id:'secierran',q:'El rival se cierra con cinco atrás',on:m=>atacante()&&m.min>60&&m.gf<m.gc&&m.riv.dibujo!=='5-4-1',p:2,ev:m=>{m.riv.dibujo='5-4-1'},t:'Quitan un punta, meten un central y pasan a 5-4-1.',o:[
  T_('Dos puntas contra tres centrales','Pasar a 4-4-2',m=>{m.mio.dibujo='4-4-2';m.foco.fondo=2;m.riesgo++},'Un compañero se junta contigo arriba. Más remate y menos gente en el medio.'),
  T_('Carrileros muy arriba','Pasar a 3-5-2',m=>{m.mio.dibujo='3-5-2';m.mio.ancho=true;m.foco.banda=2.4},'Los obligas a defender los costados. Atrás se quedan tres.'),
  T_('Mover el balón con paciencia','Mantener el dibujo',m=>{m.foco.organizado=2;m.riv.junto=false},'De tanto bascular aparecen huecos.')]},
 {id:'rivaldibujo',q:'El rival cambia de dibujo',on:m=>m.min>30&&m.riv.dibujo!=='3-5-2',t:'Pasan a 3-5-2: carrileros altos y un hombre más en el medio.',ev:m=>{m.riv.dibujo='3-5-2'},o:[
  T_('Atacar la espalda del carrilero','Los costados quedan libres',m=>{m.mio.ancho=true;m.foco.banda=2.2},'Con tres centrales, las bandas quedan libres si llegan rápido.'),
  T_('Igualar el medio','Pasar a 4-1-4-1',m=>{m.mio.dibujo='4-1-4-1';m.riesgo--},'Dejan de tener superioridad por dentro. Arriba queda uno solo.'),
  T_('Uno para cada uno','Marca al hombre',m=>{m.mio.hombre=true;m.en-=5},'Nadie recibe cómodo. Se corre más.')]},
 {id:'dibujo',q:'¿Con qué dibujo seguimos?',on:m=>m.min>35&&!!m.mio.dibujo,p:1.5,t:'El técnico pregunta desde la banda. Tú eres quien lo ve de cerca.',get o(){return [
  T_('4-3-3','Extremos abiertos',m=>{m.mio.dibujo='4-3-3';m.mio.ancho=true},'El campo se hace ancho.'),
  T_('4-4-2','Dos líneas y dos puntas',m=>{m.mio.dibujo='4-4-2';m.mio.junto=true},'Orden sin balón y compañía arriba.'),
  T_('4-2-3-1','Un mediapunta entre líneas',m=>{m.mio.dibujo='4-2-3-1';m.foco.frontal=1.8},'Más pases por dentro, cerca del área.'),
  T_('5-3-2','Proteger el área y salir',m=>{m.mio.dibujo='5-3-2';mueve(m.mio,-1);m.riesgo--;m.foco.contra=1.6},'Les cuesta entrar. Atacan con menos gente.')].filter(q=>q.n!==J.mio.dibujo)}},
 {id:'presion',q:'Aprietan arriba y no salen limpios',on:m=>atacante()&&m.riv.presion,t:'Cada vez que tu central recibe, le saltan dos.',o:[
  T_('Atraerlos y salir por dentro','Tocar en corto hasta que muerdan',m=>{m.foco.salida=3;m.foco.contra=1.5},'Verás más jugadas con la presión rival encima y campo libre detrás.'),
  T_('Saltar líneas en largo','Directo a los de arriba',m=>{m.foco.salida=.2;m.foco.organizado=1.8;m.riv.presion=false},'Dejan de apretar: ya no les sirve. Tendrás más tiempo con balón y menos espacio.'),
  T_('Bajar un medio para ayudar','Uno más en la salida',m=>{m.riesgo--;m.foco.salida=1.5},'Menos riesgo atrás. Las pérdidas costarán menos, pero llegarás con uno menos.')]},
 {id:'muro',q:'Se han metido todos atrás',on:m=>atacante()&&m.riv.linea==='baja',t:'Diez hombres por detrás del balón. No hay espalda que atacar.',o:[
  T_('Abrir el campo','Extremos pegados a la línea',m=>{m.mio.ancho=true;m.riv.junto=false;m.foco.banda=2.5},'Se estiran para cubrir las bandas y aparecen huecos entre centrales.'),
  T_('Cargar el área','Más gente para rematar',m=>{m.foco.fondo=3;m.riesgo++},'Más llegadas a línea de fondo. Si la pierden, los cogen descolocados.'),
  T_('Regalarles el balón un rato','Que salgan de la cueva',m=>{mueve(m.riv,1);m.foco.contra=2.5},'Adelantan la línea para tener el balón. Vuelve a haber espalda.')]},
 {id:'hombre',q:'Te han puesto una sombra',on:m=>atacante()&&m.riv.hombre,t:'Un defensa te sigue por todo el campo.',o:[
  T_('Llevártelo de paseo','Arrastrarlo para que entre otro',m=>{m.foco.organizado=2;m.foco.frontal=1.5},'Sigue pegado a ti. Si lo sacas de su sitio, tu compañero atacará ese hueco.'),
  T_('Cambiar de zona con un compañero','Que no sepan a quién seguir',m=>{m.riv.hombre=false},'Se cansan de cruzarse y pasan a marcar en zona. Habrá huecos entre líneas.'),
  T_('Pegarte tú al otro central','Dos contra dos',m=>{m.riv.junto=true;m.foco.contra=1.6},'Se juntan más por dentro. Las bandas quedan más libres.')]},
 {id:'alta',q:'Su defensa juega muy adelantada',on:m=>atacante()&&m.riv.linea==='alta',t:'Hay treinta metros vacíos detrás de sus centrales.',o:[
  T_('Insistir a la espalda','Correr al espacio siempre',m=>{m.foco.contra=2.5;m.foco.organizado=1.6},'Más jugadas para romper. Si lo consigues dos veces, darán un paso atrás.'),
  T_('Jugar delante de ellos','Hacerlos salir con apoyos',m=>{m.riv.presion=true;m.foco.frontal=2},'Se lanzan a por cada apoyo. Venir y romper será más peligroso para ellos.'),
  T_('Robarles cerca de su área','Presionar su salida',m=>{m.foco.robo=3;m.riesgo++;m.en-=8},'Más robos arriba, a cambio de energía y de metros a tu espalda.')]},
 {id:'zona',q:'Defienden bien ordenados en zona',on:m=>atacante()&&!m.riv.hombre&&m.riv.linea==='media',t:'No persiguen a nadie: pasan la marca de uno a otro.',o:[
  T_('Colocarte entre dos líneas','Donde nadie es responsable',m=>{m.foco.organizado=2.5},'Recibirás más entre medios y centrales.'),
  T_('Cargar un lado y cambiar','Juntarlos y salir por el otro',m=>{m.foco.banda=2.6;m.mio.ancho=true},'Bascularán hacia el balón. Mira siempre el lado contrario.'),
  T_('Subir el ritmo','Que no les dé tiempo a cambiarse la marca',m=>{m.foco.contra=2;m.en-=10;m.riv.junto=false},'Se abren huecos entre ellos. Tus piernas lo pagan.')]},
 // ── con balón
 {id:'amplitud',q:'Todo pasa por el centro',on:m=>atacante()&&m.riv.junto&&!m.mio.ancho,t:'Diez jugadores en treinta metros. Los laterales esperan solos en la banda.',o:[
  T_('Laterales arriba y pegados','Dar una salida por fuera',m=>{m.mio.ancho=true;m.foco.banda=2.4;m.riesgo++},'Ellos tienen que elegir: tapar dentro o salir fuera.'),
  T_('Cambios de lado rápidos','Cargar uno y salir por el otro',m=>{m.foco.banda=2;m.riv.junto=false;m.en-=5},'Llegan tarde a cada cambio y se van separando.'),
  T_('Insistir por dentro','Paredes en corto',m=>{m.foco.frontal=2.4;m.lr=Math.min(3,m.lr+1)},'Hay muchas piernas. Cada pérdida ahí es una contra.')]},
 {id:'falso',q:'Sus centrales no tienen a quién marcar',on:m=>cfg.pos==='DEL'&&!m.riv.hombre,t:'Si bajas unos metros, dudan entre seguirte o quedarse.',o:[
  T_('Jugar de falso nueve','Bajar y dejar el hueco a los extremos',m=>{m.foco.organizado=2.2;m.foco.frontal=1.6;m.riv.linea='alta'},'Un central te sigue y su línea se adelanta. Hay espalda para romper.'),
  T_('Fijar a los dos','Quedarte entre ellos',m=>{m.foco.fondo=2;m.foco.corner=1.5},'No salen de su sitio. Tus medios tienen tiempo y llegan más centros.'),
  T_('Caer siempre a un lado','Atacar al central más lento',m=>{m.foco.banda=2;m.foco.contra=1.6},'Lo sacas de la zona donde manda.')]},
 {id:'tercero',q:'Te encuentran, pero siempre de espaldas',on:m=>atacante()&&m.riv.presion,t:'Recibes con uno encima y no puedes girarte.',o:[
  T_('Tocar de primeras y volver a salir','Buscar al tercer hombre',m=>{m.foco.organizado=2;m.foco.salida=1.6},'El que te aprieta se queda a medio camino.'),
  T_('Recibir de lado','Perfilarte antes de que llegue',m=>{m.riv.presion=false;m.en-=4},'Ya no les compensa saltar a por ti.'),
  T_('Pedirla más arriba','Lejos de sus medios',m=>{m.foco.contra=2;m.foco.organizado=.6},'Menos balones, pero mirando a portería.')]},
 {id:'lateral',q:'Su lateral sube sin mirar atrás',on:m=>atacante()&&m.riv.estilo==='ancho',t:'Cada ataque suyo deja veinte metros vacíos en su banda.',o:[
  T_('Quedarte descolgado ahí','Esperar el robo',m=>{m.foco.contra=2.8;m.riesgo++},'Si la recuperan, sales solo. Mientras tanto defienden con uno menos.'),
  T_('Obligarlo a defender','Atacar su banda una y otra vez',m=>{m.foco.banda=2.4;m.riv.estilo='directo'},'Deja de subir. Pierden su mejor salida.'),
  T_('Avisar y bajar a ayudar','Equilibrio',m=>{m.riesgo--;m.en-=5},'Les cuesta más llegar. A ti también.')]},
 {id:'segunda',q:'Todos los rechaces son suyos',on:m=>atacante()&&m.min>15,t:'Llegan al área, pero el segundo balón siempre es del rival.',o:[
  T_('Adelantar a los medios','Vivir en la frontal',m=>{m.foco.frontal=2.6;m.riesgo++},'Ahora el rebote cae en tus pies. A la espalda queda campo.'),
  T_('Menos centros y más pausa','Entrar tocando',m=>{m.foco.fondo=.4;m.foco.organizado=2},'Pierden menos balones y atacan menos veces.'),
  T_('Cargar el rechace con el lateral','Uno más llegando',m=>{m.foco.banda=1.6;m.foco.frontal=1.8;m.en-=4},'Otra opción para el segundo balón.')]},
 {id:'balonparado',q:'Preparan los balones parados',on:m=>atacante(),t:'El asistente saca la pizarra: ¿qué ensayaron?',o:[
  T_('Córner al primer palo','Prolongarla o rematar',m=>{m.foco.corner=3},'Tendrás más córners para atacar ese espacio.'),
  T_('Faltas al segundo palo','Buscar al que llega tarde',m=>{m.foco.falta=3},'Las faltas laterales van a ser tu arma.'),
  T_('Sacar en corto','Atraerlos fuera del área',m=>{m.foco.corner=.5;m.foco.banda=1.8;m.riv.junto=false},'Salen a por el saque y dejan huecos dentro.')]},
 {id:'ritmo',q:'El partido se ha vuelto lento',on:m=>atacante()&&m.min>25&&m.gf===m.gc,t:'Nadie arriesga. El público empieza a silbar.',o:[
  T_('Acelerar tras cada robo','Tres pases y a portería',m=>{m.foco.contra=2.6;m.foco.robo=1.6;m.en-=6},'Más vértigo para los dos equipos.'),
  T_('Seguir moviéndola','Cansarlos sin balón',m=>{m.riv.presion=false;m.foco.organizado=1.8},'Aflojan. Los espacios llegarán.'),
  T_('Provocar faltas arriba','Encarar cerca del área',m=>{m.foco.falta=2.4;m.foco.banda=1.6},'Cada falta es una oportunidad de centro.')]},
 {id:'zurdo',q:'Su central derecho está amonestado',on:m=>atacante()&&m.min>30,t:'Una entrada más y se va a la calle.',o:[
  T_('Ir siempre contra él','Encararlo en cada balón',m=>{m.riv.hombre=false;m.foco.contra=1.8;m.foco.frontal=1.6},'No puede meter el pie. Te da un metro de más.'),
  T_('Avisar al extremo','Que lo encare él',m=>{m.foco.banda=2.2;m.lu=Math.min(3,m.lu+1)},'Tu extremo lo desborda y llegan.'),
  T_('Seguir con el plan','No obsesionarse',m=>{m.en=Math.min(100,m.en+5)},'Guardas fuerzas. Su entrenador lo cambiará pronto.')]},
 {id:'viento',q:'Se levanta un viento fuerte',on:m=>atacante()&&m.min>10,t:'Sopla a favor de tu portero. Los balones largos vuelan.',o:[
  T_('Correr a los balones largos','Desmarques a la espalda',m=>{m.foco.contra=2.4;m.foco.salida=1.6},'La pelota corre más que ellos.'),
  T_('Jugar por abajo','Pases cortos y al pie',m=>{m.foco.organizado=2.2;m.riesgo--},'Menos errores que el rival.'),
  T_('Probar desde lejos','Que el viento haga el resto',m=>{m.foco.frontal=2.6},'Tendrás más balones en la frontal.')]},
 {id:'companero',q:'Tu extremo pide jugar más contigo',on:m=>atacante()&&m.min>20,t:'«Cuando yo entre, tú sal. Los volvemos locos».',o:[
  T_('Intercambiar posiciones','Uno entra, otro sale',m=>{m.riv.hombre=false;m.foco.banda=1.8;m.foco.organizado=1.6;m.en-=5},'Sus marcas chocan entre ellas.'),
  T_('Buscar la pared con él','Dos contra uno en la banda',m=>{m.foco.banda=2.6},'Su lateral se queda solo contra dos.'),
  T_('Que mantenga la banda','Abrir campo para ti',m=>{m.mio.ancho=true;m.foco.frontal=1.8},'Se llevan un defensa pegado a la línea.')]},
 {id:'portero',q:'Su portero juega muy adelantado',on:m=>atacante()&&m.riv.linea!=='baja',t:'Está casi en el borde del área cuando ustedes tienen el balón.',o:[
  T_('Tirar pronto','Antes de que vuelva',m=>{m.foco.contra=2;m.foco.frontal=2},'Busca la picada cuando lo veas lejos de su línea.'),
  T_('Presionarle los pies','No dejarlo pasar cómodo',m=>{m.foco.robo=2.6;m.en-=6},'Empieza a rifar balones.'),
  T_('Centros cerrados','Entre él y sus centrales',m=>{m.foco.fondo=2;m.foco.falta=1.8},'No sabe si salir o quedarse.')]},
 {id:'ventaja2',q:'Ganan por dos o más',on:m=>atacante()&&m.gf-m.gc>1&&m.min>40,p:2,t:'El rival baja los brazos. ¿Cómo lo gestionan?',o:[
  T_('Buscar otro sin descanso','Rematar el partido',m=>{m.foco.contra=2;m.riesgo++;m.en-=5},'Más ocasiones para todos.'),
  T_('Tenerla y descansar','Pensar en la próxima semana',m=>{m.en=Math.min(100,m.en+15);m.riesgo--},'Bajan el ritmo y recuperas aire.'),
  T_('Dar entrada a los jóvenes','Que ganen minutos',m=>{m.lr=Math.min(3,m.lr+1);m.en=Math.min(100,m.en+8)},'El equipo pierde algo de orden. El vestuario lo agradece.')]},
 {id:'dosdelanteros',q:'El técnico pone otro delantero',on:m=>atacante()&&m.min>60&&m.gf<=m.gc,p:2,t:'Quita a un medio. Ahora son dos arriba.',o:[
  T_('Uno al choque y otro al espacio','Repartirse el trabajo',m=>{m.foco.contra=2;m.foco.fondo=1.8;m.riv.hombre=true},'Cada central con el suyo. Si uno arrastra, el otro corre.'),
  T_('Tú por detrás','Jugar de enganche',m=>{m.foco.organizado=2.4;m.foco.frontal=2},'Recibes entre líneas con dos opciones por delante.'),
  T_('Los dos al área','Balones y centros',m=>{m.foco.fondo=3;m.foco.corner=2;m.riesgo++},'Mucha gente para rematar y poca para volver.')]},
 {id:'provoca',q:'Un rival te busca la pelea',on:m=>atacante()&&m.min>25,t:'Te pisa, te habla y espera tu reacción.',o:[
  T_('Sonreír y seguir','Que se caliente él',m=>{m.riv.hombre=false},'Se queda sin su plan. Lo cambian de marca.'),
  T_('Devolvérsela jugando','Encararlo en la siguiente',m=>{m.foco.banda=2;m.en-=5},'Cada vez que recibes, vas a por él.'),
  T_('Hablar con el árbitro','Que lo tenga vigilado',m=>{m.foco.falta=2.2},'Empieza a pitarle todo.')]},
 {id:'saquelargo',q:'Tu portero pregunta cómo sacar',on:m=>atacante()&&m.min<50,t:'Tiene el balón en las manos y te mira.',o:[
  T_('Largo a tu cabeza','Pelear el primer balón',m=>{m.foco.frontal=1.8;m.riv.presion=false;m.en-=4},'Dejan de apretar la salida. Tú te llevas los golpes.'),
  T_('En corto con los centrales','Atraer para superar',m=>{m.foco.salida=2.6},'Suben a morder y dejan campo.'),
  T_('Rápido a la banda','Antes de que se coloquen',m=>{m.foco.contra=2.2;m.foco.banda=1.5},'Los pillan mal puestos.')]},
 {id:'lluvia',q:'Empieza a llover fuerte',on:m=>m.min>15,t:'El campo se pone rápido y la pelota no para.',o:[
  T_('Asegurar cada pase','Nada de riesgos cerca de casa',m=>{m.riesgo--;m.foco.contra=.7},'Menos sustos y menos ocasiones.'),
  T_('Tirar más','El balón mojado es veneno',m=>{m.foco.frontal=2.2;m.lu=Math.min(3,m.lu+1)},'El portero rival no bloca ni una.'),
  T_('Juego directo','Que resbalen ellos',m=>{m.foco.contra=2;m.foco.fondo=1.5;m.riesgo++},'Partido loco: cada bote puede ser gol.')]},
 {id:'arbitro',q:'El árbitro deja jugar',on:m=>m.min>10,t:'No pita los contactos. Los dos equipos lo están notando.',o:[
  T_('Subir la intensidad','Ganar los choques',m=>{m.mio.presion=true;m.foco.robo=1.8;m.en-=7},'Más robos y más golpes.'),
  T_('Soltarla antes','Que no lleguen al contacto',m=>{m.riv.presion=false;m.foco.organizado=1.6},'Llegan siempre un segundo tarde.'),
  T_('Protegerte','No arriesgar una lesión',m=>{m.en=Math.min(100,m.en+8)},'Evitas los duelos inútiles.')]},
 {id:'charlacapitan',q:'El capitán junta al equipo',on:m=>m.min>35&&m.gf!==m.gc,t:'«¿Qué hacemos ahora?». Todos te miran.',o:[
  T_('Juntos y sin prisas','Orden primero',m=>{m.riesgo=Math.max(-1,m.riesgo-1);m.lr=Math.max(0,m.lr-1)},'El equipo se calma.'),
  T_('A por ellos ya','Diez minutos a tope',m=>{m.lu=Math.min(3,m.lu+1);m.en-=9},'Salen como aviones.'),
  T_('Que cada uno asuma lo suyo','Marcas claras',m=>{m.mio.hombre=true;m.mio.junto=true},'Nadie se despista de su hombre.')]},
 // ── sin balón
 {id:'nueve',q:'Su nueve baja a recibir',on:m=>!atacante(),t:'Se va al medio y duda tu central: ¿lo sigue o se queda?',o:[
  T_('Seguirlo hasta donde vaya','Que no se gire',m=>{m.mio.hombre=true;m.foco.contra=1.6},'No recibe cómodo. Su hueco lo atacan los extremos.'),
  T_('Pasárselo al medio','Cada uno en su zona',m=>{m.mio.hombre=false;m.mio.junto=true},'Tu línea no se rompe.'),
  T_('Adelantar toda la línea','Quitarle el espacio',m=>{mueve(m.mio,1);m.mio.presion=true;m.en-=4},'Lo ahogan entre todos. A la espalda queda campo.')]},
 {id:'dosuno',q:'Te hacen dos contra uno en la banda',on:m=>!atacante()&&m.riv.estilo==='ancho',t:'Su lateral dobla y tu compañero está solo.',o:[
  T_('Bajar al extremo a ayudar','Igualar la banda',m=>{m.riv.estilo='directo';m.riesgo--},'Ya no encuentran ventaja por fuera. Tu equipo sale menos.'),
  T_('Bascular todos hacia allí','Cerrar ese lado',m=>{m.mio.junto=true;m.foco.banda=.6;m.foco.frontal=1.6},'Tapan la banda. El cambio de lado los puede matar.'),
  T_('Dejar que centren','Defender el área',m=>{mueve(m.mio,-1);m.foco.fondo=2;m.foco.corner=1.8},'Mucho centro. Tienes que mandar por arriba.')]},
 {id:'medioentre',q:'Un medio recibe solo entre líneas',on:m=>!atacante(),t:'Siempre aparece a la espalda de tus medios.',o:[
  T_('Ponerle una marca','Un hombre solo para él',m=>{m.mio.hombre=true;m.riv.estilo='ancho'},'Desaparece del partido y buscan las bandas.'),
  T_('Juntar las dos líneas','Quitarle el sitio',m=>{m.mio.junto=true;mueve(m.mio,-1)},'No hay metros entre líneas. Tiran más de lejos.'),
  T_('Saltar tú cuando reciba','Anticiparte',m=>{m.mio.presion=true;m.foco.organizado=1.8;m.en-=5},'Si llegas a tiempo, robas. Si no, dejas tu espalda.')]},
 {id:'largo',q:'Empiezan a jugar en largo',on:m=>!atacante()&&m.min>20,t:'Cada saque busca la cabeza de su delantero.',o:[
  T_('Ganar metros y despejar','Línea firme',m=>{m.foco.contra=1.4;mueve(m.mio,1)},'Pelean lejos de tu área.'),
  T_('Uno salta y otro cubre','Reparto claro',m=>{m.mio.hombre=false;m.riesgo--},'El segundo balón también es tuyo.'),
  T_('Evitar el saque cómodo','Presionar a su portero',m=>{m.mio.presion=true;m.en-=6;m.lu=Math.min(3,m.lu+1)},'Los saques salen torcidos.')]},
 {id:'marcaje',q:'¿Cómo defienden los córners?',on:m=>!atacante(),t:'Ya les han sacado tres y todos con peligro.',o:[
  T_('Al hombre','Cada uno con el suyo',m=>{m.mio.hombre=true;m.foco.corner=1},'Nadie salta solo. Cuidado con los bloqueos.'),
  T_('En zona','Atacar el balón, no al rival',m=>{m.mio.hombre=false;m.foco.corner=.6},'Despejan los que mejor van por arriba.'),
  T_('Dejar dos arriba','Que no suban todos',m=>{m.lu=Math.min(3,m.lu+1);m.foco.corner=1.4},'El rival guarda gente atrás. Defienden con menos.')]},
 {id:'salidabalon',q:'Te presionan al sacar jugando',on:m=>!atacante(),t:'Tu portero duda y el rival huele el error.',o:[
  T_('Seguir en corto','Confiar en la calidad',m=>{m.riesgo++;m.foco.robo=1.8},'Si superan la presión, tu equipo sale lanzado.'),
  T_('Alternar corto y largo','No ser previsibles',m=>{m.foco.robo=.6},'Dejan de saltar con todo.'),
  T_('Balón fuera','Primero, no regalar',m=>{m.foco.robo=.2;m.foco.organizado=1.6;m.riesgo--},'Ni errores ni ataques. El balón vuelve pronto.')]},
 {id:'cambiorival',q:'El rival mete tres delanteros',on:m=>!atacante()&&m.min>55&&m.gf>=m.gc,p:2,ev:m=>{m.riv.dibujo='3-4-3'},t:'Van con todo a por el gol.',o:[
  T_('Meter un central más','Cinco atrás',m=>{mueve(m.mio,-1);m.mio.junto=true;m.mio.dibujo='5-4-1';m.riesgo--},'Pasan a 5-4-1. Siempre hay uno libre, pero te encierran.'),
  T_('Aguantar cuatro y salir','Castigar los huecos',m=>{m.lu=Math.min(3,m.lu+1);m.foco.contra=1.6},'Dejaron un hueco enorme atrás. Un golpe y se acaba.'),
  T_('Cortar el ritmo','Faltas lejos y calma',m=>{m.lr=Math.max(0,m.lr-1);m.foco.falta=1},'El partido se para cada minuto.')]},
 {id:'cobertura',q:'Tu compañero de zaga sufre',on:m=>!atacante()&&m.min>25,t:'Lo han superado dos veces seguidas por velocidad.',o:[
  T_('Cubrirle la espalda','Un paso por detrás de él',m=>{m.mio.linea='baja'},'Si lo pasan, llegas tú. La línea se hunde un poco.'),
  T_('Cambiarle la marca','Tú con el rápido',m=>{m.mio.hombre=true;m.en-=6},'Te toca correr. Él respira.'),
  T_('Pedir ayuda al medio','Dos contra uno',m=>{m.mio.junto=true;m.riesgo--},'El extremo ya no encuentra camino.')]},
 {id:'frontaltiros',q:'Tiran mucho desde fuera',on:m=>!atacante()&&m.mio.linea==='baja',t:'Tan atrás, la frontal es suya.',o:[
  T_('Salir a tapar cada tiro','Un hombre a la frontal',m=>{m.mio.presion=true;m.foco.frontal=.7},'Ya no arman la pierna cómodos.'),
  T_('Adelantar diez metros','Alejarlos',m=>{mueve(m.mio,1);m.foco.frontal=.5;m.foco.contra=1.6},'Tiran de más lejos. Buscarán la espalda.'),
  T_('Dejarlos tirar','Confiar en el portero',m=>{m.foco.frontal=2;m.foco.contra=.5},'De lejos y con gente delante. Alguna irá dentro.')]},
 {id:'lider',q:'Tu defensa está desordenada',on:m=>!atacante()&&m.min>10,t:'Cada uno defiende a una altura distinta.',o:[
  T_('Mandar a gritos','Tú marcas la línea',m=>{m.mio.linea='media';m.mio.junto=true},'Todos a la misma altura.'),
  T_('Regla sencilla: el balón manda','Si nadie aprieta, atrás',m=>{m.foco.contra=.6;m.riesgo--},'Dejan de regalar la espalda.'),
  T_('Trampa del fuera de juego','Salir todos a la vez',m=>{m.mio.linea='alta';m.riesgo++},'Si sale bien, no juegan. Si uno se duerme, se van solos.')]},
 {id:'perdiendotarde',q:'Pierden y quedan minutos',on:m=>!atacante()&&m.gf<m.gc&&m.min>70,p:3,t:'El técnico te hace señas para subir.',o:[
  T_('Subir a rematar','Tú también al área',m=>{m.lu=Math.min(3,m.lu+2);m.riesgo++},'Un cabeceador más. Atrás queda un desierto.'),
  T_('Empujar desde atrás','Línea en el medio campo',m=>{m.mio.linea='alta';m.lu=Math.min(3,m.lu+1)},'Los encierran. Cada pérdida es un susto.'),
  T_('No recibir otro','Que el gol llegue solo',m=>{m.riesgo--},'Siguen vivos hasta el final.')]},
 {id:'tiempo',q:'Ganan y el rival aprieta',on:m=>m.gf>m.gc&&m.min>78,p:3,t:'Faltan pocos minutos y el banco pide cabeza.',o:[
  T_('Llevarla al córner','Que corra el reloj',m=>{m.lr=Math.max(0,m.lr-1);m.foco.corner=1.6},'Les desesperan junto a la línea.'),
  T_('Matar a la contra','Un gol más y se acabó',m=>{m.foco.contra=2.6;m.riesgo++},'Hay espacio de sobra. También para ellos.'),
  T_('Todos a defender','Diez detrás del balón',m=>{m.riesgo=-1;m.mio.junto=true;mueve(m.mio,-1)},'Una muralla. A sufrir.')]},
 {id:'lesionado',q:'Tu compañero cojea y no quedan cambios',on:m=>m.min>65,t:'Se queda en el campo, pero no puede correr.',o:[
  T_('Ponerlo arriba','Que al menos estorbe',m=>{m.foco.contra=.7;m.riesgo--},'Fija a un central. El resto corre por él.'),
  T_('Reorganizarse con diez','Cubrir su zona entre todos',m=>{m.mio.junto=true;m.en-=6},'Aguantan el orden a base de piernas.'),
  T_('Cubrirlo tú','Hacer el trabajo de dos',m=>{m.en-=12;m.lr=Math.max(0,m.lr-1)},'Nadie nota que falta uno. Tus piernas sí.')]},
 {id:'extremo',q:'Meten a un extremo muy rápido',on:m=>!atacante(),t:'Ha entrado fresco y busca tu espalda.',o:[
  T_('Darle metros','Línea más atrás',m=>{mueve(m.mio,-1)},'No tendrá espalda que atacar, pero jugarán más cerca de tu área.'),
  T_('Encimarlo antes de que corra','Presión al que se la da',m=>{m.mio.presion=true;m.en-=6},'El pasador tendrá menos tiempo. Si te superan, quedarás lejos.'),
  T_('Marca personal','Uno pegado todo el partido',m=>{m.mio.hombre=true},'No recibirá cómodo. Tus compañeros se moverán con su hombre y dejarán huecos.')]},
 {id:'altura',q:'¿Dónde pones la línea defensiva?',on:m=>!atacante(),t:'El equipo espera tu orden.',o:[
  T_('Un paso adelante','Lejos de tu portería',m=>{mueve(m.mio,1);m.foco.contra=1.8},'Los alejas del área. A tu espalda queda campo para correr.'),
  T_('Un paso atrás','Proteger el área',m=>{mueve(m.mio,-1);m.foco.frontal=2;m.foco.fondo=1.6},'Sin espalda que atacar, buscarán centros y tiros desde la frontal.'),
  T_('Juntar las líneas','Cerrar el centro',m=>{m.mio.junto=true;m.foco.banda=2.2},'Por dentro no pasarán. Atacarán más por las bandas.')]},
 {id:'juego',q:'El rival encierra a tu equipo',on:m=>!atacante()&&m.min>30,t:'Cada despeje vuelve en segundos.',o:[
  T_('Apretar al que tiene el balón','No dejarle pensar',m=>{m.mio.presion=true;m.en-=6},'Más robos y menos pases cómodos. Cansa.'),
  T_('Dejar dos hombres arriba','Amenazar con la contra',m=>{m.riesgo++;m.lu=Math.min(3,m.lu+1)},'Ellos dejan gente atrás y tú tienes salida. Defiendes con menos.'),
  T_('Todos detrás del balón','Aguantar el chaparrón',m=>{m.riesgo--;m.mio.junto=true;mueve(m.mio,-1)},'Poco espacio para ellos. Tu equipo apenas atacará.')]},
 {id:'ganando',q:'Vas ganando. ¿Qué hace el equipo?',on:m=>m.gf>m.gc&&m.min>50,p:3,t:'Quedan minutos y el rival tiene que venir a por ti.',o:[
  T_('Cerrar el partido','Bajar y proteger',m=>{m.riesgo--;mueve(m.mio,-1);m.foco.contra=2;mueve(m.riv,1)},'El rival se adelanta. Pocas ocasiones, pero con mucho campo.'),
  T_('Ir a por otro gol','No soltar la presa',m=>{m.riesgo++;m.lu=Math.min(3,m.lu+1)},'Más llegadas tuyas y también más suyas.'),
  T_('Esconder el balón','Posesión larga',m=>{m.lr=Math.max(0,m.lr-1);m.riv.presion=true;m.foco.organizado=2},'Se enfrían, pero ahora salen a morder al que la tiene.')]},
 {id:'perdiendo',q:'Vas perdiendo. ¿Qué cambias?',on:m=>m.gf<m.gc&&m.min>50,p:3,t:'El rival ya piensa en defender lo que tiene.',o:[
  T_('Adelantar a todo el equipo','Robar arriba',m=>{m.riesgo+=2;mueve(m.mio,1);m.foco.robo=3;m.en-=8},'Jugarás cerca de su área. Cada pérdida puede ser gol en contra.'),
  T_('Mantener la calma','Mismo plan, más paciencia',m=>{m.foco.organizado=2;m.foco.banda=1.6},'No regalas nada. Dependerás de elegir bien las que tengas.'),
  T_('Balones al área','Juego directo',m=>{m.foco.fondo=3;m.riv.junto=true;m.riesgo++},'Todo acabará en centros. Ellos se cierran por dentro.')]},
 {id:'empate',q:'Empate y queda poco',on:m=>m.gf===m.gc&&m.min>70,p:2,t:'Un punto está bien. Tres están mejor.',o:[
  T_('Arriesgar','Ganar o perder',m=>{m.riesgo++;m.lu=Math.min(3,m.lu+1)},'Más llegadas para los dos.'),
  T_('Asegurar el punto','Que no pase nada',m=>{m.riesgo--;m.lr=Math.max(0,m.lr-1)},'Las pérdidas pesan menos. Ganar será más difícil.'),
  T_('Esperar una contra','Que se confíen',m=>{mueve(m.riv,1);m.foco.contra=3},'Adelantan la línea. Tendrás una o dos carreras: no las falles.')]},
 {id:'cansado',q:'Te pesan las piernas',on:m=>m.en<52,p:2,t:'Corres más lento que al principio y se nota.',o:[
  T_('Dosificarte','Correr solo cuando valga la pena',m=>{m.en=Math.min(100,m.en+20);m.foco.organizado=1.6;m.foco.contra=.4},'Recuperas energía. Verás menos contras.'),
  T_('Seguir a tope','Vaciarte',m=>{m.lu=Math.min(3,m.lu+1)},'El equipo te sigue y llega más. Tus carreras serán más lentas.'),
  T_('Cambiar a un puesto más fijo','Menos metros, más cabeza',m=>{m.en=Math.min(100,m.en+10);m.foco.frontal=2.2},'Jugarás más cerca del área y correrás menos.')]},
 {id:'expulsion',q:'Expulsan a un rival',on:m=>m.min>50&&m.gc>=m.gf&&!m.diez,p:2,ev:m=>{m.diez=true},t:'Se quedan con uno menos en el medio.',o:[
  T_('Mover el balón de lado a lado','Que corran detrás',m=>{m.mio.ancho=true;m.foco.banda=2.2},'Con uno menos no llegan a los dos costados.'),
  T_('Ir por dentro','Atacar el hueco del expulsado',m=>{m.foco.frontal=2.5;m.foco.organizado=1.6},'El sitio que falta está entre sus medios.'),
  T_('Presionar su salida','Uno para cada uno',m=>{m.foco.robo=3;m.en-=8},'No tienen pase libre. Robarás arriba.')]}
];
const PREVIA=()=>{const d=J.riv;return {q:'Antes de salir',t:cfg.them+' '+(d.dibujo?'juega con '+d.dibujo+' ('+DIBUJOS[d.dibujo]+'), ':'')+describe(d).slice(0,3).join(', ')+'.'+(J.mio.dibujo?' Tu equipo sale con '+J.mio.dibujo+'.':''),o:atacante()?[
  T_('Atacar su espalda','Rupturas y contras',m=>{m.foco.contra=2;m.foco.salida=1.5},d.linea==='alta'?'Buena lectura: ahí tienen todo el campo libre.':'Con la línea tan atrás habrá pocos metros. Tendrás que elegir muy bien.'),
  T_('Juntarnos entre líneas','Recibir a la espalda de sus medios',m=>{m.foco.organizado=2;m.foco.frontal=1.6},d.junto?'Por dentro cierran bien. Harán falta amagos para abrirlos.':'Dejan huecos por dentro. Buen sitio para hacer daño.'),
  T_('Ir por las bandas','Estirar y centrar',m=>{m.mio.ancho=true;m.foco.banda=2.2;m.foco.fondo=1.6},d.junto?'Buena lectura: cierran el centro y descuidan los costados.':'Tendrás campo por fuera, aunque ellos también se abren.'),
  T_('Morderlos en su salida','Presión alta',m=>{m.foco.robo=2.4;m.riesgo++;m.en-=6},d.presion?'Partido de ida y vuelta. Mucho robo y mucho riesgo.':'No están acostumbrados a que los aprieten. Cansa.')]:[
  T_('Línea adelantada','Lejos de tu área',m=>{m.mio.linea='alta'},d.estilo==='contra'?'Cuidado: viven de correr a la espalda.':'Los alejas de tu portería.'),
  T_('Línea media y juntos','Compactos',m=>{m.mio.junto=true},'Cierras el centro. Te atacarán por fuera.'),
  T_('Esperarlos atrás','Proteger el área',m=>{m.mio.linea='baja';m.foco.fondo=1.6;m.foco.frontal=1.6},d.estilo==='contra'?'Buena lectura: sin espacio no saben qué hacer.':'Sin espalda, vendrán centros y tiros de lejos.'),
  T_('Marca al hombre','Cada uno con el suyo',m=>{m.mio.hombre=true},'Nadie recibe cómodo. Si los mueven, se abren huecos.')]}};
const DESCANSO=()=>({q:'Descanso',t:(J.gf>J.gc?'Vas ganando. ':J.gf<J.gc?'Vas perdiendo. ':'Empate. ')+cfg.them+' ahora '+describe(J.riv).slice(0,2).join(' y ')+'.',o:atacante()?[
  T_('Más gente en ataque','Sumar llegada',m=>{m.riesgo++;m.foco.fondo=2;m.foco.frontal=1.6},'Más remate y más riesgo tras cada pérdida.'),
  T_('Equilibrar el equipo','Que no nos corran',m=>{m.riesgo--;m.foco.organizado=1.8},'Las pérdidas duelen menos.'),
  T_('Cambiar tu posición de partida','Que tu marca no te encuentre',m=>{m.riv.hombre=false;m.foco.banda=1.8},'Sales de su zona habitual. Dejan de seguirte al hombre.'),
  T_('Bajar el ritmo','Guardar piernas para el final',m=>{m.en=Math.min(100,m.en+15);m.foco.contra=.5},'Recuperas energía. Habrá menos carreras largas.')]:[
  T_('Subir la línea','Jugar más arriba',m=>{mueve(m.mio,1);m.riesgo++},'Tu equipo atacará más y dejará más campo atrás.'),
  T_('Apretar al pasador','Menos tiempo para pensar',m=>{m.mio.presion=true;m.en-=5},'Sus pases saldrán peor.'),
  T_('Juntar al equipo','Diez metros entre líneas',m=>{m.mio.junto=true;m.riesgo--},'Cierras el centro. Irán por fuera.'),
  T_('Marca en zona','Que nadie salga de su sitio',m=>{m.mio.hombre=false},'Menos huecos por persecuciones.')]});
function tactica(g){
 turno++;V=null;let c;if(!g||!g.id){const q=g.q;if(['previa','descanso','bronca','tecambian'].includes(q))g.id=q;else{const l=TAC.filter(t=>!J.usadas.includes(t.id)&&t.on(J)),m=Math.max(...l.map(t=>t.p||1));const t=azar(l.filter(t=>(t.p||1)===m));if(!t){J.prog=null;return listoFin?.(true)}J.usadas.push(t.id);t.ev?.(J);g.id=t.id}J.prog=g;cfg.guarda()}
 c=g.id==='previa'?PREVIA():g.id==='descanso'?DESCANSO():g.id==='bronca'?BRONCA():g.id==='tecambian'?TECAMBIAN():TAC.find(t=>t.id===g.id);
 barra();ordenUI();$('juego').hidden=true;$('dec').hidden=false;$('res').hidden=true;$('kic').textContent=g.id==='previa'?'Plan de partido':g.id==='descanso'?'Vestuario':['bronca','tecambian'].includes(g.id)?'El técnico':'Decisión táctica';$('nom').textContent=c.q;$('txt').textContent=c.t+(!['previa','bronca','tecambian'].includes(g.id)&&J.mio.dibujo&&J.riv.dibujo?' Dibujos: '+cfg.us+' '+J.mio.dibujo+', '+cfg.them+' '+J.riv.dibujo+'.':'')+(g.id==='previa'&&cfg.aviso?' '+cfg.aviso:'');$('pista').hidden=true;pizarra();
 $('ops').replaceChildren(...c.o.map(q=>boton(q.n,q.d,()=>{const a=JSON.stringify(J.riv);J.dec++;q.f(J);J.en=cl(J.en,0,100);J.riesgo=cl(J.riesgo,-1,2);J.prog=null;cfg.anota({min:J.min,choice:c.q+' '+q.n,txt:q.r,ok:true});cfg.guarda();barra();pizarra();
  $('dec').hidden=true;$('res').hidden=false;$('res').className='medio';$('rt').textContent=q.n;$('rx').textContent=q.r;$('rm').hidden=a===JSON.stringify(J.riv);$('rm').textContent='Ahora '+cfg.them+' '+(J.riv.dibujo?'juega con '+J.riv.dibujo+', ':'')+describe(J.riv).slice(0,3).join(', ')+'.';$('ef').replaceChildren();$('fx').innerHTML='';ordenUI();sigue(J.guion.length?'Al campo':'Ver el informe')})));$('panel').scrollTop=0;
}
// La pizarra enseña cómo quedan colocados los dos equipos con el plan actual.
function pizarra(){const S=C.crea({tipo:'organizado',pos:cfg.pos,def:atacante()?J.riv:J.mio,ata:atacante()?J.mio:{ancho:J.riv.estilo==='ancho',dibujo:J.riv.dibujo},semilla:7,diez:J.diez&&atacante()});ponS(S);E.cam=52.5;mide();E.cam=camara({x:atacante()?66:39,y:34});dibuja()}
// ───── Jugadas en vivo: tú dibujas la carrera.

// Tu equipo ataca: porque juegas arriba o porque robaste y la estás sacando.
const ataco=()=>atacante()||!!V?.S?.girado,volteado=()=>!!V&&V.flip&&!V.S.girado;
// El nombre del compañero si lo conoces; si no, su dorsal.
const nomb=id=>{const n=cfg.nombres?.[id],p=E.P[id];return n&&p&&!p.t?n+' ('+p.n+')':'el '+(p?.n??'compañero')},Nomb=id=>cap(nomb(id));
function clase(a,S){
 const m=C.yo(S),h=C.de(S,S.own);if(a.k==='tiro')return 'tira';if(['pase','pared','hueco'].includes(a.k))return 'suelta';if(a.k==='con')return 'lleva';if(a.k==='aguanta')return 'aguanta';if(a.k==='gira')return 'juega';if(a.k==='despeja')return 'despeja';
 if(a.k==='pide'&&typeof a.como==='string')return {pie:'pie',apoyo:'pie',espacio:'fondo',palo:'fondo',banda:'banda'}[a.como];
 const f=a.k==='pide'?a.como:a.pts?.at(-1);if(!f)return '';const d=Math.hypot(f.x-m.x,f.y-m.y);
 if(a.k==='def'){if(Math.hypot(f.x-h.x,f.y-h.y)<(m.gk?7:3.2))return 'salta';return d<1.5?'quieto':d<8?'cubre':''}
 if(a.k==='pide'||a.k==='sin'){if(Math.abs(f.y-34)>19&&Math.abs(f.y-34)>Math.abs(m.y-34)+3)return 'banda';return f.x>m.x+5?'fondo':d<2.5||Math.hypot(f.x-h.x,f.y-h.y)<Math.hypot(m.x-h.x,m.y-h.y)-2?'pie':''}
 return ''}
// Cuenta la acción: para el técnico y para el rival, que toma nota de lo que repites.
function apunta_(a,S){
 const c=clase(a,S),o=J.tec;if(o&&c){if(ORDENES[o.id].si.includes(c)){o.si++;a.q=.35}else if(ORDENES[o.id].no.includes(c))o.no++}
 if((a.k==='pide'||a.k==='sin')&&c&&!S.girado){const l=J.manias=[...(J.manias||[]),c].slice(-6),n=l.filter(x=>x===c).length;J.lee=n>=4&&(cfg.iq?.ellos??3)>=2.4?c:null}ordenUI()}
function ordenUI(){const o=J?.tec,e=$('or');e.hidden=!o||!cfg.conOrden;if(e.hidden)return;const O=ORDENES[o.id],x=enfado(o),L=limite(o);e.className='ds-orden'+(o.id==='libre'?' libre':x>=L*.6?' mal':'');e.replaceChildren();const b=document.createElement('b');b.textContent=(o.id==='libre'?'':'Orden: ')+O.n;e.append(b,document.createTextNode(o.id==='libre'?O.d:x>=L*.6?'El técnico se está enfadando':o.si>o.no?'Vas cumpliendo':O.d))}
const pideEso=c=>!!J?.tec&&ORDENES[J.tec.id].si.includes(c);
const conSello=(b,c)=>{if(cfg.conOrden&&pideEso(c)){const e=document.createElement('em');e.textContent='Lo pide el técnico';b.append(e);b.classList.add('tec')}return b};
const EJES=(p)=>volteado()?{x:105-p.x,y:p.y}:{x:p.x,y:p.y};
function nums(S){const l=[2,3,4,5,6,7,8,9,10,11].filter(n=>n!==cfg.num),m={},ini=t=>t?['r0','r1','r2','r3','r4','r5','r6','r7','r8','r9']:['u0','u1','u2','u3','u4','u5','u6','u7','u8','u9'];const mio=atacante()?0:1,yo=C.yo(S);for(const t of [0,1]){const c=t===mio?l.slice():[2,3,4,5,6,7,8,9,10,11];ini(t).forEach((id,i)=>{m[id]=yo.id===id?cfg.num:c[Math.min(i,c.length-1)]??12});if(t===mio){const u=ini(t).filter(id=>id!==yo.id);u.forEach((id,i)=>m[id]=c[i]??12)}}m.ug=m.rg=1;m[yo.id]=cfg.num;if(cfg.num===1&&yo.id!=='rg')m[mio?'rg':'ug']=13;return m}
function ponS(S){const flip=!(atacante()||S.girado),n=nums(S),P={};for(const p of S.P){P[p.id]={x:flip?105-p.x:p.x,y:p.y,t:flip?1-p.t:p.t,n:n[p.id],gk:p.gk,yo:!!p.yo}}if(!P.yo)P.yo=P[C.yo(S).id];E={s:{pos:cfg.pos},v:0,V:{},Y:p=>p,P:new Proxy(P,{ownKeys:t=>Reflect.ownKeys(t).filter(k=>k!=='yo'),getOwnPropertyDescriptor:(t,k)=>({...Reflect.getOwnPropertyDescriptor(t,k),enumerable:true,configurable:true})}),own:S.own,suelto:null,bola:null,anim:null,cam:E?.cam??52.5}}
const elegirTipo=()=>{if(J.fijo)return J.fijo;const w={organizado:1.3,banda:1,fondo:.8,contra:1,robo:.7,frontal:1,salida:.5,cerrado:.4,corner:.8,falta:atacante()?.6:0},f=J.foco,d=J.riv;if(atacante()){if(d.linea==='baja'){w.cerrado=1.6;w.contra=.5}if(d.linea==='alta')w.contra=1.4;if(d.presion)w.salida=1.2}if(!atacante()){const e=d.estilo;w[e==='contra'?'contra':e==='ancho'?'banda':'frontal']*=2;w.salida=0;w.cerrado=0}else{const e=J.mio;if(e.estilo==='contra'){w.contra*=2;w.organizado*=.6}if(e.estilo==='ancho'){w.banda*=1.7;w.fondo*=1.5}if(e.estilo==='directo'&&!e.presion)w.organizado*=1.5;if(e.presion)w.robo*=2;if(e.linea==='baja'){w.salida*=1.6;w.robo*=.5}const O=ORDENES[J.tec?.id]?.foco||{};for(const k in O)w[k]*=O[k]}for(const k in f)w[k]*=f[k];if(V0.ult)w[V0.ult]*=.12;let r=Math.random()*Object.values(w).reduce((a,b)=>a+b,0);for(const k in w){r-=w[k];if(r<=0)return k}return 'organizado'};
const V0={ult:null};
function viva(g){
 turno++;const ata=atacante();if(!g){const t=elegirTipo();V0.ult=t;g={iq:{mios:3,ellos:3,...cfg.iq,lee:J.lee||null},riv:{...J.riv},mio:{...J.mio},q:'viva',tipo:t,semilla:1+Math.floor(Math.random()*1e6),con:ata&&Math.random()<.2,vel:.86+.14*J.en/100,def:{...(ata?J.riv:J.mio)},ata:{...(ata?J.mio:{ancho:J.riv.estilo==='ancho',dibujo:J.riv.dibujo})},diez:!!J.diez&&ata,calma:ata?.16+.34*Math.max(0,J.gf-J.gc):.45*Math.max(0,J.gc-J.gf-2),acc:[]};J.prog=g;cfg.guarda()}
 const t=g.tipo,S=C.crea({tipo:t,pos:cfg.pos,def:g.def,ata:g.ata,semilla:g.semilla,con:g.con,vel:g.vel,diez:g.diez,calma:g.calma,hab:cfg.hab,talla:cfg.talla,nivel:cfg.nivel,quimica:cfg.quimica,iq:g.iq});
 V={S,flip:!ata,pts:[],tipo:t,hist:[],lineas:0,espalda:0,carr:0,pases:0,arr:0,off:0};ponS(S);barra();$('dec').hidden=true;$('res').hidden=true;$('juego').hidden=false;mide();
 const T=C.TIPOS[t];$('vn').textContent=ata?T.n:({organizado:'El rival prepara el ataque',banda:'Te atacan por la banda',fondo:'Llegan a línea de fondo',contra:'Contraataque rival',robo:'Pérdida en tu campo',frontal:'Balón en tu frontal',corner:'Córner en contra',falta:'Falta lateral en contra'})[t]||T.n;if(J.min>90)$('vn').textContent='Última jugada. '+$('vn').textContent;
 $('vt').textContent=ata?T.t:'El balón lo tiene el '+E.P[S.own].n+'. Decide dónde te colocas.';
 V.mordio=g.acc.some(a=>a.k==='muerde');if(!g.acc.length)return fase();
 // Vuelve al punto exacto en que se cerró la página: mismas decisiones, mismo resultado.
 let r=null;for(const a of g.acc){V.modo=a.modo;if(a.k==='tiro'){ponS(V.S);return dispara(a,true)}if(a.k==='parada'){ponS(V.S);return resuelve(r,a)}r=aplica(V.S,a);V.hist.push({nom:a.nom,modo:a.modo,S0:V.S});V.S=r.S;if(a!==g.acc.at(-1))suma(r)}
 ponS(V.S);suma(r);resuelve(r);
}
function aplica(S,a,g){if(a.q)S={...S,quimica:(S.quimica||0)+a.q};return a.k==='hueco'?C.hueco(S,a.pt,g):a.k==='pared'?C.pared(S,a.id,g):a.k==='muerde'?C.muerde(S,g):a.k==='gira'?C.gira(S,J.prog.riv,J.prog.mio):a.k==='sin'?C.desmarque(S,a.pts,g):a.k==='con'?C.conduce(S,a.pts,g):a.k==='pase'?C.pase(S,a.id,g):a.k==='aguanta'?C.aguanta(S,g):a.k==='pide'?C.pide(S,a.como,g):C.defiendes(S,a.pts,g)}
// Lo que hiciste en la jugada, para que el rival corrija y para tu informe.
function suma(r){
 if(!ataco())return;const S=V.S,m=C.yo(S),h=V.hist.at(-1);if(r.k==='recibes'){V.carr++;const l=C.linea(h.S0.P,C.de(h.S0,h.S0.own).x);if(m.x>l)V.espalda++;else if(Math.abs(m.y-34)>20)V.ancho=1;else V.lineas++}
 if(r.k==='pasas')V.pases++;if(r.k==='otro'&&r.arrastre)V.arr++;if(r.k==='fuera'||r.por==='fuera')V.off++;
}
const quien=id=>nomb(id);
// Sin balón: pedirla (con la línea de pase a la vista) o moverte
const COMO=()=>{const h=C.de(V.S,V.S.own);return [['pie','Al pie','Donde estás'],['apoyo','Al apoyo','Vienes al balón'],['espacio','Al hueco','A su espalda'],h.x>66?['palo','Al segundo palo','Lejos del balón']:['banda','A la banda','Te abres para recibir']]};
function linea_(r){return r.k==='niega'?{c:'mal',t:r.por==='fuera'?'Fuera de juego':r.por==='ignora'?'No te mira':r.p?'Tapada por el '+E.P[r.p.id].n:'Muy lejos'}:r.k==='pierde'||r.esp<1.7?{c:'med',t:'Línea justa'}:{c:'bien',t:r.esp>3.6?'Libre y solo':'Línea libre'}}
function menuSin(L){
 V.tab??='pedir';V.pide=null;const seg=[['pedir','Pedir el balón'],['mover','Moverme']].map(([k,t])=>{const b=boton(t,'',()=>{V.tab=k;V.pts=[];V.pide=null;fase(V.tit)});b.setAttribute('aria-pressed',String(V.tab===k));return b});$('seg').replaceChildren(...seg);$('seg').hidden=false;
 if(V.tab==='pedir'){V.vias=COMO().map(([k,n,d])=>({k,n,d,pt:C.destino(V.S,k),e:linea_(C.pide(V.S,k))}));for(const v of V.vias){const b=boton(v.n,v.d,()=>hace({k:'pide',como:v.k,nom:'Pedirla '+v.n.toLowerCase()}),'via '+v.e.c),s=document.createElement('span');s.textContent=v.e.t;b.append(s);conSello(b,clase({k:'pide',como:v.k},V.S));b.disabled=v.e.c==='mal';b.onpointerenter=()=>{V.mira=v;dibuja()};b.onpointerleave=()=>{V.mira=null;dibuja()};L.push(b)}
  if(V.tit==null)$('vh').textContent='¿Cómo la quieres?';$('vd').textContent=cap(quien(V.S.own))+' tiene el balón. Elige una línea o toca el punto donde la quieres.'}
 else{V.vias=null;for(const m of C.manual(V.S))L.push(conSello(boton(m.n,'',()=>{V.pts=m.p;V.nom=m.n;listo()},'chip'),clase({k:'sin',pts:m.p},V.S)));L.push(boton('Quedarte donde estás','',()=>{const y=C.yo(V.S);V.pts=[{x:y.x+.1,y:y.y}];V.nom='No moverte';listo()},'chip'))}
}
function pideAhi(pt){V.pts=[];V.nom=null;const e=linea_(C.pide(V.S,pt));V.pide={pt,e};$('ir').hidden=false;$('ir').disabled=e.c==='mal';$('ir').textContent=e.c==='mal'?e.t:'¡Pásamela ahí! · '+e.t;dibuja()}
function fase(txt){V.tit=txt;V.mira=V.pide=V.hue=null;ordenUI();
 const S=V.S,ata=ataco(),con=S.own===C.yo(S).id&&ata;V.pts=[];V.modo=ata?con?'con':'sin':'def';ponS(S);E.cerca=true;E.cam=E.cam??52.5;const y=EJES(C.yo(S)),b=EJES(C.de(S,S.own)),me=(y.x+b.x)/2+(ata?8:-7),v=vista(),meta=v>=108?52.5:cl(me,Math.max(v/2-4,Math.max(y.x,b.x)-v/2+5),Math.min(109-v/2,Math.min(y.x,b.x)+v/2-5));E.cam=cl(meta,v/2-4,109-v/2);
 if(v<108&&Math.abs(y.x-b.x)>v-10)E.cam=cl(y.x<b.x?y.x+v/2-6:y.x-v/2+6,v/2-4,109-v/2);
 if(v>=108)E.cam=52.5;E.pinta=pintaViva;
 $('vh').textContent=txt||(con?'Tienes el balón':ata?'Dibuja tu desmarque':cfg.pos==='POR'?'Dibuja a dónde vas':'Dibuja tu movimiento');
 $('vd').textContent=con?'Toca a un compañero para pasársela, toca un hueco para que alguien corra a por ella o arrastra desde tu ficha para conducir.':ata?'Arrastra el dedo desde tu ficha. Puedes amagar hacia un lado y salir hacia el otro. '+cap(quien(S.own))+' te la dará si quedas libre.':(()=>{const Q=C.copia(S);C.prepara(Q);const o=C.opciones(Q)[0];V.tell=o;const h=cap(quien(S.own));return !o?h+' no ve salida clara.':o.a==='tiro'?h+' se perfila para tirar.':o.a==='pase'?h+' mira hacia '+quien(o.id)+'.':h+' quiere conducir hacia dentro.'})();
 const L=[];
 if(con){const p=C.yo(S),d=Math.round(Math.hypot(105-p.x,34-p.y));if(d<32)L.push(conSello(boton('Tirar','A '+d+' metros. Eliges a dónde',()=>apunta(true),d<20?'ppal2':''),'tira'));
  // Pared con el que la puede devolver, y centro si estás abierto.
  if(S.fase<6){const q=S.P.filter(q=>!q.t&&!q.gk&&!q.yo&&C.D(q,p)<24).sort((a,b)=>C.D(a,p)-C.D(b,p)).slice(0,3).find(q=>{const z=C.pared(S,q.id);return z.pared});if(q)L.push(conSello(boton('Pared','Con '+nomb(q.id)+' y sigues corriendo',()=>hace({k:'pared',id:q.id,nom:'Pared con '+nomb(q.id)})),'suelta'))}
  if(p.x>78&&Math.abs(p.y-34)>12){const l=p.y>34?1:-1,z=[{x:98,y:34-l*4.5},{x:96,y:34+l*2},{x:92,y:34}].map(pt=>({pt,r:C.hueco(S,pt)})).find(z=>z.r.k==='pasas');if(z)L.push(conSello(boton('Centrar','Al área, para '+nomb(z.r.q.id),()=>hace({k:'hueco',pt:z.pt,nom:'Centro al área'})),'suelta'))}
  L.push(boton('Aguantar','Esperar a que se muevan',()=>hace({k:'aguanta',nom:'Aguantar el balón'})))}
 else if(ata)menuSin(L);
 else{const h=C.de(S,S.own),y=C.yo(S),l=Math.hypot(105-h.x,34-h.y)||1,o=V.tell,r=o?.id&&C.de(S,o.id),x=[['Ir a por el balón',{x:h.x+(105-h.x)/l*.8,y:h.y+(34-h.y)/l*.8}],[y.gk?'Cerrarle ángulo':'Ponerte entre él y la portería',{x:h.x+(105-h.x)*(y.gk?.6:.32),y:h.y+(34-h.y)*(y.gk?.6:.32)}]];if(r&&!y.gk)x.push(['Ir con el '+E.P[o.id].n,{x:Math.min(103.5,r.x+1.3),y:r.y}]);x.push(['Quedarte donde estás',{x:y.x-.1,y:y.y}]);for(const [n,p] of x)L.push(conSello(boton(n,'',()=>{V.pts=[p];V.nom=n;listo()},'chip'),clase({k:'def',pts:[p]},S)))}
 if(!ata||con)$('seg').hidden=true;$('vops').className=con?'dosc':ata&&V.tab==='pedir'?'pedir':'chips';$('vops').replaceChildren(...L);$('ir').hidden=con||ata&&V.tab==='pedir';$('ir').disabled=true;$('ir').textContent=ata?'¡Arranca!':'¡Ahora!';$('panel').scrollTop=0;dibuja();
}
const cap=s=>s[0].toUpperCase()+s.slice(1);
function huecoAhi(pt){V.pts=[];const z=C.hueco(V.S,pt),e=z.k==='pasas'?z.r.esp<1.6?{c:'med',t:'Llega justo'}:{c:'bien',t:'Llega solo'}:{c:'mal',t:z.k==='fuera'?'Fuera de juego':z.r.por==='lejos'?'Nadie llega ahí':'Lo cortan'};V.hue={pt,e,id:z.q?.id};$('ir').hidden=false;$('ir').disabled=e.c==='mal';$('ir').textContent=e.c==='mal'?e.t:'Al hueco para '+nomb(z.q.id)+' · '+e.t;dibuja()}
function listo(){V.pide=V.hue=null;$('ir').hidden=false;$('ir').disabled=!V.pts.length;if(V.modo==='sin')$('ir').textContent='¡Arranca!';if(V.modo==='con')$('ir').textContent='Conducir';dibuja()}
$('ir').onclick=()=>{if(G){if(G.anim||!G.o)return;return G.def?lanza({k:'parada',modo:'def',nom:'Lanzarte '+trozoDe(G.o.y,G.o.z),...G.o}):dispara({k:'tiro',modo:'con',nom:'Tiro '+({colocado:'colocado',fuerte:'fuerte',picada:'picado'})[G.golpe],...G.o})}if(V&&V.hue&&!E.anim)return hace({k:'hueco',pt:{x:Math.round(V.hue.pt.x*100)/100,y:Math.round(V.hue.pt.y*100)/100},nom:'Pase al hueco'});if(V&&V.pide&&!E.anim)return hace({k:'pide',como:{x:Math.round(V.pide.pt.x*100)/100,y:Math.round(V.pide.pt.y*100)/100},nom:'Pedirla al punto'});if(!V||E.anim||!V.pts.length)return;const p=V.pts;const pts=p.map(q=>({x:Math.round(q.x*100)/100,y:Math.round(q.y*100)/100}));hace(V.modo==='sin'?{k:'sin',pts,nom:V.nom||'Desmarque dibujado'}:V.modo==='con'?{k:'con',pts,nom:'Conducir'}:{k:'def',pts,nom:V.nom||'Movimiento dibujado'})};
// Ejecuta en el motor, guarda los fotogramas y los reproduce.
function hace(a){
 if(E.anim)return;if(a.k==='pide')grita({pie:'¡Aquí!',apoyo:'¡Dámela!',espacio:'¡Al hueco!',palo:'¡Segundo palo!',banda:'¡A la banda!'}[a.como]||'¡Ahí!',true,'pide');const F=[],S0=V.S,own0=S0.own;a.modo=V.modo;apunta_(a,S0);const r=aplica(S0,a,(S,b,o)=>F.push({p:S.P.map(q=>[q.id,q.x,q.y]),b:b&&{...b},o}));V.hist.push({nom:a.nom,modo:V.modo,S0});
 const y=C.yo(S0).id;let L=0,u=null;for(const f of F){const c=f.p.find(q=>q[0]===y);if(u)L+=Math.hypot(u[1]-c[1],u[2]-c[2]);u=c}J.dec++;J.en=Math.max(0,J.en-L*.13*(cfg.fondo||1));J.prog.acc.push(a);cfg.guarda();barra();
 for(const b of $('juego').querySelectorAll('button'))b.disabled=true;V.S=r.S;V.pts=[];V.nom=null;suma(r);pase_(F,own0,()=>resuelve(r));
}
function pase_(F,own0,fin){
 const t0=turno,cam0=E.cam,P=E.P,VEL=1.25,dur=F.length*50/VEL;E.anim=true;E.estela=[];let ini=null;const ult=F.length-1,v=vista();
 const pinta=k=>{const i=Math.min(ult,Math.floor(k)),j=Math.min(ult,i+1),f=k-i;F[i].p.forEach(([id,x,y],n)=>{const q=F[j].p[n];const X_=x+(q[1]-x)*Math.min(1,f),Y_=y+(q[2]-y)*Math.min(1,f);P[id].x=volteado()?105-X_:X_;P[id].y=Y_});E.own=F[i].o;const b=F[i].b;if(b){const c=F[j].b||b,x=b.x+(c.x-b.x)*f,y=b.y+(c.y-b.y)*f;E.bola={x:volteado()?105-x:x,y,z:b.z}}else E.bola=null;
  const w=E.bola||P[E.own],y=P.yo;if(v<108){const a=Math.min(w.x,y.x),z=Math.max(w.x,y.x);const m=cl(E.cam,z-v/2+6,a+v/2-6);E.cam=cl(E.cam+(m-E.cam)*.2,v/2-4,109-v/2)}};
 if(!F.length||calma()){if(F.length)pinta(ult);E.anim=null;E.bola=null;return fin()}
 const cuadro=a=>{if(t0!==turno)return;ini??=a;const k=(a-ini)/50*VEL;pinta(Math.min(k,ult));dibuja();if(k<ult)requestAnimationFrame(cuadro);else setTimeout(()=>{if(t0===turno){E.anim=null;fin()}},160)};
 if(document.hidden){pinta(ult);E.anim=null;return fin()}requestAnimationFrame(cuadro);
}
function vuelo(a,b,fin,z=0){const t0=turno,d=Math.max(260,Math.hypot(a.x-b.x,a.y-b.y)*17);let i=null;E.anim=true;if(calma()||document.hidden){E.bola={...b};E.anim=null;return fin()}const c=t=>{if(t0!==turno)return;i??=t;const u=Math.min(1,(t-i)/d);E.bola={x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,z:Math.sin(u*Math.PI)*z};const v=vista();if(v<108)E.cam=cl(E.cam+(cl(E.cam,E.bola.x-v/2+5,E.bola.x+v/2-5)-E.cam)*.25,v/2-4,109-v/2);dibuja();if(u<1)requestAnimationFrame(c);else setTimeout(()=>{if(t0===turno){E.anim=null;fin()}},200)};requestAnimationFrame(c)}
function chuta(S,id,t,fin){const p=C.de(S,id),g=S.P.find(q=>q.t&&q.gk),y=t.gol?t.y:t.motivo==='tapan'&&t.tapa?t.tapa.y:t.motivo==='portero'?g.y:t.y>34?39.5:28.5,x=t.gol?106.3:t.motivo==='tapan'&&t.tapa?t.tapa.x:t.motivo==='portero'?g.x:107.5;ponS(S);E.pinta=null;dibuja();vuelo(EJES(p),EJES({x,y}),fin)}
const PORQUE={portero:'El portero llegaba a ese lado. Más cerca o con él vencido, entra.',tapan:'Había un defensa en la línea del tiro.',lejos:'Desde esa distancia el portero tuvo tiempo de sobra.',angulo:'Casi no tenías ángulo desde ahí.'};
// ───── PORTERÍA: dibujas el tiro (o te lanzas a pararlo) mirando el arco
const pt=$('pt'),Z=pt.getContext('2d');let G=null;
function midePt(){const r=pt.getBoundingClientRect();if(!r.width||!G)return;const q=Math.min(devicePixelRatio||1,2);G.W=r.width;G.H=r.height;pt.width=G.W*q;pt.height=G.H*q;G.q=q;const p=G.p,L=Math.hypot(105-p.x,34-p.y),dx=(105-p.x)/L,dy=(34-p.y)/L;
 G.c={x:p.x-dx*9,y:p.y-dy*9,z:2.1,dx,dy,f:1,hz:0};const a=ver3(105,30.34,0),b=ver3(105,37.66,0),w=Math.abs(b.x-a.x),h=2.44/(L+9);G.c.f=Math.min(G.W*.76/w,G.H*.4/h);const pone=k=>{G.c.f=f0*k;G.c.hz=G.H*(.55+(1-k)*.16)-G.c.f*2.1/(L+9)},f0=G.c.f;pone(1);if(G.golpe==='picada'&&!G.def){for(let k=1;k>.5;k-=.05){pone(k);const o=G.o||{y:34,z:1.6,c:0,g:'picada'};if(Math.min(...trazo(o,pie()).map(v=>v.y))>14)break}}}
function ver3(x,y,z){const c=G.c,a=x-c.x,b=y-c.y,h=Math.max(.5,a*c.dx+b*c.dy),l=-a*c.dy+b*c.dx;return {x:(G.W||0)/2+c.f*l/h,y:c.hz+c.f*(c.z-z)/h,e:c.f/h}}
// Del dedo al plano de la portería.
function alArco(sx,sy){const c=G.c,a=(sx-G.W/2)/c.f,b=(c.hz-sy)/c.f,t=(105-c.x)/(c.dx-a*c.dy);return {y:cl(c.y+t*(c.dy+a*c.dx),29.2,38.8),z:cl(c.z+b*t,.11,3.4)}}
const pie=()=>{const q=ver3(G.p.x,G.p.y,.11);return {x:q.x,y:Math.min(G.H-26,q.y)}};
// Dibujo: colores con luz, extremidades con volumen y figuras a escala real (metros).
const tono=(h,k)=>{const n=parseInt(String(h).slice(1),16),f=c=>Math.round(k<0?c*(1+k):c+(255-c)*k);return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
const PIELES=['#f0c7a4','#dba77c','#b97f55','#8a5a3a','#5f3b27'],PELOS=['#2a1c14','#15110f','#6b4526','#1c1613','#a87b43'];
const fondo=new Image();fondo.onload=()=>{if(G&&!G.anim)pintaPt()};fondo.src=cfg.fondo||'fotos/fondo-arco.webp';
let cesped=null;function hierba(){if(cesped)return cesped;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');let h=7;const r=()=>(h=(h*16807)%2147483647)/2147483647;for(let i=0;i<2600;i++){g.fillStyle=r()<.5?'rgba(255,255,220,.075)':'rgba(0,20,0,.11)';g.fillRect(r()*128,r()*128,1,1+r()*3)}return cesped=Z.createPattern(c,'repeat')}
// pose: puntos en metros respecto a los pies. y hacia arriba.
function figura(x,y,kit,o={}){
 const b=ver3(x,y,o.z||0),e=b.e;if(b.x<-2*e||b.x>G.W+2*e||e<2)return;const piel=PIELES[(o.s||0)%5],pelo=PELOS[(o.s||0)*3%5],q=o.pose||'pie',u=o.u||0,esp=!!o.espalda;
 const som=ver3(x,y,0);Z.fillStyle='rgba(0,14,6,.36)';Z.beginPath();Z.ellipse(som.x,som.y,e*(q==='vuela'?.8:.42),e*.095,0,0,7);Z.fill();
 Z.save();Z.translate(b.x,b.y);if(o.gira){Z.translate(0,-.95*e);Z.rotate(o.gira);Z.translate(0,.95*e)}Z.scale(e*(o.lado||1),-e);
 const P={pie:{ca:.94,pi:[[-.1,.5,-.13,.07],[.1,.5,.14,.07]],br:[[-.31,1.18,-.3,.92],[.31,1.18,.3,.92]]},
  marca:{ca:.88,pi:[[-.19,.47,-.27,.07],[.15,.46,.24,.07]],br:[[-.4,1.2,-.56,1.02],[.4,1.17,.55,1.0]]},
  portero:{ca:.8,pi:[[-.24,.44,-.3,.07],[.24,.44,.3,.07]],br:[[-.43,1.08,-.56,.96],[.43,1.08,.56,.96]]},
  barrera:{ca:.94,pi:[[-.09,.5,-.1,.07],[.09,.5,.1,.07]],br:[[-.27,1.13,-.05,.93],[.27,1.13,.05,.91]]},
  vuela:{ca:.95,pi:[[-.13,.52,-.2,.1],[.15,.56,.32,.2]],br:[[-.15,1.78,-.07,2.08],[.17,1.78,.1,2.1]]},
  corre:{ca:.92,pi:[[-.08,.52,-.2,.22],[.12,.5,.1,.06]],br:[[-.36,1.2,-.24,.98],[.36,1.16,.44,1.36]]},
  tira:{ca:.92,pi:[[-.1,.48,-.12,.06],[.2,.56,.33+u*.1,.28+u*.18]],br:[[-.42,1.28,-.62,1.32],[.36,1.18,.5,1.02]]}}[q];
 const ca=P.ca,ho=ca+.5,cap=(x1,y1,r1,x2,y2,r2,c)=>{const a=Math.atan2(y2-y1,x2-x1);Z.fillStyle=c;Z.beginPath();Z.arc(x1,y1,r1,a+Math.PI/2,a-Math.PI/2);Z.arc(x2,y2,r2,a-Math.PI/2,a+Math.PI/2);Z.closePath();Z.fill()},
  vol=(x1,y1,r1,x2,y2,r2,c)=>{cap(x1,y1,r1,x2,y2,r2,tono(c,-.3));cap(x1-r1*.17,y1+r1*.08,r1*.78,x2-r2*.17,y2+r2*.08,r2*.78,c);cap(x1-r1*.4,y1,r1*.22,x2-r2*.4,y2,r2*.22,tono(c,.22))};
 const cal=kit.c||kit.a,short=kit.b,man=kit.a;
 P.pi.forEach(([kx,ky,tx,ty],i)=>{const hx=i?.095:-.095;vol(hx,ca-.05,.088,kx,ky,.062,piel);vol(kx,ky-.03,.062,tx,ty+.03,.043,cal);cap(tx-.012,ty,.043,tx+(i?.05:-.05),ty-.035,.036,'#15181d');cap(tx+(i?.02:-.02),ty-.055,.018,tx+(i?.06:-.06),ty-.055,.018,'#e9edf0');
  cap(hx,ca-.02,.125,hx+(kx-hx)*.52,ca-.02+(ky-ca)*.52,.108,tono(short,-.28));cap(hx-.02,ca-.01,.1,hx-.02+(kx-hx)*.52,ca-.01+(ky-ca)*.52,.083,short)});
 const brazo=i=>{const [cx,cy,mx,my]=P.br[i],sx=i?.185:-.185;vol(cx,cy,.047,mx,my,.036,o.gk?man:piel);cap(sx,ho-.06,.082,cx+(sx-cx)*.28,cy+(ho-.06-cy)*.28,.068,tono(man,-.26));cap(sx-.012,ho-.055,.064,cx+(sx-cx)*.28-.012,cy+(ho-.06-cy)*.28,.05,man);if(o.gk)vol(mx,my,.07,mx+(mx-cx)*.22,my+(my-cy)*.22,.066,'#eef3f5');else cap(mx,my,.038,mx+(mx-cx)*.12,my+(my-cy)*.12,.033,piel)};
 const atras=q==='barrera'?[]:[0,1];atras.forEach(brazo);
 // tronco
 const tr=()=>{Z.beginPath();Z.moveTo(-.215,ho-.03);Z.quadraticCurveTo(-.12,ho+.045,-.06,ho+.045);Z.lineTo(.06,ho+.045);Z.quadraticCurveTo(.12,ho+.045,.215,ho-.03);Z.quadraticCurveTo(.2,ca+.24,.175,ca+.03);Z.quadraticCurveTo(0,ca-.03,-.175,ca+.03);Z.quadraticCurveTo(-.2,ca+.24,-.215,ho-.03);Z.closePath()};
 tr();const lz=Z.createLinearGradient(-.22,0,.22,0);lz.addColorStop(0,tono(man,.1));lz.addColorStop(.45,man);lz.addColorStop(1,tono(man,-.36));Z.fillStyle=lz;Z.fill();
 if(kit.rayas){Z.save();tr();Z.clip();for(const w of [-.16,0,.16]){Z.fillStyle=kit.b;Z.globalAlpha=.92;Z.fillRect(w-.034,ca-.05,.068,.65)}Z.globalAlpha=1;Z.fillStyle='rgba(0,0,0,.2)';Z.fillRect(.07,ca-.05,.2,.65);Z.restore()}
 Z.strokeStyle='rgba(0,0,0,.16)';Z.lineWidth=.012;Z.beginPath();Z.moveTo(-.1,ca+.06);Z.quadraticCurveTo(-.03,ca+.16,-.05,ca+.3);Z.moveTo(.11,ca+.07);Z.quadraticCurveTo(.05,ca+.17,.09,ca+.27);Z.stroke();
 if(!atras.length)[0,1].forEach(brazo);
 // cuello y cabeza
 vol(0,ho+.02,.055,0,ho+.1,.05,piel);const hy=ho+.2;Z.fillStyle=tono(piel,-.25);Z.beginPath();Z.ellipse(0,hy,.098,.128,0,0,7);Z.fill();Z.fillStyle=piel;Z.beginPath();Z.ellipse(-.01,hy,.086,.12,0,0,7);Z.fill();
 Z.fillStyle=pelo;Z.beginPath();if(esp){Z.ellipse(0,hy+.02,.102,.122,0,0,7)}else{Z.ellipse(0,hy+.052,.102,.088,0,-.12,Math.PI+.12);Z.quadraticCurveTo(-.05,hy+.075,0,hy+.066);Z.quadraticCurveTo(.05,hy+.075,.1,hy+.045)}Z.fill();
 if(!esp){for(const w of [-.075,.088]){Z.fillStyle=tono(piel,-.12);Z.beginPath();Z.ellipse(w*1.2,hy-.005,.018,.03,0,0,7);Z.fill()}if(e>34){Z.fillStyle='#241a15';for(const w of [-.036,.034]){Z.beginPath();Z.ellipse(w,hy+.006,.0115,.0095,0,0,7);Z.fill()}Z.strokeStyle=pelo;Z.lineWidth=.011;Z.beginPath();Z.moveTo(-.055,hy+.032);Z.lineTo(-.018,hy+.029);Z.moveTo(.018,hy+.029);Z.lineTo(.055,hy+.032);Z.stroke();Z.strokeStyle=tono(piel,-.38);Z.lineWidth=.009;Z.beginPath();Z.moveTo(.004,hy+.002);Z.lineTo(.013,hy-.03);Z.lineTo(-.003,hy-.034);Z.moveTo(-.027,hy-.064);Z.quadraticCurveTo(0,hy-.072,.027,hy-.062);Z.stroke()}}
 if(o.n&&e>18){Z.save();Z.scale(o.lado||1,-1);Z.fillStyle=luz(man)>150?'#11161c':'#fff';if(kit.rayas){Z.strokeStyle=luz(man)>150?'#fff':'#11161c';Z.lineWidth=.045;Z.lineJoin='round'}Z.textAlign='center';Z.textBaseline='middle';const t=esp?.29:.15;Z.font=`850 100px Archivo,system-ui,sans-serif`;Z.translate(esp?0:-.0,-(esp?ca+.27:ca+.34));Z.scale(t/100,t/100);if(kit.rayas){Z.lineWidth=16;Z.strokeText(o.n,0,0)}Z.fillText(o.n,0,0);Z.restore()}
 Z.restore();
}
function esfera(x,y,r,g=0){Z.save();Z.translate(x,y);Z.beginPath();Z.arc(0,0,r,0,7);Z.clip();Z.fillStyle='#f7f9fa';Z.fillRect(-r,-r,2*r,2*r);if(r>5){Z.save();Z.rotate(g);Z.fillStyle='#1b2027';const pen=(a,b,q)=>{Z.beginPath();for(let i=0;i<5;i++)Z.lineTo(a+q*Math.sin(i*1.2566),b-q*Math.cos(i*1.2566));Z.fill()};pen(0,0,r*.36);Z.strokeStyle='#8c969e';Z.lineWidth=Math.max(.7,r*.05);for(let i=0;i<5;i++){const s=Math.sin(i*1.2566),c=-Math.cos(i*1.2566);Z.beginPath();Z.moveTo(s*r*.36,c*r*.36);Z.lineTo(s*r*.72,c*r*.72);Z.stroke();pen(s*r*.96,c*r*.96,r*.3)}Z.restore()}const l=Z.createRadialGradient(-r*.4,-r*.45,r*.1,0,0,r*1.15);l.addColorStop(0,'rgba(255,255,255,.55)');l.addColorStop(.45,'rgba(255,255,255,0)');l.addColorStop(1,'rgba(8,16,26,.6)');Z.fillStyle=l;Z.fillRect(-r,-r,2*r,2*r);Z.restore()}
function pintaPt(){
 if(!G||!G.W)return;const g=G,S=g.S,V3=ver3,L=V3(105,30.34,0),R=V3(105,37.66,0),LA=V3(105,30.34,2.44),RA=V3(105,37.66,2.44),li=(c,w,...q)=>{Z.strokeStyle=c;Z.lineWidth=w;Z.lineJoin=Z.lineCap='round';Z.beginPath();q.forEach((p,i)=>i?Z.lineTo(p.x,p.y):Z.moveTo(p.x,p.y));Z.stroke()};
 Z.setTransform(g.q,0,0,g.q,0,0);const suelo=V3(111,34,0).y,val=Math.max(10,V3(111,34,0).e*.95),top=suelo-val;
 // estadio
 Z.fillStyle='#0a121c';Z.fillRect(0,0,g.W,suelo);if(fondo.complete&&fondo.naturalWidth){const a=fondo.naturalWidth/fondo.naturalHeight;let h=top+2,w=h*a;if(w<g.W){w=g.W;h=w/a}const des=cl((34-g.p.y)*-6,-(w-g.W)/2,(w-g.W)/2);Z.drawImage(fondo,(g.W-w)/2+des,top+2-h,w,h)}
 let gr=Z.createLinearGradient(0,0,0,top);gr.addColorStop(0,'rgba(5,11,20,.35)');gr.addColorStop(1,'rgba(5,11,20,.12)');Z.fillStyle=gr;Z.fillRect(0,0,g.W,top);
 gr=Z.createLinearGradient(0,top,0,suelo);gr.addColorStop(0,'#1c4f8f');gr.addColorStop(1,'#0d2a52');Z.fillStyle=gr;Z.fillRect(0,top,g.W,val);Z.fillStyle='#ffffffd0';Z.font=`800 ${val*.52}px Archivo,system-ui,sans-serif`;Z.textAlign='center';Z.textBaseline='middle';for(let i=-3;i<=3;i++)Z.fillText('TOPO',g.W/2+i*val*5.2,top+val*.54);
 // césped con franjas, textura y luz
 Z.fillStyle='#2b6f3d';Z.fillRect(0,suelo,g.W,g.H-suelo);for(let x=105+5.5;x>30;x-=5.5){const a=V3(x,34,0).y,b=V3(x-2.75,34,0).y;if(a>g.H)break;Z.fillStyle='#347f47';Z.fillRect(0,a,g.W,b-a)}Z.fillStyle=hierba();Z.fillRect(0,suelo,g.W,g.H-suelo);
 gr=Z.createLinearGradient(0,suelo,0,g.H);gr.addColorStop(0,'rgba(214,244,190,.17)');gr.addColorStop(.5,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,18,8,.42)');Z.fillStyle=gr;Z.fillRect(0,suelo,g.W,g.H-suelo);
 const cal=(w,...q)=>li('rgba(240,248,240,.86)',w,...q),e0=Math.max(1.3,L.e*.1);for(const x of [88.5,99.5]){const w=x<90?20.16:9.16;cal(e0,V3(105,34-w,0),V3(x,34-w,0),V3(x,34+w,0),V3(105,34+w,0))}cal(e0*1.15,V3(105,12,0),V3(105,56,0));{const m=V3(94,34,0);Z.fillStyle='rgba(240,248,240,.86)';Z.beginPath();Z.ellipse(m.x,m.y,m.e*.12,m.e*.035,0,0,7);Z.fill()}
 // red con profundidad
 const on=g.red||0,cae=(y,z)=>{const q=g.golpe3?Math.max(0,1-Math.hypot(y-g.golpe3.y,z-g.golpe3.z)/1.7)*on:0;return q*1.1},atr=(y,z)=>V3(106.9-(z/2.44)*.75+cae(y,z),y,z),hl=(q,a)=>{Z.globalAlpha=a;li('#f3f7f8',Math.max(.6,L.e*.017),...q)};
 Z.fillStyle='rgba(6,16,26,.24)';Z.beginPath();[L,LA,RA,R].forEach((p,i)=>i?Z.lineTo(p.x,p.y):Z.moveTo(p.x,p.y));Z.fill();
 const ny=30,nz=11;for(let i=0;i<=ny;i++){const y=30.34+i*7.32/ny;hl(Array.from({length:7},(_,k)=>atr(y,k*2.44/6)),.42);hl([atr(y,2.44),V3(105,y,2.44)],.3)}for(let i=0;i<=nz;i++){const z=i*2.44/nz;hl(Array.from({length:16},(_,k)=>atr(30.34+k*7.32/15,z)),.42);for(const y of [30.34,37.66])hl([atr(y,z),V3(105,y,z)],.34)}for(const y of [30.34,37.66])for(let i=1;i<5;i++){const t=i/5;hl([V3(105+1.9*t,y,0),V3(105+1.15*t,y,2.44)],.3)}Z.globalAlpha=1;
 // palos con volumen
 const gp=Math.max(4,L.e*.125),palo=(a,b)=>{li('#8fa0ab',gp,a,b);li('#ffffff',gp*.62,{x:a.x-gp*.12,y:a.y-gp*.1},{x:b.x-gp*.12,y:b.y-gp*.1})};for(const p of [L,R]){Z.fillStyle='rgba(0,14,6,.3)';Z.beginPath();Z.ellipse(p.x,p.y,gp*1.4,gp*.4,0,0,7);Z.fill()}palo(L,LA);palo(R,RA);palo(LA,RA);
 // jugadores, del fondo hacia delante
 const F=[];for(const p of S.P){if(p.id===g.p.id||p.t===0&&!g.def)continue;const h=(p.x-g.p.x)*g.c.dx+(p.y-g.p.y)*g.c.dy;if(h<.9||p.x>105.2)continue;F.push(p)}F.sort((a,b)=>b.x-a.x);
 const bal=g.bola;let puesta=false;const pel=()=>{if(!bal||puesta)return;puesta=true;const q=V3(bal.x,bal.y,bal.z),s=V3(bal.x,bal.y,0),r=Math.max(4.2,q.e*.125);if(g.est){Z.lineCap='round';for(let i=1;i<g.est.length;i++){const a=V3(g.est[i-1].x,g.est[i-1].y,g.est[i-1].z),b=V3(g.est[i].x,g.est[i].y,g.est[i].z);Z.strokeStyle=`rgba(255,255,255,${i/g.est.length*.3})`;Z.lineWidth=Math.max(2,b.e*.17*i/g.est.length);Z.beginPath();Z.moveTo(a.x,a.y);Z.lineTo(b.x,b.y);Z.stroke()}}if(bal.x<105.3){Z.fillStyle='rgba(0,14,6,.34)';Z.beginPath();Z.ellipse(s.x,s.y,r*1.05,r*.34,0,0,7);Z.fill()}esfera(q.x,q.y,r,(g.giro||0))};
 if(bal&&bal.x>=104.9)pel();const GKR={a:'#19a974',b:'#101b22',c:'#19a974'},GKM={a:'#f2a730',b:'#16202a',c:'#f2a730'};
 F.forEach(p=>{if(bal&&!puesta&&bal.x>p.x)pel();const s=(String(p.id).charCodeAt(1)||0)+S.P.length;if(p.gk){const k=g.def?GKM:GKR,m=g.gk;figura(p.x,m?m.y:p.y,k,{gk:1,s,n:p.yo?cfg.num:1,z:m?.z||0,gira:m?.gira||(S.vence||0)*.07,pose:m&&Math.abs(m.gira)>.45?'vuela':'portero'})}else{const k=p.t?(g.def?KU:KT):(g.def?KT:KU);figura(p.x,p.y,k,{s,n:(g.nums||{})[p.id],pose:p.barrera?'barrera':'marca',lado:(s%2)?1:-1,z:g.salto&&p.barrera?g.salto:0})}});
 pel();
 // tu jugador (o el que te tira), de espaldas junto al balón
 const b=pie(),t=g.tiro||0,k0=g.def?KT:KU,ax=-.75+.35*Math.min(1,t*1.15),ay=-1.62+1.29*Math.min(1,t*1.15);
 if(!bal){const s=V3(g.p.x,g.p.y,0);Z.fillStyle='rgba(0,14,6,.36)';Z.beginPath();Z.ellipse(b.x,b.y+11,14,4.5,0,0,7);Z.fill();void s;esfera(b.x,b.y,13,.3)}
 Z.globalAlpha=t>0?1:g.o?.42:.9;if(t<1.6)figura(g.p.x+g.c.dx*ax-g.c.dy*ay,g.p.y+g.c.dy*ax+g.c.dx*ay,k0,{espalda:1,s:g.def?3:1,n:g.def?9:cfg.num,pose:t<=0?'pie':t<.72?'corre':'tira',u:cl((t-.72)*3,0,1),lado:t>0&&t<.72&&Math.floor(t*7)%2?-1:1});Z.globalAlpha=1;
 if(bal&&!puesta)pel();
 if(!g.anim){const o=g.o,aro=(q,r,c)=>{Z.fillStyle=c+'2e';Z.beginPath();Z.arc(q.x,q.y,r,0,7);Z.fill();Z.strokeStyle='rgba(0,0,0,.45)';Z.lineWidth=4.5;Z.stroke();Z.strokeStyle=c;Z.lineWidth=2.4;Z.stroke();for(let i=0;i<4;i++){const a=i*1.5708;Z.beginPath();Z.moveTo(q.x+Math.cos(a)*r*.72,q.y+Math.sin(a)*r*.72);Z.lineTo(q.x+Math.cos(a)*(r+5),q.y+Math.sin(a)*(r+5));Z.stroke()}Z.fillStyle=c;Z.beginPath();Z.arc(q.x,q.y,3.2,0,7);Z.fill()};
  if(g.zona){const q=V3(105,g.zona.y,g.zona.z),r=g.zona.r*q.e,m=Z.createRadialGradient(q.x,q.y,r*.1,q.x,q.y,r);m.addColorStop(0,'rgba(255,84,64,.6)');m.addColorStop(1,'rgba(255,84,64,.12)');Z.fillStyle=m;Z.beginPath();Z.arc(q.x,q.y,r,0,7);Z.fill();Z.strokeStyle='#ff9a8c';Z.lineWidth=2;Z.setLineDash([6,5]);Z.stroke();Z.setLineDash([])}
  if(o){const q=V3(105,o.y,o.z);if(!g.def){const W_=trazo(o,b),raya=(c,w)=>{Z.strokeStyle=c;Z.lineWidth=w;Z.beginPath();W_.forEach((v,i)=>i?Z.lineTo(v.x,v.y):Z.moveTo(v.x,v.y));Z.stroke()};Z.lineCap=Z.lineJoin='round';raya('rgba(0,0,0,.35)',6);const m=Z.createLinearGradient(b.x,b.y,q.x,q.y);m.addColorStop(0,'rgba(255,228,90,.35)');m.addColorStop(1,'#ffe45a');raya(m,3.4)}
   aro(q,(g.def?(o.m==='dos'?.56:.88):C.radio(S,g.p,o.g,o.c))*q.e,'#ffe45a')}
  else if(!g.def){Z.strokeStyle='#ffe45a';Z.lineWidth=2.6;Z.beginPath();Z.arc(b.x,b.y,20,0,7);Z.stroke();Z.beginPath();Z.moveTo(b.x,b.y-28);Z.lineTo(b.x,b.y-50);Z.moveTo(b.x-7,b.y-43);Z.lineTo(b.x,b.y-51);Z.lineTo(b.x+7,b.y-43);Z.stroke()}}
 gr=Z.createRadialGradient(g.W/2,g.H*.46,Math.min(g.W,g.H)*.42,g.W/2,g.H*.5,Math.max(g.W,g.H)*.78);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(2,8,14,.5)');Z.fillStyle=gr;Z.fillRect(0,0,g.W,g.H);
}
function trazo(o,b){const en=C.curso(G.p,o,Math.hypot(105-G.p.x,o.y-G.p.y)),r=[{x:b.x,y:b.y}];for(let i=1;i<=30;i++){const w=en(i/30),v=ver3(w.x,w.y,w.z),k=Math.min(1,i/7);r.push({x:b.x+(v.x-b.x)*k,y:b.y+(v.y-b.y)*k})}return r}
function abrePt(g){G=g;g.nums=nums(g.S);cv.hidden=true;pt.hidden=false;midePt();pintaPt()}
function cierraPt(){G=null;pt.hidden=true;cv.hidden=false;mide()}
let dedo=null;const enPt=e=>{const r=pt.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}};
pt.addEventListener('pointerdown',e=>{if(!G||G.anim)return;e.preventDefault();try{pt.setPointerCapture(e.pointerId)}catch(_){}dedo={id:e.pointerId,l:[enPt(e)]}});
pt.addEventListener('pointermove',e=>{if(!dedo||dedo.id!==e.pointerId||!G||G.anim)return;const p=enPt(e),u=dedo.l.at(-1);if(Math.hypot(p.x-u.x,p.y-u.y)<4)return;dedo.l.push(p);marcaPt()});
const alza=e=>{if(!dedo||dedo.id!==e.pointerId)return;if(G&&!G.anim&&e.type==='pointerup')marcaPt();dedo=null};pt.addEventListener('pointerup',alza);pt.addEventListener('pointercancel',alza);
// El final del trazo es a dónde va; la panza del trazo es la rosca.
function marcaPt(){const l=dedo.l,f=l.at(-1),q=alArco(f.x,f.y);let c=0;if(!G.def&&l.length>3&&G.golpe!=='picada'){const b=pie(),dx=f.x-b.x,dy=f.y-b.y,L=Math.hypot(dx,dy)||1;let m=0;for(const p of l){const d=((p.x-b.x)*dy-(p.y-b.y)*dx)/L;if(Math.abs(d)>Math.abs(m))m=d}const d=Math.hypot(105-G.p.x,34-G.p.y);c=cl(-m/L*d*.42,-2.4,2.4);if(Math.abs(c)<.25)c=0}
 ponO(q.y,q.z,c)}
function ponO(y,z,c=0){const r=n=>Math.round(n*100)/100;G.o=G.def?{y:r(y),z:r(cl(z,.15,2.4)),m:G.mano}:{y:r(y),z:r(z),c:r(c),g:G.golpe};if(G.golpe==='picada')midePt();$('ir').disabled=false;pintaPt()}
const trozoDe=(y,z)=>(z>1.45?'arriba':z<.7?'abajo':'a media altura')+(y<33?' a la izquierda':y>35?' a la derecha':' al centro');
function opsPt(L){$('vops').className='tres';$('vops').replaceChildren(...L)}
// Tu tiro
function apunta(vuelve){
 const S=V.S,p=C.yo(S),d=Math.round(Math.hypot(105-p.x,34-p.y)),g=S.P.find(q=>q.t&&q.gk),sale=105-g.x>4.5,F=S.parado;p.parado=F;
 abrePt({S,p,golpe:'colocado',o:null});$('vh').textContent='Dibuja el tiro';
 const pista=F==='penal'?(S.vence?'El portero carga el peso hacia '+(S.vence<0?'la izquierda':'la derecha')+'.':'El portero no da ninguna pista: aguanta en el centro.'):F?(S.salta?'La barrera está lista para saltar.':'La barrera tiene los pies clavados.'):sale?'El portero está adelantado: por encima hay sitio.':C.esp(S,p)<1.6?'Tienes un rival encima: el tiro se te puede ir más.':'';
 $('vd').textContent='A '+d+' metros. '+pista+' Arrastra desde el balón; si curvas el trazo, sale con rosca. El círculo es lo que se te puede ir.';
 const pinta=()=>opsPt([['colocado','Colocado','Preciso'],['fuerte','Fuerte','Menos preciso'],['picada','Picada','Por encima']].map(([k,n,t])=>{const b=boton(n,t,()=>{G.golpe=k;midePt();if(G.o)ponO(G.o.y,G.o.z,k==='picada'?0:G.o.c);pinta();pintaPt()});b.setAttribute('aria-pressed',String(G.golpe===k));return b}).concat(vuelve?[boton('No tirar','Volver a la jugada',()=>{cierraPt();ponS(V.S);fase(V.tit)},'ancho')]:[]));
 pinta();$('ir').hidden=false;$('ir').disabled=true;$('ir').textContent='¡Tira!';$('panel').scrollTop=0;
}
function dispara(a,otra){
 const S=V.S,p=C.yo(S);p.parado=S.parado;if(!G)abrePt({S,p,golpe:a.g,o:null});if(a.y==null){const m=C.mejorRemate(S,p)||{y:34,z:1,c:0,g:'colocado'};Object.assign(a,m)}
 if(otra!==true){J.dec++;apunta_(a,S);J.prog.acc.push(a);cfg.guarda()}V.hist.push({nom:a.nom,modo:'con',S0:S});for(const b of $('juego').querySelectorAll('button'))b.disabled=true;
 const r=C.remate(S,p,a),d=r.L,en=C.curso(p,r.f,r.L),g=S.P.find(q=>q.t&&q.gk),fin=()=>{
  const m=r.gol||S.parado?null:companero(S),ok=C.mejorRemate(S,p),mej=ok&&!r.gol?'Entraba '+({colocado:'colocada',fuerte:'fuerte',picada:'picada'})[ok.g]+' '+trozoDe(ok.y,ok.z)+(ok.c?', con rosca':'')+'.':'';
  const T={tapan:[S.parado?'A la barrera':'Te tapan el tiro',S.parado?(S.salta?'Saltaron y la cortaron. Por debajo o por fuera había camino.':'No salvó la barrera.'):'Había un defensa en el camino.'],portero:['Para el portero',S.vence!=null&&S.parado==='penal'?'La tiraste donde iba.':'Llegaba a ese sitio.'],palo:['¡Al palo!','Dos dedos más y era gol.'],fuera:['Se va fuera','Apuntaste muy ajustado para lo que podías controlar.']}[r.motivo];
  const lugar=S.parado?{fijo:S.parado==='penal'?'penal':'falta'}:{};cierraPt();
  if(r.gol)return acabaV('¡Gol!',(a.g==='picada'?'Por encima del portero':a.g==='fuerte'?'Un cañonazo':'Colocada')+' '+trozoDe(r.f.y,r.f.z)+(Math.abs(a.c||0)>.6?', con rosca':'')+', a '+Math.round(d)+' metros.',10,{gol:true,lejos:d>20,picada:a.g==='picada',...lugar});
  acabaV(T[0],T[1],r.motivo==='palo'?6:S.parado==='penal'?2:d<22?5:3,{lleg:d<22&&S.parado!=='penal'?1:0,...lugar},m||mej)};
 animaPt(r,en,g,fin);
}
function companero(S){for(const q of S.P)if(!q.t&&!q.gk&&!q.yo){const z=C.pase(S,q.id);if(z.k==='pasas'&&C.remataOtro(z.S,z.q).gol){trato(q.id,-2);return Nomb(q.id)+' estaba mejor colocado: con el pase era gol.'}}return ''}
// Lo que tus compañeros se llevan de cada jugada.
function trato(id,n){if(cfg.nombres?.[id])(J.rel=J.rel||{})[id]=(J.rel[id]||0)+n}
function animaPt(r,en,g,fin){
 const t0=turno,llega=r.motivo==='portero',S=G.S;G.anim=true;if(calma()||document.hidden){G.tiro=1;G.bola=en(r.s);pintaPt();return fin()}
 const T=cl(r.T*1000,420,1150),y0=g.y,yb=r.gk.y,dir=Math.sign(yb-y0)||1,tir=Math.min(Math.abs(yb-y0),3.1);let i=null;
 const c=a=>{if(t0!==turno||!G)return;i??=a;const pre=(a-i)/430;if(pre<1){G.tiro=pre;G.bola=null;pintaPt();return requestAnimationFrame(c)}G.tiro=1+(a-i-430)/900;const u=(a-i-430)/T,s=Math.min(u,r.s);G.bola=en(s);G.giro=u*9;G.est=u<r.s?[4,3,2,1,0].map(k=>en(Math.max(0,s-k*.035))):null;const v=cl((u-.12)/Math.max(.2,r.gk.s-.12),0,1),q=S.vence!=null&&S.parado==='penal'?S.vence:dir,al=S.vence?2.3:llega?tir:Math.min(tir,2.1);G.gk={y:y0+q*al*v*(S.parado==='penal'&&S.vence===0?.5:1),z:Math.sin(v*1.9)*cl(r.gk.z*.45,0,.8),gira:q*v*(al>.9?1.05:.3),brazos:.45+v*.55};if(S.salta)G.salto=Math.max(0,Math.sin(cl(u*2.2,0,1)*Math.PI))*.5;
  if(u>=r.s){const w=u-r.s;if(r.gol){G.golpe3=r.f;G.red=Math.max(0,1-w*1.6);G.bola={x:105+Math.min(1.3,w*7),y:r.f.y,z:Math.max(.11,r.f.z-w*w*2.4)}}else if(r.motivo==='palo'||r.motivo==='tapan'||llega){const b=en(r.s),k=llega?.5:1;G.bola={x:b.x-w*9*k,y:b.y+(b.y>34?1:-1)*w*7*k,z:Math.max(.11,b.z+w*1.5-w*w*7)}}else G.bola={x:105+w*20,y:r.f.y+(r.f.y>34?1:-1)*w*3,z:r.f.z+w*2}}
  pintaPt();if(u<r.s+.75)requestAnimationFrame(c);else setTimeout(()=>{if(t0===turno)fin()},150)};requestAnimationFrame(c)}
// Te tiran: lees la zona y eliges a dónde lanzarte
function parar(S,h,T,gy,penal,otra){
 const p=C.de(S,h),A=C.amenaza({semilla:(J.prog.semilla||1)+V.hist.length*31,y:penal?undefined:T.y,T:T.t,gy,hab:cfg.hab,nivel:cfg.nivel}),yo=S.P.find(q=>q.t&&q.gk);p.parado=penal?'penal':null;V.A=A;V.pS=S;
 if(otra)return lanza(otra,true);
 abrePt({S,p,def:true,mano:'una',o:null,zona:{y:A.zy,z:A.zz,r:A.ru},gk:{y:yo.y,z:0,gira:0,brazos:.45}});$('vh').textContent=penal?'¿A dónde te lanzas?':'¡Tira! ¿A dónde te lanzas?';$('vd').textContent='La zona roja es por donde puede ir. Toca o arrastra hasta el punto donde pones las manos.'+(Math.abs(A.gy-34)>1.2?' Estás descolocado: al otro lado te costará llegar.':'');
 const pinta=()=>opsPt([['una','Una mano','Llegas más, pero queda córner'],['dos','Dos manos','La blocas, cubres menos']].map(([k,n,t])=>{const b=boton(n,t,()=>{G.mano=k;if(G.o)ponO(G.o.y,G.o.z);pinta();pintaPt()});b.setAttribute('aria-pressed',String(G.mano===k));return b}));
 pinta();$('ir').hidden=false;$('ir').disabled=true;$('ir').textContent='¡Vuela!';$('panel').scrollTop=0;
}
function lanza(a,otra){
 const A=V.A,S=V.pS,yo=S.P.find(q=>q.t&&q.gk),r=C.parada(A,a,cfg.hab,cfg.talla),penal=S.parado;if(otra!==true){J.dec++;J.prog.acc.push(a);cfg.guarda()}for(const b of $('juego').querySelectorAll('button'))b.disabled=true;
 const fin=()=>{if(G)cierraPt();const lug=trozoDe(A.y,A.z);V.hist.push({nom:a.nom,modo:'def',S0:V.S});
  if(r.para)return a.m==='dos'?acabaV('¡La blocas!','Iba '+lug+' y ahí estabas. Balón para tu equipo.',10,{para:true,rec:1,...(penal?{fijo:'penal'}:{})}):acabaV(penal?'¡Paras el penal!':'¡Paradón!','Iba '+lug+'. La sacas con la punta de los dedos y queda córner.',penal?10:9,{para:true,pierde:.5,...(penal?{fijo:'penal'}:{})});
  acabaV('Gol en contra','Iba '+lug+'. '+(r.corto?'No llegabas hasta allí desde donde estabas colocado.':r.d<r.al+.4?'Te faltó una mano.':'Te lanzaste a otro sitio.'),penal?3:0,{gc:true,...(penal?{fijo:'penal'}:{})},penal?'':mejorDefensa())};
 if(!G||calma()||document.hidden)return fin();
 const p=G.p,f={y:A.y,z:A.z,c:0,g:'fuerte'},en=C.curso(p,f,Math.hypot(105-p.x,A.y-p.y)),t0=turno,s1=r.para?.97:1,T=cl(A.T*1000,420,1000),y0=yo.y,q=Math.sign(r.y-y0)||1,dl=Math.abs(r.y-y0);let i=null;G.anim=true;
 const c=n=>{if(t0!==turno||!G)return;i??=n;const pre=(n-i)/430;if(pre<1){G.tiro=pre;G.bola=null;pintaPt();return requestAnimationFrame(c)}G.tiro=1+(n-i-430)/900;const u=(n-i-430)/T,v=cl(u*1.05,0,1),w=u-s1;G.giro=u*9;G.est=u<s1?[4,3,2,1,0].map(k=>en(Math.max(0,Math.min(u,s1)-k*.035))):null;G.bola=en(Math.min(u,s1));G.gk={y:y0+q*Math.max(0,dl-.75)*v,z:cl(a.z-1,0,.75)*v,gira:q*v*(dl>1?1.1:.25),brazos:.45+v*.55};if(w>0){if(r.para)G.bola=a.m==='dos'?en(s1):{x:104.6,y:A.y+q*w*9,z:Math.max(.11,A.z+w*2)};else{G.golpe3=A;G.red=Math.max(0,1-w*1.6);G.bola={x:105+Math.min(1.3,w*7),y:A.y,z:Math.max(.11,A.z-w*w*2.4)}}}pintaPt();if(u<s1+.75)requestAnimationFrame(c);else setTimeout(()=>{if(t0===turno)fin()},150)};requestAnimationFrame(c);
}
// Balón parado: penal o falta que tiras tú, o penal en contra si eres portero
function fijo(g){
 turno++;if(!g){g={q:'fijo',tipo:x_.shift(),semilla:J.semFijo||1+Math.floor(Math.random()*1e6),acc:[]};J.prog=g;cfg.guarda()}
 const contra=g.tipo==='penalcontra',S=C.parado({tipo:contra?'penal':g.tipo,semilla:g.semilla,hab:cfg.hab,talla:cfg.talla,nivel:cfg.nivel});if(contra){const k=S.P.find(p=>p.gk);k.yo=true;S.P[0].yo=false;S.vence=null}
 V={S,flip:false,pts:[],tipo:'organizado',hist:[],lineas:0,espalda:0,carr:0,pases:0,arr:0,off:0};barra();$('dec').hidden=true;$('res').hidden=true;$('juego').hidden=false;$('vn').textContent=contra?'Penal en contra':g.tipo==='penal'?'Penal a favor':'Falta directa';$('vt').textContent=contra?'Solo tú y el que tira.':g.tipo==='penal'?'Pides el balón. Todo el estadio mira.':'Eres el encargado de tirarla.';
 const a=g.acc[0];if(contra)return parar(S,'u8',{t:.52},34,true,a);if(a)return dispara(a,true);apunta(false);
}
let x_=[];
function pierdeFin(r,x={pierde:1}){const S=V.S,p=r.r.p,q=r.q&&E.P[r.q.id];const t=r.k==='fuera'?['Fuera de juego',Nomb(r.q.id)+' estaba adelantado cuando la soltaste.']:r.r.por==='quita'?['Te la quitan','El '+E.P[p.id].n+' llegó antes de que salieras. Cambia de dirección para que se pase de largo.']:r.r.por==='lejos'?['Pase imposible','Estaba demasiado lejos para que llegara el balón.']:['Pase cortado','El '+(p?E.P[p.id].n:'defensa')+' estaba en la línea del pase o llegó antes.'];return acabaV(t[0],t[1],2,x,V.hist.at(-1).modo==='con'?mejorConBalon():'')}
// Libre de verdad: perderla no acaba la jugada. Decides cómo reaccionas.
function perdida(r){
 const S=V.S,z=C.de(S,S.own),m=C.yo(S),n=S.P.filter(p=>!p.t&&!p.gk&&!p.yo&&C.D(p,z)<11).length,d=Math.round(C.D(m,z));V.pts=[];V.modo='per';V.mordio=true;ponS(S);E.pinta=null;E.cerca=true;const v=vista(),b=EJES(z),y=EJES(m);E.cam=v>=108?52.5:cl((b.x+y.x)/2,v/2-4,109-v/2);
 $('seg').hidden=$('ir').hidden=true;$('vh').textContent='La pierdes. ¿Qué haces?';$('vd').textContent=cap(nomb(z.id))+' rival la tiene a '+d+' m de ti y '+(n?plural_(n,'compañero')+' cerca.':'nadie cerca para ayudarte.');
 const L=[boton('Morder enseguida',(n+(d<5?1:0)>=2?'Están cerca: buena opción':'Si escapa, te corren')+' · Cansa',()=>{J.en=Math.max(0,J.en-4);hace({k:'muerde',nom:'Morder tras perderla'})}),
  boton('Replegar','Evitas la contra',()=>{J.en=Math.max(0,J.en-3);V.hist.push({nom:'Replegar',modo:'def',S0:S});pierdeFin(r,{pierde:.5})}),
  boton('Falta táctica',J.amar?'Otra tarjeta y te expulsan':'Amarilla segura, sin contra',()=>{V.hist.push({nom:'Falta táctica',modo:'def',S0:S});acabaV(J.amar?'Segunda amarilla':'Amarilla','Paraste la contra con una falta.',J.amar?0:4,J.amar?{roja:true}:{amarilla:true})},J.amar?'peligro':'')];
 $('vops').className='lista';$('vops').replaceChildren(...L);$('panel').scrollTop=0;dibuja()}
const plural_=(n,p)=>n+' '+p+(n===1?'':'s');
// Robaste: despejar o jugarla.
function salida(r,tit,txt,vv,x){
 const S=V.S;ponS(S);E.pinta=null;V.modo='sal';$('seg').hidden=$('ir').hidden=true;$('vh').textContent=tit;$('vd').textContent=txt+' ¿Y ahora?';
 $('vops').className='lista';$('vops').replaceChildren(
  conSello(boton('Salir jugando','Si llegas al medio campo, son dos llegadas. Si la pierdes, es del rival',()=>hace({k:'gira',nom:'Salir jugando'})),'juega'),
  conSello(boton(cfg.pos==='POR'?'Asegurarla':S.own===C.yo(S).id?'Despejar':'Que la despeje','Se acaba el peligro',()=>{const a={k:'despeja'};apunta_(a,S);acabaV(tit,txt,vv,x)}),'despeja'));$('panel').scrollTop=0;dibuja()}
function resuelve(r,otra){
 const S=V.S,ata=ataco();
 if(ata){
  if(r.k==='sales'){ponS(S);$('vt').textContent='Ahora ataca tu equipo. Si la pierdes aquí, el rival queda cerca de tu portería.';return fase(S.own===C.yo(S).id?'Es tuya. ¿Cómo la sacas?':'La tiene '+nomb(S.own)+'. Dale una salida')}
  if(r.k==='muerdes'){ponS(S);return fase(r.mio?'¡La recuperas tú!':'¡La recupera '+nomb(r.q.id)+'!')}
  if(r.k==='escapan'){J.en=Math.max(0,J.en-4);return acabaV('Se escapan','Fuiste a morder y levantó la cabeza a tiempo. Quedaron metros a tu espalda.',2,{pierde:1})}
  if(r.k==='niega'){if(S.fase>=6)return acabaV('La jugada se apaga','La pediste con la línea tapada y el rival se ordenó.',4,{});ponS(S);return fase(r.por==='fuera'?'No te la da: estabas adelantado':r.por==='ignora'?cap(nomb(S.own))+' te vio y prefirió a otro':r.p?'No te la da: el '+E.P[r.p.id].n+' tapa la línea':'No te la da: está muy lejos')}
  if(r.k==='nada'){const por=r.por==='fuera'?'Cuando te la podían dar, ya habías cruzado la línea.':r.p?'El '+E.P[r.p.id].n+' rival te tapaba siempre la línea de pase.':'Estabas demasiado lejos para que te llegara.';return acabaV('No te la pueden dar',por,3,{pierde:.5},mejorCarrera())}
  if(r.k==='pierde'&&!S.girado&&!V.mordio&&S.own&&C.de(S,S.own).t&&!C.de(S,S.own).gk)return perdida(r);
  if(r.k==='pierde'||r.k==='fuera')return pierdeFin(r);
    if(r.k==='otro'||r.k==='pasas'){const t=C.remataOtro(S,r.q),mio=r.k==='pasas',n=nomb(r.q.id);if(mio&&!S.girado)trato(r.q.id,.6);if(S.girado&&!t.intenta&&(r.q.x>54||S.fase>=3))return acabaV('Tu equipo sale jugando',(mio?'Buen pase: ':'')+cap(n)+' la recibe con campo por delante.',10,{rec:1,lleg:1,sale:1});if(t.intenta)return chuta(S,r.q.id,t,()=>t.gol?(trato(r.q.id,mio?4:1.5),0)||acabaV(mio?'¡Gol, y el pase es tuyo!':'¡Gol de tu equipo!',mio?cap(n)+' recibió solo y no perdonó.':r.arrastre?'Te llevaste a tu marca y '+n+' entró por el hueco que dejaste.':'La jugada encontró a '+n+' y marcó.',mio?10:r.arrastre?10:8,{asis:mio,gf:true}):acabaV('Ocasión de '+n,mio?'Buen pase. '+(PORQUE[t.motivo]||'No entró por poco.').replace('tenías','tenía'):'Tu movimiento ayudó a crear la ocasión.',7,{lleg:1}))}
  if(S.girado&&(C.yo(S).x>54||S.fase>=5))return acabaV('Tu equipo sale jugando','La sacaste limpia y el rival tuvo que correr hacia atrás.',9,{rec:1,lleg:1,sale:1});
  if(S.fase>=7)return acabaV('La jugada se apaga','Mucho balón y el rival tuvo tiempo de ordenarse. Decide antes cuándo acelerar.',5,{});
  ponS(S);return fase(r.pared?'Pared perfecta: la tienes otra vez':r.k==='recibes'?r.esp>4?'La recibes solo':r.esp>2.2?'La recibes con algo de espacio':'La recibes con el rival encima':r.k==='otro'?(r.arrastre?'Arrastras a tu marca y ':'')+(r.arrastre?'la recibe ':'La recibe ')+nomb(r.q.id):r.k==='pasas'?'La tiene '+nomb(r.q.id)+'. Muévete':r.espera?'El campo se movió. ¿Y ahora?':r.sup?'¡Te vas de '+(r.sup>1?'dos':'uno')+'!':'Sigues con el balón');
 }
 const po=cfg.pos==='POR',n=id=>E.P[id].n;
 if(r.k==='robas')return salida(r,po?'¡La blocas!':'¡Se la quitas!',po?'Llegaste al balón antes que él.':'Le cerraste la salida por el lado bueno y metiste el pie a tiempo.',10,{rec:1,para:po});
 if(r.k==='cortas')return salida(r,po?'¡Cortas el pase!':'¡Pase cortado!','Te metiste justo en la línea entre los dos.',10,{rec:1});
 if(r.k==='cortan')return (C.de(S,S.own)?.t===1?(a,b,c,d)=>salida(r,a,b,c,d):acabaV)('La recupera '+nomb(r.r.p.id),'Tu posición les quitó la opción buena y el equipo hizo el resto.',8,{rec:1});
 if(r.k==='offside')return acabaV('Fuera de juego','Quedó adelantado. Balón para tu equipo.',8,{rec:1});
 if(r.k==='tiran'&&po&&r.t.gol)return parar(S,r.h,{y:r.t.y,t:r.t.d/24},C.yo(S).y,false,otra);
 if(r.k==='tiran')return chuta(S,r.h,r.t,()=>r.t.gol?acabaV('Gol en contra',r.t.d<14?'Dejaste que llegara demasiado cerca.':'Tuvo ángulo y tiempo para elegir palo.',0,{gc:true},mejorDefensa()):acabaV(po?'¡Parada!':'El tiro no entra',po?'Le tapaste el ángulo bueno.':'Entre todos le quitaron el ángulo bueno.',8,{para:po}));
 const t=C.tiro(S,C.de(S,S.own));if(S.fase>=4&&po&&t.gol&&t.m>.4)return parar(S,S.own,{y:t.y,t:t.d/24},C.yo(S).y,false,otra);if(S.fase>=4)return t.gol&&t.m>.4?chuta(S,S.own,t,()=>acabaV('Gol en contra','Cuatro movimientos y nadie cerró al que tenía el balón.',0,{gc:true})):acabaV('Aguantaste el ataque','No encuentran el hueco y tienen que volver a empezar.',7,{});
 ponS(S);fase(r.k==='pasan'?'Ahora la tiene el '+n(S.own):r.k==='avanza'?'Avanza con el balón':'Lo frenas. ¿Y ahora?');
}
// Compara con carreras reales calculadas sobre la misma jugada: nunca es una frase hecha.
function mejorCarrera(){const h=V.hist.at(-1),S=h.S0;let b=null;for(const m of C.manual(S)){if(m.n===h.nom)continue;const r=C.desmarque(S,m.p);if(r.k!=='recibes')continue;const v=C.valor(r.S,C.yo(r.S));if(!b||v>b.v)b={v,n:m.n,e:r.esp}}return b?'Con «'+b.n+'» la habrías recibido con '+Math.max(1,Math.round(b.e))+' m de ventaja.':'Aquí no había un desmarque claro. Lo mejor era no forzar.'}
function mejorConBalon(){const S=V.hist.at(-1).S0;let b=null;for(const q of S.P){if(q.t||q.gk||q.yo)continue;const r=C.pase(S,q.id);if(r.k!=='pasas')continue;const v=C.valor(r.S,C.de(r.S,q.id));if(!b||v>b.v)b={v,n:nomb(q.id)}}return C.tiro(S,C.yo(S)).gol?'Desde ahí el tiro era gol.':b?'El pase a '+b.n+' sí llegaba.':''}
function mejorDefensa(){for(const h of V.hist.slice().reverse()){const S=h.S0,m=C.yo(S),c=C.de(S,S.own),l=Math.hypot(105-c.x,34-c.y)||1;for(const [n,p] of [['ir a por el balón',{x:c.x+(105-c.x)/l*.8,y:c.y+(34-c.y)/l*.8}],['ponerte entre él y la portería',{x:c.x+(105-c.x)*.32,y:c.y+(34-c.y)*.32}],['quedarte en tu sitio',{x:m.x-.1,y:m.y}]]){const r=C.defiendes(S,[p]);if(['robas','cortas','cortan','offside'].includes(r.k))return 'Un momento antes, '+n+' cortaba la jugada.'}}return ''}
function acabaV(tit,txt,vv,x={},cons=''){
 x.tag=x.fijo?x.fijo:x.gol?(x.picada?'vaselina':x.lejos?'lejano':'definicion'):cfg.pos==='POR'?'parada':cfg.pos==='DEF'?(x.rec?'robo':'bloqueo'):'pase';
 cierra(tit,txt,vv,x,cons,$('vn').textContent,V.hist.map(h=>h.nom).join(' → '));
}
const grita=(t,mal,c)=>{const e=document.createElement('div');e.className='ds-gol'+(c?' '+c:mal?' mal':'');e.textContent=t;e.setAttribute('aria-hidden','true');cv.parentElement.append(e);setTimeout(()=>e.remove(),1500);if(!mal)try{navigator.vibrate?.(70)}catch(_){}};
// Un solo cierre para todo: marcador, llegadas, carrera y pantalla de resultado.
function cierra(tit,txt,vv,x,cons,nombre,camino){
 const ef=[],eq=[],R_=J.riesgo;const llega=(mia,n)=>{n=Math.max(0,n);if(!n)return;const q=mia?'lu':'lr';J[q]+=n;ef.push(mia?'Tu equipo llega':'El rival llega');if(J[q]>=4){J[q]=0;eq.push(mia);ef.push(mia?'Cuarta llegada: gol de tu equipo':'Cuarta llegada: gol del rival')}};
 if(x.lleg&&!(atacante()&&Math.random()<(J.gf-J.gc>=2?.65:.35)))llega(true,x.lleg+(R_>0?1:0));if(x.pierde)llega(false,x.pierde>.6?1+Math.max(-1,R_):R_>0?1:0);if(x.rec)llega(true,1+(R_>0?1:0)-(R_<0?1:0));
 // El rival también juega: aunque tú no la pierdas, te ataca. Más si es mejor, si vas ganando o si arriesgas.
 if(atacante()&&J.min<90){const v=J.gf+(x.gol||x.asis||x.gf?1:0)-J.gc,q=cfg.iq||{mios:3,ellos:3};if(!x.pierde&&Math.random()<cl(.27+(q.ellos-q.mios)*.05+Math.min(3,Math.max(0,v))*.09+R_*.05,.12,.65))llega(false,1)}
 if(V)adapta(ef);if(J.tec&&(x.gol||x.asis))J.tec.gol=(J.tec.gol||0)+1;if(V&&atacante()&&J.lee&&J.leeAv!==J.lee){J.leeAv=J.lee;ef.push({fondo:'El rival ya espera que la pidas al hueco: te da metros. Baja a buscarla',pie:'El rival ya sabe que la quieres al pie: se te pega. Ataca su espalda',banda:'El rival ya te espera en la banda. Métete por dentro'}[J.lee])}if(!J.lee)J.leeAv=null;avisos();const por=cfg.pos==='POR';
 const jug=J.prog;J.prog=null;
 const extra=cfg.fin({jug,nota:cons,tactical:true,vivo:true,v:vv,t:tit,txt:txt,nombre,camino,ok:vv>=7,goal:!!x.gol,assist:!!x.asis,teamGoal:!!x.gf&&!x.asis,conceded:!!x.gc,save:!!x.para,big:!!x.para&&vv>=9,steal:!por&&!!x.rec,lost:x.pierde>.6,yellow:!!x.amarilla,red:!!x.roja,tag:x.tag,fatigue:0,trust:vv>=8?1:vv<4?-1:0,received:V?.carr||0,passes:V?.pases||0,impact:{decoy:V?.arr||0,lines:(V?.lineas||0)+(V?.espalda||0),offside:x.fuera?1:V?.off||0},equipo:eq})||{};
 if(x.gol||x.asis||x.gf||x.gc)grita(x.gc?'Gol en contra':'¡GOL!',!!x.gc);
 barra();$('juego').hidden=true;$('dec').hidden=true;$('res').hidden=false;$('res').className=vv>=7?'bien':vv>=5?'medio':'mala';$('rt').textContent=extra.titulo||tit;$('rx').textContent=txt;$('rm').textContent=cons;$('rm').hidden=!cons;
 $('ef').replaceChildren(...ef.map(t=>{const e=document.createElement('span');e.textContent=t;return e}));$('fx').innerHTML=extra.html||'';sigue(extra.botones||extra.boton||'Seguir el partido');
}
// El técnico no se queda mirando: primero te lo dice, después te cambia.
function avisos(){const o=J.tec;if(!o||!cfg.conOrden||o.id==='libre'||J.fuera||J.min>=88)return;const e=enfado(o),L=limite(o);if(!o.aviso&&e>=L){o.aviso=1;J.guion.unshift({q:'bronca',min:J.min})}else if(o.aviso&&e>=L*1.8&&J.min>=50&&!J.guion.some(x=>x.q==='tecambian'))J.guion.unshift({q:'tecambian',min:J.min})}
const BRONCA=()=>({q:'El técnico te llama a la banda',t:'Te pidió «'+ORDENES[J.tec.id].n.toLowerCase()+'» y llevas '+plural_(J.tec.no,'jugada')+' haciendo lo contrario.'+(J.tec.gol?' Tu gol pesa a tu favor.':''),o:[
 T_('Pedir perdón y cumplir','Vuelves a la orden',m=>{m.tec.no=Math.max(0,m.tec.no*.35);m.tec.perdon=1},'Asiente y vuelve al banco. Te está mirando.'),
 T_('Seguir a tu manera','Si insistes, te cambia',m=>{m.tec.terco=1;m.tec.no+=1},'Se queda con los brazos cruzados. El cuarto árbitro ya tiene la tabla en la mano.'),
 T_('Explicarle lo que ves','Solo te escucha si confía en ti',m=>{if((cfg.confianza||0)>=66){m.tec={...m.tec,id:'libre',cedio:1,no:0,si:0,antes:m.tec.id}}else{m.tec.no+=1;m.tec.terco=1}},(cfg.confianza||0)>=66?'Lo piensa dos segundos: «Está bien, hazlo a tu manera». Tienes rol libre.':'«Aquí decido yo». Todavía no te ganaste esa charla.')]});
const TECAMBIAN=()=>({q:'Sale tu número en la tabla',t:'Minuto '+J.min+'. El técnico se cansó de esperar que cumplieras.',o:[
 T_('Salir y darle la mano','Aunque te duela',m=>{m.fuera={min:m.min,gesto:'mano'};m.guion=[]},'Te da una palmada seca. Mañana hablan.'),
 T_('Irte directo al vestuario','Que todos vean tu enfado',m=>{m.fuera={min:m.min,gesto:'desplante'};m.guion=[]},'Las cámaras no se pierden un detalle.')]});
const sigue=t=>{const L=(Array.isArray(t)?t:[[true,t]]).map(([v,n],i)=>boton(n,'',()=>{const f=listoFin;listoFin=null;f?.(v)},i?'sec':'ppal'));$('sig').replaceChildren(...L);$('panel').scrollTop=0;L[0].focus({preventScroll:true})};
// El rival corrige lo que le hace daño. Tú tienes que volver a cambiar.
function adapta(ef){
 if(!atacante())return;const c=J.cuenta;c.esp=(c.esp||0)+(V.espalda>0);c.ent=(c.ent||0)+(V.lineas>1);c.anc=(c.anc||0)+(V.ancho?1:0);
 if(c.esp>=2&&J.riv.linea!=='baja'){c.esp=0;mueve(J.riv,-1);ef.push('El rival retrasa su defensa: le haces daño a la espalda')}
 else if(c.ent>=3&&!J.riv.hombre){c.ent=0;J.riv.hombre=true;ef.push('El rival te pone una marca al hombre')}
 else if(c.anc>=2&&J.riv.junto){c.anc=0;J.riv.junto=false;ef.push('El rival se abre para tapar las bandas')}
}
// Lo que se pinta encima del campo mientras decides
function pintaViva(X,xy){
 if(!V||E.anim)return;const S=V.S,flecha=(a,b,c,w,d=[])=>{const p=xy(a),q=xy(b),g=Math.atan2(q.y-p.y,q.x-p.x);X.strokeStyle=X.fillStyle=c;X.lineWidth=w;X.setLineDash(d);X.beginPath();X.moveTo(p.x,p.y);X.lineTo(q.x,q.y);X.stroke();X.setLineDash([]);X.beginPath();X.moveTo(q.x+3*Math.cos(g),q.y+3*Math.sin(g));X.lineTo(q.x-10*Math.cos(g-.5),q.y-10*Math.sin(g-.5));X.lineTo(q.x-10*Math.cos(g+.5),q.y-10*Math.sin(g+.5));X.fill()};
 const h=C.de(S,S.own),l=C.linea(S.P,h.x);if(V.modo!=='def'){const a=xy(EJES({x:l,y:0})),b=xy(EJES({x:l,y:68}));X.setLineDash([5,6]);X.strokeStyle='#ffd23cc0';X.lineWidth=1.6;X.beginPath();X.moveTo(a.x,a.y);X.lineTo(b.x,b.y);X.stroke();X.setLineDash([])}
 else if(V.tell){const o=V.tell,p=o.a==='tiro'?{x:105,y:34}:o.id?C.de(S,o.id):o.p;flecha(EJES(h),EJES(p),'#ffb3aa',2,[4,6])}
 if(V.hue){const col={bien:'#c6f56f',med:'#ffd23c',mal:'#ff8f80'}[V.hue.e.c],q=V.hue.id&&C.de(S,V.hue.id);flecha(EJES(C.yo(S)),EJES(V.hue.pt),col,3,[8,7]);if(q&&V.hue.e.c!=='mal')flecha(EJES(q),EJES(V.hue.pt),'#ffe45a',2.5)}
 if(V.modo==='sin'&&V.tab==='pedir'&&!V.pts.length){const col={bien:'#c6f56f',med:'#ffd23c',mal:'#ff8f80'},y=C.yo(S),v=V.pide?{pt:V.pide.pt,e:V.pide.e}:V.mira||V.vias?.find(z=>z.e.c==='bien')||V.vias?.find(z=>z.e.c==='med');for(const o of V.pide?[]:V.vias||[])if(o!==v){const c=xy(EJES(o.pt));X.globalAlpha=.75;X.strokeStyle=col[o.e.c];X.lineWidth=2;X.beginPath();X.arc(c.x,c.y,6,0,7);X.stroke();X.globalAlpha=1}
  if(v){const c=xy(EJES(v.pt)),a=xy(EJES(h)),g=xy(EJES(y));X.strokeStyle=col[v.e.c];X.lineWidth=3;X.setLineDash([8,7]);X.beginPath();X.moveTo(a.x,a.y);X.lineTo(c.x,c.y);X.stroke();X.setLineDash([]);if(Math.hypot(c.x-g.x,c.y-g.y)>16){X.strokeStyle='#ffe45a';X.lineWidth=2.5;X.beginPath();X.moveTo(g.x,g.y);X.lineTo(c.x,c.y);X.stroke()}X.fillStyle=col[v.e.c]+'55';X.strokeStyle=col[v.e.c];X.lineWidth=2.5;X.beginPath();X.arc(c.x,c.y,11,0,7);X.fill();X.stroke()}}
 if(V.pts.length){const q=[C.yo(S),...V.pts].map(EJES);X.strokeStyle='#ffe45a';X.lineWidth=4;X.lineJoin=X.lineCap='round';X.beginPath();q.forEach((p,i)=>{const c=xy(p);i?X.lineTo(c.x,c.y):X.moveTo(c.x,c.y)});X.stroke();if(q.length>1){const n=q.length;let a=q[n-2];for(let i=n-2;i>=0;i--)if(Math.hypot(q[i].x-q[n-1].x,q[i].y-q[n-1].y)>1.5){a=q[i];break}flecha(a,q[n-1],'#ffe45a',4)}}
}
// Dibujar con el dedo
let traza=null;const mundo=e=>{const r=cv.getBoundingClientRect(),a=e.clientX-r.left,b=e.clientY-r.top;const p=port?{x:E.cam-(b-H/2)/k,y:34+(a-W/2)/k}:{x:E.cam+(a-W/2)/k,y:34+(b-H/2)/k};return {x:cl(volteado()?105-p.x:p.x,1,104),y:cl(p.y,1.5,66.5)}};
cv.addEventListener('pointerdown',e=>{if(!V||E.anim||$('juego').hidden)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const p=mundo(e),y=C.yo(V.S);traza={id:e.pointerId,ini:p,x:e.clientX,y:e.clientY,pts:[],mov:false,mio:Math.hypot(p.x-y.x,p.y-y.y)*k<44}});
cv.addEventListener('pointermove',e=>{if(!traza||traza.id!==e.pointerId||!V||E.anim)return;if(!traza.mov&&Math.hypot(e.clientX-traza.x,e.clientY-traza.y)<9)return;traza.mov=true;const p=mundo(e),u=traza.pts.at(-1)||C.yo(V.S);if(Math.hypot(p.x-u.x,p.y-u.y)>1.1&&traza.pts.length<80){traza.pts.push(p);V.pts=traza.pts;V.nom=null;listo()}});
const suelta_=e=>{if(!traza||traza.id!==e.pointerId)return;const t=traza;traza=null;if(!V||E.anim||e.type==='pointercancel')return;
 if(t.mov&&t.pts.length){V.pts=limpia(t.pts);listo();return}
 const S=V.S;if(V.modo==='con'){const q=S.P.filter(p=>!p.t&&!p.gk&&!p.yo).map(p=>({p,d:Math.hypot(p.x-t.ini.x,p.y-t.ini.y)})).sort((a,b)=>a.d-b.d)[0];if(q&&q.d*k<34){hace({k:'pase',id:q.p.id,nom:'Pase a '+nomb(q.p.id)});return}const y=C.yo(S);if(Math.hypot(t.ini.x-y.x,t.ini.y-y.y)*k>40)return huecoAhi(t.ini);return}
 if(V.modo==='sin'&&V.tab==='pedir')return pideAhi(t.ini);
 V.pts=[t.ini];V.nom=null;listo()};
cv.addEventListener('pointerup',suelta_);cv.addEventListener('pointercancel',suelta_);
const limpia=l=>{const o=[l[0]];for(const p of l.slice(1,-1))if(Math.hypot(p.x-o.at(-1).x,p.y-o.at(-1).y)>1.6)o.push(p);if(l.length>1)o.push(l.at(-1));return o};

 const alCambiar=()=>{if(G){midePt();return pintaPt()}if(E){mide();if(V&&!E.anim&&!$('juego').hidden){const p=V.pts,n=V.nom;fase($('vh').textContent);V.pts=p;V.nom=n;if(p.length)listo()}else{E.cam=camara();dibuja()}}};addEventListener('resize',alCambiar);
 return {
  // Juega el siguiente momento (o retoma el que quedó a medias). Se resuelve al pulsar «Seguir».
  siguiente(j){J=j;ordenUI();for(const e of box.querySelectorAll('.ds-gol'))e.remove();return new Promise((ok,mal)=>{listoFin=ok;try{const g=J.prog;if(g){if(g.q==='viva')return viva(g);if(g.q==='fijo')return fijo(g);if(g.q==='clave')return monta(SIT.find(s=>s.id===g.id),g);return tactica(g)}
    const x=J.guion.shift(),dt=Math.max(0,x.min-J.min);J.min=x.min;J.en=Math.max(0,J.en-dt*.11*(cfg.fondo||1));if(x.q==='ultima'){const d=J.gf-J.gc,va=atacante()?d===0||d===-1:d===0||d===1;if(!va){listoFin=null;return ok(true)}return viva()}if(x.q==='fijo'){x_=[x.tipo];return fijo()}if(x.q==='viva')return viva();if(x.q==='descanso')J.en=Math.min(100,J.en+16);
    if(x.q==='clave'){const gana=J.gf>J.gc&&J.min>=65,S=id=>SIT.find(s=>s.id===id);let k=gana?J.orden.findIndex(id=>S(id).late):-1;if(k<0)k=J.orden.findIndex(id=>!S(id).late);const s=S(J.orden.splice(k,1)[0]);cfg.vista?.(s.id);return monta(s)}
    tactica({q:x.q})}catch(e){mal(e)}})},
  estado:()=>({E:G?{anim:G.anim}:E,G,V,J,yo:V&&E&&!G?xy(EJES(C.yo(V.S))):null}),
  cancelar(){turno++;G=null;listoFin=null;removeEventListener('resize',alCambiar);J=E=V=null}
 };
}
root.DESMARQUE={montar,nuevo,planDe,ORDENES,enfado,limite};
if(typeof module!=='undefined'&&module.exports)module.exports=root.DESMARQUE;
})(typeof window==='undefined'?globalThis:window);
