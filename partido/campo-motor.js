/* Motor posicional de TOPO: 22 jugadores, sin dados. El equipo t=0 ataca hacia x=105.
   Todo sale de distancias, tiempos de carrera, inercia y la línea del fuera de juego. */
(function(root){
'use strict';
root.CAMPO=(()=>{
const DT=.05,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const rng=s=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
const LINEA={baja:88,media:80,alta:71};
// Colocación de los 22 según dónde está el balón y el plan de cada equipo.
const TIPOS={
 organizado:{n:'Ataque organizado',b:[56,63],y:[-12,12],t:'El rival está colocado. Hay que moverlo para encontrar el hueco.'},
 banda:{n:'Ataque por la banda',b:[69,78],y:[21,27],t:'El balón está en el costado y la defensa bascula hacia allí.'},
 fondo:{n:'Línea de fondo',b:[91,95],y:[19,25],t:'Ganaron la línea de fondo. Toca ocupar el área.'},
 contra:{n:'Contraataque',b:[48,56],y:[-14,14],t:'Robo y salida rápida: medio equipo rival quedó atrás.',roto:5},
 robo:{n:'Robo en campo rival',b:[70,76],y:[-15,15],t:'La recuperan arriba y la defensa aún está abierta.',roto:3,ancho:1.25},
 frontal:{n:'Balón en la frontal',b:[75,79],y:[-9,9],t:'Poco espacio y mucha gente. Un buen movimiento lo abre.'},
 salida:{n:'Salida presionada',b:[34,40],y:[-14,14],t:'Aprietan arriba y dejan metros a su espalda.',alta:1},
 corner:{n:'Córner a favor',b:[103,103.8],y:[29,30],t:'Área llena. Quien ataque el hueco antes, remata.',area:1,parado:1},
 falta:{n:'Falta lateral',b:[82,88],y:[20,25],t:'Centro al área con todos esperando. Sorprende con tu arranque.',area:1,parado:1},
 cerrado:{n:'Rival encerrado',b:[70,75],y:[-18,18],t:'Defienden todos cerca de su área.',baja:1}
};
// Dibujos. Sin balón: [línea], [medios: ancho, profundidad], [puntas: ancho, metros por detrás del balón].
const SIN={
 '4-4-2':[[-18,-6,6,18],[[-16,-1],[-5.5,0],[5.5,0],[16,-1]],[[-7,10],[8,5]]],
 '4-3-3':[[-18,-6,6,18],[[-11,-.5],[0,1.5],[11,-.5]],[[-18,4],[0,9],[18,4]]],
 '4-2-3-1':[[-18,-6,6,18],[[-6,1.5],[6,1.5],[-16,-4],[0,-5],[16,-4]],[[0,9]]],
 '4-1-4-1':[[-18,-6,6,18],[[0,2.5],[-17,-3],[-6,-3],[6,-3],[17,-3]],[[0,9]]],
 '5-3-2':[[-23,-11.5,0,11.5,23],[[-11,-1],[0,0],[11,-1]],[[-7,10],[8,5]]],
 '5-4-1':[[-23,-11.5,0,11.5,23],[[-16,-1],[-5.5,0],[5.5,0],[16,-1]],[[0,9]]],
 '3-4-3':[[-12,0,12],[[-21,-1],[-6,0],[6,0],[21,-1]],[[-18,4],[0,9],[18,4]]],
 '3-5-2':[[-12,0,12],[[-23,-1],[-10,-1.5],[0,1.5],[10,-1.5],[23,-1]],[[-7,10],[8,5]]]};
// Con balón, el mismo jugador (u0–u9) ocupa otro sitio según el dibujo. Lo que no está aquí queda como en el 4-3-3.
const TRES={u0:[-20,-12],u1:[-22,0],u2:[-20,12]};
const CON={
 '4-4-2':{u5:[3],u6:['p',-2.5,0,'del'],u7:['m',8,-23,'med'],u9:['m',8,23,'med']},
 '4-2-3-1':{u5:[-3],u6:['e',9,0,'med'],u7:['p',-5,-24],u9:['p',-5,24]},
 '4-1-4-1':{u4:[-10],u7:['m',11,-25,'med'],u9:['m',11,25,'med']},
 '5-3-2':{...TRES,u3:['p',-2.5,0,'del'],u7:['m',1,-27,'med'],u9:['m',1,27,'med']},
 '3-5-2':{...TRES,u3:['p',-2.5,0,'del'],u7:['m',8,-27,'med'],u9:['m',8,27,'med']},
 '3-4-3':{...TRES,u3:['m',2,-26,'med'],u6:['m',2,26,'med'],u7:['p',-2,-17],u9:['p',-2,17]},
 '5-4-1':{...TRES,u3:['m',-9,-26,'def'],u6:['m',-9,26,'def'],u7:['m',7,-18,'med'],u9:['m',7,18,'med']}};
function crea(o){
 const r=rng((o.semilla||1)*7919+17);for(let i=0;i<4;i++)r();const R=(a,b)=>a+r()*(b-a),T=TIPOS[o.tipo],riv=o.def,ata=o.ata||{},lado=r()<.5?-1:1;
 const bx=R(...T.b),by=cl(34+lado*R(...T.y),4,64),P=[];
 const add=(id,t,x,y,rol,e)=>{const p={id,t,x:cl(x+R(-1,1),1,104),y:cl(y+R(-1.2,1.2),2.5,65.5),vx:0,vy:0,rol,...e};P.push(p);return p};
 // Defiende t=1
 let L=LINEA[riv.linea];if(T.alta)L=Math.min(L,64)+R(-1,2);else if(T.baja)L=Math.max(L,88);L=cl(Math.max(L+(bx-60)*.45,bx+7),0,99)+R(-1,1);if(T.area)L=o.tipo==='falta'?Math.max(94,bx+6):cl(bx+2,97,99);
 const w=(riv.junto?.84:1)*(T.ancho||1),c1=34+(by-34)*(riv.junto?.5:.36),c2=34+(by-34)*.55;
 const F=SIN[riv.dibujo]||SIN['4-4-2'];let k=0;F[0].forEach(d=>add('r'+k++,1,L+(Math.abs(d)>12?-1.2:.4),c1+d*w,'def'));
 const mx=cl(L-(riv.junto?8:11),bx+(T.area?-9:2.5),L-5);F[1].forEach(([d,e])=>add('r'+k++,1,Math.min(mx+e,L-3.5),c2+d*w,'med'));
 F[2].forEach(([d,e])=>add('r'+k++,1,bx-e,34+(by-34)*.4+d,'del'));
 P.push({id:'rg',t:1,x:T.area?103.6:cl(L+13,95,102.5),y:34+(by-34)*.09,vx:0,vy:0,gk:true});
 if(T.roto){const q=P.filter(p=>p.t&&!p.gk&&p.rol!=='del').sort((a,b)=>a.x-b.x).slice(0,T.roto);q.forEach((p,i)=>{p.x=cl(bx-R(3,13),5,100);p.y=cl(p.y+R(-4,4),4,64);p.roto=true})}
 // Ataca t=0: dibujo 4-3-3
 const ab=ata.ancho?1.12:1;[[-19,-19],[-22,-7],[-22,7],[-19,19]].forEach(([dx,dy],i)=>add('u'+i,0,cl(bx+dx,8,70),34+(by-34)*.25+dy,'def'));
 const lin=Math.max(...P.filter(p=>p.t&&!p.gk).map(p=>p.x)),nd=Math.min(lin-.8,bx+22);
 add('u4',0,T.parado?80:bx-7,34+(by-34)*.4,'med');add('u5',0,cl(bx+4,0,lin-4),cl(by>34?by-17:by-13,6,60),'med');add('u6',0,cl(bx+4,0,lin-4),cl(by>34?by+13:by+17,8,62),'med');
 add('u7',0,nd-2,34-25*ab,'del');add('u8',0,nd,34+(by-34)*.12,'del');add('u9',0,nd-2,34+25*ab,'del');P.push({id:'ug',t:0,x:6,y:34,vx:0,vy:0,gk:true});
 {const G=CON[ata.dibujo],ce=by>34?-1:1;for(const id in G||{}){const q=P.find(p=>p.id===id),a=G[id];if(typeof a[0]==='number'){q.x=cl(bx+a[0],6,lin-4);if(a.length>1)q.y=34+(by-34)*.25+a[1]}else{const [t,x,y,rol]=a;q.x=t==='p'?nd+x:cl(bx+x,6,lin-3);q.y=y?34+y*(Math.abs(y)>20?ab:1):t==='p'?34+(by-34)*.12+ce*11:34+(by-34)*.3+ce*5;q.y=cl(q.y,2.5,65.5);if(rol)q.rol=rol}}if(!T.parado&&(ata.dibujo==='4-2-3-1'))P.find(p=>p.id==='u5').y=cl(34+(by-34)*.4+ce*12,6,62)}
 if(T.area){const u=k=>P.find(p=>p.id===k);u('u8').x=R(93,95);u('u8').y=34+lado*R(0,4);u('u5').x=R(83,87);u('u6').x=R(82,86);u('u5').y=34-R(2,8);u('u6').y=34+R(2,8);const l=u(lado<0?'u9':'u7');l.x=R(91,94);l.y=34-lado*R(9,13)}
 const id=k=>P.find(p=>p.id===k);let me;
 if(o.pos==='DEL')me=id('u8');else if(o.pos==='MED')me=id(ata.dibujo==='4-2-3-1'?'u6':['4-4-2','3-4-3','5-4-1'].includes(ata.dibujo)?'u5':by>34?'u5':'u6');else if(o.pos==='DEF')me=P.filter(p=>p.t&&p.rol==='def').sort((a,b)=>Math.abs(a.y-by)-Math.abs(b.y-by))[1];else me=id('rg');
 // El que lleva el balón: el compañero de campo más cercano que no seas tú
 let h=o.con&&!me.t?me:P.filter(p=>!p.t&&!p.gk&&p!==me&&p.id!=='u8').sort((a,b)=>Math.hypot(a.x-bx,a.y-by)-Math.hypot(b.x-bx,b.y-by))[0];h.x=bx;h.y=by;
 if(o.con&&h===me){me.x=o.pos==='DEL'?cl(bx+6,0,lin-3):bx}
 const pr=P.filter(p=>p.t&&!p.gk).sort((a,b)=>D(a,h)-D(b,h))[0],d0=D(pr,h),dd=T.parado?9.2:o.tipo==='contra'?6:4.6;if(d0<dd||d0>Math.max(8,dd)){const a=Math.atan2(pr.y-h.y,pr.x-h.x),q=cl(d0,dd,Math.max(8,dd));pr.x=cl(h.x+Math.abs(Math.cos(a))*q,1,103);pr.y=cl(h.y+Math.sin(a)*q,3,65)}
 for(let k=0;k<6;k++)for(const a of P)for(const b of P)if(a!==b&&a!==me&&a!==h&&!a.gk&&D(a,b)<2.6){const s=a.y>=b.y?1:-1;a.y=cl(a.y+s*1.1,2.5,65.5)}
 if(!me.t&&!me.gk){const l=linea(P,bx);if(me.x>l-.3)me.x=l-.5}for(const p of P)if(!p.t&&p!==h&&!p.gk&&p.x>linea(P,bx)-.2)p.x=linea(P,bx)-.4;
 if(o.diez){const i=P.findIndex(p=>p.id==='r6'&&p!==me);if(i>=0)P.splice(i,1)}
 me.yo=true;const hab={ritmo:75,tiro:75,pase:75,defensa:75,reflejos:75,fisico:75,...o.hab},talla=cl(o.talla||(o.pos==='POR'?189:o.pos==='DEF'?183:179),160,200),niv=cl(o.nivel??3,1,5.5);
 return {hab,niv,talla,rv:(1+(niv-3)*.03)*(o.pos==='POR'?.9:1),quimica:o.quimica||0,vel:(o.vel||1)*(1+(cl(hab.ritmo,40,99)-75)*.0032)*(o.pos==='POR'?1:1+(179-talla)*.004),atacaTuEquipo:!me.t,calma:o.calma||0,iq:o.iq||null,P,own:h.id,def:riv,ata,tipo:o.tipo,pos:o.pos,fase:0};
}
const linea=(P,bx)=>Math.max(52.5,bx,P.filter(p=>p.t).map(p=>p.x).sort((a,b)=>b-a)[1]);
const copia=S=>({...S,P:S.P.map(p=>({...p}))}),de=(S,id)=>S.P.find(p=>p.id===id),yo=S=>S.P.find(p=>p.yo);
// Inercia: girar cuesta. Por eso un amago funciona.
function VE(p,x,y,v,ac=8.5){const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy),s=d<.15?0:Math.min(v,Math.sqrt(2*ac*d)),tx=d?dx/d*s:0,ty=d?dy/d*s:0,ex=tx-p.vx,ey=ty-p.vy,e=Math.hypot(ex,ey),m=ac*DT;if(e>m){p.vx+=ex/e*m;p.vy+=ey/e*m}else{p.vx=tx;p.vy=ty}}
const ve=VE;
function anda(S){for(const p of S.P){p.x=cl(p.x+p.vx*DT,.5,104.5);p.y=cl(p.y+p.vy*DT,1,67)}}
// Recorrido dibujado: posición a cada instante, con arranque progresivo.
function ruta(p,pts,vmax){const q=[{x:p.x,y:p.y},...pts],ac=[0];for(let i=1;i<q.length;i++)ac.push(ac[i-1]+D(q[i],q[i-1]));const tot=ac[ac.length-1],s=t=>t<.55?vmax*t*t/1.1:vmax*(t-.275);
 return {tot,dur:tot<.01?0:(tot/vmax+.275),en(t){const a=cl(s(Math.max(0,t)),0,tot);let i=1;while(i<ac.length-1&&ac[i]<a)i++;if(q.length<2)return q[0];const k=(a-ac[i-1])/((ac[i]-ac[i-1])||1);return {x:q[i-1].x+(q[i].x-q[i-1].x)*k,y:q[i-1].y+(q[i].y-q[i-1].y)*k}}}}
function prepara(S){ // quién presiona, quién te marca, dónde empezó cada uno
 const h=de(S,S.own),m=yo(S),df=S.P.filter(p=>p.t&&!p.gk&&!p.yo);S.pres=df.slice().sort((a,b)=>D(a,h)-D(b,h))[0]?.id;
 const r=S.def.hombre?13:9;S.marca=!m.t&&m!==h?df.filter(p=>p.id!==S.pres&&D(p,m)<r&&p.x>m.x-5).sort((a,b)=>D(a,m)-(a.rol==='def'?2:0)-D(b,m)+(b.rol==='def'?2:0))[0]?.id:null;
 for(const p of S.P){p.ox=p.x;p.oy=p.y;p.vx*=.3;p.vy*=.3}S.hist=[];S.t=0;S.vac=null;S.apro=null;S.sop=null;S.pant=null;
}
// ===== INTELIGENCIA (solo si la jugada trae S.iq; las partidas a medias de antes siguen igual).
// iq={mios,ellos: nivel 1–5.5, lazos:{ficha:-1..1}, lee:'fondo'|'pie'|'banda'|null}
const nivelDe=(S,t)=>S.iq?(t===(S.atacaTuEquipo?0:1)?S.iq.mios:S.iq.ellos):0;
const listo=(S,t)=>1+(nivelDe(S,t)-3)*.04;
const medio=(a,b,p)=>{const L=((b.x-a.x)**2+(b.y-a.y)**2)||1,f=cl(((p.x-a.x)*(b.x-a.x)+(p.y-a.y)*(b.y-a.y))/L,0,1);return {f,d:Math.hypot(p.x-a.x-(b.x-a.x)*f,p.y-a.y-(b.y-a.y)*f)}};
// Coberturas: si uno salta de la línea, el de al lado cierra su hueco. Y un medio tapa la línea de pase hacia ti.
function ayudas(S,h,m){
 if(!S.iq)return {};const o={},n=nivelDe(S,1),sale=[S.pres,S.marca].map(id=>id&&de(S,id)).concat(m.t&&!m.gk?[m]:[]).find(p=>p&&p.rol==='def'&&Math.hypot(p.x-p.ox,p.y-p.oy)>3.6);
 if(sale&&n>=2){const c=S.P.filter(p=>p.t&&!p.gk&&!p.yo&&p!==sale&&p.rol==='def'&&p.id!==S.pres&&p.id!==S.marca).sort((a,b)=>Math.hypot(a.ox-sale.ox,a.oy-sale.oy)-Math.hypot(b.ox-sale.ox,b.oy-sale.oy))[0];if(c)o[c.id]={x:Math.max(c.ox,sale.ox)+.8,y:c.oy+(sale.oy-c.oy)*(.3+n*.05)}}
 if(S.atacaTuEquipo&&m!==h&&!m.t&&n>=2.6){if(S.pant==null){const c=S.P.filter(p=>p.t&&!p.gk&&p.rol==='med'&&p.id!==S.pres&&p.id!==S.marca&&!p.roto).map(p=>({p,q:medio(h,m,p)})).filter(z=>z.q.d<1.6+n*.75&&z.q.f>.12&&z.q.f<.9).sort((a,b)=>a.q.d-b.q.d)[0];S.pant=c?c.p.id:0}
  if(S.pant){const p=de(S,S.pant),q=medio(h,m,p),f=cl(q.f,.25,.75);o[p.id]={x:h.x+(m.x-h.x)*f,y:h.y+(m.y-h.y)*f,v:2.2+n*.32}}}
 return o}
function defensa(S,foco){const ve=S.atacaTuEquipo?(p,x,y,v,a)=>VE(p,x,y,v*S.rv,a):VE; // un paso del equipo que defiende (menos tú)
 const h=foco||de(S,S.own),m=yo(S),suelto=!S.P.some(p=>p.t&&!p.gk&&D(p,h)<3.6),press=(S.def.presion?5.4:4.3)*(S.iq?listo(S,1):1),ay=ayudas(S,h,m),lee=S.iq?.lee,xt=lee==='fondo'?2.6:lee==='pie'?.7:1.3;
 for(const p of S.P){if(!p.t||p.yo)continue;
  if(p.gk){const d=Math.hypot(105-h.x,34-h.y),solo=d<20&&!S.P.some(q=>q.t&&!q.gk&&q.x>h.x+.5&&Math.abs(q.y-(h.y+(34-h.y)*(q.x-h.x)/(105-h.x||1)))<2.2),s=solo?cl(d*.42,2,8):cl(d*.12,1.2,S.def.linea==='alta'?9:5);ve(p,105-(105-h.x)/d*s,34+(h.y-34)/d*s,solo?5.2:4);continue}
  if(p.id===S.pres){const l=Math.hypot(105-h.x,34-h.y)||1,d=D(p,h);ve(p,h.x+(105-h.x)/l*1.3,h.y+(34-h.y)/l*1.3,d>1.6?press:2.5);continue}
  if(p.id===S.marca){const q=S.hist[Math.max(0,S.hist.length-7)]||m,l=Math.hypot(105-q.x,34-q.y)||1,x=q.x+(105-q.x)/l*xt,y=q.y+(34-q.y)/l*xt+(lee==='banda'?Math.sign(q.y-34)*.9:0),lejos=Math.hypot(x-p.ox,y-p.oy),lim=S.def.hombre?26:7.5;if(lejos<lim)ve(p,x,y,7);else ve(p,p.ox+(x-p.ox)*lim/lejos,p.oy+(y-p.oy)*lim/lejos,4.5);continue}
  if(ay[p.id]){const q=ay[p.id];ve(p,cl(q.x,1,100),q.y,q.v||4.6);continue}
  // zona: la línea recula si nadie aprieta al que tiene el balón
  const cae=p.rol==='def'&&suelto&&h.x>40?2.1*S.t:p.rol==='def'?.4*S.t:0,vuelve=p.roto?5.2*S.t:0;
  ve(p,cl(p.ox+cae+vuelve,1,99.5),p.oy+(h.y-p.oy)*.07*Math.min(S.t,1.5),p.roto?5.8:3.4);
 }
}
// Qué hace cada uno sin balón: dar una salida, doblar por fuera, despegarse de la marca o cargar el segundo palo.
function ideas(S,h,l){
 const n=nivelDe(S,0),o={},L=S.P.filter(p=>!p.t&&!p.gk&&!p.yo&&p!==h&&p.id!==S.apro),riv=S.P.filter(p=>p.t),libre=(x,y)=>{let e=9,c=9;for(const r of riv){e=Math.min(e,Math.hypot(r.x-x,r.y-y));const q=medio(h,{x,y},r);if(q.f>.08&&q.f<.97)c=Math.min(c,q.d)}return Math.min(e,5)+Math.min(c,3)*1.3};
 const pon=(p,x,y,v)=>{if(p&&!o[p.id])o[p.id]={x:cl(x,3,102),y:cl(y,2.5,65.5),v}};if(TIPOS[S.tipo]?.parado&&S.fase<1)return o;
 const ap=L.filter(p=>p.rol==='med').sort((a,b)=>D(a,h)-D(b,h))[0]||L.sort((a,b)=>D(a,h)-D(b,h))[0];
 if(ap){let b=null;for(const [dx,dy] of [[-6,-9],[-6,9],[2,-11],[2,11],[7,-9],[7,9],[-9,0]]){const x=h.x+dx,y=h.y+dy;if(y<4||y>64||x>l-.8&&dx>0)continue;const v=libre(x,y)-Math.hypot(ap.x-x,ap.y-y)*.16+dx*.05;if(!b||v>b.v)b={v,x,y}}if(b)pon(ap,b.x,b.y,4.9)}
 const ab=Math.abs(h.y-34)>13&&h.x>38,lado=h.y>34?1:-1;if(ab&&n>=2.2){const lat=L.filter(p=>p.rol==='def'&&(p.y-34)*lado>8&&!o[p.id]).sort((a,b)=>D(a,h)-D(b,h))[0];if(lat)pon(lat,Math.min(h.x+8,Math.max(l-.6,h.x-1)),34+lado*30.5,6.2)}
 if(h.x>80&&Math.abs(h.y-34)>11&&n>=2){const seg=L.filter(p=>p.rol!=='def'&&(p.y-34)*lado<=2&&!o[p.id]).sort((a,b)=>b.x-a.x)[0];if(seg)pon(seg,Math.min(97,Math.max(l-.4,h.x-.5)),34-lado*5.5,6.4)}
 if(n>=2.8)for(const p of L){if(p.rol!=='del'||o[p.id])continue;const r=riv.filter(q=>!q.gk).sort((a,b)=>D(a,p)-D(b,p))[0];if(r&&D(r,p)<2.6){const s=p.y>=r.y?1:-1;pon(p,Math.min(p.ox+1.2,l-.5),p.oy+s*3.4,4.6)}}
 return o}
function apoyos(S,ru){ // tus compañeros sin balón
 const h=de(S,S.own),l=linea(S.P,h.x);const mk=S.marca&&de(S,S.marca);if(mk&&!S.vac&&Math.hypot(mk.x-mk.ox,mk.y-mk.oy)>4.2)S.vac={x:mk.ox,y:mk.oy};
 if(S.vac&&!S.apro){const c=S.P.filter(p=>!p.t&&!p.gk&&!p.yo&&p!==h&&p.rol!=='def'&&D(p,S.vac)<22).sort((a,b)=>D(a,S.vac)-D(b,S.vac))[0];if(c)S.apro=c.id}
 if(S.iq&&!S.sop&&S.t>=.15&&!S.vuela&&!h.t)S.sop=ideas(S,h,l);const kv=S.iq?listo(S,0):1;
 for(const p of S.P){if(p.t||p.yo||p.gk||p===h){if(p===h){p.vx*=.8;p.vy*=.8}continue}
  if(p.id===S.apro){const x=S.vac.x+3;ve(p,p.x>l-.6&&!S.vuela?l-.5:x,S.vac.y,6.9);continue}
  const id_=S.sop&&S.sop[p.id];if(id_){ve(p,!S.vuela&&id_.x>l-.4&&p.x<=l?Math.min(id_.x,l-.5):id_.x,id_.y,id_.v*kv);continue}
  const a=p.rol==='del'?2.6:p.rol==='med'?2:1.1;ve(p,Math.min(p.ox+a*S.t,Math.max(l-.5,p.ox-2)),p.oy+(p.rol==='del'&&Math.abs(p.oy-34)>14?(34-p.oy)*.05*S.t:0),4.2)}
}
function tic(S,ru,cont){S.t+=DT;const m=yo(S);S.hist.push({x:m.x,y:m.y});if(ru){const q=ru.en(S.t);m.vx=(q.x-m.x)/DT;m.vy=(q.y-m.y)/DT}else if(!cont){m.vx*=.8;m.vy*=.8}}
// ¿Entra el tiro? Mira cada hueco de la portería contra el portero y los que tapan.
function tiro(S,p){
 const g=S.P.find(q=>q.t&&q.gk),d=Math.hypot(105-p.x,34-p.y);let best={m:-9};
 for(let y=30.8;y<=37.2;y+=.4){const l=Math.hypot(105-p.x,y-p.y),ux=(105-p.x)/l,uy=(y-p.y)/l;let bl=9,tapa=null;for(const q of S.P){if(!q.t||q.gk)continue;const s=(q.x-p.x)*ux+(q.y-p.y)*uy;if(s<.4||s>l)continue;const e=Math.abs((q.x-p.x)*uy-(q.y-p.y)*ux)-(.6+Math.min(s,9)*.085);if(e<bl){bl=e;tapa=q}}
  const s=cl((g.x-p.x)*ux+(g.y-p.y)*uy,0,l),e=Math.abs((g.x-p.x)*uy-(g.y-p.y)*ux),t=s/24,al=(g.yo?1.75+(S.hab.reflejos-75)*.016+(S.talla-189)*.03:1+(S.atacaTuEquipo?(S.niv-3)*.05:0))+Math.max(0,t-.13)*5.8,gm=(g.x<p.x?9:e-al);const m=Math.min(gm,bl*1.2);if(m>best.m)best={m,y,por:gm<bl*1.2?'portero':'tapan',tapa,gm,bl}}
 const ang=Math.abs(Math.atan2(37.66-p.y,105-p.x)-Math.atan2(30.34-p.y,105-p.x)),exige=(S.atacaTuEquipo?(p.yo?.9-(S.hab.tiro-75)*.012:.85):(S.pos==='POR'?1.05:.9)-(S.niv-3)*.08)+Math.max(0,d-10)*.045+.35*cl((2.2-esp(S,p))/1.2,0,1)+(ang<.2?1.5:0)+(TIPOS[S.tipo].parado&&S.fase<3?S.atacaTuEquipo?.55:.8:0)+(S.calma||0);
 return {gol:best.m>exige&&d<30,d,y:best.y,m:best.m-exige,motivo:d>=30?'lejos':ang<.2?'angulo':best.m>exige?'':best.por==='tapan'?'tapan':d>21?'lejos':'portero',tapa:best.tapa}}
const esp=(S,p)=>Math.min(...S.P.filter(q=>q.t!==p.t).map(q=>D(q,p)));
function valor(S,p,frio){const e=esp(S,p),c=1-Math.abs(p.y-34)/60,a=Math.pow(cl((p.x-35)/70,0,1),2);return a*c*.6+Math.min(e,6)*.035+(!frio&&tiro(S,p).gol?.55:0)}
// Vuelo del pase con los defensas corriendo de verdad hacia el balón.
function vuela(S,qid,alto,ru,graba,meta){
 const h=de(S,S.own),q=de(S,qid),b={x:h.x,y:h.y};let T=.8,to=q;for(let i=0;i<5;i++){to=q.yo&&ru?ru.en(S.t+T):{x:cl(q.x+cl(q.vx,-6,6)*T*.8,2,103),y:cl(q.y+cl(q.vy,-6,6)*T*.8,2,66)};const d=D(b,to);T=alto?Math.max(.9,d/17.5):Math.max(.25,d/(h.yo?16*(1+(S.hab.pase-75)*.004):16))}
 if(meta){to=meta;const d=D(b,to),tq=D(q,to)/(6.9*(S.iq?Math.min(1,listo(S,0)):1))+.25;T=alto?Math.max(.9,d/17.5):Math.max(.25,d/16);if(tq>T*1.75+.25)return {ok:false,por:'lejos',q};T=Math.max(T,Math.min(tq,T*1.75))}
 const d=D(b,to);if(alto&&d<(meta?9:13)||d>52||!alto&&d>38)return {ok:false,por:'lejos'};
 const l0=linea(S.P,h.x);if(q.x>52.5&&q.x>l0+.12&&q.x>h.x+.1)return {ok:false,por:'fuera',q};
 const N=Math.max(3,Math.round(T/DT)),t0=S.t;S.vuela=true;const cor={};for(const p of S.P)if(p.t&&(!p.yo)){let mb=null;for(let k=2;k<=N;k++){if(alto&&k<N*.82)continue;const f=k/N,x=b.x+(to.x-b.x)*f,y=b.y+(to.y-b.y)*f,g=Math.hypot(x-p.x,y-p.y)-(.7+Math.max(0,f*T-.18)*(p.gk?5.6:6.2)*(S.atacaTuEquipo?S.rv:1));if(!mb||g<mb.g)mb={g,x,y}}cor[p.id]=mb}const kv=S.atacaTuEquipo?S.rv:1;
 const van=Object.entries(cor).sort((a,c)=>a[1].g-c[1].g).slice(0,3).map(e=>e[0]);
 for(let k=1;k<=N;k++){S.t+=DT;const f=k/N,x=b.x+(to.x-b.x)*f,y=b.y+(to.y-b.y)*f,z=alto?Math.sin(f*Math.PI):0,m=yo(S);S.hist.push({x:m.x,y:m.y});
  if(ru){const w=ru.en(S.t);m.vx=(w.x-m.x)/DT;m.vy=(w.y-m.y)/DT}else{m.vx*=.85;m.vy*=.85}
  defensa(S,{x,y,id:'b'});for(const id of van){const p=de(S,id),c=cor[id];if(f*T>.22)ve(p,c.x,c.y,(p.gk?5.8:6.6)*kv,10)}
  apoyos(S);if(!q.yo)ve(q,to.x,to.y,meta?7.3*(S.iq?listo(S,0):1):7,12);if(q.id==='u8'||q.yo&&!ru)ve(q,to.x,to.y,6.5,12);anda(S);if(graba)graba(S,{x,y,z},h.id);
  for(const p of S.P){if(!p.t)continue;const r=p.yo?(p.gk?1.8:1.15+(S.hab.defensa-75)*.008+(alto?(S.talla-183)*.03:0)):p.gk?1.2:.95;if(Math.hypot(p.x-x,p.y-y)<r&&f*T>.12&&(z<.5||p.gk&&z<.75&&p.x>97)&&D(p,q)>-1){if(!alto||f>.8){S.own=p.id;S.vuela=false;return {ok:false,por:'corta',p}}}}}
 S.vuela=false;if(meta&&D(q,to)>2)return {ok:false,por:'lejos',q};const e=S.P.filter(p=>p.t).sort((a,c)=>D(a,to)-D(c,to))[0],de_=D(e,to);if(de_<(alto?1.3-(q.yo?(S.talla-179)*.035:0):.95)){S.own=e.id;return {ok:false,por:'llega',p:e}}
 q.x=to.x;q.y=to.y;S.own=qid;return {ok:true,esp:de_,t:S.t-t0,salto:h.x<to.x&&S.P.filter(p=>p.t&&p.x>h.x&&p.x<to.x).length};
}
const mejorTipo=(S,id,ru)=>{const q0=de(S,id).yo;let b=null;for(const alto of [false,true]){const C=copia(S);C.hist=S.hist.slice();const r=vuela(C,id,alto,ru);r.alto=alto;r.v=r.ok?valor(C,de(C,id),S.atacaTuEquipo&&!q0)+Math.min(r.esp,4)*.02:-1;if(!b||r.v>b.v||b.v<0&&r.por==='fuera'&&b.por==='lejos')b=r}return b};
// ===== TU DESMARQUE: dibujas el recorrido y tu compañero busca el mejor momento para dártela.
function desmarque(S0,pts,graba){
 const S=copia(S0);prepara(S);const ru=ruta(yo(S),pts,7.4*(S.vel||1)),M=yo(S),lim=Math.min((S.def.presion?2:2.5)+S.quimica*.3,Math.max(.9,ru.dur+.15));let mia=null,otra=null,nunca={fuera:0,corta:null,n:0};
 const A=copia(S);A.hist=[];while(A.t<lim){tic(A,ru);defensa(A);apoyos(A);anda(A);const h=de(A,A.own),pr=de(A,A.pres),aprieta=pr&&D(pr,h)<1.7&&A.t>1.1;
  if(Math.round(A.t/DT)%3===0&&A.t>.3){const r=mejorTipo(A,M.id,ru);nunca.n++;if(r.v>=0){if(!mia||r.v>mia.v)mia={...r,t:A.t}}else if(r.por==='fuera')nunca.fuera++;else if(r.p)nunca.corta=r.p;
   if(A.t>.6&&(A.apro||Math.round(A.t/DT)%9===0))for(const q of A.P){if(q.t||q.gk||q.yo||q===h||q.rol==='def')continue;const z=mejorTipo(A,q.id,ru);if(z.v>=0&&(!otra||z.v+(q.id===A.apro?.08:0)>otra.v))otra={...z,v:z.v+(q.id===A.apro?.08:0),t:A.t,id:q.id,apro:q.id===A.apro}}}
  if(aprieta)break}
 let el=null;const lz=S.iq?.lazos?.[S.own]||0;if(mia&&(!otra||mia.v>=otra.v-.16-lz*.2))el={...mia,id:M.id};else if(otra)el=otra;
 const h0=S.own;const fin=(k,x)=>({k,S,...x});
 const hasta=el?el.t:lim;while(S.t<hasta-1e-6){tic(S,ru);defensa(S);apoyos(S);anda(S);if(graba)graba(S,null,S.own)}
 if(!el){S.fase++;return fin('nada',{por:nunca.fuera>nunca.n*.5?'fuera':nunca.corta?'tapado':'lejos',p:nunca.corta})}
 const r=vuela(S,el.id,el.alto,ru,graba);S.fase++;if(!r.ok)return fin('pierde',{r});
 return fin(el.id===M.id?'recibes':'otro',{r,q:de(S,el.id),apro:!!el.apro,de:h0,arrastre:!!(S.vac&&el.apro),esp:r.esp});
}
// ===== CON BALÓN
function pase(S0,id,graba){const S=copia(S0);prepara(S);const r0=mejorTipo(S,id,null);const r=vuela(S,id,r0.alto,null,graba);S.fase++;return {k:r.ok?'pasas':r.por==='fuera'?'fuera':'pierde',S,r,q:de(S,id)}}
// Al hueco: tú eliges el punto y el compañero que mejor llega arranca a por él.
function hueco(S0,pt,graba){
 const S=copia(S0);prepara(S);const h=de(S,S.own),l=linea(S.P,h.x);let b=null,no=null;
 for(const q of S.P.filter(p=>!p.t&&!p.gk&&!p.yo).sort((a,c)=>D(a,pt)-D(c,pt)).slice(0,4))for(const alto of [false,true]){const C=copia(S);C.hist=[];const r=vuela(C,q.id,alto,null,null,pt);if(r.ok){const v=Math.min(r.esp,4)-(alto?.6:0)-r.t*.5;if(!b||v>b.v)b={v,id:q.id,alto}}else if(!no||no.por==='lejos'&&r.por!=='lejos')no={...r,id:q.id,alto}}
 const e=b||no,r=vuela(S,e.id,e.alto,null,graba,pt);S.fase++;void l;return {k:r.ok?'pasas':r.por==='fuera'?'fuera':'pierde',S,r,q:de(S,e.id),hueco:1}}
// Pared: la sueltas y sigues corriendo para que te la devuelvan.
function pared(S0,id,graba){const a=pase(S0,id,graba);if(a.k!=='pasas')return a;const m=yo(a.S),l=linea(a.S.P,a.q.x),x=Math.max(m.x+5,Math.min(m.x+10,l+4)),b=pide(a.S,{x,y:m.y+(a.q.y>m.y?-1:1)*2.5},graba);return b.k==='recibes'?{...b,pared:1}:b.k==='niega'?a:b}
// Tras perderla: tú y los dos más cercanos vais a por el que la robó antes de que levante la cabeza.
function muerde(S0,graba){
 const S=copia(S0);prepara(S);const m=yo(S),z=de(S,S.own),L=S.P.filter(p=>!p.t&&!p.gk&&!p.yo).sort((a,b)=>D(a,z)-D(b,z)).slice(0,2),lim=(S.ata.presion?1.75:1.4)+(S.iq?(S.iq.mios-S.iq.ellos)*.06:0);
 const cerca=()=>[m,...L].sort((a,b)=>D(a,z)-D(b,z))[0];S.marca=null;S.pres=null;
 while(S.t<lim){S.t+=DT;const c=cerca(),a=Math.atan2(z.y-c.y,z.x-c.x),d=D(c,z);S.hist.push({x:m.x,y:m.y});ve(z,z.x-3+Math.cos(a)*3,cl(z.y+Math.sin(a)*4,3,65),6.1*S.rv,11);for(const p of [m,...L])if(p!==m||S.t>.5)ve(p,z.x-.6,z.y,(p===m?7.1:6.9)*(p===m?S.vel||1:listo(S,0)),10);for(const p of S.P)if(p!==m&&p!==z&&!L.includes(p)){p.vx*=.9;p.vy*=.9}anda(S);if(graba)graba(S,null,z.id);
  if(S.t>.35&&d<1.05+(c===m?(S.hab.defensa-60)*.008:0)){S.own=c.id;S.fase=Math.min(S.fase,3);for(const p of S.P)if(p.t&&!p.gk&&D(p,c)<2.4){const k=Math.atan2(p.y-c.y,p.x-c.x);p.x=cl(c.x+Math.cos(k)*2.8,1,103);p.y=cl(c.y+Math.sin(k)*2.8,2,66);p.vx=p.vy=0}return {k:'muerdes',S,q:c,mio:c===m}}}
 return {k:'escapan',S}}
// Robaste y quieres jugarla: el campo se da la vuelta y ahora ataca tu equipo.
function gira(S0,riv,mio){
 const S=copia(S0);for(const p of S.P){p.t=1-p.t;p.x=105-p.x;p.vx=p.vy=0;p.roto=false}Object.assign(S,{def:riv||{linea:'media'},ata:mio||{},atacaTuEquipo:true,girado:true,tipo:'salida',fase:0,rv:1+(S.niv-3)*.03,salta:null});if(S.iq)S.iq={...S.iq,lee:null};
 const c0=de(S,S.own);if(!c0||c0.t)S.own=yo(S).id;const m=de(S,S.own);for(const p of S.P)if(p.t&&!p.gk&&D(p,m)<3.6){const k=Math.atan2(p.y-m.y,p.x-m.x);p.x=cl(m.x+Math.cos(k)*3.6,1,103);p.y=cl(m.y+Math.sin(k)*3.6,2,66)}return {k:'sales',S}}
function conduce(S0,pts,graba){
 const S=copia(S0);prepara(S);const m=yo(S),ru=ruta(m,pts,5.8*(S.vel||1)),df=S.P.filter(p=>p.t&&!p.gk).sort((a,b)=>D(a,m)-D(b,m)).slice(0,3),T=Math.min(ru.dur,3);let sup=0;const del=new Set(df.filter(p=>p.x>m.x).map(p=>p.id));
 while(S.t<T){tic(S,ru);defensa(S);const q=S.hist[Math.max(0,S.hist.length-5)];df.forEach((p,i)=>{const l=Math.hypot(105-q.x,34-q.y)||1,k=i?1.8:.5;if(D(p,m)<(i?7:15))ve(p,q.x+(105-q.x)/l*k,q.y+(34-q.y)/l*k,(i?5.9:6.4)*S.rv,8.5)});apoyos(S);anda(S);if(graba)graba(S,null,m.id);
  const c=S.P.filter(p=>p.t).find(p=>D(p,m)<(p.gk?1.5:1.05-(S.hab.fisico-75)*.012));if(c){S.own=c.id;S.fase++;return {k:'pierde',S,r:{por:'quita',p:c}}}}
 for(const id of del)if(de(S,id).x<m.x-.3)sup++;S.fase++;return {k:'sigues',S,sup,esp:esp(S,m)};
}
function aguanta(S0,graba){const S=copia(S0);prepara(S);const m=yo(S);while(S.t<.9){tic(S,null);defensa(S);apoyos(S);anda(S);if(graba)graba(S,null,m.id);const c=S.P.find(p=>p.t&&D(p,m)<1-(S.hab.fisico-75)*.008);if(c){S.own=c.id;S.fase++;return {k:'pierde',S,r:{por:'quita',p:c}}}}S.fase++;return {k:'sigues',S,esp:esp(S,m),espera:true}}
// Carreras de manual, para comparar o para empezar a dibujar.
function manual(S){const m=yo(S),h=de(S,S.own),l=linea(S.P,h.x),s=m.y>34?1:-1,b=h.y>m.y?1:-1,g=(x,y)=>({x:cl(x,2,103),y:cl(y,3,65)}),df=S.P.filter(p=>p.t&&p.rol==='def'&&!p.roto).map(p=>p.y).sort((a,c)=>a-c),hu=[];for(let i=1;i<df.length;i++)hu.push([(df[i]+df[i-1])/2,df[i]-df[i-1]]);const hy=(hu.sort((a,c)=>Math.abs(a[0]-m.y)-a[1]*1.4-Math.abs(c[0]-m.y)+c[1]*1.4)[0]||[34])[0];
 return [{n:'Romper al hueco',p:[g(Math.min(l-.4,m.x+2),(m.y+hy)/2),g(l+9,hy)]},{n:'Amagar y romper',p:[g(m.x-4,m.y+b*2.5),g(l-.6,(m.y+hy)/2),g(l+8,hy)]},{n:'Venir al apoyo',p:[g(h.x+(m.x-h.x)*.45,h.y+(m.y-h.y)*.55)]},{n:'Caer a la banda',p:[g(m.x+3,34+s*22),g(Math.min(l+4,m.x+9),34+s*25)]},{n:'Segundo palo',p:[g(Math.min(l-.4,m.x+3),m.y-b*5),g(Math.max(l+3,97),34-b*7)]},{n:'Arrastrar a tu marca',p:[g(m.x-8,m.y+b*7)]}]}
// ===== DEFENDER: tú eres del equipo t=1. El rival elige su mejor opción con lo que ve.
function opciones(S){ // qué haría ahora el que lleva el balón
 const h=de(S,S.own),l=[],t=tiro(S,h);if(t.gol&&t.m>(S.pos==='POR'?1.25:.2))l.push({a:'tiro',v:1.5,y:t.y});
 for(const q of S.P){if(q.t||q.gk||q===h||q.x<h.x-14)continue;const r=mejorTipo(S,q.id,null);if(r.v>=0)l.push({a:'pase',id:q.id,alto:r.alto,v:r.v+(q.x-h.x)*.004})}
 for(const [dx,dy] of [[8,0],[7,-5],[7,5],[2,-7],[2,7]]){const p={x:cl(h.x+dx,2,102),y:cl(h.y+dy,3,65)};let g=9;for(const q of S.P){if(!q.t)continue;const f=cl(((q.x-h.x)*(p.x-h.x)+(q.y-h.y)*(p.y-h.y))/(D(h,p)**2),0,1);g=Math.min(g,Math.hypot(q.x-h.x-(p.x-h.x)*f,q.y-h.y-(p.y-h.y)*f)-f*2.2)}if(g>.6)l.push({a:'conduce',p,v:valor(S,p)*.9+Math.min(g,3)*.02-.06})}
 return l.sort((a,b)=>b.v-a.v)}
function defiendes(S0,pts,graba){
 const S=copia(S0);prepara(S);const m=yo(S),ru=ruta(m,pts,(m.gk?5.6:7)*(S.vel||1)),h=de(S,S.own);let lim=.55,o;
 const roba=()=>{const d=D(m,h);if(d<(m.gk?2+(S.hab.reflejos-75)*.01:1.35+(S.hab.defensa-75)*.012)&&(m.x>h.x-.6||m.gk)){S.own=m.id;return true}return false};
 const compas=()=>{tic(S,ru);const y=S.def;defensa(S);apoyos(S);anda(S);if(graba)graba(S,null,S.own)};
 while(S.t<lim){compas();if(roba())return {k:'robas',S}}
 o=opciones(S)[0];S.fase++;
 if(!o){for(let i=0;i<10;i++){compas();if(roba())return {k:'robas',S}}return {k:'frenas',S}}
 if(o.a==='tiro')return {k:'tiran',S,h:h.id,t:tiro(S,h)};
 if(o.a==='pase'){const r=vuela(S,o.id,o.alto,ru,graba);if(!r.ok)return {k:r.por==='fuera'?'offside':r.p?.yo?'cortas':'cortan',S,r};return {k:'pasan',S,r,q:de(S,o.id)}}
 const c={x:h.x,y:h.y},L=D(c,o.p),T=L/(5.6*S.rv);let t=0;while(t<T){t+=DT;tic(S,ru);const df=S.P.filter(p=>p.t&&!p.gk&&!p.yo).sort((a,b)=>D(a,h)-D(b,h))[0];defensa(S);if(df&&D(df,h)<8)ve(df,h.x+1.5,h.y+(34-h.y)*.05,5.6);apoyos(S);anda(S);const f=Math.min(1,t/T);h.x=c.x+(o.p.x-c.x)*f;h.y=c.y+(o.p.y-c.y)*f;if(graba)graba(S,null,h.id);if(roba())return {k:'robas',S};const z=S.P.find(p=>p.t&&!p.yo&&D(p,h)<(p.gk?1.3:.9));if(z){S.own=z.id;return {k:'cortan',S,r:{p:z}}}}
 return {k:'avanza',S,h:h.id};
}
const remataOtro=(S,q)=>{const t=tiro(S,q);return {...t,gol:t.gol&&t.m>.7,intenta:t.gol||t.d<17&&t.m>-.6}};
// ===== REMATE DIBUJADO: eliges a dónde va, con qué golpe y con cuánta rosca. o={y,z,c,g}
const GOLPES={colocado:{v:22,r:1,h:.35},fuerte:{v:29,r:1.5,h:.12},picada:{v:13.5,r:1.15,h:2.4}};
const sello=t=>{let h=2166136261;for(const c of t){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ()=>{h=Math.imul(h^h>>>15,2246822519);h=Math.imul(h^h>>>13,3266489917);h^=h>>>16;return (h>>>0)/4294967296}};
// Cuánto se te puede ir: distancia, rival encima, golpe y tu tiro.
function radio(S,p,g='colocado',c=0){const d=Math.hypot(105-p.x,34-p.y);return cl((.2+d*.02+.42*cl((2.2-esp(S,p))/1.6,0,1)-(S.hab.tiro-75)*.007+Math.abs(c)*.06)*GOLPES[g].r,.12,1.7)}
function curso(p,o,L){const ux=(105-p.x)/L,uy=(o.y-p.y)/L,h=GOLPES[o.g].h+(o.g==='colocado'?L*.012:0);return s=>{const k=4*s*(1-s),c=(o.c||0)*k;return {x:p.x+(105-p.x)*s-uy*c,y:p.y+(o.y-p.y)*s+ux*c,z:Math.max(.11,o.z*s+h*k)}}}
function remate(S,p,o){
 const g=S.P.find(q=>q.t&&q.gk),r=radio(S,p,o.g,o.c),R=sello([o.y,o.z,o.c||0,p.x,p.y].map(n=>n.toFixed(2)).join('|')+o.g),a=R()*6.283,q=r*Math.sqrt(R())*.9;
 const f={g:o.g,c:o.c||0,y:o.y+Math.cos(a)*q,z:Math.max(.11,o.z+Math.sin(a)*q*.75)},L=Math.hypot(105-p.x,f.y-p.y),en=curso(p,f,L),T=L/GOLPES[o.g].v,N=48;
 const cerca=q=>{let b={d:99};for(let i=1;i<N;i++){const s=i/N,w=en(s),d=Math.hypot(w.x-q.x,w.y-q.y);if(d<b.d)b={d,s,w}}return b};
 let tapa=null,ciego=0;for(const q of S.P){if(!q.t||q.gk)continue;const b=cerca(q);if(b.s>.96)continue;const alto=q.barrera?(S.salta?2.4:1.9):1.95,hw=q.barrera?.36:.4+Math.min(b.s*L,9)*.045;if(b.d<hw+.5)ciego=.1;if(b.d<hw&&b.w.z<alto&&!(q.barrera&&S.salta&&b.w.z<.34)&&(!tapa||b.s<tapa.s))tapa={s:b.s,p:q,w:b.w}}
 const gk={x:g.x,y:g.y+(S.vence||0)*.95},b=cerca(gk),t=T*b.s,al=Math.min(3.35,1.08+(S.iq?(S.pos==='DEL'?.4:.16)+Math.max(0,S.niv-3)*.06:0)+(S.niv-3)*.07+(S.calma||0)*.4+Math.max(0,t-(S.vence!=null?.02:.17)-Math.abs(f.c)*.05-ciego)*(S.vence!=null?2.9:4.3)),nec=b.w.z>2.6?99:Math.hypot(b.d,Math.max(0,b.w.z-1.1)*.85);
 const x={f,L,T,r,gk:{s:b.s,y:b.w.y,z:b.w.z,llega:nec<al}};
 if(tapa)return {...x,motivo:'tapan',s:tapa.s,tapa:tapa.p};if(nec<al&&Math.abs(f.y-34)<4&&f.z<2.75)return {...x,motivo:'portero',s:b.s};
 const ly=Math.abs(f.y-34);if(ly<3.8&&ly>3.56&&f.z<2.5||ly<3.66&&f.z>2.37&&f.z<2.55)return {...x,motivo:'palo',s:1};
 if(ly>3.66||f.z>2.44)return {...x,motivo:'fuera',s:1};return {...x,gol:true,motivo:'',s:1}}
// El mejor remate posible desde ahí: para comparar y para las pruebas.
function mejorRemate(S,p){let b=null;for(const g of ['colocado','fuerte','picada'])for(const c of g==='picada'?[0]:[-1.2,0,1.2])for(const y of [30.9,31.6,32.6,34,35.4,36.4,37.1])for(const z of g==='picada'?[1.2]:[.3,1.2,1.95]){const r=radio(S,p,g,c),o={y,z,c,g},x=remate(S,p,o);if(!x.gol)continue;const m=Math.min(3.66-Math.abs(y-34),2.44-z+.3)-r;if(!b||m>b.m)b={m,o}}return b?.o||null}
// Balón parado para rematar tú: penal o falta directa.
function parado(o){
 const R=sello('p'+o.semilla),lado=R()<.5?-1:1,niv=cl(o.nivel??3,1,5.5),hab={ritmo:75,tiro:75,pase:75,defensa:75,reflejos:75,fisico:75,...o.hab},P=[],falta=o.tipo==='directa',x=falta?79+R()*7:94,y=falta?34+lado*(2+R()*11):34;
 P.push({id:'u8',t:0,x,y,yo:true,vx:0,vy:0});const L=Math.hypot(105-x,34-y);let salta=null,vence=null;
 if(falta){const py=34+lado*2.1,dx=(105-x),dy=py-y,l=Math.hypot(dx,dy),bx=x+dx/l*9.15,by=y+dy/l*9.15,n=L<24?5:4;for(let i=0;i<n;i++){const e=(i-(n-1)/2)*.62;P.push({id:'r'+i,t:1,x:bx-dy/l*e,y:by+dx/l*e,barrera:true,vx:0,vy:0})}salta=R()<.6}
 else vence=[-1,1,0][Math.floor(R()*3)];
 P.push({id:'rg',t:1,gk:true,x:falta?103.6:104.7,y:falta?34-lado*(1.1+R()*.5):34,vx:0,vy:0});
 return {parado:o.tipo,P,own:'u8',hab,niv,talla:o.talla||179,atacaTuEquipo:true,salta,vence:falta?null:vence,def:{},ata:{},tipo:'organizado',fase:0,calma:0}}
// ===== PARADA: lees el tiro y te lanzas. o={y,z,m:'una'|'dos'}
function amenaza(o){ // tiro que te viene. Lo que ves es una zona, más pequeña cuanto mejores son tus reflejos.
 const R=sello('a'+o.semilla),y=cl(o.y??34+(R()<.5?-1:1)*(1+R()*2.3),30.7,37.3),z=.25+R()*1.75,ru=cl(1.5-(o.hab.reflejos-75)*.012+(o.nivel-3)*.08,.7,1.9),a=R()*6.283,q=ru*Math.sqrt(R())*.85;
 return {y,z,ru,zy:cl(y+Math.cos(a)*q,30.6,37.4),zz:cl(z+Math.sin(a)*q*.6,.3,2.1),T:o.T,gy:cl(o.gy,31,37)}}
function parada(A,o,hab,talla=189){
 const llega=1.05+A.T*4.6+(hab.reflejos-75)*.015+(talla-189)*.01,y=A.gy+cl(o.y-A.gy,-llega,llega),al=(o.m==='dos'?.56:.88)+(hab.reflejos-75)*.008+(talla-189)*.008,d=Math.hypot(y-A.y,(o.z-A.z)*.85);
 return {para:d<al,y,z:o.z,d,al,corto:Math.abs(o.y-A.gy)>llega+.05}}
// ===== PEDIRLA: dices dónde la quieres y tu compañero te la da en el mejor momento, si hay línea.
const CERCA={pie:1.4,apoyo:7};
function destino(S,como){
 const m=yo(S),h=de(S,S.own),l=Math.hypot(h.x-m.x,h.y-m.y)||1,g=(x,y)=>({x:cl(x,2,103),y:cl(y,3,65)}),b=h.y>m.y?1:-1;if(typeof como==='object')return g(como.x,como.y);
 if(CERCA[como]){const k=Math.min(CERCA[como],l*.55);return g(m.x+(h.x-m.x)/l*k,m.y+(h.y-m.y)/l*k)}
 if(como==='palo')return g(Math.max(linea(S.P,h.x)+2.5,96),34-b*6.5);if(como==='banda')return g(m.x+5,34-b*25);
 return g(m.x+11,m.y+(34-m.y)*.18)}
function pide(S0,como,graba){
 const S=copia(S0);prepara(S);const m=yo(S),pt=destino(S,como),lejos=Math.hypot(pt.x-m.x,pt.y-m.y),ru=ruta(m,[pt],(lejos<3?4.5:7.4)*(S.vel||1)),tope=lejos<3?.5:Math.min(1.4,Math.max(.6,ru.dur*.7));
 let el=null,no=null;const A=copia(S);A.hist=[];while(A.t<tope){tic(A,ru);defensa(A);apoyos(A);anda(A);if(A.t>.15&&Math.round(A.t/DT)%3===0){const r=mejorTipo(A,m.id,ru);if(r.v>=0){if(!el||r.v>el.v+.01)el={v:r.v,alto:r.alto,t:A.t}}else no=r}}
 // Si os lleváis mal y ve a otro mejor, no te mira.
 const lz=S.iq?.lazos?.[S.own]||0;if(el&&lz<-.35){let z=null;const h=de(S,S.own);for(const q of S.P){if(q.t||q.gk||q.yo||q===h||q.rol==='def')continue;const w=mejorTipo(S,q.id,null);if(w.v>=0&&(!z||w.v>z.v))z=w}if(z&&z.v>el.v+.25+lz*.35){S.fase++;return {k:'niega',S,por:'ignora'}}}
 const fin=el?el.t:.3;while(S.t<fin-1e-6){tic(S,ru);defensa(S);apoyos(S);anda(S);if(graba)graba(S,null,S.own)}
 if(!el){S.fase++;return {k:'niega',S,por:no?.por,p:no?.p}}
 const r=vuela(S,m.id,el.alto,ru,graba);S.fase++;return r.ok?{k:'recibes',S,r,q:yo(S),esp:r.esp}:{k:'pierde',S,r}}
return {hueco,pared,muerde,gira,remate,mejorRemate,radio,curso,parado,amenaza,parada,pide,destino,GOLPES,remataOtro,crea,TIPOS,LINEA,desmarque,pase,conduce,aguanta,tiro,manual,defiendes,opciones,linea,copia,de,yo,esp,valor,D,cl,mejorTipo,prepara};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=root.CAMPO;
})(typeof window==='undefined'?globalThis:window);
