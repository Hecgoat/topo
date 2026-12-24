/* TOPO Tactical Engine – original 105 x 68 pitch, turn-based football model. */
(function(root){
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y), point=(x,y)=>({x,y}), copy=p=>({x:p.x,y:p.y});
const hash=s=>[...String(s)].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261);
const rand=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const STYLES=[
 {name:'Juego de posición',formation:'4-3-3',width:1.04,line:5,press:.65,direct:.37,compact:.76,order:'Ocupa una calle distinta al compañero, crea triángulos y ofrece apoyo entre líneas.'},
 {name:'Presión alta',formation:'4-2-3-1',width:.91,line:8,press:.93,direct:.66,compact:.84,order:'Presiona al receptor cercano y tapa la salida interior. Si recuperas, ataca rápido.'},
 {name:'Bloque medio y contra',formation:'4-4-2',width:.88,line:-4,press:.47,direct:.91,compact:.98,order:'Conserva las distancias. Cuando recuperes, rompe al espacio por delante de la defensa.'},
 {name:'Ataque por bandas',formation:'4-3-3',width:1.22,line:3,press:.6,direct:.67,compact:.65,order:'Da amplitud, desdobla y ataca el lado débil. No dupliques la posición del extremo.'},
 {name:'Bloque bajo',formation:'5-3-2',width:.83,line:-9,press:.35,direct:.78,compact:1.1,order:'Protege el eje central; no abandones tu zona sin cobertura. Sal al espacio al recuperar.'}
];
const SHAPES={
 '4-3-3':[[5,34,'POR'],[23,9,'DEF'],[20,25,'DEF'],[20,43,'DEF'],[23,59,'DEF'],[42,34,'MED'],[49,16,'MED'],[49,52,'MED'],[70,8,'DEL'],[75,34,'DEL'],[70,60,'DEL']],
 '4-2-3-1':[[5,34,'POR'],[23,9,'DEF'],[20,25,'DEF'],[20,43,'DEF'],[23,59,'DEF'],[40,22,'MED'],[40,46,'MED'],[60,9,'MED'],[60,34,'MED'],[60,59,'MED'],[74,34,'DEL']],
 '4-4-2':[[5,34,'POR'],[23,9,'DEF'],[20,25,'DEF'],[20,43,'DEF'],[23,59,'DEF'],[46,8,'MED'],[43,25,'MED'],[43,43,'MED'],[46,60,'MED'],[72,23,'DEL'],[72,45,'DEL']],
 '5-3-2':[[5,34,'POR'],[27,6,'DEF'],[21,18,'DEF'],[20,34,'DEF'],[21,50,'DEF'],[27,62,'DEF'],[43,17,'MED'],[41,34,'MED'],[43,51,'MED'],[70,23,'DEL'],[70,45,'DEL']],
 '4-1-4-1':[[5,34,'POR'],[23,9,'DEF'],[20,25,'DEF'],[20,43,'DEF'],[23,59,'DEF'],[36,34,'MED'],[52,8,'MED'],[49,26,'MED'],[49,42,'MED'],[52,60,'MED'],[73,34,'DEL']],
 '3-4-3':[[5,34,'POR'],[21,17,'DEF'],[19,34,'DEF'],[21,51,'DEF'],[45,6,'MED'],[42,26,'MED'],[42,42,'MED'],[45,62,'MED'],[70,13,'DEL'],[74,34,'DEL'],[70,55,'DEL']],
 '3-5-2':[[5,34,'POR'],[21,17,'DEF'],[19,34,'DEF'],[21,51,'DEF'],[47,5,'MED'],[43,22,'MED'],[38,34,'MED'],[43,46,'MED'],[47,63,'MED'],[72,25,'DEL'],[72,43,'DEL']],
 '5-4-1':[[5,34,'POR'],[25,6,'DEF'],[20,19,'DEF'],[19,34,'DEF'],[20,49,'DEF'],[25,62,'DEF'],[42,9,'MED'],[40,26,'MED'],[40,42,'MED'],[42,59,'MED'],[68,34,'DEL']]
};
// Los equipos sin perfil documentado varían dentro de su estilo: no hay dos rivales iguales.
const FORMATIONS=[['4-3-3','4-1-4-1','3-4-3'],['4-2-3-1','4-3-3','3-4-3'],['4-4-2','4-1-4-1','4-2-3-1'],['4-3-3','3-5-2','4-4-2'],['5-3-2','5-4-1','4-4-2']];
// Documented tactical snapshots; future appointments are simulated, not live data.
const PROFILES=[
 {clubs:['psg','paris saint germain','paris saint germain fc'],coach:'Luis Enrique',id:0,name:'Rotaciones y presión',formation:'4-3-3',width:1.04,line:7,press:.85,direct:.57,compact:.78,rotation:.95,mark:.48,cover:.7,source:'https://www.uefa.com/uefachampionsleague/news/0299-1da9a3d4171f-925c0ba282a4-1000--champions-league-performance-insights-paris-elite-movement/',order:'Intercambia posiciones, libera espacios y reacciona a la pérdida.'},
 {clubs:['bayern munich','bayern munchen','fc bayern munchen','bayern'],coach:'Vincent Kompany',id:1,name:'Dominio y contrapresión',formation:'4-2-3-1',width:1.13,line:9,press:.98,direct:.63,compact:.82,rotation:.68,mark:.82,cover:.87,source:'https://www.uefa.com/uefachampionsleague/news/02a4-205b4169a19f-11b0c9d67f18-1000--champions-league-performance-insights-how-bayern-combine-cre/',order:'Fija rivales, domina territorio y presiona tras pérdida; conserva cobertura.'},
 {clubs:['arsenal','arsenal fc'],coach:'Mikel Arteta',id:0,name:'Superioridades y equilibrio',formation:'4-3-3',width:1.12,line:6,press:.78,direct:.48,compact:.92,rotation:.55,mark:.65,cover:.98,source:'https://www.premierleague.com/en/news/4662597/arsenal2026',order:'Escalona apoyos, crea superioridades y protege la transición.'},
 {clubs:['barcelona','fc barcelona'],coach:'Hansi Flick',id:1,name:'Bloque alto y verticalidad',formation:'4-2-3-1',width:1.02,line:13,press:.93,direct:.91,compact:.94,rotation:.48,mark:.66,cover:.82,source:'https://www.uefa.com/uefachampionsleague/news/0299-1db7aad3c91c-255987cfa940-1000--champions-league-performance-insights-how-inter-breached-b/',order:'Ataca la profundidad y coordina la línea defensiva con la presión.'},
 {clubs:['atletico de madrid','atletico madrid','club atletico de madrid','atletico'],coach:'Diego Simeone',id:2,name:'Compacidad y transición',formation:'4-4-2',width:.86,line:-4,press:.54,direct:.86,compact:1.13,rotation:.29,mark:.69,cover:1,source:'https://es.coachesvoice.com/analisis-las-variables-tacticas-de-simeone-atletico/',order:'Cierra el carril central y acelera cuando se recupera el balón.'},
 {clubs:['manchester city','manchester city fc'],coach:'Pep Guardiola',id:0,name:'Juego posicional',formation:'4-3-3',width:1.19,line:8,press:.79,direct:.38,compact:.82,rotation:.83,mark:.52,cover:.94,source:'https://www.uefa.com/news-media/news/0284-18b1cabb3070-0e9f14781d59-1000--uefa-super-cup-talking-tactics/',order:'Crea superioridades, ocupa carriles diferentes y mantén opciones de pase.'}
];
const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
// Ajustes que pides en el descanso. fit(rival) > 0: le hace daño; < 0: le viene bien.
const ADJUST={
 banda:{n:'Abrir el campo',d:'Más amplitud para estirar a un rival cerrado.',f:b=>{b.width+=.12;b.compact-=.08},fit:r=>r.compact>=.95?1:r.width>1.1?-1:0,yes:'El rival está muy junto por dentro: por fuera hay sitio.',no:'El rival también abre el campo: el partido se vuelve un ida y vuelta por las bandas.'},
 espalda:{n:'Buscar la espalda',d:'Pases más directos detrás de su defensa.',f:b=>{b.direct=clamp(b.direct+.2,0,1);b.line+=2},fit:r=>r.line>=6?1:r.line<0?-1:0,yes:'Su defensa juega adelantada: la espalda está libre.',no:'Defienden muy atrás: casi no hay espalda que atacar.'},
 control:{n:'Dormir el partido',d:'Pases cortos, menos pérdidas y menos prisa.',f:b=>{b.direct=clamp(b.direct-.22,0,1);b.compact+=.06},fit:r=>r.press>=.8?1:r.press<.5?-1:0,yes:'Aprietan mucho: si no la pierdes, se cansan.',no:'No aprietan: tener el balón lejos del área no les molesta.'},
 presion:{n:'Apretar arriba',d:'Presión en su salida para robar cerca del área.',f:b=>{b.press=clamp(b.press+.2,0,1);b.line+=4},fit:r=>r.direct<.6?1:r.direct>.8?-1:0,yes:'Salen jugando en corto: se les puede robar arriba.',no:'Juegan en largo: saltan tu presión con un pase.'}
};
function adjustFit(id,rival){return ADJUST[id]?ADJUST[id].fit(rival):0}
function philosophy(club,year,minute=0,diff=0,adjust=null){
 const real=PROFILES.find(p=>p.clubs.includes(norm(club))),id=real?real.id:hash(club+'|'+Math.floor((year||2026)/3))%STYLES.length,base=real||STYLES[id];
 let b={rotation:.4,mark:.6,cover:.7,...base,id,coach:real?real.coach:['Gabriel Torres','Mateo Silva','Nicolás Rojas','Daniel Costa','Adrián Vega','Lucas Moretti','Martín Arias','Andrés Rocha'][hash(club+'|coach')%8],documented:!!real,context:'Plan inicial'};
 if(!real){const h=k=>(hash(norm(club)+'|'+k)%1000)/1000;
  b.formation=FORMATIONS[id][Math.floor(h('dibujo')*FORMATIONS[id].length)];b.width+=(h('ancho')-.5)*.14;b.line+=Math.round((h('altura')-.5)*5);b.press=clamp(b.press+(h('presion')-.5)*.14,.2,.98);b.direct=clamp(b.direct+(h('directo')-.5)*.16,.2,.95);b.rotation=.2+h('rotacion')*.7;b.mark=.3+h('marca')*.65;b.cover=.6+h('cobertura')*.4;}
 if(minute>=65&&diff<0){b.line+=7;b.press=clamp(b.press+.18,0,1);b.direct=clamp(b.direct+.19,0,1);b.width+=.05;b.context='Necesita remontar: bloque más alto y más verticalidad.';if(minute>=75){b.formation='3-4-3';b.context='Necesita remontar: cambia a 3-4-3 y deja espacio atrás.'}}
 else if(minute>=72&&diff>0){b.line-=6;b.press*=.78;b.compact+=.17;b.direct*=.75;b.context='Protege la ventaja: menos riesgo, distancias cortas.';if(minute>=82){b.formation='5-4-1';b.context='Protege la ventaja: mete un central más y se cierra en 5-4-1.'}}
 else if(minute>=76&&diff===0){b.context='Empate avanzado: '+(b.direct>.65?'busca una transición':'construye sin precipitarse')+'.'}
 if(ADJUST[adjust]){ADJUST[adjust].f(b);b.adjust=ADJUST[adjust].n}
 return b;
}
// Qué hace bien un equipo y por dónde se le hace daño, leído de sus propios números.
function scouting(b){
 const strong=b.press>=.85?'Aprieta muy arriba tras perderla.':b.compact>=1.02?'Junta líneas y cierra el centro.':b.width>=1.12?'Abre el campo y ataca por fuera.':b.direct>=.8?'Sale disparado en cuanto recupera.':b.rotation>=.65?'Sus atacantes cambian de sitio todo el tiempo.':'Toca con paciencia hasta encontrar el hueco.';
 const weak=b.line>=8?'Deja muchos metros a la espalda.':b.mark>=.78?'Persigue al hombre: si lo arrastras, abre un hueco.':b.compact>=1.02?'Descuida el lado contrario al balón.':b.press>=.85?'Si superas la primera presión, sobra campo.':b.mark<=.42?'Marca en zona y duda entre líneas.':b.cover<.75?'Sus laterales dejan huecos al subir.':'Le cuestan los cambios de ritmo.';
 return {strong,weak};
}
const ROLE={
 'falso9':['Falso nueve','Baja entre líneas y libera la espalda para los extremos.'],
 'punta':['Punta de fijación','Fija centrales, ofrece apoyo y rompe a tiempo.'],
 'ruptura':['Delantero de ruptura','Ataca la espalda con carreras coordinadas al pase.'],
 'extremo':['Extremo abierto','Mantén amplitud y ataca el lado débil.'],
 'invertido':['Extremo interior','Entra al carril interior sin duplicar al compañero.'],
 'interior':['Interior creativo','Recibe entre líneas y conecta con un tercer hombre.'],
 'pivote':['Pivote organizador','Da continuidad y protege el eje tras pérdida.'],
 'box':['Interior mixto','Desdobla, llega desde segunda línea y vuelve a cubrir.'],
 'central':['Central anticipador','Mantén la línea y sal solo con cobertura.'],
 'lateral':['Lateral invertido','Ofrece apoyo interior sin dejar descubierta la banda.'],
 'carrilero':['Lateral de recorrido','Desdobla por fuera y recupera tu espalda.'],
 'libero':['Portero líbero','Ajusta altura para cortar pases a la espalda.'],
 'gk':['Portero posicional','Cierra ángulos y conserva posición.']
};
function roleFor(c,pos,style=0,rival=null){
 if(rival&&pos==='MED'&&rival.press>.87&&style===0&&c.rotation>.45)return 'interior';
 if(rival&&pos==='DEF'&&rival.width>1.10&&style===1)return 'carrilero';
 if(rival&&pos==='DEL'&&rival.line>=8&&c.direct>.56&&style!==1)return 'ruptura';
 if(rival&&pos==='DEL'&&rival.compact>=1.02&&c.rotation>.6&&style!==1)return 'falso9';
 if(pos==='POR')return c.line>5?'libero':'gk';
 if(pos==='DEF')return style===1?(c.rotation>.65?'lateral':'carrilero'):'central';
 if(pos==='MED')return c.coach==='Luis Enrique'?'interior':c.coach==='Vincent Kompany'?(style===1?'box':'pivote'):style===1?'box':style===2?'interior':'pivote';
 if(c.coach==='Luis Enrique'&&style!==1)return 'falso9';
 if(c.coach==='Hansi Flick'||c.direct>.79)return 'ruptura';
 return style===1?'extremo':c.coach==='Pep Guardiola'?'falso9':'punta';
}
const nearest=(list,p)=>list.reduce((a,b)=>!a||dist(b,p)<dist(a,p)?b:a,null);
const sep=(list,p)=>{const n=nearest(list,p);return n?dist(n,p):99};
function segDist(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy;const t=l?clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/l,0,1):0;return {t,d:Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)}}
function offside(p,ball,foes){const line=foes.map(q=>q.x).sort((a,b)=>b-a)[1]??105;return p.x>52.5&&p.x>line+.12&&p.x>ball.x+.12;}
function lane(a,b,foes,speed=17){const len=Math.max(1,dist(a,b));let threat=0,who=null;
 for(const f of foes){const q=segDist(f,a,b);if(q.t<.09||q.t>.98)continue;const arrival=len*q.t/speed,reach=1.1+arrival*3.2;const v=clamp((reach-q.d)/reach,0,1);if(v>threat){threat=v;who=f}}
 return {risk:threat,who};}
