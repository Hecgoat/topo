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
 const G=['previa','viva','viva','clave','tac','viva','viva','descanso','viva','tac','viva','clave','tac','viva','viva'],M=[0,6,14,21,26,33,40,45,52,58,64,70,75,81,87],d=o.fuerza||0,desde=o.desde||0;
 const atras=o.pos==='DEF'||o.pos==='POR';let g=G.map((q,i)=>({q,min:M[i]+(q==='viva'||q==='clave'?Math.floor(Math.random()*3):0)})).filter((x,i)=>!(atras&&(i===2||i===10)));g.push({q:'ultima',min:92});if(desde)g=[{q:'previa',min:desde},...g.filter(x=>x.min>desde&&x.q!=='descanso')];
 if(o.molestia){const i=g.findIndex(x=>x.min>=o.molestia);g.splice(i<0?g.length:i,0,{q:'molestia',min:o.molestia})}
 return {gf:o.gf||0,gc:o.gc||0,en:o.en??100,amar:!!o.amar,lu:d>=1?1:0,lr:d<=-1?1:0,riesgo:0,dec:0,min:desde,orden,usadas:[],riv:{...o.riv},mio:{...o.mio},foco:{},cuenta:{},diez:false,guion:g,prog:null};
}
const planDe=b=>({linea:b.line>=7?'alta':b.line<=0?'baja':'media',hombre:b.mark>.72,presion:b.press>=.78,junto:b.compact>=.92,ancho:b.width>=1.1,estilo:b.width>1.08?'ancho':b.direct>.75?'contra':'directo'});
function montar(box,cfg){
 const o=cfg,atacante=()=>cfg.pos==='DEL'||cfg.pos==='MED';let J=null,E=null,V=null,turno=0,listoFin=null;const KU=cfg.kits.us,KT=cfg.kits.them;
 box.classList.add('ds');box.innerHTML='<div class="ds-est"><span>Energía <b data-k="en"></b></span><span>Llegadas <b data-k="ll"></b></span><span>Rival <b data-k="lr"></b></span><span data-k="tj" class="ama" hidden>Amarilla</span></div><div class="ds-cuerpo"><canvas data-k="cv" role="img" aria-label="Campo visto desde arriba. Arrastra desde tu ficha para dibujar una carrera."></canvas><div class="ds-panel" data-k="panel"><section data-k="dec" hidden><h2 data-k="nom"></h2><p data-k="txt"></p><p data-k="pista"></p><div data-k="ops" class="ds-ops"></div></section><section data-k="juego" hidden><h2 data-k="vh"></h2><p data-k="vd"></p><button type="button" data-k="ir" class="ppal"></button><div data-k="vops"></div><p class="ds-sit"><b data-k="vn"></b> <span data-k="vt"></span></p></section><section data-k="res" hidden aria-live="polite"><h2 data-k="rt"></h2><p data-k="rx"></p><p data-k="rm"></p><div data-k="ef"></div><div data-k="fx"></div><div data-k="sig"></div></section></div></div>';
 const N_={};for(const e of box.querySelectorAll('[data-k]'))N_[e.dataset.k]=e;const $=k=>N_[k];
 const boton=(t,d,fn,c='')=>{const b=document.createElement('button');b.type='button';b.className=c;const s=document.createElement('b');s.textContent=t;b.append(s);if(d){const m=document.createElement('small');m.textContent=d;b.append(m)}b.onclick=fn;return b};
 function barra(){$('en').textContent=Math.round(J.en)+' %';$('en').className=J.en<40?'mal':'';$('ll').textContent='●'.repeat(J.lu)+'○'.repeat(3-J.lu);$('lr').textContent='●'.repeat(J.lr)+'○'.repeat(3-J.lr);$('lr').className=J.lr>1?'mal':'';$('tj').hidden=!J.amar;cfg.marca?.(J)}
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
 if(!g){J.prog={q:'clave',id:s.id,v,f,path:[]};o.guarda()}cola=g?g.path.slice():[];rapido=cola.length>0;barra();$('juego').hidden=true;$('nom').textContent=s.n;$('txt').textContent=s.txt;$('pista').textContent=Lv.p;$('pista').hidden=false;$('res').hidden=true;$('dec').hidden=false;pregunta(s.op,v);mide();E.cam=camara();dibuja();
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
  T_('Dejar dos hombres arriba','Amenazar con la contra',m=>{m.riesgo++;m.lu=Math.min(2,m.lu+1)},'Ellos dejan gente atrás y tú tienes salida. Defiendes con menos.'),
  T_('Todos detrás del balón','Aguantar el chaparrón',m=>{m.riesgo--;m.mio.junto=true;mueve(m.mio,-1)},'Poco espacio para ellos. Tu equipo apenas atacará.')]},
 {id:'ganando',q:'Vas ganando. ¿Qué hace el equipo?',on:m=>m.gf>m.gc&&m.min>50,p:3,t:'Quedan minutos y el rival tiene que venir a por ti.',o:[
  T_('Cerrar el partido','Bajar y proteger',m=>{m.riesgo--;mueve(m.mio,-1);m.foco.contra=2;mueve(m.riv,1)},'El rival se adelanta. Pocas ocasiones, pero con mucho campo.'),
  T_('Ir a por otro gol','No soltar la presa',m=>{m.riesgo++;m.lu=Math.min(2,m.lu+1)},'Más llegadas tuyas y también más suyas.'),
  T_('Esconder el balón','Posesión larga',m=>{m.lr=Math.max(0,m.lr-1);m.riv.presion=true;m.foco.organizado=2},'Se enfrían, pero ahora salen a morder al que la tiene.')]},
 {id:'perdiendo',q:'Vas perdiendo. ¿Qué cambias?',on:m=>m.gf<m.gc&&m.min>50,p:3,t:'El rival ya piensa en defender lo que tiene.',o:[
  T_('Adelantar a todo el equipo','Robar arriba',m=>{m.riesgo+=2;mueve(m.mio,1);m.foco.robo=3;m.en-=8},'Jugarás cerca de su área. Cada pérdida puede ser gol en contra.'),
  T_('Mantener la calma','Mismo plan, más paciencia',m=>{m.foco.organizado=2;m.foco.banda=1.6},'No regalas nada. Dependerás de elegir bien las que tengas.'),
  T_('Balones al área','Juego directo',m=>{m.foco.fondo=3;m.riv.junto=true;m.riesgo++},'Todo acabará en centros. Ellos se cierran por dentro.')]},
 {id:'empate',q:'Empate y queda poco',on:m=>m.gf===m.gc&&m.min>70,p:2,t:'Un punto está bien. Tres están mejor.',o:[
  T_('Arriesgar','Ganar o perder',m=>{m.riesgo++;m.lu=Math.min(2,m.lu+1)},'Más llegadas para los dos.'),
  T_('Asegurar el punto','Que no pase nada',m=>{m.riesgo--;m.lr=Math.max(0,m.lr-1)},'Las pérdidas pesan menos. Ganar será más difícil.'),
  T_('Esperar una contra','Que se confíen',m=>{mueve(m.riv,1);m.foco.contra=3},'Adelantan la línea. Tendrás una o dos carreras: no las falles.')]},
 {id:'cansado',q:'Te pesan las piernas',on:m=>m.en<52,p:2,t:'Corres más lento que al principio y se nota.',o:[
  T_('Dosificarte','Correr solo cuando valga la pena',m=>{m.en=Math.min(100,m.en+20);m.foco.organizado=1.6;m.foco.contra=.4},'Recuperas energía. Verás menos contras.'),
  T_('Seguir a tope','Vaciarte',m=>{m.lu=Math.min(2,m.lu+1)},'El equipo te sigue y llega más. Tus carreras serán más lentas.'),
  T_('Cambiar a un puesto más fijo','Menos metros, más cabeza',m=>{m.en=Math.min(100,m.en+10);m.foco.frontal=2.2},'Jugarás más cerca del área y correrás menos.')]},
 {id:'expulsion',q:'Expulsan a un rival',on:m=>m.min>50&&m.gc>=m.gf&&!m.diez,p:2,ev:m=>{m.diez=true},t:'Se quedan con uno menos en el medio.',o:[
  T_('Mover el balón de lado a lado','Que corran detrás',m=>{m.mio.ancho=true;m.foco.banda=2.2},'Con uno menos no llegan a los dos costados.'),
  T_('Ir por dentro','Atacar el hueco del expulsado',m=>{m.foco.frontal=2.5;m.foco.organizado=1.6},'El sitio que falta está entre sus medios.'),
  T_('Presionar su salida','Uno para cada uno',m=>{m.foco.robo=3;m.en-=8},'No tienen pase libre. Robarás arriba.')]}
];
const PREVIA=()=>{const d=J.riv;return {q:'Antes de salir',t:cfg.them+' '+describe(d).slice(0,3).join(', ')+'.',o:atacante()?[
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
 turno++;V=null;let c;if(!g||!g.id){const q=g.q;if(q==='previa'||q==='descanso')g.id=q;else{const l=TAC.filter(t=>!J.usadas.includes(t.id)&&t.on(J)),m=Math.max(...l.map(t=>t.p||1));const t=azar(l.filter(t=>(t.p||1)===m));if(!t){J.prog=null;return listoFin?.(true)}J.usadas.push(t.id);t.ev?.(J);g.id=t.id}J.prog=g;cfg.guarda()}
 c=g.id==='previa'?PREVIA():g.id==='descanso'?DESCANSO():TAC.find(t=>t.id===g.id);
 barra();$('juego').hidden=true;$('dec').hidden=false;$('res').hidden=true;$('nom').textContent=c.q;$('txt').textContent=c.t+(g.id==='previa'&&cfg.aviso?' '+cfg.aviso:'');$('pista').hidden=true;pizarra();
 $('ops').replaceChildren(...c.o.map(q=>boton(q.n,q.d,()=>{const a=JSON.stringify(J.riv);J.dec++;q.f(J);J.en=cl(J.en,0,100);J.riesgo=cl(J.riesgo,-1,2);J.prog=null;cfg.anota({min:J.min,choice:c.q+' '+q.n,txt:q.r,ok:true});cfg.guarda();barra();pizarra();
  $('dec').hidden=true;$('res').hidden=false;$('res').className='medio';$('rt').textContent=q.n;$('rx').textContent=q.r;$('rm').hidden=a===JSON.stringify(J.riv);$('rm').textContent='Ahora '+cfg.them+' '+describe(J.riv).slice(0,3).join(', ')+'.';$('ef').replaceChildren();$('fx').innerHTML='';sigue('Al campo')})));$('panel').scrollTop=0;
}
// La pizarra enseña cómo quedan colocados los dos equipos con el plan actual.
function pizarra(){const S=C.crea({tipo:'organizado',pos:cfg.pos,def:atacante()?J.riv:J.mio,ata:atacante()?J.mio:{ancho:J.riv.estilo==='ancho'},semilla:7,diez:J.diez&&atacante()});ponS(S);E.cam=52.5;mide();E.cam=camara({x:atacante()?66:39,y:34});dibuja()}
// ───── Jugadas en vivo: tú dibujas la carrera.

const EJES=(p)=>V&&V.flip?{x:105-p.x,y:p.y}:{x:p.x,y:p.y};
function nums(S){const l=[2,3,4,5,6,7,8,9,10,11].filter(n=>n!==cfg.num),m={},ini=t=>t?['r0','r1','r2','r3','r4','r5','r6','r7','r8','r9']:['u0','u1','u2','u3','u4','u5','u6','u7','u8','u9'];const mio=atacante()?0:1,yo=C.yo(S);for(const t of [0,1]){const c=t===mio?l.slice():[2,3,4,5,6,7,8,9,10,11];ini(t).forEach((id,i)=>{m[id]=yo.id===id?cfg.num:c[Math.min(i,c.length-1)]??12});if(t===mio){const u=ini(t).filter(id=>id!==yo.id);u.forEach((id,i)=>m[id]=c[i]??12)}}m.ug=m.rg=1;m[yo.id]=cfg.num;if(cfg.num===1&&yo.id!=='rg')m[mio?'rg':'ug']=13;return m}
function ponS(S){const flip=!atacante(),n=nums(S),P={};for(const p of S.P){P[p.id]={x:flip?105-p.x:p.x,y:p.y,t:flip?1-p.t:p.t,n:n[p.id],gk:p.gk,yo:!!p.yo}}if(!P.yo)P.yo=P[C.yo(S).id];E={s:{pos:cfg.pos},v:0,V:{},Y:p=>p,P:new Proxy(P,{ownKeys:t=>Reflect.ownKeys(t).filter(k=>k!=='yo'),getOwnPropertyDescriptor:(t,k)=>({...Reflect.getOwnPropertyDescriptor(t,k),enumerable:true,configurable:true})}),own:S.own,suelto:null,bola:null,anim:null,cam:E?.cam??52.5}}
const elegirTipo=()=>{if(J.fijo)return J.fijo;const w={organizado:1.3,banda:1,fondo:.8,contra:1,robo:.7,frontal:1,salida:.5,cerrado:.4,corner:.8,falta:atacante()?.6:0},f=J.foco,d=J.riv;if(atacante()){if(d.linea==='baja'){w.cerrado=1.6;w.contra=.5}if(d.linea==='alta')w.contra=1.4;if(d.presion)w.salida=1.2}if(!atacante()){const e=d.estilo;w[e==='contra'?'contra':e==='ancho'?'banda':'frontal']*=2;w.salida=0;w.cerrado=0}for(const k in f)w[k]*=f[k];if(V0.ult)w[V0.ult]*=.12;let r=Math.random()*Object.values(w).reduce((a,b)=>a+b,0);for(const k in w){r-=w[k];if(r<=0)return k}return 'organizado'};
const V0={ult:null};
function viva(g){
 turno++;const ata=atacante();if(!g){const t=elegirTipo();V0.ult=t;g={q:'viva',tipo:t,semilla:1+Math.floor(Math.random()*1e6),con:ata&&Math.random()<.2,vel:.86+.14*J.en/100,def:{...(ata?J.riv:J.mio)},ata:{...(ata?J.mio:{ancho:J.riv.estilo==='ancho'})},diez:!!J.diez&&ata,calma:.45*Math.max(0,(ata?J.gf-J.gc:J.gc-J.gf)-2),acc:[]};J.prog=g;cfg.guarda()}
 const t=g.tipo,S=C.crea({tipo:t,pos:cfg.pos,def:g.def,ata:g.ata,semilla:g.semilla,con:g.con,vel:g.vel,diez:g.diez,calma:g.calma,hab:cfg.hab,talla:cfg.talla,nivel:cfg.nivel,quimica:cfg.quimica});
 V={S,flip:!ata,pts:[],tipo:t,hist:[],lineas:0,espalda:0,carr:0,pases:0,arr:0,off:0};ponS(S);barra();$('dec').hidden=true;$('res').hidden=true;$('juego').hidden=false;mide();
 const T=C.TIPOS[t];$('vn').textContent=ata?T.n:({organizado:'El rival prepara el ataque',banda:'Te atacan por la banda',fondo:'Llegan a línea de fondo',contra:'Contraataque rival',robo:'Pérdida en tu campo',frontal:'Balón en tu frontal',corner:'Córner en contra',falta:'Falta lateral en contra'})[t]||T.n;if(J.min>90)$('vn').textContent='Última jugada. '+$('vn').textContent;
 $('vt').textContent=ata?T.t:'El balón lo tiene el '+E.P[S.own].n+'. Decide dónde te colocas.';
 if(!g.acc.length)return fase();
 // Vuelve al punto exacto en que se cerró la página: mismas decisiones, mismo resultado.
 let r=null;for(const a of g.acc){V.modo=a.modo;if(a.k==='tiro'){ponS(V.S);return tiras(true)}r=aplica(V.S,a);V.hist.push({nom:a.nom,modo:a.modo,S0:V.S});V.S=r.S;if(a!==g.acc.at(-1))suma(r)}
 ponS(V.S);suma(r);resuelve(r);
}
function aplica(S,a,g){return a.k==='sin'?C.desmarque(S,a.pts,g):a.k==='con'?C.conduce(S,a.pts,g):a.k==='pase'?C.pase(S,a.id,g):a.k==='aguanta'?C.aguanta(S,g):C.defiendes(S,a.pts,g)}
// Lo que hiciste en la jugada, para que el rival corrija y para tu informe.
function suma(r){
 if(!atacante())return;const S=V.S,m=C.yo(S),h=V.hist.at(-1);if(r.k==='recibes'){V.carr++;const l=C.linea(h.S0.P,C.de(h.S0,h.S0.own).x);if(m.x>l)V.espalda++;else if(Math.abs(m.y-34)>20)V.ancho=1;else V.lineas++}
 if(r.k==='pasas')V.pases++;if(r.k==='otro'&&r.arrastre)V.arr++;if(r.k==='fuera'||r.por==='fuera')V.off++;
}
const quien=id=>'el '+E.P[id].n;
function fase(txt){
 const S=V.S,ata=atacante(),con=S.own===C.yo(S).id&&ata;V.pts=[];V.modo=ata?con?'con':'sin':'def';ponS(S);E.cerca=true;E.cam=E.cam??52.5;const y=EJES(C.yo(S)),b=EJES(C.de(S,S.own)),me=(y.x+b.x)/2+(ata?8:-7),v=vista(),meta=v>=108?52.5:cl(me,Math.max(v/2-4,Math.max(y.x,b.x)-v/2+5),Math.min(109-v/2,Math.min(y.x,b.x)+v/2-5));E.cam=cl(meta,v/2-4,109-v/2);
 if(v<108&&Math.abs(y.x-b.x)>v-10)E.cam=cl(y.x<b.x?y.x+v/2-6:y.x-v/2+6,v/2-4,109-v/2);
 if(v>=108)E.cam=52.5;E.pinta=pintaViva;
 $('vh').textContent=txt||(con?'Tienes el balón':ata?'Dibuja tu desmarque':cfg.pos==='POR'?'Dibuja a dónde vas':'Dibuja tu movimiento');
 $('vd').textContent=con?'Toca a un compañero para pasársela o arrastra desde tu ficha para conducir.':ata?'Arrastra el dedo desde tu ficha. Puedes amagar hacia un lado y salir hacia el otro. '+cap(quien(S.own))+' te la dará si quedas libre.':(()=>{const Q=C.copia(S);C.prepara(Q);const o=C.opciones(Q)[0];V.tell=o;const h=cap(quien(S.own));return !o?h+' no ve salida clara.':o.a==='tiro'?h+' se perfila para tirar.':o.a==='pase'?h+' mira hacia '+quien(o.id)+'.':h+' quiere conducir hacia dentro.'})();
 const L=[];
 if(con){const p=C.yo(S),d=Math.round(Math.hypot(105-p.x,34-p.y));if(d<32)L.push(boton('Tirar','A '+d+' metros',tiras,d<20?'ppal2':''));L.push(boton('Aguantar','Esperar a que se muevan',()=>hace({k:'aguanta',nom:'Aguantar el balón'})))}
 else if(ata){for(const m of C.manual(S))L.push(boton(m.n,'',()=>{V.pts=m.p;V.nom=m.n;listo()},'chip'));L.push(boton('Quedarte donde estás','',()=>{const y=C.yo(S);V.pts=[{x:y.x+.1,y:y.y}];V.nom='No moverte';listo()},'chip'))}
 else{const h=C.de(S,S.own),y=C.yo(S),l=Math.hypot(105-h.x,34-h.y)||1,o=V.tell,r=o?.id&&C.de(S,o.id),x=[['Ir a por el balón',{x:h.x+(105-h.x)/l*.8,y:h.y+(34-h.y)/l*.8}],[y.gk?'Cerrarle ángulo':'Ponerte entre él y la portería',{x:h.x+(105-h.x)*(y.gk?.6:.32),y:h.y+(34-h.y)*(y.gk?.6:.32)}]];if(r&&!y.gk)x.push(['Ir con el '+E.P[o.id].n,{x:Math.min(103.5,r.x+1.3),y:r.y}]);x.push(['Quedarte donde estás',{x:y.x-.1,y:y.y}]);for(const [n,p] of x)L.push(boton(n,'',()=>{V.pts=[p];V.nom=n;listo()},'chip'))}
 $('vops').className=con?'dosc':'chips';$('vops').replaceChildren(...L);$('ir').hidden=con;$('ir').disabled=true;$('ir').textContent=ata?'¡Arranca!':'¡Ahora!';$('panel').scrollTop=0;dibuja();
}
const cap=s=>s[0].toUpperCase()+s.slice(1);
function listo(){$('ir').hidden=false;$('ir').disabled=!V.pts.length;if(V.modo==='con')$('ir').textContent='Conducir';dibuja()}
$('ir').onclick=()=>{if(!V||E.anim||!V.pts.length)return;const S=V.S,p=V.pts;const pts=p.map(q=>({x:Math.round(q.x*100)/100,y:Math.round(q.y*100)/100}));hace(V.modo==='sin'?{k:'sin',pts,nom:V.nom||'Desmarque dibujado'}:V.modo==='con'?{k:'con',pts,nom:'Conducir'}:{k:'def',pts,nom:V.nom||'Movimiento dibujado'})};
// Ejecuta en el motor, guarda los fotogramas y los reproduce.
function hace(a){
 if(E.anim)return;const F=[],S0=V.S,own0=S0.own;a.modo=V.modo;const r=aplica(S0,a,(S,b,o)=>F.push({p:S.P.map(q=>[q.id,q.x,q.y]),b:b&&{...b},o}));V.hist.push({nom:a.nom,modo:V.modo,S0});
 const y=C.yo(S0).id;let L=0,u=null;for(const f of F){const c=f.p.find(q=>q[0]===y);if(u)L+=Math.hypot(u[1]-c[1],u[2]-c[2]);u=c}J.dec++;J.en=Math.max(0,J.en-L*.13);J.prog.acc.push(a);cfg.guarda();barra();
 for(const b of $('juego').querySelectorAll('button'))b.disabled=true;V.S=r.S;V.pts=[];V.nom=null;suma(r);pase_(F,own0,()=>resuelve(r));
}
function pase_(F,own0,fin){
 const t0=turno,cam0=E.cam,P=E.P,VEL=1.25,dur=F.length*50/VEL;E.anim=true;E.estela=[];let ini=null;const ult=F.length-1,v=vista();
 const pinta=k=>{const i=Math.min(ult,Math.floor(k)),j=Math.min(ult,i+1),f=k-i;F[i].p.forEach(([id,x,y],n)=>{const q=F[j].p[n];const X_=x+(q[1]-x)*Math.min(1,f),Y_=y+(q[2]-y)*Math.min(1,f);P[id].x=V.flip?105-X_:X_;P[id].y=Y_});E.own=F[i].o;const b=F[i].b;if(b){const c=F[j].b||b,x=b.x+(c.x-b.x)*f,y=b.y+(c.y-b.y)*f;E.bola={x:V.flip?105-x:x,y,z:b.z}}else E.bola=null;
  const w=E.bola||P[E.own],y=P.yo;if(v<108){const a=Math.min(w.x,y.x),z=Math.max(w.x,y.x);const m=cl(E.cam,z-v/2+6,a+v/2-6);E.cam=cl(E.cam+(m-E.cam)*.2,v/2-4,109-v/2)}};
 if(!F.length||calma()){if(F.length)pinta(ult);E.anim=null;E.bola=null;return fin()}
 const cuadro=a=>{if(t0!==turno)return;ini??=a;const k=(a-ini)/50*VEL;pinta(Math.min(k,ult));dibuja();if(k<ult)requestAnimationFrame(cuadro);else setTimeout(()=>{if(t0===turno){E.anim=null;fin()}},160)};
 if(document.hidden){pinta(ult);E.anim=null;return fin()}requestAnimationFrame(cuadro);
}
function vuelo(a,b,fin,z=0){const t0=turno,d=Math.max(260,Math.hypot(a.x-b.x,a.y-b.y)*17);let i=null;E.anim=true;if(calma()||document.hidden){E.bola={...b};E.anim=null;return fin()}const c=t=>{if(t0!==turno)return;i??=t;const u=Math.min(1,(t-i)/d);E.bola={x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,z:Math.sin(u*Math.PI)*z};const v=vista();if(v<108)E.cam=cl(E.cam+(cl(E.cam,E.bola.x-v/2+5,E.bola.x+v/2-5)-E.cam)*.25,v/2-4,109-v/2);dibuja();if(u<1)requestAnimationFrame(c);else setTimeout(()=>{if(t0===turno){E.anim=null;fin()}},200)};requestAnimationFrame(c)}
function chuta(S,id,t,fin){const p=C.de(S,id),g=S.P.find(q=>q.t&&q.gk),y=t.gol?t.y:t.motivo==='tapan'&&t.tapa?t.tapa.y:t.motivo==='portero'?g.y:t.y>34?39.5:28.5,x=t.gol?106.3:t.motivo==='tapan'&&t.tapa?t.tapa.x:t.motivo==='portero'?g.x:107.5;ponS(S);E.pinta=null;dibuja();vuelo(EJES(p),EJES({x,y}),fin)}
const PORQUE={portero:'El portero llegaba a ese lado. Más cerca o con él vencido, entra.',tapan:'Había un defensa en la línea del tiro.',lejos:'Desde esa distancia el portero tuvo tiempo de sobra.',angulo:'Casi no tenías ángulo desde ahí.'};
function tiras(otra){
 if(E.anim)return;const S=V.S,p=C.yo(S),t=C.tiro(S,p);if(otra!==true){J.dec++;J.prog.acc.push({k:'tiro',modo:'con',nom:'Tirar'});cfg.guarda()}V.hist.push({nom:'Tirar',modo:'con',S0:S});for(const b of $('juego').querySelectorAll('button'))b.disabled=true;
 chuta(S,p.id,t,()=>{if(t.gol)return acabaV('¡Gol!','Buscaste el lado que no cubría nadie, a '+Math.round(t.d)+' metros.',10,{gol:true,lejos:t.d>20});
  let m='';for(const q of S.P)if(!q.t&&!q.gk&&!q.yo){const z=C.pase(S,q.id);if(z.k==='pasas'&&C.remataOtro(z.S,z.q).gol){m='El '+E.P[q.id].n+' estaba mejor colocado: con el pase era gol.';break}}
  acabaV(t.motivo==='tapan'?'Te tapan el tiro':t.motivo==='portero'?'Para el portero':'Tiro sin peligro',PORQUE[t.motivo]||'',t.d<20?6:3,{lleg:t.d<20?1:0},m)})}
function resuelve(r){
 const S=V.S,ata=atacante();
 if(ata){
  if(r.k==='nada'){const por=r.por==='fuera'?'Cuando te la podían dar, ya habías cruzado la línea.':r.p?'El '+E.P[r.p.id].n+' rival te tapaba siempre la línea de pase.':'Estabas demasiado lejos para que te llegara.';return acabaV('No te la pueden dar',por,3,{pierde:.5},mejorCarrera())}
  if(r.k==='pierde'||r.k==='fuera'){const p=r.r.p,q=r.q&&E.P[r.q.id];const t=r.k==='fuera'?['Fuera de juego','El '+q.n+' estaba adelantado cuando la soltaste.']:r.r.por==='quita'?['Te la quitan','El '+E.P[p.id].n+' llegó antes de que salieras. Cambia de dirección para que se pase de largo.']:r.r.por==='lejos'?['Pase imposible','Estaba demasiado lejos para que llegara el balón.']:['Pase cortado','El '+(p?E.P[p.id].n:'defensa')+' estaba en la línea del pase o llegó antes.'];return acabaV(t[0],t[1],2,{pierde:1},V.hist.at(-1).modo==='con'?mejorConBalon():'')}
    if(r.k==='otro'||r.k==='pasas'){const t=C.remataOtro(S,r.q),mio=r.k==='pasas',n=E.P[r.q.id].n;if(t.intenta)return chuta(S,r.q.id,t,()=>t.gol?acabaV(mio?'¡Gol, y el pase es tuyo!':'¡Gol de tu equipo!',mio?'El '+n+' recibió solo y no perdonó.':r.arrastre?'Te llevaste a tu marca y el '+n+' entró por el hueco que dejaste.':'La jugada encontró al '+n+' y marcó.',mio?10:r.arrastre?10:8,{asis:mio,gf:true}):acabaV('Ocasión del '+n,mio?'Buen pase. '+(PORQUE[t.motivo]||'No entró por poco.').replace('tenías','tenía'):'Tu movimiento ayudó a crear la ocasión.',7,{lleg:1}))}
  if(S.fase>=7)return acabaV('La jugada se apaga','Mucho balón y el rival tuvo tiempo de ordenarse. Decide antes cuándo acelerar.',5,{});
  ponS(S);return fase(r.k==='recibes'?r.esp>4?'La recibes solo':r.esp>2.2?'La recibes con algo de espacio':'La recibes con el rival encima':r.k==='otro'?(r.arrastre?'Arrastras a tu marca y ':'')+(r.arrastre?'la recibe el ':'La recibe el ')+E.P[r.q.id].n:r.k==='pasas'?'La tiene el '+E.P[r.q.id].n+'. Muévete':r.espera?'El campo se movió. ¿Y ahora?':r.sup?'¡Te vas de '+(r.sup>1?'dos':'uno')+'!':'Sigues con el balón');
 }
 const po=cfg.pos==='POR',n=id=>E.P[id].n;
 if(r.k==='robas')return acabaV(po?'¡La blocas!':'¡Se la quitas!',po?'Llegaste al balón antes que él.':'Le cerraste la salida por el lado bueno y metiste el pie a tiempo.',10,{rec:1,para:po});
 if(r.k==='cortas')return acabaV(po?'¡Cortas el pase!':'¡Pase cortado!','Te metiste justo en la línea entre los dos.',10,{rec:1});
 if(r.k==='cortan')return acabaV('La recupera el '+n(r.r.p.id),'Tu posición les quitó la opción buena y el equipo hizo el resto.',8,{rec:1});
 if(r.k==='offside')return acabaV('Fuera de juego','Quedó adelantado. Balón para tu equipo.',8,{rec:1});
 if(r.k==='tiran')return chuta(S,r.h,r.t,()=>r.t.gol?acabaV('Gol en contra',r.t.d<14?'Dejaste que llegara demasiado cerca.':'Tuvo ángulo y tiempo para elegir palo.',0,{gc:true},mejorDefensa()):acabaV(po?'¡Parada!':'El tiro no entra',po?'Le tapaste el ángulo bueno.':'Entre todos le quitaron el ángulo bueno.',8,{para:po}));
 const t=C.tiro(S,C.de(S,S.own));if(S.fase>=4)return t.gol&&t.m>.4?chuta(S,S.own,t,()=>acabaV('Gol en contra','Cuatro movimientos y nadie cerró al que tenía el balón.',0,{gc:true})):acabaV('Aguantaste el ataque','No encuentran el hueco y tienen que volver a empezar.',7,{});
 ponS(S);fase(r.k==='pasan'?'Ahora la tiene el '+n(S.own):r.k==='avanza'?'Avanza con el balón':'Lo frenas. ¿Y ahora?');
}
// Compara con carreras reales calculadas sobre la misma jugada: nunca es una frase hecha.
function mejorCarrera(){const h=V.hist.at(-1),S=h.S0;let b=null;for(const m of C.manual(S)){if(m.n===h.nom)continue;const r=C.desmarque(S,m.p);if(r.k!=='recibes')continue;const v=C.valor(r.S,C.yo(r.S));if(!b||v>b.v)b={v,n:m.n,e:r.esp}}return b?'Con «'+b.n+'» la habrías recibido con '+Math.max(1,Math.round(b.e))+' m de ventaja.':'Aquí no había un desmarque claro. Lo mejor era no forzar.'}
function mejorConBalon(){const S=V.hist.at(-1).S0;let b=null;for(const q of S.P){if(q.t||q.gk||q.yo)continue;const r=C.pase(S,q.id);if(r.k!=='pasas')continue;const v=C.valor(r.S,C.de(r.S,q.id));if(!b||v>b.v)b={v,n:E.P[q.id].n}}return C.tiro(S,C.yo(S)).gol?'Desde ahí el tiro era gol.':b?'El pase al '+b.n+' sí llegaba.':''}
function mejorDefensa(){for(const h of V.hist.slice().reverse()){const S=h.S0,m=C.yo(S),c=C.de(S,S.own),l=Math.hypot(105-c.x,34-c.y)||1;for(const [n,p] of [['ir a por el balón',{x:c.x+(105-c.x)/l*.8,y:c.y+(34-c.y)/l*.8}],['ponerte entre él y la portería',{x:c.x+(105-c.x)*.32,y:c.y+(34-c.y)*.32}],['quedarte en tu sitio',{x:m.x-.1,y:m.y}]]){const r=C.defiendes(S,[p]);if(['robas','cortas','cortan','offside'].includes(r.k))return 'Un momento antes, '+n+' cortaba la jugada.'}}return ''}
function acabaV(tit,txt,vv,x={},cons=''){
 x.tag=x.gol?(x.lejos?'lejano':'definicion'):cfg.pos==='POR'?'parada':cfg.pos==='DEF'?(x.rec?'robo':'bloqueo'):'pase';
 cierra(tit,txt,vv,x,cons,$('vn').textContent,V.hist.map(h=>h.nom).join(' → '));
}
const grita=(t,mal)=>{const e=document.createElement('div');e.className='ds-gol'+(mal?' mal':'');e.textContent=t;e.setAttribute('aria-hidden','true');cv.parentElement.append(e);setTimeout(()=>e.remove(),1500);if(!mal)try{navigator.vibrate?.(70)}catch(_){}};
// Un solo cierre para todo: marcador, llegadas, carrera y pantalla de resultado.
function cierra(tit,txt,vv,x,cons,nombre,camino){
 const ef=[],eq=[],R_=J.riesgo;const llega=(mia,n)=>{n=Math.max(0,n);if(!n)return;const q=mia?'lu':'lr';J[q]+=n;ef.push(mia?'Tu equipo llega':'El rival llega');if(J[q]>=3){J[q]=0;eq.push(mia);ef.push(mia?'Tercera llegada: gol de tu equipo':'Tercera llegada: gol del rival')}};
 if(x.lleg)llega(true,x.lleg+(R_>0?1:0));if(x.pierde)llega(false,x.pierde>.6?1+Math.max(-1,R_):R_>0?1:0);if(x.rec)llega(true,1+(R_>0?1:0)-(R_<0?1:0));
 if(V)adapta(ef);const por=cfg.pos==='POR';
 const jug=J.prog;J.prog=null;
 const extra=cfg.fin({jug,nota:cons,tactical:true,vivo:true,v:vv,t:tit,txt:txt,nombre,camino,ok:vv>=7,goal:!!x.gol,assist:!!x.asis,teamGoal:!!x.gf&&!x.asis,conceded:!!x.gc,save:!!x.para,big:!!x.para&&vv>=9,steal:!por&&!!x.rec,lost:x.pierde>.6,yellow:!!x.amarilla,red:!!x.roja,tag:x.tag,fatigue:0,trust:vv>=8?1:vv<4?-1:0,received:V?.carr||0,passes:V?.pases||0,impact:{decoy:V?.arr||0,lines:(V?.lineas||0)+(V?.espalda||0),offside:x.fuera?1:V?.off||0},equipo:eq})||{};
 if(x.gol||x.asis||x.gf||x.gc)grita(x.gc?'Gol en contra':'¡GOL!',!!x.gc);
 barra();$('juego').hidden=true;$('dec').hidden=true;$('res').hidden=false;$('res').className=vv>=7?'bien':vv>=5?'medio':'mala';$('rt').textContent=extra.titulo||tit;$('rx').textContent=txt;$('rm').textContent=cons;$('rm').hidden=!cons;
 $('ef').replaceChildren(...ef.map(t=>{const e=document.createElement('span');e.textContent=t;return e}));$('fx').innerHTML=extra.html||'';sigue(extra.botones||extra.boton||'Seguir el partido');
}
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
 if(V.pts.length){const q=[C.yo(S),...V.pts].map(EJES);X.strokeStyle='#ffe45a';X.lineWidth=4;X.lineJoin=X.lineCap='round';X.beginPath();q.forEach((p,i)=>{const c=xy(p);i?X.lineTo(c.x,c.y):X.moveTo(c.x,c.y)});X.stroke();if(q.length>1){const n=q.length;let a=q[n-2];for(let i=n-2;i>=0;i--)if(Math.hypot(q[i].x-q[n-1].x,q[i].y-q[n-1].y)>1.5){a=q[i];break}flecha(a,q[n-1],'#ffe45a',4)}}
}
// Dibujar con el dedo
let traza=null;const mundo=e=>{const r=cv.getBoundingClientRect(),a=e.clientX-r.left,b=e.clientY-r.top;const p=port?{x:E.cam-(b-H/2)/k,y:34+(a-W/2)/k}:{x:E.cam+(a-W/2)/k,y:34+(b-H/2)/k};return {x:cl(V.flip?105-p.x:p.x,1,104),y:cl(p.y,1.5,66.5)}};
cv.addEventListener('pointerdown',e=>{if(!V||E.anim||$('juego').hidden)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const p=mundo(e),y=C.yo(V.S);traza={id:e.pointerId,ini:p,x:e.clientX,y:e.clientY,pts:[],mov:false,mio:Math.hypot(p.x-y.x,p.y-y.y)*k<44}});
cv.addEventListener('pointermove',e=>{if(!traza||traza.id!==e.pointerId||!V||E.anim)return;if(!traza.mov&&Math.hypot(e.clientX-traza.x,e.clientY-traza.y)<9)return;traza.mov=true;const p=mundo(e),u=traza.pts.at(-1)||C.yo(V.S);if(Math.hypot(p.x-u.x,p.y-u.y)>1.1&&traza.pts.length<80){traza.pts.push(p);V.pts=traza.pts;V.nom=null;listo()}});
const suelta_=e=>{if(!traza||traza.id!==e.pointerId)return;const t=traza;traza=null;if(!V||E.anim||e.type==='pointercancel')return;
 if(t.mov&&t.pts.length){V.pts=limpia(t.pts);listo();return}
 const S=V.S;if(V.modo==='con'){const q=S.P.filter(p=>!p.t&&!p.gk&&!p.yo).map(p=>({p,d:Math.hypot(p.x-t.ini.x,p.y-t.ini.y)})).sort((a,b)=>a.d-b.d)[0];if(q&&q.d*k<34){const n=E.P[q.p.id].n;hace({k:'pase',id:q.p.id,nom:'Pase al '+n});return}}
 V.pts=[t.ini];V.nom=null;listo()};
cv.addEventListener('pointerup',suelta_);cv.addEventListener('pointercancel',suelta_);
const limpia=l=>{const o=[l[0]];for(const p of l.slice(1,-1))if(Math.hypot(p.x-o.at(-1).x,p.y-o.at(-1).y)>1.6)o.push(p);if(l.length>1)o.push(l.at(-1));return o};

 const alCambiar=()=>{if(E){mide();if(V&&!E.anim&&!$('juego').hidden){const p=V.pts,n=V.nom;fase($('vh').textContent);V.pts=p;V.nom=n;if(p.length)listo()}else{E.cam=camara();dibuja()}}};addEventListener('resize',alCambiar);
 return {
  // Juega el siguiente momento (o retoma el que quedó a medias). Se resuelve al pulsar «Seguir».
  siguiente(j){J=j;return new Promise((ok,mal)=>{listoFin=ok;try{const g=J.prog;if(g){if(g.q==='viva')return viva(g);if(g.q==='clave')return monta(SIT.find(s=>s.id===g.id),g);return tactica(g)}
    const x=J.guion.shift(),dt=Math.max(0,x.min-J.min);J.min=x.min;J.en=Math.max(0,J.en-dt*.11);if(x.q==='ultima'){const d=J.gf-J.gc,va=atacante()?d===0||d===-1:d===0||d===1;if(!va){listoFin=null;return ok(true)}return viva()}if(x.q==='viva')return viva();if(x.q==='descanso')J.en=Math.min(100,J.en+16);
    if(x.q==='clave'){const gana=J.gf>J.gc&&J.min>=65,S=id=>SIT.find(s=>s.id===id);let k=gana?J.orden.findIndex(id=>S(id).late):-1;if(k<0)k=J.orden.findIndex(id=>!S(id).late);const s=S(J.orden.splice(k,1)[0]);cfg.vista?.(s.id);return monta(s)}
    tactica({q:x.q})}catch(e){mal(e)}})},
  estado:()=>({E,V,J,yo:V&&E?xy(EJES(C.yo(V.S))):null}),
  cancelar(){turno++;listoFin=null;removeEventListener('resize',alCambiar);J=E=V=null}
 };
}
root.DESMARQUE={montar,nuevo,planDe};
if(typeof module!=='undefined'&&module.exports)module.exports=root.DESMARQUE;
})(typeof window==='undefined'?globalThis:window);
