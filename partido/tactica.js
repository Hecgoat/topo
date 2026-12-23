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
 '5-3-2':[[5,34,'POR'],[27,6,'DEF'],[21,18,'DEF'],[20,34,'DEF'],[21,50,'DEF'],[27,62,'DEF'],[43,17,'MED'],[41,34,'MED'],[43,51,'MED'],[70,23,'DEL'],[70,45,'DEL']]
};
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
function philosophy(club,year,minute=0,diff=0){const real=PROFILES.find(p=>p.clubs.includes(norm(club))),id=real?real.id:hash(club+'|'+Math.floor((year||2026)/3))%STYLES.length,base=real||STYLES[id];let b={rotation:.4,mark:.6,cover:.7,...base,id,coach:real?real.coach:['Gabriel Torres','Mateo Silva','Nicolás Rojas','Daniel Costa','Adrián Vega','Lucas Moretti','Martín Arias','Andrés Rocha'][hash(club+'|coach')%8],documented:!!real,context:'Plan inicial'};
 if(minute>=65&&diff<0){b.line+=7;b.press=clamp(b.press+.18,0,1);b.direct=clamp(b.direct+.19,0,1);b.width+=.05;b.context='Necesita remontar: bloque más alto y más verticalidad.'}
 else if(minute>=72&&diff>0){b.line-=6;b.press*=.78;b.compact+=.17;b.direct*=.75;b.context='Protege la ventaja: menos riesgo, distancias cortas.'}
 else if(minute>=76&&diff===0){b.context='Empate avanzado: '+(b.direct>.65?'busca una transición':'construye sin precipitarse')+'.'}
 return b;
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
 return clamp((.055+angle*.48+(26-d)*.011+(stats.tiro-60)*.004+(fitness-70)*.0015+clamp(space/22,0,.2)-block*.35),.015,.82);}