function shotQuality(p,foes,stats,fitness){const g=point(105,34),d=dist(p,g),angle= Math.abs(Math.atan2(37.66-p.y,105-p.x)-Math.atan2(30.34-p.y,105-p.x)),block=lane(p,g,foes.filter(x=>x.role!=='POR'),24).risk,space=sep(foes,p);
 const raw=.055+angle*.48+(26-d)*.011+(stats.tiro-60)*.004+(fitness-70)*.0015+clamp(space/22,0,.2)-block*.35;
 // From outside the area, allow the goalkeeper more time to react.
 return clamp(raw/(1+Math.pow(Math.max(0,d-15)/10,2)),.008,.82);}
function moveToward(p,target,n){const d=dist(p,target);if(d<.001)return copy(p);const k=Math.min(1,n/d);return {x:clamp(p.x+(target.x-p.x)*k,1,104),y:clamp(p.y+(target.y-p.y)*k,1,67)}}
function preparedStats(o){const stats={...o.stats},p=o.prep;if(p&&p.stat in stats)stats[p.stat]=clamp(stats[p.stat]+(p.boost||0),20,99);return stats}
function scoutMatch(s){return !!s.prep?.scout&&({presion:['presion-alta','salida','salida-hombre'],bloque:['bloque-bajo','lado-debil'],altura:['linea-alta','balon-largo'],banda:['ataque-banda','centro-lateral','dos-contra-uno'],contra:['contra','contra-rival'],centro:['entre-lineas','ataque-centro','rotacion-rival','segunda-jugada']}[s.prep.scout]||[]).includes(s.scenario)}
function chemistry(s){return clamp(((s.prep?.chemistry??50)-50)/50, -1,1)}
const pickW=(rng,w)=>{const e=Object.entries(w).filter(x=>x[1]>0);let r=rng()*e.reduce((a,x)=>a+x[1],0);for(const [k,v] of e){r-=v;if(r<=0)return k}return e[e.length-1][0]};
// Reparte una línea de jugadores a lo ancho sin salirse del campo.
function spread(list,x,w,cy=34,rng=()=>.5){
 const l=list.slice().sort((a,b)=>a.y-b.y),n=l.length;
 l.forEach((p,i)=>{p.x=clamp(x+(i%2?1.2:-1.2)+(rng()-.5)*2.4,2,103);p.y=clamp(n===1?cy+(rng()-.5)*4:cy-w/2+w*i/(n-1)+(rng()-.5)*3,3,65)});
}
// ===== Situaciones =====
const SITUATIONS={
 'salida':['Salida desde atrás','El rival espera tu distribución. Lee la posición de la primera línea de presión.'],
 'salida-hombre':['Te emparejan al hombre','Cada compañero cercano tiene marca. Busca al que se mueve o salta la presión en largo.'],
 'presion-alta':['Salida bajo presión','El rival aprieta al poseedor y deja espacios detrás de su primera línea.'],
 'bloque-bajo':['Bloque bajo rival','La defensa protege el centro. Abre carriles, cambia de altura o busca un tercer hombre.'],
 'linea-alta':['Defensa rival adelantada','La espalda está disponible; sincroniza el movimiento con el momento del pase.'],
 'contra':['Transición ofensiva','El rival aún se reorganiza. Ataca el espacio libre sin precipitar la entrega.'],
 'entre-lineas':['Ataque organizado','Busca un intervalo entre la línea media y la defensa.'],
 'lado-debil':['Todos en un costado','El rival se ha volcado hacia el balón. Al otro lado hay campo libre.'],
 'superioridad-banda':['Dos contra uno en banda','Su lateral está solo. Decide si pasas por fuera, por dentro o lo fijas.'],
 'area':['Balón al área','Tu compañero va a ponerla. Elige qué zona atacas antes que tu marcador.'],
 'segunda-jugada':['Balón dividido','Rechace en la frontal y nadie está en su sitio. Manda el primero que lee.'],
 'ataque-banda':['Ataque rival por banda','El rival busca el centro o pase atrás. Protege el área o cierra la línea exterior.'],
 'contra-rival':['Contraataque rival','El rival tiene opciones en profundidad. Retrasa la jugada y evita quedar superado.'],
 'rotacion-rival':['Rotaciones del rival','Los atacantes intercambian alturas. Vigila al receptor sin romper tu bloque.'],
 'ataque-centro':['Ataque rival por dentro','Protege carril central y controla al receptor entre líneas.'],
 'dos-contra-uno':['Te atacan dos','El que lleva el balón tiene un compañero doblando. No puedes tapar a los dos: elige.'],
 'salida-rival':['El rival sale jugando','Están construyendo cerca de su área. Un robo aquí es media ocasión.'],
 'centro-lateral':['Centro a tu área','El área está llena y el balón viene de fuera. Mira al hombre y al balón.'],
 'balon-largo':['Balón largo a la espalda','Te la lanzan por encima. Mide si anticipas o corres hacia atrás.'],
 'mano-a-mano':['Mano a mano','El delantero viene solo hacia ti. Tu altura decide cuánta portería ve.'],
 'disparo-lejano':['Se perfila desde lejos','Hay gente delante y poco ángulo de visión. Colócate antes de que arme la pierna.']
};
function situation(s){return s.set?[s.set.name,s.set.text]:SITUATIONS[s.scenario]||SITUATIONS['entre-lineas']}
// Peso de cada situación: manda el rival, pero también la jugada, el minuto y lo que ya salió hoy.
function scenarioWeights(def,o,own,opp){
 const t=String(o.title||'')+' '+(o.tag||''),late=o.minute>=70,w=def?{
  'ataque-centro':1,'ataque-banda':opp.width>1.1?2.4:1,'contra-rival':(opp.direct>.75?2.2:.9)+(late&&o.diff<0?1:0),'rotacion-rival':opp.rotation>.65?2.2:.6,
  ...(o.pos==='POR'?{'mano-a-mano':1.2+(own.line>=8?.8:0),'disparo-lejano':1,'centro-lateral':1.2}:
  {'dos-contra-uno':1.1,'balon-largo':own.line>=6?1.6:.8,'centro-lateral':o.pos==='DEF'?1.3:.3,'salida-rival':o.pos==='DEL'?3:o.pos==='MED'?1.5:.3})}:{
  'entre-lineas':1.1,'presion-alta':opp.press>.82?2.6:.6,'bloque-bajo':opp.compact>=1.02?2.6:late&&o.diff<0?1.6:.7,'linea-alta':opp.line>=8?2.4:opp.line<0?.2:.8,
  'contra':(own.direct>.66?1.5:.8)+(late&&o.diff>0?1:0),'lado-debil':opp.compact>.9?1.4:.9,'superioridad-banda':own.width>1.1?1.6:1,'segunda-jugada':o.pos==='DEF'?.4:.9,'area':o.pos==='DEL'?1.7:o.pos==='MED'?.8:.25};
 const up=(re,...ks)=>{if(re.test(t))ks.forEach(k=>{if(w[k])w[k]*=3})};
 up(/contra/i,'contra','contra-rival');up(/banda|costado|derecha|centro lateral|ángulo/i,'superioridad-banda','ataque-banda','centro-lateral');up(/área|volea|chilena|rechace|muerte|cabeza/i,'area','centro-lateral');
 up(/rechace|frontal|segunda línea|lejan|borde|piernas/i,'segunda-jugada','disparo-lejano');up(/salida|presión/i,'presion-alta','salida-rival');up(/líneas|filtrado|pared/i,'entre-lineas','linea-alta');up(/orientación|largo al extremo/i,'lado-debil');up(/dos contra/i,'dos-contra-uno');up(/mano a mano|adelantado|último hombre/i,'linea-alta','contra','mano-a-mano','balon-largo');
 const seen=(o.memory&&o.memory.scen)||[];seen.forEach((k,i)=>{if(w[k])w[k]*=i===seen.length-1?.03:.3});
 return w;
}
// ===== Lecturas: el rival da una pista de lo que va a hacer. Casi siempre es verdad. =====
const INTENT={
 regate:['Te encara','baja el cuerpo y te busca el uno contra uno',{delay:.17,cover:.08,press:-.06,tackle:-.10,intercept:-.12,block:-.04,mark:-.10}],
 pie:['Busca el pase al pie','levanta la cabeza y mira al compañero cercano',{intercept:.17,mark:.12,press:.07,delay:-.10,block:-.10,cover:-.05,tackle:.03}],
 espacio:['Quiere el pase a la espalda','un compañero arranca y él abre el pie',{cover:.18,mark:.14,press:.03,intercept:.02,delay:-.08,block:-.10,tackle:-.05}],
 centro:['Prepara el centro','se perfila hacia fuera y mira al área',{block:.17,mark:.10,cover:.02,press:.03,delay:-.12,intercept:-.02,tackle:0}],
 tiro:['Va a tirar','se acomoda el balón a la pierna buena',{block:.20,press:.09,tackle:.05,delay:-.14,cover:-.03,intercept:-.10,mark:-.14}]
};
const SHOTS={
 colocado:['Lo quiere colocar','abre el cuerpo buscando el palo largo',{parry:.11,hold:.06,catch:.01,close:-.06,sweep:-.12}],
 potente:['Va a reventarla','toma carrera y arma la pierna',{parry:.12,close:.02,hold:.02,catch:-.14,sweep:-.10}],
 regate:['Quiere driblarte','lleva el balón muy pegado y te mira los pies',{close:.13,sweep:.07,hold:-.06,catch:-.02,parry:-.10}],
 vaselina:['Te ve adelantado','levanta la vista y frena la carrera',{hold:.14,catch:.05,parry:.02,close:-.14,sweep:-.14}],
 atras:['Busca el pase atrás','mira de reojo a un compañero que llega',{sweep:.15,hold:.05,catch:0,parry:-.03,close:-.12}]
};
const STANCE={dentro:['Te cierra el centro','fuera'],fuera:['Te cierra la línea de fondo','dentro'],encima:['Lo tienes pegado','freno']};
function told(s,real,all,bonus=0){const rel=clamp(.7+(scoutMatch(s)?.14:s.prep?.scout?.06:0)+bonus,.5,.92),lie=all.filter(k=>k!==real);s.reliability=rel;return s.rng()<rel?real:lie[Math.floor(s.rng()*lie.length)]}
function setIntent(s){
 const gk=s.role==='POR',b=s.ball,wide=Math.abs(b.y-34)>17,seen=(s.memory.act||[]).slice(-4),count=a=>seen.filter(x=>x===a).length,w=gk?
  {colocado:1.1,potente:b.x>20?1.7:.8,regate:b.x<19?1.5:.3,vaselina:s.own.line>5&&b.x>14?1:.4,atras:wide?1.9:.5}:
  {regate:s.scenario==='contra-rival'?1.5:1,pie:1.2,espacio:/contra-rival|balon-largo|dos-contra-uno|rotacion/.test(s.scenario)?1.9:.9,centro:wide&&b.x<40?2.2:.1,tiro:b.x<32&&!wide?1.7:b.x<40?.5:0};
 // Si repites siempre la misma defensa, buscan lo que peor le viene.
 const table=gk?SHOTS:INTENT;for(const a of new Set(seen))if(count(a)>=2)for(const k in w)if((table[k][2][a]||0)<-.05){w[k]*=2.2;s.adapted=a}
 s.intent=pickW(s.rng,w);s.told=told(s,s.intent,Object.keys(w).filter(k=>w[k]>.15||k===s.intent));
}
function tell(s){
 if(s.set)return {t:s.set.tell,rel:s.reliability};
 if(s.phase==='defend'||(s.phase==='move'&&!s.attack)){const x=(s.role==='POR'?SHOTS:INTENT)[s.told];return x&&{t:x[0]+': '+x[1]+'.',rel:s.reliability}}
 if(s.phase==='ball'&&s.duel)return {t:'Tu marcador, el #'+s.duel.n+': '+STANCE[s.duel.told][0].toLowerCase()+'.',rel:s.duel.rel};
 return null;
}
// ===== Balón parado =====
const SETS={
 corner:{name:'Córner a favor',text:'Mira cómo defienden antes de elegir la jugada.',tag:'balonparado',reals:{zona:'Defienden en zona, plantados en el área chica.',hombre:'Cada uno agarra a su hombre.',mixta:'Dos en zona al primer palo y el resto al hombre.'},
  options:[['primer','Primer palo','Peinarla antes que nadie',{zona:.08,hombre:.27,mixta:.07}],['segundo','Segundo palo','Pasada, lejos del portero',{zona:.17,hombre:.10,mixta:.29}],['bloqueo','Bloqueo y arrastre','Un compañero le corta el paso a tu marca',{zona:.07,hombre:.30,mixta:.15}],['corto','En corto','Sacarlos de su sitio',{zona:.24,hombre:.09,mixta:.12}],['frontal','Atrás, a la frontal','Llegada desde segunda línea',{zona:.27,hombre:.11,mixta:.13}]]},
 falta:{name:'Tiro libre directo',text:'La barrera y el portero te dicen por dónde.',tag:'falta',reals:{salta:'La barrera ha saltado en las dos últimas.',quieta:'La barrera no se mueve y es alta.',tapado:'El portero está tapado y se inclina hacia su palo.'},
  options:[['encima','Por encima de la barrera','Rosca al palo corto',{salta:.09,quieta:.13,tapado:.30}],['rasa','Rasa, por debajo','Si saltan, entra',{salta:.36,quieta:.03,tapado:.07}],['portero','Al palo del portero','Fuerte y a contrapié',{salta:.13,quieta:.25,tapado:.07}],['colgada','Colgarla al segundo palo','Que remate un compañero',{salta:.12,quieta:.24,tapado:.16},'assist']]},
 penal:{name:'Penal a favor',text:'Once metros. El portero también te está leyendo.',tag:'penal',reals:{izquierda:'El portero carga el peso hacia tu izquierda.',derecha:'El portero carga el peso hacia tu derecha.',espera:'El portero aguanta en el centro sin moverse.'},
  options:[['izq','Rasa a la izquierda','Pegada al palo',{izquierda:.56,derecha:.93,espera:.80}],['der','Rasa a la derecha','Pegada al palo',{izquierda:.93,derecha:.56,espera:.80}],['escuadra','Arriba, a la escuadra','Imparable si va dentro',{izquierda:.76,derecha:.76,espera:.77}],['centro','Fuerte al centro','Si se tira, es gol',{izquierda:.90,derecha:.90,espera:.32}],['panenka','A lo Panenka','Gloria o ridículo',{izquierda:.94,derecha:.94,espera:.08}]]},
 'penal-contra':{name:'Penal en contra',text:'Mírale la carrera y el pie de apoyo.',tag:'penal',save:true,reals:{izquierda:'El pie de apoyo apunta a tu izquierda.',derecha:'El pie de apoyo apunta a tu derecha.',centro:'Corre recto y no mira a los lados.'},
  options:[['izq','Volar a la izquierda','Con todo',{izquierda:.52,derecha:.03,centro:.08}],['der','Volar a la derecha','Con todo',{izquierda:.03,derecha:.52,centro:.08}],['aguanta','Aguantar en el centro','Esperar hasta el final',{izquierda:.14,derecha:.14,centro:.68}],['baile','Moverte en la línea','Ponerlo nervioso',{izquierda:.25,derecha:.25,centro:.22}]]},
 'falta-contra':{name:'Tiro libre en contra',text:'Ordena la barrera y elige tu palo.',tag:'parada',save:true,reals:{encima:'El lanzador mira la altura de la barrera.',palo:'El lanzador mira tu palo un segundo de más.',corto:'Hay dos junto al balón y uno se aleja.'},
  options:[['barrera','Cubrir el palo de la barrera','Un paso hacia allí',{encima:.82,palo:.42,corto:.60}],['propio','Proteger tu palo','Que no te sorprenda',{encima:.47,palo:.86,corto:.62}],['salta','Mandar a uno a tapar','Romper la jugada ensayada',{encima:.58,palo:.58,corto:.88}]]},
 'corner-contra':{name:'Córner en contra',text:'Tu área está llena. Decide si sales o mandas.',tag:'reflejos',save:true,reals:{cerrado:'Lo saca a pierna cambiada: vendrá cerrado.',pasado:'Dos rivales esperan en el segundo palo.',corto:'Uno se ofrece en corto junto al banderín.'},
  options:[['punos','Salir de puños','Mandar en el área chica',{cerrado:.88,pasado:.52,corto:.60}],['linea','Quedarte en la línea','Reflejos ante el remate',{cerrado:.58,pasado:.74,corto:.66}],['orden','Ordenar el segundo palo','Que nadie remate solo',{cerrado:.52,pasado:.90,corto:.64}],['achica','Mandar salir al corto','Cortar la jugada ensayada',{cerrado:.56,pasado:.50,corto:.90}]]}
};
function setKind(o){const t=String(o.title||'');
 if(o.tag==='penal')return o.pos==='POR'?'penal-contra':'penal';if(/córner|corner/i.test(t))return o.pos==='POR'?'corner-contra':'corner';
 if(o.tag==='falta')return 'falta';if(o.pos==='POR'&&/tiro libre/i.test(t))return 'falta-contra';if(o.tag==='balonparado')return 'corner';return null}
function setup(s,o,kind){
 const d=SETS[kind],real=pickW(s.rng,Object.fromEntries(Object.keys(d.reals).map(k=>[k,1]))),side=s.rng()<.5?-1:1,seen=told(s,real,Object.keys(d.reals)),mine=!!d.save;
 const stat=d.save?s.stats.reflejos:kind==='corner'?(o.pos==='MED'?s.stats.pase:(s.stats.tiro+(s.stats.fisico||65))/2):s.stats.tiro;
 s.set={kind,name:/segundo palo/i.test(o.title||'')?'Falta lateral a favor':d.name,text:d.text,tell:d.reals[seen],real,told:seen,options:d.options.map(([id,n,desc,p,out])=>({id,n,desc,p,out:out||(d.save?'save':kind==='corner'&&o.pos==='MED'?'assist':'goal')})),bonus:(stat-70)*.004+s.strength*.012};
 s.phase='set';s.scenario=kind;s.attack=mine?0:1;s.tag=d.tag;
 const F=s.foes,U=s.us,X=x=>mine?105-x:x,atk=mine?F:U,dfn=mine?U:F,of=(l,...r)=>l.filter(p=>r.includes(p.role)&&!p.me);
 if(/corner/.test(kind)){spread(of(atk,'DEL','MED').slice(0,5),X(94),22,34,s.rng);spread(of(atk,'DEF','MED').slice(-4),X(70),40,34,s.rng);spread(of(dfn,'DEF','MED').slice(0,7),X(98),24,34,s.rng);spread(of(dfn,'MED','DEL').slice(-3),X(84),26,34,s.rng);s.ball=point(X(104),34+side*33)}
 else if(/penal/.test(kind)){spread(of(atk,'DEL','MED','DEF'),X(84),50,34,s.rng);spread(of(dfn,'DEL','MED','DEF'),X(86),46,34,s.rng);s.ball=point(X(94),34)}
 else{const y=34+side*(5+s.rng()*7);spread(of(atk,'DEL','MED'),X(88),34,34,s.rng);spread(of(atk,'DEF'),X(62),44,34,s.rng);spread(of(dfn,'DEF','MED').slice(0,4),X(90),6,34+side*4,s.rng);spread(of(dfn,'DEF','MED').slice(4),X(91),36,34,s.rng);spread(of(dfn,'DEL'),X(72),24,34,s.rng);s.ball=point(X(80),y)}
 const kicker=atk.filter(p=>p.role==='MED'&&!p.me)[0];
 if(mine){s.me.x=3;s.me.y=34;s.holder=kicker;Object.assign(kicker,{x:s.ball.x+(/corner/.test(kind)?0:2),y:s.ball.y})}
 else if(kind==='corner'&&o.pos!=='MED'){Object.assign(kicker,copy(s.ball));s.holder=kicker;Object.assign(s.me,{x:91,y:34-side*3})}
 else{s.holder=s.me;Object.assign(s.me,{x:clamp(s.ball.x-1.5,1,104),y:s.ball.y})}
 dfn.find(p=>p.role==='POR'&&!p.me)&&Object.assign(dfn.find(p=>p.role==='POR'),{x:X(103.5),y:34});
}
function playSet(s,id){
 const o=s.set.options.find(x=>x.id===id);if(!o)return null;const p=clamp(o.p[s.set.real]+s.set.bonus+(o.out==='save'?0:chemistry(s)*.02),.03,.96),ok=s.rng()<p,hit=o.p[s.set.real]>=Math.max(...s.set.options.map(x=>x.p[s.set.real]))-.02;
 s.flags.read=hit;s.fatigue+=1;s.act.push('set-'+id);if(hit)s.trust++;
 const best=s.set.options.slice().sort((a,b)=>b.p[s.set.real]-a.p[s.set.real])[0];
 const why=(s.set.real!==s.set.told?'La pista era un engaño: '+SETS[s.set.kind].reals[s.set.real].toLowerCase()+' ':'')+(hit?'Leíste bien la jugada.':(ok?'Funcionó. ':'')+'La opción con más probabilidad era «'+best.n+'».');
 const g=point(o.out==='save'?0:105,34+(s.rng()-.5)*5);s.flight={from:copy(s.ball),to:ok&&o.out==='save'?copy(s.me):g,shot:true,ok:o.out==='save'?!ok:ok};
 if(o.out==='save')return result(s,{ok,save:ok,big:ok&&s.set.kind==='penal-contra',conceded:!ok&&(s.set.kind==='penal-contra'||s.rng()<.55),t:ok?'¡La sacas!':s.set.kind==='penal-contra'?'Gol de penal':'Te superan',txt:o.n+'. '+why});
 s.flags.shot=true;const corner=s.set.kind==='corner',keep=corner&&!ok&&s.rng()<.45;
 return result(s,{ok:ok||keep,goal:ok&&o.out==='goal',assist:ok&&o.out==='assist',corner,t:ok?(o.out==='goal'?'¡Gol!':'¡Asistencia!'):keep?'Segunda jugada ganada':s.set.kind==='penal'?'Penal fallado':'Sin premio',txt:o.n+'. '+why});
}
// ===== Encargos del entrenador: un objetivo distinto por jugada =====
const MISSIONS=[
 {id:'libre',t:'Recibe con 4 m o más de ventaja',on:s=>s.attack&&!s.build&&s.role!=='DEF',ok:s=>s.flags.space>=4},
 {id:'linea',t:'Supera una línea rival con un pase',on:s=>s.attack,ok:s=>!!s.flags.forward},
 {id:'arrastre',t:'Llévate a tu marcador y libera a un compañero',on:s=>s.attack&&!s.build&&s.opp.mark>.6&&s.role!=='DEF',ok:s=>s.impact.decoy>0},
 {id:'remate',t:'Que la jugada termine en remate',on:s=>s.attack&&!s.build&&/area|contra|segunda|linea-alta|superioridad/.test(s.scenario)&&s.role!=='DEF',ok:s=>s.flags.shot},
 {id:'segura',t:'Que tu equipo no pierda el balón',on:s=>s.attack&&(s.build||s.own.context.startsWith('Protege')||/presion|entre/.test(s.scenario)),ok:(s,r)=>!r.lost},
 {id:'sorpresa',t:'Haz algo que el rival no espere',on:s=>s.attack&&!!s.expect,ok:s=>s.flags.surprise},
 {id:'robo',t:'Recupera el balón',on:s=>!s.attack&&s.role!=='POR'&&(s.own.press>.7||s.scenario==='salida-rival'),ok:(s,r)=>r.steal},
 {id:'leer',t:'Adivina lo que va a hacer el rival',on:s=>!s.attack,ok:s=>s.flags.read},
 {id:'frenar',t:'Frena el ataque sin falta ni gol',on:s=>!s.attack&&s.role!=='POR',ok:(s,r)=>r.ok&&!r.foul&&!r.conceded},
 {id:'parar',t:'Que no entre',on:s=>!s.attack&&s.role==='POR',ok:(s,r)=>!r.conceded},
 {id:'orden',t:'Acierta con lo que van a hacer',on:s=>!!s.set&&!s.attack,only:true,ok:s=>s.flags.read},
 {id:'ensayo',t:'Elige la jugada que más daño hace a su defensa',on:s=>!!s.set&&!!s.attack,only:true,ok:s=>s.flags.read}
];
const famTop=list=>{const l=(list||[]).slice(-4),c={};l.forEach(k=>c[k]=(c[k]||0)+1);const e=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];return e&&e[1]>=2?e[0]:null};
const FAMILY={profundidad:'tus carreras a la espalda',apoyo:'tus apoyos en corto',amplitud:'que te abras a la banda',interior:'tus diagonales hacia dentro',arrastre:'que bajes a buscarla'};
function family(s,end){const dx=end.x-s.me.x,w=Math.abs(end.y-34)-Math.abs(s.me.y-34);if(!s.attack)return dist(end,s.ball)<5?'presion':dx<-5?'repliegue':'zona';
 if(dx>9)return 'profundidad';if(dx<-4)return 'arrastre';if(w>6)return 'amplitud';if(w<-6)return 'interior';return dx>5?'profundidad':'apoyo'}