function moveToward(p,target,n){const d=dist(p,target);if(d<.001)return copy(p);const k=Math.min(1,n/d);return {x:clamp(p.x+(target.x-p.x)*k,1,104),y:clamp(p.y+(target.y-p.y)*k,1,67)}}
function preparedStats(o){const stats={...o.stats},p=o.prep;if(p&&p.stat in stats)stats[p.stat]=clamp(stats[p.stat]+(p.boost||0),20,99);return stats}
function scoutMatch(s){return !!s.prep?.scout&&({presion:['presion-alta','salida'],bloque:['bloque-bajo'],altura:['linea-alta'],banda:['ataque-banda'],contra:['contra','contra-rival'],centro:['entre-lineas','ataque-centro','rotacion-rival']}[s.prep.scout]||[]).includes(s.scenario)}
function chemistry(s){return clamp(((s.prep?.chemistry??50)-50)/50, -1,1)}
function create(o){
 const own=philosophy(o.us,o.year,o.minute,o.diff),opp=philosophy(o.them,o.year,o.minute,-o.diff),strength=clamp((o.strength||3.5)-(o.rivalStrength||3.5),-4,4),rng=rand(hash(o.us+'|'+o.them+'|'+o.year+'|'+o.minute+'|'+o.tag+'|'+o.index)),build=o.pos==='POR'&&o.index%3===1&&o.tag!=='penal',def=!build&&(o.pos==='POR'||o.mode==='block'||(o.mode==='time'&&o.clear)||(['DEF'].includes(o.pos)&&o.mode!=='pass'&&o.mode!=='shoot')||(['DEL','MED'].includes(o.pos)&&o.index%3===2));
 const transition=own.direct>.66&&(o.mode==='shoot'||/contra|mano/i.test(o.title));
 const attack=def?0:1;
 const scenario=build?'salida':def?(opp.width>1.1?'ataque-banda':opp.direct>.75?'contra-rival':opp.rotation>.65?'rotacion-rival':'ataque-centro'):(opp.press>.86&&o.index%2===0?'presion-alta':opp.compact>=1.02?'bloque-bajo':opp.line>=8?'linea-alta':transition?'contra':'entre-lineas');
 const base=def?(scenario==='contra-rival'?31:39):scenario==='presion-alta'?46:scenario==='bloque-bajo'?79:scenario==='linea-alta'?60:transition?58:o.mode==='pass'?58:74;
 const team=(coach,t)=>SHAPES[coach.formation].map(([x,y,role],i)=>{let nx=t?105-x:x;let yy=34+(y-34)*coach.width;if(t){nx+=def?-8:7-opp.line*.45}else{nx+=def?-8:own.line*.45+10}if(role==='POR')nx=t?101:4;return {id:(t?'r':'u')+i,team:t,role,n:i+1,x:clamp(nx,2,103),y:clamp(yy,3,65)}});
 let us=team(own,0),foes=team(opp,1);const role=o.pos,roleId=roleFor(own,role,o.style||0,opp),candidates=us.filter(p=>p.role===role),slot=candidates.sort((a,b)=>['extremo','invertido','carrilero','lateral'].includes(roleId)?Math.abs(b.y-34)-Math.abs(a.y-34):Math.abs(a.y-34)-Math.abs(b.y-34))[0]||us[7];slot.me=true;const twin=us.find(p=>p!==slot&&p.n===o.num);if(twin)twin.n=slot.n;slot.n=o.num||10;
 // Place the moment around its tactical zone; rest of both teams maintain shape.
 let holder;
 if(def){holder=foes.filter(p=>p.role==='DEL').sort((a,b)=>Math.abs(a.y-34)-Math.abs(b.y-34))[0];holder.x=o.pos==='POR'?21:base;holder.y=22+rng()*24;if(role==='POR'){slot.x=5;slot.y=34}else{slot.x=holder.x-7;slot.y=clamp(holder.y+7,9,59)};foes.filter(p=>p!==holder&&p.role==='DEL').forEach((p,i)=>{p.x=holder.x+4+i*3;p.y=clamp(holder.y+(i%2?14:-15),5,63)})}
 else {holder=us.filter(p=>p!==slot&&p.role==='MED').sort((a,b)=>Math.abs(a.y-34)-Math.abs(b.y-34))[0];holder.x=base-11;holder.y=24+rng()*20;slot.x=role==='DEF'?base-8:role==='MED'?base-3:base+2;slot.y=clamp(holder.y+(rng()>.5?12:-12),8,60);
 // Defensive line responding to the ball and manager's block height; keeper is last.
 const line=clamp(base+10-opp.line*.65,57,91);foes.filter(p=>p.role==='DEF').forEach((p,i)=>{p.x=line+(i%2?1.5:-1.5);p.y=34+(p.y-34)/opp.compact});foes.filter(p=>p.role==='MED').forEach((p,i)=>{p.x=line-10-(i%2)*2;p.y=clamp(34+(p.y-34)/opp.compact,4,64)});
 us.filter(p=>p.role==='DEL'&&p!==slot).forEach((p,i)=>{p.x=line-3;p.y=i?55:11});}
 if(build){slot.x=7;slot.y=34;holder=slot;us.filter(p=>p.role==='DEF').forEach((p,i)=>{p.x=15+i%2*6;p.y=8+i*16});us.filter(p=>p.role==='MED').forEach((p,i)=>{p.x=34+i%2*5;p.y=16+i*18});foes.filter(p=>p.role==='DEL').forEach((p,i)=>{p.x=27+i*3;p.y=20+i*14})}
 // Situations change the actual spacing and ball placement.
 if(!def&&!build&&scenario==='presion-alta'){
   holder.x=base-14;holder.y=34;foes.filter(p=>p.role==='DEL').forEach((p,i)=>{p.x=holder.x+4+i*3;p.y=17+i*17});
   us.filter(p=>p.role==='DEF').forEach((p,i)=>{p.x=holder.x-11+(i%2)*4;p.y=9+i*16});
 }
 if(def&&scenario==='ataque-banda'){holder.y=o.index%2?7:61;slot.y=clamp(holder.y+(holder.y<34?10:-10),7,61);foes.filter(p=>p!==holder&&p.role==='DEL').forEach((p,i)=>{p.y=25+i*15;p.x=holder.x-6;});}
 if(def&&scenario==='contra-rival'){foes.filter(p=>p!==holder&&p.role==='DEL').forEach((p,i)=>{p.x=holder.x-7;p.y=clamp(holder.y+(i%2?15:-15),5,63)});}
 const ball=copy(holder), budget=clamp(7+o.stats.ritmo*.115+o.fitness*.045,12,24);
 return {own,opp,us,foes,me:slot,holder,ball,budget,attack,strength,phase:build?'ball':'move',build,scenario,linkSteps:0,chain:0,turnMax:2,call:null,priorSave:false,priorSteal:false,passTrace:null,adviceTaken:0,adviceCount:0,rng,stats:preparedStats(o),prep:o.prep||null,fitness:o.fitness,role,roleId,roleName:ROLE[roleId][0],roleOrder:ROLE[roleId][1],tag:o.tag,title:o.title,turn:0,run:null,timing:'normal',impact:{space:0,lines:0,decoy:0,offside:0,possessions:0},trust:0,fatigue:0,notes:[],history:[],result:null};
}
const SITUATIONS={
 'salida':['Salida desde atrás','El rival espera tu distribución. Lee la posición de la primera línea de presión.'],
 'presion-alta':['Salida bajo presión','El rival aprieta al poseedor y deja espacios detrás de su primera línea.'],
 'bloque-bajo':['Bloque bajo rival','La defensa protege el centro. Abre carriles, cambia de altura o busca un tercer hombre.'],
 'linea-alta':['Defensa rival adelantada','La espalda está disponible; sincroniza el movimiento con el momento del pase.'],
 'contra':['Transición ofensiva','El rival aún se reorganiza. Ataca el espacio libre sin precipitar la entrega.'],
 'entre-lineas':['Ataque organizado','Busca un intervalo entre la línea media y la defensa.'],
 'ataque-banda':['Ataque rival por banda','El rival busca el centro o pase atrás. Protege el área o cierra la línea exterior.'],
 'contra-rival':['Contraataque rival','El rival tiene opciones en profundidad. Retrasa la jugada y evita quedar superado.'],
 'rotacion-rival':['Rotaciones del rival','Los atacantes intercambian alturas. Vigila al receptor sin romper tu bloque.'],
 'ataque-centro':['Ataque rival por dentro','Protege carril central y controla al receptor entre líneas.']
};
function situation(s){return SITUATIONS[s.scenario]||SITUATIONS['entre-lineas']}
function movementChoices(s){
 const m=s.me,b=s.ball,d=m.y>34?-1:1,side=m.y>34?64:4,other=m.y>34?15:53;
 const item=(n,desc,x,y)=>({n,desc,target:{x:clamp(x,1,104),y:clamp(y,1,67)}});
 const stay=item('Mantener posición','No abandones tu zona',m.x,m.y);
 const second=item('Atacar segundo palo','Llega por el lado alejado del balón',m.x+15,b.y>34?23:45),check=item('Desmarque de apoyo y ruptura','Cambia de altura para ofrecerte en un intervalo',b.x+11,m.y>34?43:25);
 if(s.role==='POR')return [
 item('Cerrar ángulo','Reduce el ángulo del remate',Math.min(11,b.x*.22),34+(b.y-34)*.28),
 item('Cubrir primer palo','Ajusta el lado del balón',6,34+(b.y-34)*.55),item('Anticipar al espacio','Adelántate para cortar el pase',14,34+(b.y-34)*.46),stay];
 if(!s.attack){
  const rival=s.foes.filter(x=>x!==s.holder&&x.role!=='POR'&&x.x<b.x+10).sort((a,c)=>a.x-c.x)[0]||s.holder;
  const coverage=item('Cobertura','Proteger la portería',b.x-8,34+(b.y-34)*.55),press=item('Presión','Acércate al poseedor',b.x-1,b.y);
  const mark=item('Seguir al desmarque','Colócate entre receptor y portería',rival.x-2,rival.y),screen=item('Tapar pase interior','Cierra la línea entre balón y receptor',(b.x+rival.x)/2,(b.y+rival.y)/2);
  const track=item('Replegar','Recupera altura defensiva',m.x-12,m.y*.85+5.1),trap=item('Orientar hacia banda','Guía al rival al lado exterior',b.x-2,b.y+(b.y>34?-4:4));
  const zone=s.scenario==='ataque-banda'?item('Cerrar pase atrás','Ocupa el corredor del pase al área',b.x-8,34+(b.y-34)*.35):s.scenario==='contra-rival'?item('Temporizar transición','Retrocede por el interior y gana tiempo',b.x-7,34+(m.y-34)*.5):item('Vigilar hombre libre','Cierra espacio al siguiente receptor',rival.x-3,rival.y);
  return s.role==='DEF'?[zone,coverage,mark,screen,press,track,item('Cubrir segundo palo','Cierra el lado débil del área',b.x-12,b.y>34?24:44),stay]:s.role==='MED'?[zone,screen,press,coverage,trap,track,item('Cerrar línea de retorno','Aísla al poseedor de sus apoyos',b.x+3,34+(b.y-34)*.6),stay]:[zone,press,screen,trap,track,item('Presión con trayectoria curva','Presiona tapando el pase interior',b.x-2,34+(b.y-34)*.82),stay];
 }
 const support=item('Apoyo','Ofrece una línea de pase',b.x-3,b.y+d*13),deep=item('Ruptura','Ataca la espalda de la línea',m.x+22,m.y+d*4),
 wide=item('Amplitud','Estira al rival',m.x+5,side),inside=item('Diagonal interior','Ataca el intervalo entre dos defensas',m.x+13,34+(m.y-34)*.35),
 decoy=item('Arrastre','Separa al marcador de la zona central',m.x-7,side),third=item('Tercer hombre','Recibe por detrás de la primera presión',b.x+13,b.y+d*12),
 switchside=item('Cambio de orientación','Ofrece apoyo en carril opuesto',m.x+3,other),balance=item('Equilibrio','Cubre la espalda del poseedor',b.x-13,34+(b.y-34)*.35),
 overlap=item('Desdoblamiento','Pasa por fuera del compañero',m.x+16,side),under=item('Desdoble interior','Ocupa el medio espacio libre',m.x+12,34+(m.y-34)*.5);
 const extra=s.scenario==='presion-alta'?item('Salir de la sombra','Muévete lateralmente fuera de la sombra de presión',b.x+8,b.y+(b.y>34?-16:16)):s.scenario==='bloque-bajo'?item('Fijar y cambiar altura','Atrae la última línea y ocupa el intervalo exterior',m.x+6,m.y>34?48:20):s.scenario==='linea-alta'?item('Ruptura curvada','Entra en profundidad desde una posición habilitada',m.x+16,34+(m.y-34)*.7):item('Ataque del lado débil','Ocupa el espacio alejado del balón',m.x+10,b.y>34?12:56);
 if(s.role==='DEF')return [extra,balance,overlap,under,support,switchside,stay];
 if(s.role==='MED')return [extra,third,support,inside,balance,switchside,deep,check,stay];
 if(s.roleId==='falso9')return [extra,support,decoy,inside,deep,wide,check,stay];
 if(s.roleId==='extremo')return [extra,wide,inside,overlap,decoy,deep,second,stay];
 return [extra,deep,inside,support,decoy,wide,second,stay];
}
function preview(s,target){const end=moveToward(s.me,target,s.budget);if(s.role==='POR'){end.x=clamp(end.x,1,16);end.y=clamp(end.y,14,54)}const len=dist(s.me,end),s0=sep(s.foes,end),ally=sep(s.us.filter(p=>p!==s.me),end),line=lane(s.ball,end,s.foes);return {end,len,space:s0,ally,intercept:line.risk,offside:!!s.attack&&offside(end,s.ball,s.foes)}}
function reaction(s,end){
 const old=copy(s.me),len=dist(old,end),marker=nearest(s.foes.filter(p=>p.role!=='POR'),old),oldMarker=marker?copy(marker):null;
 s.me.x=end.x;s.me.y=end.y;
 for(const f of s.foes){if(f===s.holder)continue;
  if(f.role==='POR'){f.y=clamp(s.ball.y,28,40);continue;}
  let target=copy(f);const chase=s.attack&&(f===marker&&s.opp.mark>.35||dist(f,s.ball)<10+s.opp.press*6);
  if(chase){target={x:end.x+2.7,y:end.y};}
  else if(s.attack){target.y=34+(f.y-34)*.94+(s.ball.y-34)*.12;target.x=f.x+(end.x>f.x?2:-.5)*s.opp.compact;}
  else{target.x=clamp(f.x-3*s.opp.direct,2,103);target.y+=(s.ball.y-f.y)*.07;}
  Object.assign(f,moveToward(f,target,clamp(len*.5+s.opp.press*3+(chase?2:0),2,12)));
 }
 let runner=null;
 if(s.attack&&s.own.rotation>.55&&oldMarker&&dist(oldMarker,marker)>3){
   runner=s.us.filter(p=>p!==s.me&&p!==s.holder&&p.role==='DEL').sort((a,b)=>dist(a,old)-dist(b,old))[0];
 }
 for(const p of s.us){if(p===s.me||p===s.holder||p.role==='POR')continue;const pos={x:p.x,y:p.y};
  if(s.attack){
   if(p===runner){pos.x=old.x+8;pos.y=old.y;s.impact.decoy++;}
   else if(dist(p,old)<18&&dist(p,end)>12){pos.x=old.x;pos.y=old.y;}
   else if(p.role==='DEF'&&s.own.cover>.8){pos.x=Math.min(p.x+2,s.ball.x-13);pos.y+= (p.y-34)*.025;}
   else{pos.x+=s.own.direct*3;pos.y+= (p.y-34)*(.035*s.own.width);}
  }else{pos.x-=s.own.compact*2;pos.y+=(s.ball.y-p.y)*.08;}
  Object.assign(p,moveToward(p,pos,Math.min(p===runner?13:5,len*.4+1)));
 }
 if(runner)s.notes.push('Tu movimiento provoca una rotación: el #'+runner.n+' ataca la zona liberada.');
 return runner;
}
function coachEval(s,old,info){const len=info.len,fwd=info.end.x-old.x,wide=Math.abs(info.end.y-34)-Math.abs(old.y-34);let delta=0,why=[];
 const r=s.roleId;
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
function recommend(s){
 if(s.phase==='move'){
  const choices=movementChoices(s),name=s.attack?(s.role==='DEF'?'Equilibrio':s.scenario==='presion-alta'?'Salir de la sombra':s.scenario==='bloque-bajo'?(s.role==='MED'?'Tercer hombre':'Fijar y cambiar altura'):s.scenario==='linea-alta'?'Ruptura curvada':s.roleId==='falso9'?'Arrastre':s.role==='MED'?'Tercer hombre':s.own.direct>.7?'Ruptura':'Apoyo'):(s.role==='POR'?'Cerrar ángulo':s.scenario==='ataque-banda'?'Cerrar pase atrás':s.scenario==='contra-rival'?'Temporizar transición':s.own.press>.85?'Presión':'Tapar pase interior');
  const rank=choices.map(c=>{const v=preview(s,c.target);let score;
   if(s.attack)score=(1-v.intercept)*.6+Math.min(v.space/12,1)*.35+(v.ally<5?-.6:0)+(v.offside?-.8:0)+(c.n===name?.34:0)+(s.own.rotation>.7&&c.n==='Arrastre'?.18:0);
   else score=(c.n===name?.65:0)+(s.role==='POR'?-.025*Math.abs(v.end.y-(34+(s.ball.y-34)*.28)):-.01*dist(v.end,s.ball))+(v.end.x<s.ball.x?.15:0);
   return {...c,score};}).sort((a,b)=>b.score-a.score);
  const c=rank[0];return {type:'move',label:c.n,text:c.desc+'. '+(s.attack?'Lee la posición del receptor y del marcador.':'No rompas el bloque si no tienes cobertura.'),target:c.target};
 }
 if(s.phase==='follow'||s.phase==='support')return {type:'action',action:s.linkSteps>=3?'holdshape':'return',label:s.linkSteps>=3?'Mantener estructura':'Pedir devolución',text:s.linkSteps>=3?'Conserva tu función y permite que tu compañero complete la acción.':'Muévete fuera de la sombra del marcador y vuelve a ofrecer una línea de pase.'};
 if(s.phase==='defend'){
  if(s.role==='POR'){const a=dist(s.me,s.ball)<13?'close':Math.abs(s.me.y-34)>8?'parry':'catch';return {type:'action',action:a,label:{close:'Cerrar salida',parry:'Desviar',catch:'Blocar'}[a],text:'Ajusta tu posición al ángulo del remate y a la distancia del balón.'};}
  const a=dist(s.me,s.ball)<5&&s.own.press>.78?'press':s.scenario==='ataque-banda'?'block':s.scenario==='contra-rival'?'delay':'intercept';
  return {type:'action',action:a,label:{press:'Presionar',block:'Bloquear remate',delay:'Contener',intercept:'Interceptar'}[a],text:'Tu posición y la trayectoria rival favorecen esta decisión; puedes intentar otra.'};
 }
 if(s.phase==='ball'){
  const opts=options(s),best=opts[0],forward=opts.find(x=>x.p.x>s.me.x+7&&x.risk<.4);
  if(!s.build&&s.role==='DEL'&&shotQuality(s.me,s.foes,s.stats,s.fitness-s.fatigue)>.33&&!s.own.context.startsWith('Protege'))return {type:'action',action:'placed',label:'Remate colocado',text:'Tienes un ángulo de remate favorable. Si un compañero está mejor situado, busca el pase.'};
  const p=(s.own.direct>.65&&forward?forward:best)?.p;
  if(p)return {type:'pass',id:p.id,label:'Conectar con el #'+p.n,text:'Ofrece una línea de pase '+(forward&&p===forward.p?'progresiva':'menos expuesta')+'. Elige el tipo de pase según la distancia.'};
  return {type:'action',action:'shield',label:'Proteger balón',text:'No tienes una salida clara; espera que aparezca otro apoyo.'};
 }
 return null;
}
function recordAdvice(s,action,target){const r=recommend(s);if(!r)return;
 s.adviceCount++;const yes=r.type==='move'&&action==='move'&&target&&dist(preview(s,target).end,preview(s,r.target).end)<4||r.type==='action'&&r.action===action||r.type==='pass'&&r.id===target;
 if(yes){s.adviceTaken++;s.notes.push('Coincidiste con la recomendación del DT.');}
 // No penalty just for disobeying; performance is judged by actual football outcomes.
}
function trace(s,from,to){s.passTrace={from:copy(from),to:copy(to)};}
function keepPlaying(s,reason){s.linkSteps++;s.phase='follow';s.budget=clamp(s.budget*.86,9,20);s.notes.push(reason);return null;}
function result(s,r){s.result={...r,save:!!(r.save||s.priorSave),steal:!!(r.steal||s.priorSteal),adviceTaken:s.adviceTaken,adviceCount:s.adviceCount,scenario:s.scenario,trust:s.trust,fatigue:Math.round(s.fatigue*(s.prep?.focus?.85:1)),notes:s.notes.slice(),impact:{...s.impact},role:s.roleName,coach:s.own.coach,tag:r.tag||s.tag,tactical:true};s.phase='done';return s.result}
function runMove(s,target,timing='normal'){
 if(s.phase!=='move')return;
 recordAdvice(s,'move',target);const old=copy(s.me),info=preview(s,target);
 // The release snapshot is taken before the final acceleration for timed runs.
 const release=timing==='temprano'||s.call==='space'?moveToward(old,info.end,info.len*.43):timing==='tarde'?info.end:moveToward(old,info.end,info.len*.78);
 const lineAtRelease=s.foes.map(p=>({...p}));
 const before=sep(s.foes,old),runner=reaction(s,info.end);s.run={from:old,to:copy(s.me),release};
 s.fatigue+=1+info.len*.18;coachEval(s,old,info);
 s.impact.space=Math.round((sep(s.foes,s.me)-before)*10)/10;
 if(!s.attack){s.phase='defend';return;}
 const candidates=s.us.filter(p=>p!==s.holder&&p.role!=='POR').map(p=>{
   const risk=lane(s.ball,p,s.foes).risk,space=sep(s.foes,p),len=dist(s.ball,p);
   const adv=p.x-s.ball.x,legal=!offside(p===s.me?release:p,s.ball,lineAtRelease);
   const value=(1-risk)*.50+clamp(space/14,0,1)*.22+clamp(adv/24,0,1)*s.own.direct*.34-Math.max(0,len-26)*.008+(p===runner?.17:0)+(p===s.me?.14+chemistry(s)*.15+(s.call==='return'?.13:s.call==='space'&&adv>5?.19:0)+(scoutMatch(s)?.04:0):0);
   return {p,risk,space,len,adv,legal,value};
 }).filter(x=>x.legal&&x.len<47).sort((a,b)=>b.value-a.value);
 const best=candidates[0],mine=candidates.find(x=>x.p===s.me);
 if(!mine&&offside(release,s.ball,lineAtRelease)){s.impact.offside++;s.notes.push('Estabas adelantado al posible pase; tu compañero busca otra opción.');s.trust--;}
 if(!best||best.value<.23){s.notes.push('No hay una línea de pase segura.');s.phase='support';return}
 // A run can benefit another player. Being offside alone is not an offence.
 const chosen=mine&&mine.risk<.78&&mine.space>1.4&&mine.value>=best.value-.22?mine:best;
 const chance=clamp(.95-chosen.risk*.65-Math.max(0,chosen.len-22)*.012-(chosen.space<2?.13:0)+ (s.stats.pase-65)*.001+chemistry(s)*.06+(scoutMatch(s)?.04:0),.12,.98);
 if(s.rng()>chance){s.trust--;return result(s,{ok:false,lost:true,t:'Pase cortado',txt:'El poseedor intentó progresar, pero la defensa cerró la trayectoria.',tag:'pase'});}
 trace(s,s.ball,chosen.p);s.ball=copy(chosen.p);s.holder=chosen.p;s.impact.possessions++;s.call=null;
 if(chosen.adv>7)s.impact.lines++;
 if(chosen.p!==s.me){
  const created=chosen.p===runner||s.impact.decoy>0;const quality=shotQuality(chosen.p,s.foes,{tiro:70},s.fitness);
  const teamGoal=created&&chosen.p.x>77&&s.rng()<quality*.65;
  if(created)s.trust+=2;
  if(!teamGoal&&s.linkSteps<2){return keepPlaying(s,'El #'+chosen.p.n+' recibe. Sigue la jugada: tienes otra opción de apoyo o devolución.');}
  return result(s,{ok:true,teamGoal,tag:'pase',t:teamGoal?'¡Gol colectivo!':created?'Desmarque de arrastre':'El equipo progresa',txt:created?'Arrastraste al marcador y el #'+chosen.p.n+' aprovechó el espacio. '+(teamGoal?'¡Terminó en gol!':'El equipo mantiene la iniciativa.'):'El poseedor eligió al #'+chosen.p.n+' por tener una línea de pase más favorable.'});
 }
 s.phase='ball';s.notes.push('Recibiste con '+Math.round(chosen.space)+' m respecto a tu marcador.');s.history.push('Recepción válida');
}
function options(s){const me=s.me;if(s.phase==='ball'){
 const teammates=s.us.filter(p=>p!==me&&!offside(p,me,s.foes)).map(p=>{const risk=lane(me,p,s.foes).risk;return {p,risk,space:sep(s.foes,p)};}).sort((a,b)=>(a.risk+dist(me,a.p)*.008)-(b.risk+dist(me,b.p)*.008));
 return teammates;
 }return [];}
function evaluate(s,action,target){if(s.phase==='done')return s.result;
 recordAdvice(s,action,target);
 if(s.phase==='follow'||s.phase==='support'){
   if(action==='return'||action==='space'||action==='reposition'){if(s.linkSteps>=3)return evaluate(s,'holdshape');s.linkSteps++;s.call=action==='return'?'return':action==='space'?'space':null;s.phase='move';s.budget=clamp(s.budget,9,18);s.notes.push(action==='return'?'Pides el balón al pie. Busca una línea segura.':action==='space'?'Pides una entrega al espacio. Sincroniza la carrera.':'Buscas un nuevo apoyo sin exigir el balón.');return null;}
   if(action==='holdshape'){const p=s.holder,quality=shotQuality(p,s.foes,{tiro:69},s.fitness),teamGoal=p.x>78&&s.rng()<quality*.55;s.trust+=s.own.cover>.8?1:0;return result(s,{ok:true,teamGoal,t:teamGoal?'¡Gol colectivo!':'Estructura conservada',txt:teamGoal?'Mantienes el equilibrio y un compañero culmina el ataque.':'Mantienes tu función y el equipo circula con seguridad.',tag:'pase'});}
 }

 if(s.phase==='support'){if(action==='support'){s.trust++;return result(s,{ok:true,t:'Apoyo sin recibir',txt:'Mantuviste una salida segura y arrastraste a tu marcador. El equipo conserva la posesión.',tag:'pase'})}if(action==='reset'){const o=copy(s.me);s.phase='move';s.budget=10;s.trust--;s.notes.push('Reajustaste el apoyo después de que se cerrara el primer pase.');return null}}
 if(s.phase==='ball'){
   if(['shoot','placed','power','chip'].includes(action)){
    if(s.build)return null;
    const d=dist(s.me,point(105,34)),space=sep(s.foes,s.me),keeper=s.foes.find(p=>p.role==='POR'),base=shotQuality(s.me,s.foes,s.stats,s.fitness-s.fatigue);
    const adj=action==='placed'?(d<22&&space>3?.075:-.07):action==='power'?(d>18&&space>4?.035:-.045):action==='chip'?(keeper&&keeper.x<96&&d<25?.14:-.18):0,quality=clamp(base+adj,.015,.88);
    const goal=s.rng()<quality;s.fatigue+=action==='power'?3:2;if(quality<.13&&s.own.context.startsWith('Protege'))s.trust--;
    const tech={shoot:'Remate',placed:'Remate colocado',power:'Remate potente',chip:'Vaselina'}[action];
    return result(s,{ok:goal,goal,t:goal?'¡Gol!':tech+' sin gol',txt:tech+' desde '+Math.round(d)+' m: '+(goal?'el balón entra.':'el rival evita el gol.')+' '+(adj<-.04?'La técnica elegida no favorecía esa posición.':''),tag:action==='chip'?'vaselina':'definicion',quality});
   }
   if(['pass','through','loft','wall','cross','first'].includes(action)){
    const p=s.us.find(p=>p.id===target);if(!p||p===s.me)return null;
    if(offside(p,s.me,s.foes)){s.trust-=2;return result(s,{ok:false,lost:true,t:'Fuera de juego',txt:'El receptor estaba adelantado cuando soltaste el pase.',tag:'pase'});}
    const from=copy(s.me),dest=action==='through'?{x:clamp(p.x+5,1,103),y:p.y}:copy(p);
    const risk=lane(from,dest,s.foes,action==='through'?21:17).risk,space=sep(s.foes,dest),len=dist(from,dest),near=dist(from,p);
    const mult=action==='loft'?.34:action==='cross'?.48:action==='through'?.82:1,
     technique=action==='loft'?(len>25?.035:-.10):action==='through'?(dest.x>from.x+7&&space>3?.09:-.12):action==='cross'?(Math.abs(from.y-34)>18&&p.x>76?.10:-.15):action==='wall'?(near<16?.08:-.22):action==='first'?(near<18&&sep(s.foes,s.me)<6?.09:-.11):0;
    const prob=clamp(.94-risk*.72*mult-Math.max(0,len-(action==='loft'?34:20))*.012+(s.stats.pase-65)*.004+s.strength*.025+technique+chemistry(s)*(action==='wall'||action==='first'?.11:.045)+(scoutMatch(s)?.035:0),.07,.98);
    s.fatigue+=action==='loft'||action==='cross'?2:1;
    if(s.rng()>prob){s.trust--;return result(s,{ok:false,lost:true,t:'Intercepción',txt:'El rival cortó el pase. Distancia, presión y tipo de envío condicionaron el resultado.',tag:'pase'});}
    trace(s,from,dest);Object.assign(p,dest);s.ball=copy(p);s.holder=p;s.impact.possessions++;
    const toward=p.x>from.x+5;if(toward){s.impact.lines++;if(s.own.direct>.65)s.trust++;}
    if(action==='wall'&&s.chain<1&&near<24&&!s.build){s.chain++;s.budget=clamp(s.budget*.7,8,15);s.phase='move';s.notes.push('Pared completada: ahora desmárcate de nuevo para pedir la devolución.');return null;}
    const quality=shotQuality(p,s.foes,{tiro:66},s.fitness),assist=toward&&p.x>79&&s.rng()<quality*(action==='cross'?.95:.8);
    const techniqueName={pass:'Pase raso',through:'Pase al espacio',loft:'Envío largo',wall:'Pared',cross:'Centro',first:'Pase de primera'}[action];
    if(!assist&&!s.build&&s.linkSteps<2)return keepPlaying(s,techniqueName+' completado con el #'+p.n+'. Vuelve a ofrecerte o mantén tu función.');
    return result(s,{ok:true,assist,t:assist?'¡Asistencia!':toward?'Progresión':'Posesión conservada',txt:techniqueName+'. '+(assist?'El receptor convierte.':(toward?'Superaste una línea rival.':'Conservaste el balón.')+' Tu compañero recibe con '+Math.round(space)+' m de espacio.'),tag:'pase',quality});}
   if(action==='shield'){
    const space=sep(s.foes,s.me),prob=clamp(.55+space*.035+(s.stats.fisico||65)*.004-.2,.15,.93),ok=s.rng()<prob;s.fatigue+=2;if(ok)s.trust++;else s.trust--;
    return result(s,{ok,lost:!ok,t:ok?'Balón protegido':'Pérdida bajo presión',txt:ok?'Protegiste el balón hasta que aparecieron apoyos.':'El rival ganó el duelo físico.',tag:'pase'});
   }
   if(action==='carry'){const end=moveToward(s.me,target||point(s.me.x+7,s.me.y),8);const risk=lane(s.me,end,s.foes).risk,near=sep(s.foes,end);s.fatigue+=3;s.turn++;if(s.rng()<clamp(risk*.5+(near<2.8?.45:.06)-(s.stats.ritmo-60)*.004-s.strength*.022,.03,.9)){s.trust--;return result(s,{ok:false,lost:true,t:'Pérdida en conducción',txt:'Entraste en una zona de presión y te quitaron el balón.',tag:'robo'});}const old=copy(s.me);reaction(s,end);s.ball=copy(s.me);s.notes.push('Avanzaste '+Math.round(dist(old,end))+' m tras controlar el balón.');return null;}
 }
 if(s.phase==='defend'){
   const ball=s.holder,sepBall=dist(s.me,ball),goal=point(0,34);
   if(s.role==='POR'){const aim=34+(ball.y-34)*.28,angleError=Math.abs(s.me.y-aim),ideal=clamp(ball.x*.22,3,11),depth=Math.abs(s.me.x-ideal);const p=clamp(.78-angleError*.038-depth*.026+(s.stats.reflejos-65)*.006+(action==='close'&&ball.x<14?.1:0)+(action==='sweep'&&s.me.x>9&&ball.x<20?.08:action==='sweep'?-.11:0)+(action==='catch'&&angleError<7?.06:action==='catch'?-.08:0)+(action==='parry'&&angleError>7?.06:0),.08,.94);const saved=s.rng()<p;s.fatigue+=2;if(saved&&['catch','sweep','hold'].includes(action)){s.priorSave=true;s.build=true;s.attack=1;s.phase='ball';s.holder=s.me;s.ball=copy(s.me);s.notes.push('Has recuperado el balón: decide una salida corta o larga.');return null;}return result(s,{ok:saved,save:saved,conceded:!saved,t:saved?'¡Atajada!':'Gol rival',txt:saved?(action==='catch'?'Blocaste el balón.':action==='parry'?'Desviaste el remate lejos de la portería.':action==='sweep'?'Interceptaste antes del remate.':'Cerraste el ángulo y evitaste el gol.'):'Tu posición y elección dejaron portería disponible.',tag:'parada'});}
   const receivers=s.foes.filter(p=>p!==ball&&p.role!=='POR'&&p.x<ball.x+6);const receiver=receivers.sort((a,b)=>dist(a,goal)-dist(b,goal))[0]||ball;
   const laneBlock=segDist(s.me,ball,receiver).d,goalBlock=segDist(s.me,ball,goal).d,cover=s.me.x<ball.x,press=action==='press'||action==='tackle',quality=action==='tackle'?clamp(.88-sepBall*.12+(s.stats.defensa-65)*.006,.04,.94):action==='intercept'?clamp(.90-laneBlock*.12+(cover?.02:-.15),.06,.94):action==='block'?clamp(.87-goalBlock*.105+(cover?.03:-.16),.07,.94):action==='mark'?clamp(.82-dist(s.me,receiver)*.08+(cover?.08:-.1),.06,.92):action==='delay'?clamp(.84-Math.abs(sepBall-5)*.045+(cover?.05:-.15),.08,.94):press?clamp(.72-sepBall*.065+(s.stats.defensa-65)*.005,.06,.88):clamp(.84-Math.min(laneBlock,goalBlock)*.065+(cover?.05:-.16),.08,.9);
   if(press&&sepBall>6){s.trust--;s.notes.push('Presionaste demasiado lejos del poseedor.')}
   if(!press&&cover)s.trust++;
   const ok=s.rng()<clamp(quality+s.strength*.025+(scoutMatch(s)?.06:0),.04,.96),foul=action==='tackle'&&!ok&&s.rng()<clamp(.20+sepBall*.04,.2,.65),conceded=!ok&&s.rng()<clamp(.18+(1-quality)*.45,.1,.65);s.fatigue+=press?3:1;
   if(ok&&(press||action==='intercept')&&s.linkSteps<2){s.priorSteal=true;s.attack=1;s.phase='ball';s.holder=s.me;s.ball=copy(s.me);s.scenario='contra';s.notes.push('Recuperaste la posesión. Puedes iniciar una transición o asegurar el balón.');return null;}
   return result(s,{ok,steal:ok&&(press||action==='intercept'),yellow:foul&&s.rng()<.45,conceded,t:foul?'Entrada a destiempo':ok?(press?'Recuperación':'Ataque contenido'):conceded?'Gol rival':'El rival supera tu zona',txt:ok?(press?'Llegaste a tiempo al poseedor.':'Tapaste una línea peligrosa y protegiste la portería.'):'Tu distancia y orientación permitieron al rival avanzar.',tag:press?'robo':'bloqueo'});
 }
 return null;
}
root.TACTICA={STYLES,PROFILES,ROLE,roleFor,philosophy,create,preparedStats,scoutMatch,chemistry,movementChoices,situation,recommend,preview,runMove,evaluate,options,offside,lane,shotQuality};
})(typeof window==='undefined'?globalThis:window);
(function(T){
if(typeof document==='undefined')return;
const label=r=>({POR:'POR',DEF:'DEF',MED:'MED',DEL:'DEL'}[r]||r);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
T.play=(box,o)=>new Promise((resolve,reject)=>{
 const s=T.create(o);let target=null,selected=null,finished=false,retries=0,drag=false,carry=false,timing="normal",frame=0,allPasses=false;
 const settle=(r,error)=>{if(finished)return;finished=true;drag=false;if(frame)cancelAnimationFrame(frame);frame=0;box._cancel=null;error?reject(error):resolve(r)};const end=r=>settle(r);const safe=fn=>(...args)=>{if(finished)return;try{return fn(...args)}catch(e){settle(null,e)}};box._cancel=()=>end(null);
 box.innerHTML='<div class="tk-head"><div><small>PLAN DEL ENTRENADOR</small><h2></h2><p></p></div><span class="tk-form"></span></div><div class="tk-context"></div><div class="tk-body"><div class="tk-field"><canvas aria-label="Campo táctico de 22 jugadores; toca o arrastra para indicar tu movimiento"></canvas><div class="tk-legend"><span>● Tu equipo</span><span>● Rival</span><span>◉ Tú</span><span>┄ Fuera de juego</span></div></div><div class="tk-actions"><aside class="tk-coach"><div class="tk-coach-name"></div><strong class="tk-situation"></strong><p class="tk-situation-text"></p><p class="tk-advice"></p><button class="tk-advice-btn" type="button"></button></aside><h3></h3><div class="tk-desc"></div><div class="tk-meters"></div><div class="tk-buttons"></div><div class="tk-note"></div><button type="button" class="tk-recover">¿No responde? Resolver esta acción con botones</button></div></div>';
 const q=a=>box.querySelector(a),canvas=q('canvas'),ctx=canvas.getContext('2d'),mobile=matchMedia('(max-width:620px)').matches;
 if(!ctx)throw Error('Canvas no disponible');q('.tk-recover').onclick=()=>end(null);canvas.width=mobile?440:820;canvas.height=mobile?680:531;
 const margin=20,W=canvas.width-2*margin,H=canvas.height-2*margin;
 const xy=p=>mobile?{x:margin+p.y/68*W,y:margin+(105-p.x)/105*H}:{x:margin+p.x/105*W,y:margin+p.y/68*H};
 const world=(x,y)=>mobile?{x:clamp(105-(y-margin)/H*105,1,104),y:clamp((x-margin)/W*68,1,67)}:{x:clamp((x-margin)/W*105,1,104),y:clamp((y-margin)/H*68,1,67)};
 const line=(a,b,c='#d8efda',w=1.5,dash=[])=>{const p=xy(a),z=xy(b);ctx.beginPath();ctx.setLineDash(dash);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.moveTo(p.x,p.y);ctx.lineTo(z.x,z.y);ctx.stroke();ctx.setLineDash([])};
 const rect=(x,y,w,h,fill)=>{const a=xy({x,y}),b=xy({x:x+w,y:y+h});if(fill){ctx.fillStyle=fill;ctx.fillRect(Math.min(a.x,b.x),Math.min(a.y,b.y),Math.abs(b.x-a.x),Math.abs(b.y-a.y))}else{ctx.strokeStyle='#c9e5d0';ctx.lineWidth=1.4;ctx.strokeRect(Math.min(a.x,b.x),Math.min(a.y,b.y),Math.abs(b.x-a.x),Math.abs(b.y-a.y))}};
 const circle=(p,r,fill,stroke,w=2)=>{const a=xy(p);ctx.beginPath();ctx.arc(a.x,a.y,r,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}};
 const arrow=(a,b,c)=>{line(a,b,c,3,[7,5]);const u=xy(a),v=xy(b),ang=Math.atan2(v.y-u.y,v.x-u.x);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(v.x,v.y);ctx.lineTo(v.x-12*Math.cos(ang-.5),v.y-12*Math.sin(ang-.5));ctx.lineTo(v.x-12*Math.cos(ang+.5),v.y-12*Math.sin(ang+.5));ctx.fill()};
 function draw(){
  ctx.fillStyle='#132b25';ctx.fillRect(0,0,canvas.width,canvas.height);
  for(let i=0;i<10;i++)rect(i*10.5,0,10.5,68,i%2?'#235e42':'#296b49');
  for(const y of [13.6,27.2,40.8,54.4])line({x:0,y},{x:105,y},'#9abe9a55',1,[3,7]);for(const x of [35,70])line({x,y:0},{x,y:68},'#9abe9a55',1,[3,7]);rect(0,0,105,68);line({x:52.5,y:0},{x:52.5,y:68});circle({x:52.5,y:34},mobile?54:69,null,'#c9e5d0',1.4);
  rect(0,13.84,16.5,40.32);rect(88.5,13.84,16.5,40.32);rect(0,24.84,5.5,18.32);rect(99.5,24.84,5.5,18.32);
  rect(-2,30.34,2,7.32);rect(105,30.34,2,7.32);
  if(s.attack){const l=Math.max(52.5,s.ball.x,s.foes.map(p=>p.x).sort((a,b)=>b-a)[1]);line({x:l,y:0},{x:l,y:68},'#f6c66b',2,[5,6])}
  if(s.phase==='move'&&target){const v=T.preview(s,target);arrow(s.me,v.end,'#ffe074');line(s.ball,v.end,v.intercept>.65?'#f68a92':'#abecc4',2,[4,6]);circle(v.end,7,null,'#ffe074')}
  if(s.phase==='ball'&&selected){const p=s.us.find(p=>p.id===selected);if(p)arrow(s.me,p,'#8de6ca')}
  if(s.phase==='ball'&&carry&&target)arrow(s.me,target,'#ffe074');
  if(s.run&&s.phase!=='move')line(s.run.from,s.run.to,'#d7e4c1',1.5,[4,5]);if(s.passTrace)arrow(s.passTrace.from,s.passTrace.to,'#b1d9ff');
  for(const p of [...s.foes,...s.us]){const a=xy(p),r=mobile?12:13;if(p.me)circle(p,r+5,null,'#ffe074',3);circle(p,r,p.team?'#e65366':'#3988f6',p.id===selected?'#fff5b4':'#e5f4ec',p.id===selected?3:1.3);ctx.fillStyle='#fff';ctx.font='bold '+(mobile?12:13)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(p.n),a.x,a.y);}
  const b=xy(s.ball);ctx.beginPath();ctx.arc(b.x+9,b.y-10,5,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#243029';ctx.stroke();
 }
 const btn=(title,desc,fn,primary=false)=>{const b=document.createElement('button');b.className='tk-btn'+(primary?' tk-primary':'');const t=document.createElement('b');t.textContent=title;b.append(t);if(desc){const d=document.createElement('small');d.textContent=desc;b.append(d)}b.type='button';b.onclick=safe(fn);q('.tk-buttons').append(b);return b};
 const meter=(title,val)=>{const d=document.createElement('div');const a=document.createElement('small'),b=document.createElement('b');a.textContent=title;b.textContent=val;d.append(a,b);q('.tk-meters').append(d)};
 const choose=p=>{target=p;refresh()};
 function action(a,t){const r=T.evaluate(s,a,t);if(r)end(r);else{carry=false;target=null;selected=null;refresh()}}
 function refresh(){
  if(s.result)return end(s.result);
  q('.tk-head h2').textContent=s.own.name;q('.tk-head p').textContent=s.roleName+' — '+s.roleOrder;q('.tk-form').textContent=s.own.formation;
  q('.tk-context').textContent=(s.prep?.activities?.length?'Preparación: '+s.prep.activities.join(' / ')+' · ':'')+'Acción '+((o.index||0)+1)+' de '+(o.total||'?')+' · '+s.own.context+' · Rival: '+s.opp.coach+(s.opp.documented?'':' (ficticio)')+' / '+s.opp.formation+(s.own.documented?' · Perfil documentado':' · Perfil simulado');
  q('.tk-buttons').replaceChildren();q('.tk-meters').replaceChildren();
  q('.tk-note').textContent=s.notes.slice(-3).join(' ');
  const ctxInfo=T.situation(s),rec=T.recommend(s);
  q('.tk-coach-name').textContent='DT · '+s.own.coach+(s.own.documented?'':' (ficticio)');
  q('.tk-situation').textContent=ctxInfo[0];q('.tk-situation-text').textContent=ctxInfo[1];
  q('.tk-advice').textContent=rec?'Recomienda: '+rec.label+'. '+rec.text:'Lee el juego y conserva la estructura.';
  const ab=q('.tk-advice-btn');ab.hidden=!rec;ab.textContent=rec?'Elegir: '+rec.label:'';
  ab.onclick=safe(()=>{if(!rec)return;if(rec.type==='move'){choose(rec.target)}else if(rec.type==='pass'){selected=rec.id;carry=false;refresh()}else{action(rec.action)}});

  if(s.phase==='move'){
   q('.tk-actions h3').textContent=s.attack?'1 · Elige tu desmarque':'1 · Recolócate para defender';
   q('.tk-desc').textContent='Traza una carrera tocando o arrastrando sobre el campo. Los 22 jugadores responden. Alcance: '+Math.round(s.budget)+' m.';
   if(target){const v=T.preview(s,target);meter('Recorrido',Math.round(v.len)+' m');meter('Espacio',Math.round(v.space)+' m');meter('Riesgo',v.offside?'Adelantado':v.intercept>.65?'Alto':v.intercept>.32?'Medio':'Bajo');if(s.attack){btn('Pase al '+(timing==='temprano'?'inicio':timing==='tarde'?'final':'avance'),'Toca para ajustar el tiempo de desmarque',()=>{timing=timing==='normal'?'temprano':timing==='temprano'?'tarde':'normal';refresh()})}
   btn('Confirmar movimiento','Ejecutar la carrera',()=>{T.runMove(s,target,timing);target=null;refresh()},true)}
   else {meter('Energía',Math.round(s.fitness)+'%');meter('Posición',s.roleName);meter('Fase',s.attack?'Ataque':'Defensa')}
   T.movementChoices(s).forEach(({n,desc,target:p})=>btn(n,desc,()=>choose(p)));

  }else if(s.phase==='follow'||s.phase==='support'){
   q('.tk-actions h3').textContent=s.phase==='follow'?'Continúa la jugada':'Línea cerrada';q('.tk-desc').textContent='El #'+s.holder.n+' tiene el balón. Decide cómo ofrecerte o mantener la estructura.';
   if(s.linkSteps<3&&retries<3){btn('Pedir devolución','Ofrece una línea para recibir al pie',()=>{retries++;action('return')},true);btn('Pedir al espacio','Propón una carrera de ruptura',()=>{retries++;action('space')});btn('Recolocarme','Apoyo sin pedir el balón',()=>{retries++;action('reposition')});}
   btn('Mantener estructura','Deja que el compañero progrese',()=>action('holdshape'));

  }else if(s.phase==='defend'){
   q('.tk-actions h3').textContent='2 · Defiende la acción';q('.tk-desc').textContent='Tu posición determina el éxito, no la velocidad de tus dedos.';
   if(s.role==='POR'){btn('Cerrar salida','Reduce el ángulo',()=>action('close'),true);btn('Mantener posición','Espera el remate',()=>action('hold'));btn('Anticipar pase','Sal antes del remate',()=>action('sweep'));btn('Blocar','Atrapa si estás bien colocado',()=>action('catch'));btn('Desviar','Rechaza en vez de atrapar',()=>action('parry'))}
   else{btn('Presionar al poseedor','Riesgo si estás lejos',()=>action('press'),true);btn('Interceptar','Ataca el recorrido del pase',()=>action('intercept'));btn('Contener','Reduce espacio sin entrar',()=>action('delay'));btn('Seguir marca','Evita que reciba el rival',()=>action('mark'));btn('Bloquear remate','Cierra el camino a portería',()=>action('block'));if(s.role==='DEF'||s.role==='MED')btn('Entrada','Riesgo de falta y tarjeta',()=>action('tackle'));btn('Tapar línea','Prioriza cobertura',()=>action('cover'))}

  }else if(s.phase==='ball'){
   q('.tk-actions h3').textContent=carry?'2 · Conduce al espacio':'2 · Decide con balón';
   q('.tk-desc').textContent=carry?'Toca el punto de avance. Máximo 8 m.':'Elige un compañero o un remate. Las líneas rivales pueden interceptar.';
   const v=T.shotQuality(s.me,s.foes,s.stats,s.fitness-s.fatigue);meter('Remate',v>.32?'Favorable':v>.14?'Difícil':'Muy difícil');meter('Energía',Math.round(s.fitness-s.fatigue)+'%');meter('Pases',T.options(s).length+' disponibles');
   if(carry){if(target)btn('Ejecutar conducción','Hasta 8 m',()=>action('carry',target),true);btn('Cancelar conducción','Volver a las opciones',()=>{carry=false;target=null;refresh()})}
   else{
    if(selected){const p=s.us.find(x=>x.id===selected);if(p){
      btn('Pase raso a #'+p.n,'Control y precisión',()=>action('pass',p.id),true);
      btn('Pase al espacio','Adelanta la recepción',()=>action('through',p.id));
      btn('Pase de primera','Útil con presión cercana y receptor próximo',()=>action('first',p.id));
      btn('Envío bombeado','Supera líneas de presión',()=>action('loft',p.id));
      if(!s.build&&s.chain<1)btn('Pared y desmarque','Pasa y vuelve a correr',()=>action('wall',p.id));
      if(!s.build&&Math.abs(s.me.y-34)>13)btn('Centro','Ataca el área desde fuera',()=>action('cross',p.id));
      btn('Cambiar receptor','Elige otro compañero',()=>{selected=null;refresh()});
    }}else{
      if(!s.build){btn('Remate colocado','Busca precisión y ángulo',()=>action('placed'));btn('Remate potente','Utiliza potencia desde media distancia',()=>action('power'));if(s.role==='DEL')btn('Vaselina','Si el portero está adelantado',()=>action('chip'));}
      if(!s.build&&s.turn<s.turnMax)btn('Conducir','Avanza con riesgo de pérdida',()=>{carry=true;target=null;refresh()});
      if(!s.build)btn('Proteger balón','Espera apoyos, riesgo de duelo',()=>action('shield'));
      const opts=T.options(s);opts.slice(0,allPasses?10:4).forEach(({p,risk})=>btn('Pase a #'+p.n+' · '+label(p.role),risk>.65?'Línea cubierta':risk>.32?'Riesgo medio':'Línea disponible',()=>{selected=p.id;refresh()}));
      if(opts.length>4)btn(allPasses?'Ver menos receptores':'Ver todos los receptores','También puedes tocar cualquier jugador del campo',()=>{allPasses=!allPasses;refresh()});
    }

   }
  }
  draw();
 }
 const pos=e=>{const r=canvas.getBoundingClientRect();return r.width>0&&r.height>0?world((e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height):null};
 const onPoint=(e,full)=>{const p=pos(e);if(!p)return;if(s.phase==='move'||carry){target=p;if(full)refresh();else if(!frame)frame=requestAnimationFrame(safe(()=>{frame=0;draw()}));}else if(s.phase==='ball'&&full){const a=s.us.filter(x=>x!==s.me).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];if(a&&Math.hypot(a.x-p.x,a.y-p.y)<9){selected=a.id;refresh()}}};
 if('PointerEvent' in window){
 canvas.onpointerdown=safe(e=>{drag=true;try{canvas.setPointerCapture?.(e.pointerId)}catch(_){}onPoint(e,false)});
 canvas.onpointermove=safe(e=>{if(drag&&(s.phase==='move'||carry))onPoint(e,false)});
 canvas.onpointerup=safe(e=>{if(!drag)return;drag=false;if(frame)cancelAnimationFrame(frame);frame=0;onPoint(e,true)});
 canvas.onpointercancel=safe(()=>{drag=false;if(frame)cancelAnimationFrame(frame);frame=0;refresh()});
 canvas.onlostpointercapture=safe(()=>{if(drag){drag=false;if(frame)cancelAnimationFrame(frame);frame=0;refresh()}});
 }else{
 canvas.addEventListener('touchstart',safe(e=>{e.preventDefault();drag=true;onPoint(e.touches[0],false)}),{passive:false});
 canvas.addEventListener('touchmove',safe(e=>{e.preventDefault();if(drag)onPoint(e.touches[0],false)}),{passive:false});
 canvas.addEventListener('touchend',safe(e=>{drag=false;if(frame)cancelAnimationFrame(frame);frame=0;onPoint(e.changedTouches[0],true)}),{passive:true});
 canvas.onclick=safe(e=>onPoint(e,true));
 }

 refresh();
});
T.cancel=box=>box?._cancel?.();
})(typeof window==='undefined'?globalThis.TACTICA:window.TACTICA);