// Carril con más sitio a una altura dada.
function gap(foes,x,near,reach=60){let best=near,v=-1;for(let y=6;y<=62;y+=2){if(Math.abs(y-near)>reach)continue;const q=sep(foes,{x,y})-Math.abs(y-near)*.12;if(q>v){v=q;best=y}}return best}
function create(o){
 const memory=o.memory||{},own=philosophy(o.us,o.year,o.minute,o.diff,o.adjust),opp=philosophy(o.them,o.year,o.minute,-o.diff),strength=clamp((o.strength||3.5)-(o.rivalStrength||3.5),-4,4),rng=rand(hash(o.us+'|'+o.them+'|'+o.year+'|'+o.minute+'|'+o.tag+'|'+o.index+'|'+(o.title||'')));
 rng();const kind=setKind(o),build=!kind&&o.pos==='POR'&&o.index%3===1,def=!build&&(o.pos==='POR'||o.mode==='block'||(o.mode==='time'&&o.clear)||(o.pos==='DEF'&&o.mode!=='pass'&&o.mode!=='shoot')||(['DEL','MED'].includes(o.pos)&&o.index%3===2));
 const drill=o.drill&&Object.hasOwn(scenarioWeights(def,o,own,opp),o.drill)?o.drill:null;
 const scenario=drill|| (build?(opp.press>.75&&rng()<.6?'salida-hombre':'salida'):pickW(rng,scenarioWeights(def,o,own,opp)));
 const team=(c,t)=>(SHAPES[c.formation]||SHAPES['4-3-3']).map(([x,y,role],i)=>({id:(t?'r':'u')+i,team:t,role,n:i+1,x:t?105-x:x,y:clamp(34+(y-34)*c.width,3,65)}));
 const us=team(own,0),foes=team(opp,1),role=o.pos,roleId=roleFor(own,role,o.style||0,opp),wideRole=['extremo','invertido','carrilero','lateral'].includes(roleId);
 const slot=us.filter(p=>p.role===role).sort((a,b)=>(wideRole?-1:1)*(Math.abs(a.y-34)-Math.abs(b.y-34)))[0]||us[7];slot.me=true;const twin=us.find(p=>p!==slot&&p.n===o.num);if(twin)twin.n=slot.n;slot.n=o.num||10;
 const of=(l,r)=>l.filter(p=>p.role===r&&p!==slot),R=(a,b)=>a+rng()*(b-a),side=rng()<.5?-1:1,sp=(l,x,w,cy)=>spread(l,x,w,cy,rng),nearTo=(l,p)=>l.slice().sort((a,b)=>dist(a,p)-dist(b,p))[0];
 us[0].x=4;foes[0].x=101;us[0].y=foes[0].y=34;let holder,ball;
 if(build){
  const tight=scenario==='salida-hombre';slot.x=7;slot.y=34;holder=slot;ball=copy(slot);sp(of(us,'DEF'),R(17,22),56);sp(of(us,'MED'),R(36,42),46);sp(of(us,'DEL'),R(62,68),50);
  sp(of(foes,'DEL'),tight?25:34,tight?34:28);sp(of(foes,'MED'),tight?40:50,44);sp(of(foes,'DEF'),tight?66:74,44);
 }else if(!def){
  // [balón x, balón y, mi línea defensiva, medios, delanteros, línea rival x/ancho/centro, medios rivales x/ancho/centro, puntas rivales x]
  const by=34+side*R(3,11),wy=34+side*R(21,27);
  const g={'presion-alta':[R(27,35),by,-10,9,30,[68,46,34],[47,42,34],5],'bloque-bajo':[R(64,72),by,-20,4,18,[90,32/opp.compact,34],[80,38,34],-14],'linea-alta':[R(45,53),by,-18,5,16,[R(66,70),44,34],[59,42,34],-6],
   'contra':[R(38,48),34+side*R(2,16),-16,-4,16,[R(66,72),30,34],[44,44,34],-16],'entre-lineas':[R(52,60),by,-18,6,20,[R(80,84),40,34],[68,40,34],-8],'lado-debil':[R(58,66),wy,-20,3,18,[85,30,34+side*11],[73,30,34+side*13],-10],
   'superioridad-banda':[R(66,74),wy,-24,2,14,[88,34,34+side*4],[78,34,34-side*3],-18],'area':[R(85,92),wy,-34,-10,4,[96,17,34+side*2],[88,24,34],-26],'segunda-jugada':[R(70,77),34+side*R(0,9),-26,2,10,[88,28,34],[78,36,34],-16]}[scenario];
  ball=point(g[0],clamp(g[1],5,63));const bx=ball.x;sp(of(us,'DEF'),bx+g[2],52*own.width);sp(of(us,'MED'),bx+g[3],48*own.width);sp(of(us,'DEL'),Math.min(g[5][0]-1.5,bx+g[4]),scenario==='area'?16:46*own.width);
  sp(of(foes,'DEF'),g[5][0],g[5][1],g[5][2]);sp(of(foes,'MED'),g[6][0],g[6][1],g[6][2]);sp(of(foes,'DEL'),bx+g[7],scenario==='presion-alta'?26:40,scenario==='presion-alta'?ball.y:34);
  holder=nearTo(of(us,'MED'),ball);Object.assign(holder,ball);
  const dy=(ball.y>34?-1:1)*R(10,15);slot.x=role==='DEF'?bx-7:role==='MED'?bx+R(1,6):Math.min(g[5][0]-1.5,bx+R(9,14));slot.y=clamp(ball.y+dy,7,61);
  if(scenario==='area'){slot.x=role==='DEL'?89:role==='MED'?83:78;slot.y=34-side*R(0,8)}
  if(scenario==='superioridad-banda'){slot.x=role==='DEL'?bx+7:bx-5;slot.y=clamp(ball.y-side*R(7,11),7,61);const lone=nearTo(of(foes,'DEF'),{x:bx+9,y:ball.y});lone.x=bx+8;lone.y=clamp(ball.y-side*3,5,63)}
  if(scenario==='contra'){const back=of(foes,'DEF').slice(3);back.forEach((p,i)=>{p.x=bx-6-i*4;p.y=ball.y+(i%2?12:-12)});foes[0].x=R(93,99)}
  if(scenario==='linea-alta')foes[0].x=R(92,97);
  if(scenario==='lado-debil'){const far=of(us,'DEL').concat(of(us,'MED')).filter(p=>p!==holder).sort((a,b)=>(a.y-b.y)*side)[0];if(far){far.y=clamp(34-side*25,6,62);far.x=bx+12}}
  if(scenario==='segunda-jugada')for(const p of [...us,...foes])if(p.role!=='POR'&&p!==holder&&p!==slot){p.x=clamp(p.x+R(-4,4),3,101);p.y=clamp(p.y+R(-5,5),4,64)}
 }else{
  const gk=role==='POR',by=34+side*R(2,12),wy=34+side*R(21,27);
  const g={'ataque-centro':[gk?R(20,26):R(34,42),by,[20,36,34],[30,38,34],[24,34,34],[44,42,34]],'ataque-banda':[gk?R(12,17):R(24,34),wy,[15,32,34+side*6],[26,32,34+side*8],[14,24,34-side*4],[34,36,34]],'contra-rival':[gk?R(20,25):R(40,50),by,[22,28,34],[58,42,34],[30,46,34],[52,44,34]],
   'rotacion-rival':[gk?22:R(34,42),by,[20,38,34],[31,38,34],[34,40,34],[26,34,34]],'dos-contra-uno':[R(28,38),34+side*R(14,24),[19,30,34],[42,36,34],[24,36,34-side*8],[44,40,34]],'salida-rival':[R(78,86),by,[46,48,34],[60,46,34],[40,46,34],[66,46,34]],
   'centro-lateral':[R(9,17),wy,[8,20,34],[18,30,34],[9,18,34],[22,30,34]],'balon-largo':[R(58,66),by,[29,40,34],[46,42,34],[31,40,34],[52,44,34]],'mano-a-mano':[R(15,19),34+side*R(0,8),[27,34,34],[42,40,34],[24,40,34],[38,40,34]],'disparo-lejano':[R(26,31),by,[14,26,34],[22,28,34],[14,26,34],[36,40,34]]}[scenario];
  ball=point(g[0],clamp(g[1],5,63));const bx=ball.x;sp(of(us,'DEF'),g[2][0],g[2][1],g[2][2]);sp(of(us,'MED'),g[3][0],g[3][1],g[3][2]);sp(of(us,'DEL'),bx+(scenario==='salida-rival'?-3:16),scenario==='salida-rival'?34:36);
  sp(of(foes,'DEL'),g[4][0],g[4][1],g[4][2]);sp(of(foes,'MED'),g[5][0],g[5][1],g[5][2]);sp(of(foes,'DEF'),scenario==='salida-rival'?88:Math.max(62,bx+22),44);
  holder=nearTo(of(foes,scenario==='salida-rival'?'DEF':scenario==='balon-largo'?'MED':'DEL'),ball);Object.assign(holder,ball);
  if(gk){slot.x=scenario==='mano-a-mano'?6:5;slot.y=34}
  else if(scenario==='centro-lateral'){slot.x=R(7,10);slot.y=34-side*R(2,9)}
  else if(scenario==='balon-largo'){slot.x=role==='DEF'?33:44;slot.y=34+side*R(4,12)}
  else{slot.x=bx-R(6,9);slot.y=clamp(ball.y+(ball.y>34?-1:1)*R(4,9),7,61)}
  if(scenario==='dos-contra-uno'){const mate=nearTo(of(foes,'DEL').concat(of(foes,'MED')).filter(p=>p!==holder),slot);mate.x=bx-3;mate.y=clamp(ball.y+(ball.y>34?-12:12),5,63)}
 }
 // Nadie encima de nadie al empezar.
 for(let k=0;k<3;k++)for(const list of [us,foes])for(const p of list)if(p!==slot&&p!==holder&&p.role!=='POR')for(const q of [slot,holder,...list])if(q!==p&&dist(p,q)<4){p.y=clamp(p.y+(p.y>=q.y?3:-3),3,65)}
 const s={viva:!!o.viva,own,opp,us,foes,me:slot,holder,ball,budget:clamp(7+o.stats.ritmo*.115+o.fitness*.045,12,24),attack:def?0:1,strength,phase:build?'ball':'move',build,scenario,linkSteps:0,defSteps:0,chain:0,turnMax:3,call:null,priorSave:false,priorSteal:false,passTrace:null,flight:null,adviceTaken:0,adviceCount:0,rng,stats:preparedStats(o),prep:o.prep||null,fitness:o.fitness,role,roleId,roleName:ROLE[roleId][0],roleOrder:ROLE[roleId][1],tag:o.tag,title:o.title,turn:0,run:null,timing:'normal',memory,expect:null,moves:[],act:[],flags:{space:0},fit:adjustFit(o.adjust,opp),impact:{space:0,lines:0,decoy:0,offside:0,possessions:0},trust:0,fatigue:0,notes:[],history:[],result:null};
 if(kind)setup(s,o,kind);else if(def)setIntent(s);
 s.scenario0=s.scenario;s.expect=s.attack&&!kind?famTop(memory.move):null;if(build)openBall(s);
 const done=(memory.mission||[]).slice(-2),pool=MISSIONS.filter(m=>(s.set?m.only:!m.only)&&m.on(s)),fresh=pool.filter(m=>!done.includes(m.id)),from=fresh.length?fresh:pool;s.mission=from.length?from[Math.floor(rng()*from.length)]:null;
 if(drill){
  const task={POR:['Evita el gol y controla el rechace',(s,r)=>!!r.save&&!r.conceded],
   DEF:['Frena el ataque sin falta ni gol',(s,r)=>!!(r.ok||r.steal)&&!r.foul&&!r.conceded],
   MED:['Recibe y completa un pase a un compañero',s=>s.flags.passes>0],
   DEL:['Recibe habilitado o libera a un compañero',s=>!s.impact.offside&&(s.history.length>0||s.flags.released)]
  }[role];
  s.mission={id:'drill',t:task[0],ok:task[1]};
 }
 if(o.reto)setupReto(s,o.reto);
 return s;
}
const uniq=l=>{const out=[];for(const c of l)if(!out.some(q=>q.n===c.n||dist(q.target,c.target)<3.5))out.push(c);return out};
function movementChoices(s){
 const m=s.me,b=s.ball,d=m.y>34?-1:1,side=m.y>34?64:4,other=m.y>34?15:53;
 const item=(n,desc,x,y)=>({n,desc,target:{x:clamp(x,1,104),y:clamp(y,1,67)}});
 const stay=item('Mantener posición','No abandones tu zona',m.x,m.y);
 if(s.role==='POR')return [
 item('Cerrar ángulo','Reduce el ángulo del remate',Math.min(11,b.x*.22),34+(b.y-34)*.28),
 item('Cubrir primer palo','Ajusta el lado del balón',4,34+(b.y-34)*.42),item('Anticipar al espacio','Adelántate para cortar el pase',14,34+(b.y-34)*.46),item('Pegarte a la línea','Gana tiempo de reacción',2.5,34+(b.y-34)*.18),stay];
 if(!s.attack){
  const danger=s.foes.filter(x=>x!==s.holder&&x.role!=='POR'&&x.x<b.x+10).sort((a,c)=>dist(a,m)*.6+a.x-(dist(c,m)*.6+c.x))[0]||s.holder,rival=danger;
  const L={
   coverage:item('Cobertura','Proteger la portería',b.x-8,34+(b.y-34)*.55),press:item('Presión','Acércate al poseedor',b.x-1,b.y),
   mark:item('Seguir al desmarque','Colócate entre receptor y portería',rival.x-2,rival.y),screen:item('Tapar pase interior','Cierra la línea entre balón y receptor',(b.x+rival.x)/2,(b.y+rival.y)/2),
   track:item('Replegar','Recupera altura defensiva',m.x-12,m.y*.85+5.1),trap:item('Orientar hacia banda','Guía al rival al lado exterior',b.x-2,b.y+(b.y>34?-4:4)),
   curve:item('Presión con trayectoria curva','Presiona tapando el pase interior',b.x-2,34+(b.y-34)*.82),back:item('Cerrar línea de retorno','Aísla al poseedor de sus apoyos',b.x+3,34+(b.y-34)*.6),far:item('Cubrir segundo palo','Cierra el lado débil del área',Math.min(b.x-4,8),b.y>34?27:41)};
  const zone={'ataque-banda':item('Cerrar pase atrás','Ocupa el corredor del pase al área',b.x-8,34+(b.y-34)*.35),'centro-lateral':item('Ganar la posición','Ponte delante de tu marca en el área',Math.min(rival.x+1,9),rival.y+(b.y>34?1.5:-1.5)),'contra-rival':item('Temporizar transición','Retrocede por el interior y gana tiempo',b.x-7,34+(m.y-34)*.5),'dos-contra-uno':item('Quedarte entre los dos','Obliga al del balón a decidir',Math.min(b.x,rival.x)-4,(b.y+rival.y)/2),'salida-rival':item('Saltar al central','Tápale el pase fácil mientras corres',b.x-1.5,b.y+(b.y>34?-2.5:2.5)),'balon-largo':item('Correr hacia atrás','Llega antes que él a la caída',rival.x-6,rival.y)}[s.scenario]||item('Vigilar hombre libre','Cierra espacio al siguiente receptor',rival.x-3,rival.y);
  return uniq(s.role==='DEF'?[zone,L.mark,L.coverage,L.screen,L.press,L.track,L.far,stay]:s.role==='MED'?[zone,L.screen,L.press,L.coverage,L.trap,L.track,L.back,stay]:[zone,L.press,L.curve,L.screen,L.trap,L.track,stay]);
 }
 const last=lastLine(s.foes),deepY=gap(s.foes,Math.min(102,last+6),m.y,16);
 const support=item('Apoyo','Ofrece una línea de pase',b.x-3,b.y+d*13),deep=item('Ruptura','Ataca la espalda por el hueco más ancho',Math.max(m.x+12,Math.min(last+9,m.x+22)),deepY),
 wide=item('Amplitud','Estira al rival',m.x+5,side),inside=item('Diagonal interior','Ataca el intervalo entre dos defensas',m.x+11,34+(m.y-34)*.25),
 decoy=item('Arrastre','Separa al marcador de la zona central',m.x-9,m.y+(m.y>34?7:-7)),third=item('Tercer hombre','Recibe por detrás de la primera presión',b.x+13,gap(s.foes,b.x+13,b.y+d*12,12)),
 switchside=item('Cambio de orientación','Ofrece apoyo en carril opuesto',m.x+3,other),balance=item('Equilibrio','Cubre la espalda del poseedor',b.x-13,34+(b.y-34)*.35),
 overlap=item('Desdoblamiento','Pasa por fuera del compañero',b.x+12,side),under=item('Desdoble interior','Ocupa el medio espacio libre',m.x+12,34+(m.y-34)*.5),
 second=item('Atacar segundo palo','Llega por el lado alejado del balón',Math.min(m.x+15,99),b.y>34?24:44),check=item('Desmarque de apoyo y ruptura','Cambia de altura para ofrecerte en un intervalo',b.x+11,gap(s.foes,b.x+11,m.y,14));
 const near=b.y>34?1:-1,extra={
  'presion-alta':[item('Salir de la sombra','Muévete fuera del alcance del que presiona',b.x+8,b.y+(b.y>34?-16:16))],
  'bloque-bajo':[item('Fijar y cambiar altura','Atrae la última línea y ocupa el intervalo exterior',m.x+6,m.y>34?48:20)],
  'linea-alta':[item('Ruptura curvada','Arranca habilitado y entra por el hueco',last+7,deepY)],
  'contra':[item('Carril libre','Corre por donde no hay nadie',Math.min(m.x+20,102),gap(s.foes,Math.min(m.x+18,100),m.y,24))],
  'lado-debil':[item('Aislarte al otro lado','Aléjate del balón y espera el cambio de juego',b.x+9,b.y>34?11:57)],
  'superioridad-banda':[item('Doblar por fuera','Pasa por la espalda del lateral',b.x+14,near>0?63:5),item('Atacar por dentro','Entra entre lateral y central',b.x+13,34+near*13)],
  'area':[item('Primer palo','Anticípate a tu marca',99,34+near*4),item('Punto de penal','Frena cuando todos corren',93,34),item('Segundo palo','Donde no mira el defensa',99,34-near*7),item('Esperar en la frontal','Para el pase atrás',86,34-near*3)],
  'segunda-jugada':[item('Ofrecerte de cara','Juega fácil antes de que se ordenen',b.x+5,b.y+d*10),item('Atacar el desorden','Entra por donde no hay nadie',b.x+15,gap(s.foes,b.x+15,m.y,20))]
 }[s.scenario]||[item('Ataque del lado débil','Ocupa el espacio alejado del balón',m.x+10,b.y>34?12:56)];
 if(s.role==='DEF')return uniq([...extra,balance,overlap,under,support,switchside,stay]);
 if(s.role==='MED')return uniq([...extra,third,support,inside,balance,switchside,deep,check,stay]);
 if(s.roleId==='falso9')return uniq([...extra,decoy,support,inside,deep,wide,check,stay]);
 if(s.roleId==='extremo')return uniq([...extra,wide,inside,overlap,decoy,deep,second,stay]);
 return uniq([...extra,deep,decoy,inside,support,wide,second,stay]);
}
const lastLine=foes=>foes.map(q=>q.x).sort((a,b)=>b-a)[1]??105;
// Peligro de tener el balón en un punto: remate + metros ganados.
const threat=(s,p)=>shotQuality(p,s.foes,{tiro:70},s.fitness)*1.1+clamp((p.x-50)/55,0,1)*.16;
// Movimientos ordenados y sin repetir idea: los primeros son realmente distintos entre sí.
function rankChoices(s){
 const pref=s.attack?({falso9:'arrastre',ruptura:'profundidad',extremo:'amplitud',invertido:'interior',interior:'apoyo',pivote:'apoyo',box:'profundidad',central:'apoyo',lateral:'interior',carrilero:'amplitud'})[s.roleId]:null,extra=movementChoices(s)[0].n;
 const r=movementChoices(s).map(c=>{const v=preview(s,c.target),f=family(s,v.end);let score;
  if(s.attack)score=(1-v.intercept)*.42+Math.min(v.space/12,1)*.24+(v.ally<5?-.45:0)+(v.offside?-.55:v.early?-.06:0)+threat(s,v.end)*.8+(c.n===extra?.10:0)+(f===pref?.09:0)+(s.expect?(f===s.expect?-.22:.05):0)+(f==='arrastre'&&s.opp.mark>.75?.10:0)-(v.len<2?.35:0);
  else if(s.role==='POR')score=gkBase(s,v.end)+({vaselina:-.012,regate:.006}[s.told]||0)*v.end.x;
  else score=Math.max(...['press','intercept','delay','mark','block','cover'].map(a=>defenseQuality(s,a,s.told,v.end)));
  return {...c,score,family:f,info:v};}).sort((a,b)=>b.score-a.score);
 const first=[],rest=[];for(const c of r)(first.some(q=>q.family===c.family&&dist(q.info.end,c.info.end)<9)?rest:first).push(c);return [...first,...rest];
}
// The preview and the actual pass use one release instant. Positive margin means onside.
function releaseInfo(s,end,timing='normal'){
 const fraction=timing==='temprano'?.43:timing==='tarde'?1:.78;
 const at=moveToward(s.me,end,dist(s.me,end)*fraction),line=Math.max(52.5,s.ball.x,lastLine(s.foes));
 // A short pass can arrive before the runner. A long pass can let the marker catch up.
 const lead=dist(at,end),arrival=dist(s.ball,end)/17-lead/(4.8+s.stats.ritmo*.025);
 const sync=!s.attack||dist(s.me,end)<3?0:clamp(.035-Math.max(0,-arrival-.2)*.24-Math.max(0,arrival-.6)*.10,-.18,.035);
 return {at,line,margin:line-at.x,arrival,sync,off:!!s.attack&&offside(at,s.ball,s.foes)};
}
function preview(s,target,timing='normal'){const end=moveToward(s.me,target,s.budget);if(s.role==='POR'){end.x=clamp(end.x,1,16);end.y=clamp(end.y,14,54)}const len=dist(s.me,end),s0=sep(s.foes,end),ally=sep(s.us.filter(p=>p!==s.me),end),line=lane(s.ball,end,s.foes);
 const normal=releaseInfo(s,end),alt=end.x<s.me.x?'tarde':'temprano';
 const off=normal.off&&releaseInfo(s,end,alt).off;
 return {end,len,space:s0,ally,intercept:line.risk,release:timing==='normal'?normal:releaseInfo(s,end,timing),offside:off,early:normal.off,preferred:normal.off&&!off?alt:'normal'}}
function reaction(s,end,fam=null){
 const old=copy(s.me),len=dist(old,end),marker=nearest(s.foes.filter(p=>p.role!=='POR'&&p!==s.holder),old),oldMarker=marker?copy(marker):null;
 // Si haces lo de siempre, tu marcador sale antes que tú; si cambias, llega tarde.
 const read=fam&&s.expect?(fam===s.expect?1.5:.5):1;
 s.me.x=end.x;s.me.y=end.y;
 for(const f of s.foes){if(f===s.holder)continue;
  if(f.role==='POR'){if(s.attack)f.y=clamp(34+(s.ball.y-34)*.25,29,39);continue;}
  let target=copy(f);const mine=f===marker,chase=s.attack&&(mine&&s.opp.mark>.35||dist(f,s.ball)<10+s.opp.press*6);
  if(chase){target=mine?{x:end.x+2.4,y:end.y}:{x:s.ball.x+3,y:s.ball.y};}
  else if(s.attack){target.y=34+(f.y-34)*.94+(s.ball.y-34)*.12;target.x=f.x+(end.x>f.x?2:-.5)*s.opp.compact;}
  else{target.x=clamp(f.x-3*s.opp.direct,2,103);target.y+=(s.ball.y-f.y)*.07;}
  const step=mine&&chase?clamp((len*(.25+s.opp.mark*.5)+s.opp.press*2.5)*read,1,15):clamp(len*.35+s.opp.press*2,1.5,8);
  Object.assign(f,moveToward(f,target,chase&&!mine?Math.min(step,Math.max(0,dist(f,target)-1)):step));
 }
 let runner=null;const pulled=oldMarker?dist(oldMarker,marker):0;
 if(s.attack&&pulled>3&&(s.own.rotation>.55||fam==='arrastre'||fam==='amplitud'))runner=s.us.filter(p=>p!==s.me&&p!==s.holder&&(p.role==='DEL'||p.role==='MED')&&dist(p,old)<26).sort((a,b)=>(b.role==='DEL')-(a.role==='DEL')||dist(a,old)-dist(b,old))[0]||null;
 const line=lastLine(s.foes);
 for(const p of s.us){if(p===s.me||p===s.holder||p.role==='POR')continue;const pos={x:p.x,y:p.y};
  if(s.attack){
   if(p===runner){pos.x=Math.max(oldMarker.x+1,old.x+5);pos.y=oldMarker.y;s.impact.decoy++;}
   else if(dist(p,old)<18&&dist(p,end)>12&&p.role!=='DEF'){pos.x=old.x;pos.y=old.y;}
   else if(p.role==='DEF'&&s.own.cover>.8){pos.x=Math.min(p.x+2,s.ball.x-13);pos.y+=(p.y-34)*.025;}
   else{pos.x+=s.own.direct*3;pos.y+=(p.y-34)*(.035*s.own.width);}
   if(p.role!=='DEF'&&p!==runner)pos.x=Math.min(pos.x,Math.max(line-.4,p.x-3,s.ball.x));
  }else{pos.x-=s.own.compact*2;pos.y+=(s.ball.y-p.y)*.08;}
  Object.assign(p,moveToward(p,pos,Math.min(p===runner?13:5,len*.4+1)));
 }
 if(runner)s.notes.push('Te llevas al #'+marker.n+' y el #'+runner.n+' ataca el hueco que dejó.');
 return runner;
}
function coachEval(s,old,info){const len=info.len,fwd=info.end.x-old.x,wide=Math.abs(info.end.y-34)-Math.abs(old.y-34);let delta=0,why=[];
 const r=s.roleId;
 if(s.attack&&info.release.off)return;
 if(s.attack){
  if(r==='falso9'&&fwd<-4&&info.ally>5){delta+=2;why.push('Cumpliste tu rol de falso nueve: ofreciste apoyo por dentro.')}
  if(r==='ruptura'&&fwd>7){delta+=2;why.push('Atacaste la profundidad que exige tu rol.')}
  if((r==='extremo'||r==='carrilero')&&wide>4){delta+=2;why.push('Diste amplitud según tu función.')}
  if((r==='pivote'||r==='lateral')&&info.end.x<s.ball.x+7&&info.ally>5){delta+=2;why.push('Conservaste el equilibrio detrás del balón.')}
  if(r==='central'&&fwd>12&&s.own.cover>.85){delta-=2;why.push('Abandonaste la cobertura central.')}
 }
 if(info.ally<5){delta-=2;why.push('Ocupaste la misma zona que un compañero.')}
 if(s.attack){if(s.own.id===0&&info.ally>=6&&info.ally<=25&&info.intercept<.55){delta+=2;why.push('Creaste una línea de apoyo para el juego de posición.')}
 if((s.own.id===2||s.own.id===4)&&fwd>7&&!info.offside){delta+=2;why.push('Atacaste la profundidad en transición.')}
 if(s.own.id===3&&wide>5){delta+=2;why.push('Diste amplitud y estiraste al rival.')}
 if(s.own.id===1&&fwd>5&&len>5){delta++;why.push('Ofreciste una salida vertical.')}
 if(s.own.context.startsWith('Protege')&&fwd>12&&info.intercept>.35){delta--;why.push('El técnico pidió conservar la ventaja.')}
 }else if(s.role!=='POR'){if(s.own.id===1&&dist(info.end,s.ball)<5){delta+=2;why.push('Activaste la presión cerca del balón.')}else if(s.own.id!==1&&info.end.x<s.ball.x&&Math.abs(info.end.y-34)<18){delta+=2;why.push('Protegiste el carril interior sin romper el bloque.')}if(info.end.x>s.ball.x+2){delta-=2;why.push('Dejaste espacio a tu espalda.')}}else if(Math.abs(info.end.y-34)<15&&info.end.x<=12){delta++;why.push('Conservaste una posición de portero defendible.')}
 s.trust+=delta;s.notes.push(...why);
}
// ===== Con balón =====
const EXPECT_ACT={through:'el pase al espacio',dribble:'el regate',placed:'el remate colocado',power:'el remate potente',loft:'el envío largo',cross:'el centro'};
const tired=(s,a)=>(s.memory.act||[]).slice(-5).concat(s.act).filter(x=>x===a).length>=2;
// Al recibir: tu marcador se perfila y dos compañeros arrancan.
function openBall(s){
 s.runnerId=null;
 const near=nearest(s.foes.filter(f=>f.role!=='POR'),s.me),d=near?dist(near,s.me):99;s.duel=null;
 if(!s.build&&d<9){const real=pickW(s.rng,{dentro:Math.abs(s.me.y-34)>12?2:1.2,fuera:tired(s,'dribble')?1.6:1,encima:d<3.5?1.8:.7}),seen=told(s,real,Object.keys(STANCE));s.duel={id:near.id,n:near.n,real,told:seen,rel:s.reliability}}
 for(const p of s.us)p.run=null;
 const line=lastLine(s.foes),runs=s.us.filter(p=>p!==s.me&&p.role!=='POR'&&(p.role!=='DEF'||s.own.id===3&&Math.abs(p.y-34)>18)&&dist(p,s.me)<42&&!offside(p,s.me,s.foes)).map(p=>{const x=clamp(p.role==='DEL'?Math.max(p.x+7,Math.min(line+7,p.x+13)):p.x+8,2,101),y=gap(s.foes,x,p.y,p.role==='DEL'?9:7);return {p,x,y,v:threat(s,{x,y})*1.6+Math.min(sep(s.foes,{x,y}),10)*.03-lane(s.me,{x,y},s.foes,21).risk*.25}}).sort((a,b)=>b.v-a.v).slice(0,s.build?2:3);
 runs.forEach(r=>{r.p.run={x:r.x,y:r.y}});
}
function passInfo(s,action,p){
 const from=copy(s.me),dest=action==='through'?(p.run?copy(p.run):{x:clamp(p.x+5,1,103),y:p.y}):copy(p),risk=lane(from,dest,s.foes,action==='through'?21:17).risk,space=sep(s.foes.filter(f=>f.role!=='POR'||f.x<98),dest),len=dist(from,dest),near=dist(from,p);
 const mult=action==='loft'?.34:action==='cross'?.48:action==='through'?.82:1,
  technique=action==='loft'?(len>25?.035:-.10):action==='through'?(dest.x>from.x+5&&(space>3||p.run)?.09:-.12):action==='cross'?(Math.abs(from.y-34)>13&&p.x>84?.08:-.15):action==='wall'?(near<16?.08:-.22):action==='first'?(near<18&&sep(s.foes,s.me)<6?.09:-.11):0;
 const prob=clamp(.94-risk*.72*mult-Math.max(0,len-(action==='loft'?34:20))*.012+(s.stats.pase-65)*.004+s.strength*.025+technique+chemistry(s)*(action==='wall'||action==='first'?.11:.045)+(scoutMatch(s)?.035:0)+s.fit*.03-(EXPECT_ACT[action]&&tired(s,action)?.08:0),.07,.98);
 return {from,dest,risk,space,len,near,prob,offside:offside(p,s.me,s.foes)};
}
function shotInfo(s,action){
 const d=dist(s.me,point(105,34)),space=sep(s.foes,s.me),keeper=s.foes.find(p=>p.role==='POR'),base=shotQuality(s.me,s.foes,s.stats,s.fitness-s.fatigue);
 const adj=(action==='placed'?(d<22&&space>3?.075:-.07):action==='power'?(d>18&&space>4?.045:-.045):action==='chip'?(keeper&&105-keeper.x>5.5&&d<32&&d>9?.16:-.18):0)-(tired(s,action)?.05:0);
 return {d,space,adj,quality:clamp((base+adj*clamp((40-d)/18,.1,1))*.76,.008,.75)};
}
function dribbleTarget(s,dir){
 const out=s.me.y>34?1:-1;
 return dir==='freno'?{x:clamp(s.me.x+1,1,102),y:clamp(s.me.y-out*4,4,64)}:{x:clamp(s.me.x+7,1,102),y:clamp(s.me.y+(dir==='fuera'?out:-out)*4,4,64)};
}
function dribbleProb(s,dir,stance){const n=s.foes.find(f=>f.id===s.duel?.id);if(!n)return 0;return clamp(.52+(STANCE[stance][1]===dir?.22:-.20)+(s.stats.ritmo-68)*.006+s.strength*.02-(tired(s,'dribble')?.12:0)-(dist(n,s.me)<2?.05:0),.08,.93)}
// Al soltarla, la jugada avanza: el que la tiene conduce y los dos equipos se acomodan.
function keepPlaying(s,reason){
 s.linkSteps++;s.phase='follow';s.budget=clamp(s.budget*.86,9,20);s.notes.push(reason);
 const h=s.holder,to={x:clamp(h.x+7,2,97),y:h.y+(34-h.y)*(h.x>74?.25:.08)},free=Math.max(0,Math.min(7,sep(s.foes.filter(f=>f.role!=='POR'),{x:h.x+3,y:h.y})-1.5));Object.assign(h,moveToward(h,to,free));s.ball=copy(h);if(s.viva&&s.flight)s.flight.to=copy(h);
 const line=lastLine(s.foes);for(const p of s.us)if(p!==h&&p!==s.me&&p.role!=='POR')p.x=clamp(p.x+(p.role==='DEF'?2:Math.min(4,Math.max(0,Math.max(line,h.x)-.5-p.x))),2,102);
 for(const f of s.foes)if(f.role!=='POR'){const t=f.x<h.x?{x:f.x+4,y:f.y+(h.y-f.y)*.12}:{x:Math.min(f.x+1.8,99),y:f.y+(h.y-f.y)*.1};Object.assign(f,moveToward(f,t,4))}
 return null;
}
// Cada gesto se convierte en una decisión reproducible. Una sola transición tras pérdida por secuencia.
function setupReto(s,key){
 s.reto=key;
 const position=(p,x,y)=>Object.assign(p,{x,y,run:null});
 if(key==='pared'){
  const group=(list,role,pts)=>list.filter(p=>p.role===role&&p!==s.me).forEach((p,i)=>{if(pts[i])position(p,...pts[i])});
  group(s.us,'DEF',[[38,8],[32,24],[36,42],[43,61]]);
  group(s.us,'MED',[[59,24],[64,48],[58,59]]);
  group(s.us,'DEL',[[79,12],[80,46],[70,60]]);
  group(s.foes,'DEF',[[85,16],[86,27],[88,39],[84,55],[85,61]]);
  group(s.foes,'MED',[[71,19],[76,37],[68,59],[59,34],[69,9]]);
  group(s.foes,'DEL',[[44,12],[51,37],[44,56]]);
  position(s.me,72,30);position(s.foes[0],102,33);s.holder=s.me;s.ball=copy(s.me);s.phase='ball';s.attack=1;s.scenario='entre-lineas';openBall(s);
  s.mission={id:'reto',t:'Combina con un compañero y vuelve a recibir para rematar.',ok:q=>!!(q.flags.passes&&q.history.length&&q.flags.ownShot)};
 }else if(key==='robo'){
  s.mission={id:'reto',t:'Recupera el balón y completa el primer pase.',ok:q=>!!(q.priorSteal&&q.flags.passes)};
 }else if(key==='ruptura'){
  s.mission={id:'reto',t:'Rompe a la espalda en posición legal y termina con un remate.',ok:q=>!!(q.flags.breakLine&&q.flags.ownShot&&!q.impact.offside)};
 }
 s.scenario0=s.scenario;
}
// Al señalar una carrera, el lateral decide si cede su zona o sigue al corredor.
function sendRunner(s,id,target){
 const p=s.us.find(p=>p.id===id&&!p.me&&p.role!=='POR');
 if(!p||s.phase!=='ball'||s.turn>=s.turnMax||!target||!Number.isFinite(target.x)||!Number.isFinite(target.y))return;
 const dest=moveToward(p,target,17);if(dist(dest,p)<2)return;
 const marker=nearest(s.foes.filter(f=>f.role!=='POR'),p);
 const press=nearest(s.foes.filter(f=>f!==marker&&f.role!=='POR'),s.me);
 const from=copy(p),run=dist(from,dest),chase=dist(marker,p)<13&&s.opp.mark+.2*s.opp.press>.57;
 const step=clamp(run*.34,1,5);
 Object.assign(p,moveToward(p,dest,step));
 if(offside(p,s.ball,s.foes)&&!offside(from,s.ball,s.foes))p.x=clamp(Math.max(lastLine(s.foes),s.ball.x,52.5)-.25,1,104);
 const markTarget=chase?{x:p.x+1.4,y:p.y}:{x:marker.x,y:marker.y+(p.y-marker.y)*.12};
 Object.assign(marker,moveToward(marker,markTarget,chase?step*.91:1.6));
 const d=dist(press,s.me);if(d>1.8)Object.assign(press,moveToward(press,s.me,Math.min(d-1.6,1.3+s.opp.press*1.6)));
 s.turn++;s.fatigue+=.7;s.act.push('run');s.flags.routes=(s.flags.routes||0)+1;
 openBall(s);p.run=dest;s.runnerId=p.id;
 s.notes.push('El #'+p.n+' arranca. '+(chase?'El #'+marker.n+' lo sigue. Aprovecha el hueco.':'Su marcador conserva la zona. Busca el pase por delante.'));
}
function counter(s,r){
 if(!s.viva||s.role==='POR'||s.set||s.flags.transition||!s.attack||!r.lost||!s.flight||s.flight.ok||r.impact?.offside)return false;
 const cut=nearest(s.foes.filter(f=>f.role!=='POR'),s.flight.to);
 if(!cut||dist(cut,s.me)>30)return false;
 s.flags.transition=true;s.flags.loss=r.t;s.flags.lostByMe=r.t!=='Pase cortado';s.scenario='contra-rival';
 s.holder=cut;s.ball=copy(cut);s.flight.to=copy(cut);s.attack=0;s.phase='move';s.build=false;s.defSteps=0;
 s.turn=0;s.call=null;s.duel=null;s.runnerId=null;s.expect=null;s.budget=clamp(10+(s.stats.ritmo-55)*.12,9,16);
 for(const p of s.us)p.run=null;
 s.notes.push(r.t+'. El #'+cut.n+' sale a la contra. '+(dist(cut,s.me)<9?'Puedes llegar a presionar.':'Cierra el pase interior antes de perseguirlo.'));
 setIntent(s);return true;
}
function bestTiming(s,to){
 const v=preview(s,to);if(!s.attack)return 'normal';
 return ['normal','temprano','tarde'].map(id=>{const r=releaseInfo(s,v.end,id);return {id,q:(r.off?-1:0)+r.sync}}).sort((a,b)=>b.q-a.q)[0].id;
}
// Objetivo en la portería. y recorre el ancho real, z la altura del tiro.
function finishInfo(s,aim){
 const y=clamp(aim.y,30.34,37.66),z=clamp(aim.z,0,2.44),corner=Math.abs(y-34)/3.66;
 const gk=s.foes.find(p=>p.role==='POR'),d=dist(s.me,point(105,34));
 const reach=Math.abs(gk.y-y),window=lane(s.me,point(105,y),s.foes.filter(p=>p!==gk),24).risk;
 const skill=clamp((s.stats.tiro-48)/50,.1,1);
 const precision=clamp(.97-Math.max(0,corner-.67)*(.91-skill*.45)-Math.max(0,z-1.7)*(.29-skill*.16)-Math.max(0,d-17)*.009,.35,.99);
 const base=shotInfo(s,d>19?'power':'placed').quality;
 const q=clamp(base*(.66+clamp(reach,0,5)*.15+(z<.48||z>1.7?.09:0)-window*.25)*precision,.004,.89);
 return {y,z,d,quality:q,precision,window};
}
function finishAt(s,target){
 if(!target||!Number.isFinite(target.y)||!Number.isFinite(target.z)||s.build)return;
 const a=finishInfo(s,target),roll=s.rng(),goal=roll<a.quality,out=roll>a.precision;
 const y=out&&a.z<=1.7?(a.y<34?29:39):a.y;
 const gk=s.foes.find(p=>p.role==='POR');s.flags.shot=true;s.flags.ownShot=true;s.fatigue+=2;const shot=a.d>19?'power':'placed';s.act.push(shot);recordAdvice(s,shot);
 gk.y=clamp(gk.y+clamp(a.y-gk.y,-(goal?1.1:3.5),goal?1.1:3.5),30.6,37.4);
 s.flight={from:copy(s.me),to:point(goal||out?105:gk.x,y),shot:true,height:a.z,ok:goal};
 return result(s,{ok:goal,goal,t:goal?'¡Gol!':out?'Fuera':'Parada rival',txt:'Remate '+(a.z>1.7?'alto':a.z<.72?'raso':'a media altura')+(a.y<32.8?' a la izquierda':a.y>35.2?' a la derecha':' al centro')+' desde '+Math.round(a.d)+' m. '+(goal?'Superaste al portero.':out?'Buscaste demasiado la esquina.':'El portero llegó al disparo.'),tag:a.d>20?'lejano':'definicion',quality:a.quality});
}
function step(s,e){
 if(s.result)return s.result;
 const phase=s.phase,before=s.attack;
 s.flight2=null;s.flight=null;
 if(s.viva&&phase==='ball'&&e.action==='runner'){sendRunner(s,e.id,e.target);return}
 if(s.viva&&phase==='ball'&&e.action==='aim')return finishAt(s,e.target);
 if(phase==='move'){
  if(s.viva&&s.attack&&e.action==='holdshape'){s.phase='follow';return evaluate(s,'holdshape')}
  if(!e.target||!Number.isFinite(e.target.x)||!Number.isFinite(e.target.y))return;
  if(s.viva&&s.attack&&['return','space','decoy'].includes(e.call))s.call=e.call;
  runMove(s,e.target,e.timing||bestTiming(s,e.target));
 }else evaluate(s,e.action,e.target);
 if(!s.viva||s.result)return s.result;
 if(!before&&s.attack&&s.phase==='ball'){
  s.turn=0;s.flags.wonBack=!!s.flags.transition;s.budget=16;
  if(s.flags.wonBack)s.notes.push('¡Recuperaste la pelota! Busca al compañero libre.');
 }
 if(phase==='move'&&s.phase==='ball'){s.turn=0;s.runnerId=null}
 if(s.phase==='support'||s.phase==='follow'){
  if(s.phase==='support')s.linkSteps++;
  if(s.linkSteps>=4){s.phase='follow';return evaluate(s,'holdshape')}
  s.phase='move';s.call='return';s.budget=clamp(s.budget,12,20);
 }
 return s.result;
}
function defensiveAdvice(s,action){
 const gap=Math.round(dist(s.me,s.holder));
 const reason={
  press:'Sal al poseedor en diagonal para quitarle el pase por dentro.',
  intercept:'Ataca la línea de pase cuando arme la pierna. Si sales antes, puede regatearte.',
  delay:'Acompáñalo de perfil hasta que llegue una ayuda. Evita meter el pie de frente.',
  mark:'Ponte entre el receptor y la portería y vigila el pase con el rabillo del ojo.',
  block:'Cierra la trayectoria a portería y mantén los pies en el suelo por si amaga.',
  cover:'Retrocede de perfil para poder correr con el delantero si filtran el pase.',
  close:'Acorta el ángulo con pasos cortos. Frena antes de que pueda regatearte.',
  hold:'Aguanta de pie para poder reaccionar si la pica o cambia de palo.',
  sweep:'Llega antes que el segundo atacante y corta la entrega.',
  catch:'Asegura el balón contra el pecho para evitar una segunda ocasión.',
  parry:'Orienta el rechazo hacia la banda para que nadie remate de frente.'
 };
 return 'El #'+s.holder.n+' está a '+gap+' m. '+reason[action];
}
function recommend(s){
 if(s.set&&s.phase==='set'){const o=s.set.options.slice().sort((a,b)=>b.p[s.set.told]-a.p[s.set.told])[0];return {type:'action',action:o.id,label:o.n,text:s.attack?'Si mantienen esa colocación, esta opción aprovecha el hueco.':'Si ejecutan lo que están mostrando, esta opción protege mejor la portería.'}}
 if(s.phase==='move'){const ranked=rankChoices(s),c=ranked.find(x=>!x.info.offside)||ranked[0];return {type:'move',label:c.n,text:c.desc+'.'+(s.expect&&s.attack?' Ya esperan '+FAMILY[s.expect]+': cambia.':'')+(c.info.preferred==='temprano'?' Pide el pase antes de cruzar la línea.':c.info.preferred==='tarde'?' Primero regresa a posición legal. Pide el pase tarde.':''),target:c.target,timing:c.info.preferred}}
 if(s.phase==='follow'||s.phase==='support'){const last=s.linkSteps>=3,go=s.attack&&s.holder.x>s.me.x+4&&s.role!=='DEF';return {type:'action',action:last?'holdshape':go?'space':'return',label:last?'Mantener estructura':go?'Pedir al espacio':'Pedir devolución',text:last?'Deja que tu compañero termine la acción.':go?'La jugada ya te pasó: rompe hacia el área.':'Sal de la sombra del marcador y vuelve a ofrecerte.'}}
 if(s.phase==='defend'){const gk=s.role==='POR',acts=gk?['close','hold','sweep','catch','parry']:['press','intercept','delay','mark','block','cover'],best=acts.map(a=>[a,gk?gkQuality(s,a,s.told):defenseQuality(s,a,s.told)]).sort((a,b)=>b[1]-a[1])[0][0];
  return {type:'action',action:best,label:DEF_NAMES[best],text:defensiveAdvice(s,best)}}
 if(s.phase==='ball'){
  const shot=s.build?null:['placed','power','chip'].map(a=>[a,shotInfo(s,a).quality]).sort((a,b)=>b[1]-a[1])[0],calm=s.own.context.startsWith('Protege');
  let best=null;for(const {p} of options(s))for(const a of ['pass','through','loft','cross']){if(a==='through'&&!p.run||a==='cross'&&(s.build||Math.abs(s.me.y-34)<=13||p.x<84))continue;const i=passInfo(s,a,p),v=i.prob*(threat(s,i.dest)*(a==='pass'?.85:1)+.16+clamp((i.dest.x-s.me.x)/30,-.5,1)*.10*(.5+s.own.direct))-(1-i.prob)*(calm?.34:.2);if(!best||v>best.v)best={v,p,a,i}}
  if(shot&&shot[1]>(calm?.27:.19)&&shot[1]>=(best?best.i.prob*threat(s,best.i.dest)*.5:0))return {type:'action',action:shot[0],label:{placed:'Remate colocado',power:'Remate potente',chip:'Vaselina'}[shot[0]],text:'Tienes ángulo. Pégale antes de que te cierren.'};
  if(s.duel&&s.turn<s.turnMax&&s.me.x>62&&(!best||best.i.prob<.62||best.v<.24)){const dir=STANCE[s.duel.told][1];if(dribbleProb(s,dir,s.duel.told)>.62)return {type:'action',action:'dribble',target:dir,label:DRIB[dir],text:STANCE[s.duel.told][0]+': vete por el otro lado.'}}
  if(best)return {type:'pass',id:best.p.id,action:best.a,label:PASS_NAMES[best.a]+' al #'+best.p.n,text:best.a==='through'?'Está arrancando a la espalda.':best.i.dest.x>s.me.x+6?'Avanza y tiene sitio.':'Es la salida segura.'};
  return {type:'action',action:'shield',label:'Proteger balón',text:'No tienes una salida clara; espera que aparezca otro apoyo.'};
 }
 return null;
}
const DEF_NAMES={press:'Presionar',intercept:'Interceptar',delay:'Contener',mark:'Seguir marca',block:'Bloquear',cover:'Tapar la espalda',tackle:'Entrada',close:'Cerrar salida',hold:'Aguantar',sweep:'Anticipar',catch:'Blocar',parry:'Desviar'};
const PASS_NAMES={pass:'Pase raso',through:'Pase al espacio',loft:'Envío largo',wall:'Pared',cross:'Centro',first:'Pase de primera'},DRIB={fuera:'Regate por fuera',dentro:'Regate por dentro',freno:'Frenar y recortar'};
function recordAdvice(s,action,target,timing){const r=recommend(s);if(!r)return;
 s.adviceCount++;const yes=r.type==='move'&&action==='move'&&target&&!preview(s,target,timing).release.off&&dist(preview(s,target).end,preview(s,r.target).end)<4||r.type==='action'&&r.action===action&&(!r.target||r.target===target)||r.type==='pass'&&r.id===target&&r.action===action;
 if(yes)s.adviceTaken++;
}
function trace(s,from,to){s.passTrace={from:copy(from),to:copy(to)};s.flight={from:copy(from),to:copy(to),ok:true}}
function result(s,r){
 if(counter(s,r))return null;
 if(s.flags.transition){
  r={...r,transition:true,wonBack:!!s.flags.wonBack,loss:s.flags.loss,routeCount:s.flags.routes||0};
  if(!s.flags.wonBack&&!r.steal&&s.flags.lostByMe)r.lost=true;
  r.txt=s.flags.loss+'. '+(s.flags.wonBack?'Recuperaste la posesión. ':'')+r.txt;
 }
 const base={...r,save:!!(r.save||s.priorSave),steal:!!(r.steal||s.priorSteal)};let mission=null;
 if(s.mission){const ok=!!s.mission.ok(s,base);mission={id:s.mission.id,t:s.mission.t,ok};if(ok)s.trust+=2}
 s.result={...base,routes:s.flags.routes||0,received:s.history.length,passes:s.flags.passes||0,released:!!s.flags.released,adviceTaken:s.adviceTaken,adviceCount:s.adviceCount,scenario:s.scenario0,situation:situation({...s,scenario:s.scenario0})[0],trust:s.trust,fatigue:Math.round(s.fatigue*(s.prep?.focus?.85:1)),notes:s.notes.slice(-2),impact:{...s.impact},role:s.roleName,coach:s.own.coach,tag:r.tag||s.tag,mission,habits:{move:s.moves,act:s.act,scen:[s.scenario0],mission:s.mission?[s.mission.id]:[]},tactical:true};s.phase='done';return s.result}
function runMove(s,target,timing=s.call==='space'?'temprano':'normal'){
 if(s.phase!=='move')return;s.flight=null;
 recordAdvice(s,'move',target,timing);const old=copy(s.me),info=preview(s,target,timing),fam=info.len>2.5?family(s,info.end):null,guess=fam&&s.expect===fam,surprise=!!(fam&&s.expect&&!guess);
 // The release snapshot is taken before the final acceleration for timed runs.
 const release=info.release.at;
 const lineAtRelease=s.foes.map(p=>({...p}));
 const before=sep(s.foes,old),runner=reaction(s,info.end,fam);s.run={from:old,to:copy(s.me),release};
 if(fam&&s.attack)s.moves.push(fam);
 s.fatigue+=1+info.len*.18;coachEval(s,old,info);
 s.impact.space=Math.round((sep(s.foes,s.me)-before)*10)/10;
 if(!s.attack){s.phase='defend';return;}
 if(guess)s.notes.push('Te estaban esperando: ya conocen '+FAMILY[fam]+'.');
 if(surprise){s.flags.surprise=true;s.notes.push('Tu marcador esperaba '+FAMILY[s.expect]+' y llega tarde.')}
 const candidates=s.us.filter(p=>p!==s.holder&&p.role!=='POR').map(p=>{
   const risk=lane(s.ball,p,s.foes).risk,space=sep(s.foes,p),len=dist(s.ball,p);
   const adv=p.x-s.ball.x,legal=!offside(p===s.me?release:p,s.ball,lineAtRelease);
   const value=(1-risk)*.50+clamp(space/14,0,1)*.22+clamp(adv/24,0,1)*s.own.direct*.34-Math.max(0,len-26)*.008+threat(s,p)*.25+(p===runner?.17:0)+(p===s.me?.16+chemistry(s)*.15+(s.call==='return'?.13:s.call==='space'&&adv>5?.19:0)+(scoutMatch(s)?.04:0):0);
   return {p,risk,space,len,adv,legal,value};
 }).filter(x=>x.legal&&x.len<47).sort((a,b)=>b.value-a.value);
 const decoy=s.viva&&s.call==='decoy';
 const best=candidates.find(x=>!decoy||x.p!==s.me),mine=candidates.find(x=>x.p===s.me);
 s.lastMoveOff=!mine&&offside(release,s.ball,lineAtRelease);
 if(s.lastMoveOff){s.impact.offside++;s.notes.push('Estabas adelantado. Tu compañero busca otra opción.');s.trust--;}
 if(!best||best.value<.23){s.notes.push('No hay una línea de pase segura.');s.phase='support';return}
 // A run can benefit another player. Being offside alone is not an offence.
 const requested=s.viva&&(s.call==='return'||s.call==='space');
 const free=candidates.find(x=>x.p===runner&&x.risk<.54&&x.space>2.5);
 const chosen=decoy?(free||best):mine&&mine.risk<(requested?.88:.82)&&mine.space>1.2&&mine.value>=best.value-(requested?.40:.24)?mine:best;
 const chance=clamp(.96-chosen.risk*.5-Math.max(0,chosen.len-24)*.010-(chosen.space<2?.10:0)+(s.stats.pase-65)*.001+chemistry(s)*.06+(scoutMatch(s)?.04:0)+s.fit*.03+(chosen===mine?info.release.sync+(guess?-.09:surprise?.05:0):0),.12,.98);
 if(s.rng()>chance){if(chosen===mine&&info.release.sync<-.03)s.notes.push(info.release.arrival<0?'El balón llegó antes que tú. Prueba pedirlo más tarde.':'El marcador ganó tiempo mientras esperabas el balón.');s.trust--;const cut=nearest(s.foes,chosen.p);s.flight={from:copy(s.ball),to:copy(cut),ok:false};return result(s,{ok:false,lost:true,t:'Pase cortado',txt:'El #'+s.holder.n+' intentó progresar, pero el #'+cut.n+' rival cerró la trayectoria.',tag:'pase'});}
 trace(s,s.ball,chosen.p);s.ball=copy(chosen.p);s.holder=chosen.p;s.impact.possessions++;s.call=null;
 if(chosen.adv>7)s.impact.lines++;
 if(chosen.p!==s.me){
  const created=chosen.p===runner,quality=shotQuality(chosen.p,s.foes,{tiro:70},s.fitness),shoots=chosen.p.x>80&&quality>.16&&s.rng()<.6;
  if(created){s.flags.released=true;s.trust+=2;}
  if(shoots){s.flags.shot=true;const teamGoal=s.rng()<quality*(created?1:.8);s.flight2={from:copy(chosen.p),to:point(105,34+(s.rng()-.5)*6),shot:true,ok:teamGoal};
   return result(s,{ok:true,teamGoal,tag:'pase',t:teamGoal?'¡Gol colectivo!':'Ocasión del equipo',txt:(created?'Arrastraste al marcador y el #'+chosen.p.n+' aprovechó el hueco. ':'El #'+chosen.p.n+' encontró sitio para rematar. ')+(teamGoal?'¡Terminó en gol!':'El portero evita el gol.')});}
  if(s.linkSteps<(s.viva?3:2))return keepPlaying(s,'El #'+chosen.p.n+' recibe y avanza. La jugada sigue.');
  return result(s,{ok:true,tag:'pase',t:created?'Desmarque de arrastre':'El equipo progresa',txt:created?'Te llevaste al marcador y el #'+chosen.p.n+' recibió libre.':'El #'+chosen.p.n+' tenía una línea de pase mejor que la tuya.'});
 }
 if(s.reto==='ruptura'&&!info.release.off&&info.end.x>info.release.line)s.flags.breakLine=true;
 s.phase='ball';s.flags.space=Math.max(s.flags.space,chosen.space);s.notes.push('Recibes con '+Math.round(chosen.space)+' m de ventaja.');s.history.push('Recepción válida');openBall(s);
}
// Restore decisions by replaying the same seeded play. No duplicated player references in JSON.
function replay(o,events){
 const s=create(o);
 if(!Array.isArray(events)||events.length>36)return s;
 for(const e of events){
  if(!e||s.result||s.phase!==e.phase)break;
  if(e.target&&typeof e.target!=='string'&&!(Number.isFinite(e.target.x)&&Number.isFinite(e.target.y))&&!(e.action==='aim'&&Number.isFinite(e.target.y)&&Number.isFinite(e.target.z)))break;
  step(s,e);
 }
 return s;
}
function options(s){const me=s.me;if(s.phase==='ball'){
 const teammates=s.us.filter(p=>p!==me&&(p.role!=='POR'||me.x<45)&&!offside(p,me,s.foes)).map(p=>{const risk=lane(me,p,s.foes).risk;return {p,risk,space:sep(s.foes,p),run:p.run||null};}).sort((a,b)=>(a.risk+dist(me,a.p)*.008-(a.run?.35:0)-threat(s,a.p)*.3)-(b.risk+dist(me,b.p)*.008-(b.run?.35:0)-threat(s,b.p)*.3));
 return teammates;
 }return [];}
// ===== Sin balón =====
function gkBase(s,at=s.me){const ball=s.holder,aim=34+(ball.y-34)*.28,ideal=clamp(ball.x*.22,3,11);return .74-Math.abs(at.y-aim)*.038-Math.abs(at.x-ideal)*.022+(s.stats.reflejos-65)*.005}
function gkQuality(s,a,intent=s.intent){const ball=s.holder,err=Math.abs(s.me.y-(34+(ball.y-34)*.28));
 return clamp(gkBase(s)+(SHOTS[intent]?.[2][a]||0)+(a==='close'&&ball.x<14?.06:0)+(a==='sweep'?(s.me.x>9&&ball.x<20?.06:-.06):0)+(a==='catch'&&err>7?-.08:0)+(a==='parry'&&err>7?.05:0)+(s.scenario==='mano-a-mano'?-.10:s.scenario==='disparo-lejano'?.08:0)+s.strength*.015-s.defSteps*.10,.08,.95)}
function defenseQuality(s,a,intent=s.intent,at=s.me){
 const ball=s.holder,d=dist(at,ball),goal=point(0,34),rc=s.foes.filter(p=>p!==ball&&p.role!=='POR'&&p.x<ball.x+6).sort((x,y)=>dist(x,at)*.7+dist(x,goal)*.3-(dist(y,at)*.7+dist(y,goal)*.3))[0]||ball;
 const laneBlock=segDist(at,ball,rc).d,goalBlock=segDist(at,ball,goal).d,cover=at.x<ball.x+.5;
 const q=a==='tackle'?.84-d*.12+(s.stats.defensa-65)*.006:a==='intercept'?.80-laneBlock*.10+(cover?.02:-.15):a==='block'?.78-goalBlock*.09-Math.max(0,d-9)*.03+(cover?.03:-.16):a==='mark'?.80-dist(at,rc)*.07+(cover?.04:-.1):a==='delay'?.76-Math.abs(d-5)*.045+(cover?.05:-.15):a==='press'?.72-d*.065+(s.stats.defensa-65)*.005:.74-Math.min(laneBlock,goalBlock)*.05-Math.max(0,d-14)*.02+(cover?.05:-.16);
 return clamp(q+(INTENT[intent]?.[2][a]||0)+(s.stats.defensa-68)*.003+s.strength*.025+(scoutMatch(s)?.05:0)+s.fit*.02-s.defSteps*.05,.05,.94);
}
function defend(s,action){
 const ball=s.holder,truth=s.role==='POR'?SHOTS:INTENT,mod=truth[s.intent][2][action]||0,hit=mod>=.09;
 s.act.push(action);if(hit)s.flags.read=true;
 const seen=truth[s.intent][0].toLowerCase(),fooled=s.told!==s.intent,why=(fooled?'Te engañó: ':'')+(hit?'Leíste bien: '+seen+'.':mod<-.05?'Mala lectura: '+seen+'.':'Al final: '+seen+'.');
 if(s.role==='POR'){
  const p=gkQuality(s,action),saved=s.rng()<p;s.fatigue+=2;s.flight={from:copy(ball),to:saved?copy(s.me):point(0,34+(s.me.y>34?-2.6:2.6)),shot:true,ok:!saved};
  if(saved&&['catch','sweep','hold'].includes(action)&&s.rng()<.6){s.priorSave=true;s.build=true;s.attack=1;s.phase='ball';s.holder=s.me;s.ball=copy(s.me);s.notes.push(why+' El balón es tuyo: decide cómo salir.');openBall(s);return null;}
  if(saved&&s.defSteps<1&&(action==='parry'||action==='close')&&s.rng()<.3){s.priorSave=true;s.defSteps++;const f=s.foes.filter(x=>x!==ball&&x.role!=='POR').sort((a,b)=>dist(a,s.me)-dist(b,s.me))[0];Object.assign(f,{x:clamp(f.x,8,14),y:clamp(f.y,22,46)});s.holder=f;s.ball=copy(f);s.budget=8;s.scenario='mano-a-mano';setIntent(s);s.phase='move';s.notes.push(why+' ¡Rechace! El #'+f.n+' llega al segundo remate.');return null}
  return result(s,{ok:saved,save:saved,big:saved&&p<.5,conceded:!saved,t:saved?'¡Atajada!':'Gol rival',txt:why+' '+(saved?({catch:'Blocas el balón.',parry:'Desvías el remate lejos de la portería.',sweep:'Llegas antes que él.'}[action]||'Cierras el ángulo y evitas el gol.'):'Tu colocación y tu elección dejaron portería libre.'),tag:'parada'});
 }
 const d=dist(s.me,ball),cover=s.me.x<ball.x,press=action==='press'||action==='tackle',q=defenseQuality(s,action);
 if(press&&d>6){s.trust--;s.notes.push('Saliste a presionar desde demasiado lejos.')}
 if(!press&&cover)s.trust++;
 const ok=s.rng()<q,foul=action==='tackle'&&!ok&&s.rng()<clamp(.20+d*.04,.2,.65);s.fatigue+=press?3:1;
 if(ok&&(press||action==='intercept')){
  s.priorSteal=true;if(s.linkSteps<(s.viva?4:2)){s.attack=1;s.phase='ball';s.flight={from:copy(ball),to:copy(s.me),ok:true};s.holder=s.me;s.ball=copy(s.me);s.scenario='contra';s.notes.push(why+' ¡Balón recuperado! El rival está descolocado.');openBall(s);return null}
 }
 if(ok&&s.defSteps<1&&s.rng()<.45){ // aguantaste: el rival reinicia por otro lado
  s.defSteps++;const f=s.foes.filter(x=>x!==ball&&x.role!=='POR'&&dist(x,ball)<30).sort((a,b)=>dist(a,s.me)-dist(b,s.me))[1]||ball;trace(s,ball,f);s.passTrace=null;s.holder=f;s.ball=copy(f);s.budget=clamp(s.budget*.8,9,17);setIntent(s);s.phase='move';s.notes.push(why+' Le cierras el camino y la mueven al #'+f.n+'.');return null}
 if(!ok&&!foul&&s.defSteps<2&&ball.x>16&&s.rng()<.6){ // te superan, pero aún puedes llegar
  s.defSteps+=2;const to=moveToward(ball,point(8,34+(ball.y-34)*.6),11);s.flight={from:copy(ball),to:copy(to),ok:true};Object.assign(ball,to);s.ball=copy(to);for(const p of s.us)if(p!==s.me&&p.role!=='POR'&&p.x>to.x-4)p.x=clamp(p.x-6,3,103);for(const p of s.foes)if(p!==ball&&p.role==='DEL')p.x=clamp(p.x-6,4,103);
  s.budget=clamp(s.budget*.85,10,18);setIntent(s);s.phase='move';s.notes.push(why+' Te supera, pero todavía puedes corregir.');return null}
 const conceded=!ok&&!foul&&s.rng()<clamp((.30+(1-q)*.5)*clamp(1.35-ball.x/62,.1,1.15),.04,.7);
 if(conceded)s.flight={from:copy(ball),to:point(0,34+(s.rng()-.5)*5),shot:true,ok:true};
 return result(s,{ok,steal:ok&&(press||action==='intercept'),foul,committedFoul:foul,yellow:foul&&s.rng()<.45,conceded,t:foul?'Entrada a destiempo':ok?'Ataque contenido':conceded?'Gol rival':'El rival supera tu zona',txt:why+' '+(ok?'Tapaste el camino y el ataque muere ahí.':conceded?'El espacio que dejaste acabó en gol.':foul?'Llegas tarde y es falta.':'El rival avanza, pero tu equipo despeja.'),tag:press?'robo':'bloqueo'});
}
function evaluate(s,action,target){if(s.phase==='done')return s.result;
 s.flight=null;recordAdvice(s,action,target);
 if(s.phase==='set')return playSet(s,action);
 if(s.phase==='follow'||s.phase==='support'){
   if(action==='return'||action==='space'||action==='reposition'){if(s.linkSteps>=3)return evaluate(s,'holdshape');s.linkSteps++;s.call=action==='return'?'return':action==='space'?'space':null;s.phase='move';s.budget=clamp(s.budget,9,18);s.notes.push(action==='return'?'Pides el balón al pie.':action==='space'?'Pides el balón al espacio: ajusta la carrera.':'Buscas otro sitio sin exigir el balón.');return null;}
   if(action==='holdshape'){const p=s.holder,quality=shotQuality(p,s.foes,{tiro:69},s.fitness),shot=p.x>78&&quality>.12,teamGoal=shot&&s.rng()<quality*.6;if(shot){s.flags.shot=true;s.flight={from:copy(p),to:point(105,34+(s.rng()-.5)*6),shot:true,ok:teamGoal}}s.trust+=s.own.cover>.8?1:0;return result(s,{ok:true,teamGoal,t:teamGoal?'¡Gol colectivo!':shot?'Ocasión del equipo':'Estructura conservada',txt:teamGoal?'Mantienes el equilibrio y el #'+p.n+' culmina el ataque.':shot?'El #'+p.n+' remata, pero no entra.':'Mantienes tu sitio y el equipo circula con seguridad.',tag:'pase'});}
   return null;
 }
 if(s.phase==='ball'){
   if(['shoot','placed','power','chip'].includes(action)){
    if(s.build)return null;
    const {d,adj,quality}=shotInfo(s,action),goal=s.rng()<quality;s.act.push(action);s.flags.shot=true;s.flags.ownShot=true;s.fatigue+=action==='power'?3:2;if(quality<.13&&s.own.context.startsWith('Protege'))s.trust--;
    const miss=s.rng();s.flight={from:copy(s.me),to:point(105,goal?34+(s.rng()<.5?-2.8:2.8):miss<.5?34+(s.rng()-.5)*4:34+(s.rng()<.5?-6:6)),shot:true,ok:goal};
    const tech={shoot:'Remate',placed:'Remate colocado',power:'Remate potente',chip:'Vaselina'}[action];
    return result(s,{ok:goal,goal,t:goal?'¡Gol!':tech+' sin gol',txt:tech+' desde '+Math.round(d)+' m: '+(goal?'el balón entra.':miss<.5?'el portero lo saca.':'se va fuera por poco.')+(adj<-.04?' No era la mejor técnica para esa posición.':''),tag:action==='chip'?'vaselina':d>20?'lejano':'definicion',quality});
   }
   if(PASS_NAMES[action]){
    const p=s.us.find(p=>p.id===target);if(!p||p===s.me)return null;s.act.push(action);
    const {from,dest,space,near,prob,offside:off}=passInfo(s,action,p);
    if(off){s.trust-=2;s.impact.offside++;return result(s,{ok:false,lost:true,t:'Fuera de juego',txt:'El receptor estaba adelantado cuando soltaste el pase.',tag:'pase'});}
    s.fatigue+=action==='loft'||action==='cross'?2:1;
    if(s.rng()>prob){s.trust--;const cut=nearest(s.foes.filter(p=>p.role!=='POR'),{x:(from.x+dest.x)/2,y:(from.y+dest.y)/2});s.flight={from,to:copy(cut),ok:false};return result(s,{ok:false,lost:true,t:'Intercepción',txt:PASS_NAMES[action]+' al #'+p.n+': el #'+cut.n+' rival lo corta. Tenías un '+Math.round(prob*100)+' % de acierto.',tag:'pase'});}
    s.flags.passes=(s.flags.passes||0)+1;trace(s,from,dest);Object.assign(p,dest);p.run=null;s.ball=copy(p);s.holder=p;s.impact.possessions++;
    const toward=p.x>from.x+5;if(toward){s.flags.forward=true;s.impact.lines++;if(s.own.direct>.65)s.trust++;}
    if(s.reto==='robo'&&s.priorSteal)return result(s,{ok:true,t:'Robo y salida',txt:'Recuperaste y encontraste al #'+p.n+' con '+Math.round(space)+' m de espacio. El equipo sale de la presión.',tag:'robo'});
    if(action==='wall'&&s.chain<1&&near<24&&!s.build){s.chain++;if(s.viva)s.linkSteps++;s.call='return';s.budget=clamp(s.budget*.7,8,15);s.phase='move';s.notes.push('Pared en marcha: desmárcate y te la devuelve.');return null;}
    const quality=shotQuality(p,s.foes,{tiro:69},s.fitness),shoots=!s.build&&p.x>78&&quality>.12,assist=shoots&&s.rng()<clamp(quality*(action==='cross'?.6:action==='through'?.62:.5),0,.6);
    if(shoots){s.flags.shot=true;s.flight2={from:copy(p),to:point(105,34+(s.rng()-.5)*6),shot:true,ok:assist};return result(s,{ok:true,assist,t:assist?'¡Asistencia!':'Pase de gol',txt:PASS_NAMES[action]+' al #'+p.n+'. '+(assist?'Controla y marca.':'Remata, pero el portero responde.'),tag:'pase',quality})}
    if(!s.build&&s.linkSteps<(s.viva?3:2))return keepPlaying(s,PASS_NAMES[action]+' al #'+p.n+', que avanza. Vuelve a ofrecerte.');
    return result(s,{ok:true,t:toward?'Progresión':'Posesión conservada',txt:PASS_NAMES[action]+' al #'+p.n+'. '+(toward?'Superaste una línea rival.':'Conservaste el balón.')+' Recibe con '+Math.round(space)+' m de espacio.',tag:'pase',quality});}
   if(action==='shield'){
    const space=sep(s.foes,s.me),prob=clamp(.55+space*.035+(s.stats.fisico||65)*.004-.2,.15,.93),ok=s.rng()<prob;s.fatigue+=2;s.act.push(action);if(ok)s.trust++;else s.trust--;
    return result(s,{ok,lost:!ok,t:ok?'Balón protegido':'Pérdida bajo presión',txt:ok?'Protegiste el balón hasta que aparecieron apoyos.':'El rival ganó el duelo físico.',tag:'pase'});
   }
   if(s.turn>=s.turnMax)return null;
   if(action==='dribble'){
    const n=s.foes.find(f=>f.id===s.duel?.id);if(!n||!DRIB[target])return null;const prob=dribbleProb(s,target,s.duel.real),lied=s.duel.real!==s.duel.told;s.turn++;s.act.push('dribble');s.fatigue+=3;
    if(s.rng()>prob){s.trust--;s.flight={from:copy(s.me),to:copy(n),ok:false};return result(s,{ok:false,lost:true,t:'Regate fallido',txt:DRIB[target]+': '+(lied?'el #'+n.n+' te engañó con su postura.':'el #'+n.n+' aguantó y te la quitó.'),tag:'robo'})}
    const out=s.me.y>34?1:-1,to=dribbleTarget(s,target);const back=copy(s.me);Object.assign(s.me,{x:clamp(to.x,1,102),y:to.y});s.ball=copy(s.me);
    Object.assign(n,target==='freno'?{x:clamp(back.x+6,1,103),y:clamp(back.y+out*4,3,65)}:{x:back.x-1,y:back.y});const help=nearest(s.foes.filter(f=>f!==n&&f.role!=='POR'),s.me);if(help)Object.assign(help,moveToward(help,{x:s.me.x+3,y:s.me.y},3));
    s.impact.lines++;s.trust++;s.notes.push('¡Regate! El #'+n.n+' se queda atrás.');s.run={from:back,to:copy(s.me)};openBall(s);return null;
   }
   if(action==='pause'){ // la pausa: atraes rivales mientras los tuyos ganan metros
    const near=nearest(s.foes.filter(f=>f.role!=='POR'),s.me),d=dist(near,s.me),lose=clamp(.30-d*.045-((s.stats.fisico||65)-65)*.004,.02,.4);s.turn++;s.fatigue+=1;s.act.push('pause');
    if(s.rng()<lose){s.trust--;s.flight={from:copy(s.me),to:copy(near),ok:false};return result(s,{ok:false,lost:true,t:'Te comen la espalda',txt:'Esperaste un segundo de más y el #'+near.n+' te robó el balón.',tag:'robo'})}
    for(const p of s.us)if(p.run)Object.assign(p,moveToward(p,p.run,dist(p,p.run)*.55));
    s.foes.filter(f=>f.role!=='POR').sort((a,b)=>dist(a,s.me)-dist(b,s.me)).slice(0,2).forEach(f=>Object.assign(f,moveToward(f,s.me,Math.min(3.5,Math.max(0,dist(f,s.me)-1.6)))));
    s.notes.push('Aguantas el balón: atraes a dos y tus compañeros ganan metros.');openBall(s);return null;
   }
   if(action==='carry'){const from=copy(s.me),end=moveToward(s.me,target||point(s.me.x+7,s.me.y),8),risk=lane(s.me,end,s.foes).risk,near=sep(s.foes,end);s.fatigue+=3;s.turn++;s.act.push('carry');if(s.rng()<clamp(risk*.45+(near<2.8?.32:.04)-(s.stats.ritmo-60)*.004-s.strength*.022,.03,.9)){s.trust--;s.flight={from,to:end,ok:false};return result(s,{ok:false,lost:true,t:'Pérdida en conducción',txt:'Te metiste entre rivales y te quitaron el balón.',tag:'robo'});}reaction(s,end);s.ball=copy(s.me);s.run={from,to:copy(s.me)};s.notes.push('Avanzas '+Math.round(dist(from,end))+' m con el balón controlado.');openBall(s);return null;}
   return null;
 }
 if(s.phase==='defend')return DEF_NAMES[action]?defend(s,action):null;
 return null;
}
root.TACTICA={STYLES,PROFILES,ROLE,SHAPES,SITUATIONS,ADJUST,SETS,DEF_NAMES,PASS_NAMES,DRIB,FAMILY,STANCE,adjustFit,scouting,scenarioWeights,roleFor,philosophy,setKind,create,replay,step,bestTiming,finishInfo,dribbleTarget,releaseInfo,preparedStats,scoutMatch,chemistry,movementChoices,rankChoices,situation,tell,recommend,preview,runMove,evaluate,options,passInfo,shotInfo,defenseQuality,gkQuality,offside,lane,shotQuality,sep};
})(typeof window==='undefined'?globalThis:window);
