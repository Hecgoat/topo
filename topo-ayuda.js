/* Topo · ayudante con la mascota.
   Un botón con el Topo en todas las páginas. Al tocarlo, la mascota explica las reglas del modo actual
   y responde dudas («¿cuántos jugadores?», «¿cómo se gana?»). La primera vez que entras a cada modo se abre sola.
   Uso: <script src="topo-ayuda.js" data-modo="precio"></script>  (en index.html el modo se detecta solo). */
(function(){
const ME=document.currentScript,FIXED=ME&&ME.dataset.modo;
const BASE=ME&&ME.src?ME.src.replace(/topo-ayuda\.js.*$/,''):'';
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st={get(k){try{return localStorage.getItem('topo2:ayuda:'+k)}catch(e){return null}},set(k){try{localStorage.setItem('topo2:ayuda:'+k,'1')}catch(e){}},
 pos(){try{return JSON.parse(localStorage.getItem('topo2:ayuda-pos'))}catch(e){return null}},setPos(p){try{p?localStorage.setItem('topo2:ayuda-pos',JSON.stringify(p)):localStorage.removeItem('topo2:ayuda-pos')}catch(e){}},
 tipDone(){try{return localStorage.getItem('topo2:ayuda-tip')==='1'}catch(e){return true}},setTip(){try{localStorage.setItem('topo2:ayuda-tip','1')}catch(e){}}};

// ---------- Lo que sabe el Topo de cada modo ----------
// Cada modo: nombre, resumen (lo primero que dice) y preguntas frecuentes [pregunta, palabras clave, respuesta].
const M={
 inicio:{n:'Topo',hola:'¡Hola! Soy el Topo. Aquí hay juegos de fútbol para jugar solo o con amigos. Toca uno para empezar o pregúntame lo que quieras.',
  r:['<b>Topo:</b> todos saben el futbolista menos uno, el topo. Hay que descubrirlo.','<b>Precio XI:</b> adivina valores de mercado y arma el once más caro.','<b>Carrera:</b> crea tu jugador y vive veinte años de carrera.','<b>Adivina el jugador:</b> me preguntas y yo solo digo sí o no. Tiene reto diario.','<b>Muerte súbita:</b> con amigos o en práctica contra jugadores virtuales.','Todos los juegos menos Carrera tienen su opción <b>Con amigos</b>.'],
  f:[['¿Qué juego me recomiendas?','recomiend|cual juego|que juego|empiezo|primero','Si estás con amigos, prueba <b>Topo</b>. Si estás solo, <b>Adivina el jugador</b> o el <b>reto diario</b>, que es rápido.'],
     ['¿Necesito una cuenta?','cuenta|perfil|registr|iniciar sesion|login','No. Puedes jugar como invitado, pero tu progreso se borra al salir. Si inicias sesión con un perfil, tus cromos, récords y carreras se quedan en este celular.'],
     ['¿Cómo juego con amigos a distancia?','distancia|online|en linea|codigo|sala|cada uno','Entra al juego y elige «Con amigos»: creas una sala y tus amigos entran con el código de 4 letras desde su celular.'],
     ['¿Qué son los cromos?','cromo|album|vestuario','Cada vez que ganas te llevas un cromo de un futbolista para tu álbum. Cuanto más ganas, más raros salen.']]},
 topo:{n:'Topo',hola:'En este juego uno de ustedes es el topo. Les explico rápido:',
  r:['Todos reciben el mismo futbolista, <b>menos uno: el topo</b>, que recibe una tarjeta roja.','Por turnos, cada uno da una <b>pista corta</b> sobre el jugador. El topo inventa la suya sin que se note.','Al final <b>votan</b> quién es el topo. Si lo atrapan, todavía puede salvarse adivinando el futbolista.'],
  f:[['¿Cuántos pueden jugar?','cuantos|jugadores|personas|minimo|maximo','De 3 a 10 personas.'],
     ['¿Cómo entro a una sala?','entrar|unir|codigo|sala|un celular|mismo celular','Uno toca «Crear sala» y pasa el código de 4 letras. Los demás lo escriben en «¿Te pasaron un código?» y tocan «Unirme». Cada uno juega con su propio celular.'],
     ['¿Y cada uno con su celular?','cada uno|su celular|su movil|online|codigo|sala','Elige «en vivo»: se crea una sala con un código y cada uno ve su carta en su celular. El voto también se hace ahí.'],
     ['¿Qué hago si soy el topo?','soy el topo|si soy|tarjeta roja|disimul','Escucha las pistas de los demás e invéntate una que encaje. Sé vago, pero no demasiado: si te atrapan, aún puedes ganar adivinando el jugador.'],
     ['¿Qué pista doy?','pista|que digo|que dar','Algo corto que confirme que lo sabes, sin regalárselo al topo. Ejemplo para Messi: «zurdo» o «Rosario». Evita su club actual o su número.'],
     ['¿Cómo se gana?','gana|ganar|puntos|gano','Si votan al topo y no adivina el jugador, gana el grupo. Si el topo se esconde o acierta el futbolista, gana el topo.']]},
 sala:{n:'Muerte súbita',hola:'Puedes jugar con amigos, cada uno en su celular, o practicar contra jugadores virtuales:',
  r:['<b>Con amigos:</b> uno crea la sala y comparte el <b>código de 4 letras</b>; los demás lo escriben en «¿Te pasaron un código?».','<b>Práctica:</b> juegas en este celular contra Paco, Lola y Dani, sin conexión.','<b>Muerte súbita:</b> cada uno recibe una condición (selección, club, liga o título). Elige en secreto un futbolista: un punto por cada condición que cumpla. Gana el primero que llegue a la meta sin empate (como mucho 12 rondas).'],
  f:[['¿Cómo entro a una sala?','entrar|unirme|codigo','Pide el código de 4 letras a quien la creó y escríbelo en «¿Te pasaron un código?». Te llevo a la sala del juego que sea.'],
     ['¿Qué pasa si se va el anfitrión?','anfitrion|se va|se fue|host','Otro jugador puede tomar el mando de la sala y seguir la partida.'],
     ['¿Cuántas rondas hay?','rondas|cuanto dura|duracion','El anfitrión elige 5, 8 o 12 rondas. En Muerte súbita no hay rondas fijas: se juega hasta que alguien llegue a la meta (3, 5 o 10 puntos) sin empate (como mucho 12 rondas).'],
     ['¿Cómo se puntúa la Muerte súbita?','muerte|subita|condicion|punto','Un punto por cada condición que cumpla tu futbolista. Ej.: PSG + Barcelona + Champions → Messi suma 3. Si dos empatan en la meta, se juega otra ronda.']]},
 precio:{n:'Precio XI',hola:'En Precio XI armas un once adivinando cuánto valen los jugadores:',
  r:['De <b>2 a 8 participantes</b>. Sale un futbolista y cada uno escribe cuánto vale en millones de euros.','Cada equipo tiene <b>500 M€</b>. Quien más se acerque <b>con ese puesto libre</b> lo ficha y se le descuenta. Si no te conviene, <b>pasa</b> y guarda el dinero.','<b>Entre 2:</b> si uno ficha al jugador, al otro le toca <b>automáticamente</b> otro del mismo puesto, sin pujar. <b>Con 3 o más</b> (regla del malo): el 60 % de las veces, al que peor estimó le toca un jugador flojo del mismo puesto.','Al final, los onces juegan una <b>liga todos contra todos</b> con goleadores. El campeón gana. Si no completas los 11, quedas <b>descalificado</b>.'],
  f:[['¿Qué es la regla del malo?','malo|automatic|regla del malo|me toco','Si juegan 2, cuando uno ficha al otro siempre le toca otro jugador del mismo puesto, sin pujar. Con 3 o más, cuando alguien gana la puja de un puesto, el 60 % de las veces al que peor estimó le toca solo un jugador flojo de esa posición. Ejemplo: tú adivinas a Neuer y al otro le toca un portero mucho peor sin pujar.'],
     ['¿De dónde salen los precios?','precio|valor|de donde|transfermarkt|real','Son valores de mercado de referencia de diciembre de 2026, en millones de euros. Son una estimación, no el precio real de un fichaje.'],
     ['¿Cómo se escriben los millones?','escrib|millones|decimal|coma|punto','Escribe solo el número en millones. Por ejemplo, 12,5 son 12,5 millones de euros.'],
     ['¿Qué pasa si ya tengo ese puesto?','ya tengo|cubierto|plaza|puesto ocupado','No juegas esa ronda: solo pujan los que todavía necesitan ese puesto.'],
     ['¿Cómo administro el presupuesto?','presupuesto|dinero|500|gastar|millones me quedan','Tienes 500 M€ para 11 puestos, unos 45 por puesto. Puedes ir por uno caro y compensar con dos baratos. Ojo: si no completas los 11, quedas descalificado.'],
     ['¿Quién gana?','gana|ganar|campeon|liga','Los onces juegan una liga todos contra todos. Cuanto más valen tus jugadores, mejor rinden. Gana el campeón de la liga.'],
     ['¿Cuántos pueden jugar?','cuantos|jugadores|personas','De 2 a 8. En un solo celular por turnos o en sala online, cada uno con el suyo.']]},
 carrera:{n:'Carrera',hola:'En Carrera vives toda una vida de futbolista, desde la cantera hasta la retirada:',
  r:['Creas tu jugador y eliges una <b>cantera</b>. Empiezas a los 16 años.','Juegas los <b>partidos grandes</b>: clásicos, rivales directos, finales y la última jornada. El resto se simula con tu forma y tu vida.','Sin balón <b>dibujas tu desmarque</b> con el dedo. Con balón pasas, conduces o tiras. Cuatro llegadas de tu equipo son gol.','Cuidas tu <b>dinero, tu familia y tu forma</b>. Al retirarte ves tu veredicto, de «Carrera de barrio» a «Leyenda eterna».'],
  f:[['¿Cómo hago un desmarque?','desmarque|dibuj|correr|arranca','Arrastra el dedo desde tu ficha, la del aro amarillo, y pulsa «¡Arranca!». Si amagas hacia un lado y sales hacia el otro, tu marca llega tarde. No cruces la línea amarilla antes del pase.'],
     ['¿Cómo tiro a puerta?','tiro|tirar|chutar|porteria|arco|penal|falta|rosca','Pulsa «Tirar» y arrastra desde el balón hasta un punto de la portería. Si curvas el trazo, sale con rosca. El círculo es lo que se te puede ir: déjalo entero dentro de los palos y lejos del portero.'],
     ['¿Cómo pido el balón?','pedir|pidela|pide|balon','Sin balón, abre «Pedir el balón» y elige al pie, al apoyo, al hueco, a la banda o al segundo palo. También puedes tocar el punto del campo donde la quieres. En verde, la línea está libre; en rojo, tapada.'],
     ['¿Por qué no juego todos los partidos?','todos los partidos|simul|jornada','Solo juegas los que deciden la temporada. Los demás se simulan con tu media, tu forma y la racha que deja el último partido grande.'],
     ['¿Qué son las llegadas?','llegada|circul','Cada buena acción acerca a tu equipo y cada pérdida acerca al rival. A la cuarta, gol.'],
     ['¿Cuándo termina?','termina|final|retir|fin','Desde los 34 años eliges cada verano si sigues. Te retiras a los 41, o antes si tu media baja de 60 después de los 33.'],
     ['¿Cómo llego a la selección?','seleccion|convoc|mundial','Sube tu media y juega bien. Cuanto más fuerte es tu país, más alta es la media que te piden.'],
     ['¿Qué es el código?','codigo|amigo|misma suerte','Con el código de un amigo los dos viven la misma suerte: mismas ofertas, lesiones y sorteos. Gana quien mejor decida.'],
     ['¿Cómo evito lesiones?','lesion|lesiones|cuidar','Entrena «Cuidar el físico», no hagas retos virales y no te pases con «Al máximo» si ya tienes edad.']]},
 adivina:{n:'Adivina el jugador',hola:'Yo pienso en un futbolista conocido y tú me preguntas. Solo respondo sí o no:',
  r:['Pregúntame por su <b>país, posición, época, clubes, ligas, títulos</b> o si es <b>zurdo</b>.','Cada «sí» destapa uno de los <b>5 datos</b> del jugador. Cuando lo sepas, escribe su nombre.','Empiezas con <b>110 puntos</b>: cada pregunta resta 6, cada nombre equivocado 8 y cada pista 12. Tienes 20 preguntas.'],
  f:[['¿Qué le puedo preguntar?','que puedo|que pregunt|ejemplo','Por ejemplo: «¿Es argentino?», «¿Es delantero?», «¿Está retirado?», «¿Jugó en la Premier?», «¿Ganó la Champions?», «¿Es zurdo?», «¿Jugó en más de 4 clubes?».'],
     ['¿Qué es el reto diario?','diario|cada dia|hoy','Es el mismo jugador para todo el mundo. Se juega una vez al día y puedes compartir tu resultado.'],
     ['¿Cómo juego con amigos?','amigos|turnos|varios','Elige «Con amigos»: por turnos, cada uno adivina su propio jugador en el mismo celular y gana quien sume más puntos.'],
     ['¿Qué pasa si no entiendes mi pregunta?','no entiendes|no entiende|pregunta rara','Te lo digo y no te cuento esa pregunta, así no pierdes puntos.']]}
};
const GEN=[['puntos','punto|puntua','Depende del modo: pregúntame «¿cómo se gana?» y te lo explico.'],['volver','volver|inicio|salir|atras','Toca «Topo» arriba a la izquierda para volver al inicio.']];

// ---------- Modo actual ----------
const VIEW={inicio:'inicio',perfil:'inicio',minis:'inicio',topo:'topo',tray:'tray',sala:'sala',precio:'precio'};
const modo=()=>FIXED||VIEW[document.body.dataset.view||'inicio']||'inicio';

// ---------- Estilos ----------
const css=`
#ta-btn{position:fixed;right:14px;bottom:calc(var(--ta-b,16px) + env(safe-area-inset-bottom));z-index:60;width:60px;height:60px;border-radius:50%;border:0;background:#fff;box-shadow:0 8px 24px rgba(0,0,0,.45);cursor:pointer;padding:0;display:grid;place-items:center;overflow:hidden}
#ta-btn svg{width:66px;height:80px;margin-top:20px;pointer-events:none}
#ta-btn{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
@media (max-width:600px){#ta-btn{width:48px;height:48px}#ta-btn svg{width:52px;height:64px;margin-top:16px}}
#ta-btn.ta-free{right:auto;bottom:auto;transition:left .28s cubic-bezier(.2,.9,.25,1),top .28s cubic-bezier(.2,.9,.25,1),transform .2s,opacity .2s}
#ta-btn.ta-drag{transition:none;transform:scale(1.12);box-shadow:0 14px 34px rgba(0,0,0,.55);cursor:grabbing}
#ta-btn.ta-peek{opacity:.75;transform:translateX(var(--ta-px,38px)) scale(.85)}
#ta-btn.ta-peek:hover,#ta-btn.ta-peek:focus-visible{opacity:1}
#ta-tip{position:fixed;z-index:60;background:#fff;color:#111;font:600 13px/1.3 Archivo,system-ui,sans-serif;padding:7px 10px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.35);pointer-events:none;max-width:170px;animation:taup .3s}
@media (prefers-reduced-motion:reduce){#ta-btn.ta-free{transition:none}}
#ta-btn:focus-visible{outline:3px solid #ff3b30;outline-offset:3px}
#ta-btn .ta-dot{position:absolute;top:4px;right:6px;width:12px;height:12px;border-radius:50%;background:#ff3b30;box-shadow:0 0 0 2px #fff}
#ta-bg{position:fixed;inset:0;z-index:61;background:rgba(0,0,0,.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
#ta{position:fixed;left:0;right:0;bottom:0;z-index:62;max-height:86svh;overflow:auto;background:#0f1813;color:#f3f6f2;border-radius:24px 24px 0 0;border-top:1px solid #22312a;padding:14px 16px calc(16px + env(safe-area-inset-bottom));font:16px/1.5 Archivo,system-ui,sans-serif;animation:taup .3s cubic-bezier(.2,.9,.25,1)}

#ta .ta-stage{position:sticky;top:-14px;z-index:2;height:min(230px,28svh);margin:2px -16px 8px;background:radial-gradient(60% 70% at 50% 60%,#1e3a2b,#0f1813 70%);overflow:hidden}
#ta .ta-stage canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab}
#ta .ta-stage .ta-m2{position:absolute;left:50%;top:50%;width:120px;height:144px;transform:translate(-50%,-50%)}
#ta .ta-stage .ta-m2 svg{width:100%;height:100%}
#ta .ta-say{position:absolute;left:12px;top:10px;max-width:46%;background:#fff;color:#111;border-radius:14px;padding:7px 11px;font-size:14px;font-weight:650;line-height:1.3;box-shadow:0 6px 18px rgba(0,0,0,.35);transition:opacity .25s}
#ta .ta-say:empty{opacity:0}
#ta .ta-hint{position:absolute;right:12px;bottom:8px;font-size:12px;color:#8fa197}
#ta .ta-tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#08110d;border-radius:14px;padding:4px;margin:0 0 12px}
#ta .ta-tabs button{min-height:42px;white-space:nowrap;font-size:15px;border:0;border-radius:11px;background:transparent;color:#8fa197;font:inherit;font-weight:700;cursor:pointer}
#ta .ta-tabs button[aria-pressed=true]{background:#f3f6f2;color:#0b1410}
#ta .ta-poses{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px}
#ta .ta-poses button{min-height:44px;border-radius:12px;border:1px solid #2a3d33;background:#14201a;color:#f3f6f2;font:inherit;font-size:13px;font-weight:700;cursor:pointer;padding:4px}
#ta .ta-poses button[aria-pressed=true]{border-color:#ff3b30;background:#2a1513}
#ta .ta-card{background:#14201a;border:1px solid #22312a;border-radius:16px;padding:12px 14px;margin-bottom:10px}
#ta .ta-card h3{margin:0 0 6px;font-size:15px;color:#8fa197;font-weight:700}
#ta .ta-card p{margin:0 0 10px}
#ta .ta-opts{display:grid;gap:6px}
#ta .ta-opts button,#ta .ta-sec{min-height:46px;border-radius:12px;border:1px solid #2a3d33;background:#0b1410;color:#f3f6f2;font:inherit;font-weight:650;cursor:pointer;text-align:left;padding:8px 12px}
#ta .ta-opts button.ok{background:#16452a;border-color:#2fbf63}#ta .ta-opts button.no{background:#4a1714;border-color:#ff3b30}
#ta .ta-sec{width:100%;text-align:center}
#ta .ta-racha{font-size:13px;color:#8fa197;margin-top:8px}
@media (max-width:420px){#ta .ta-poses{grid-template-columns:repeat(3,1fr)}}
@keyframes taup{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){#ta{animation:none}}
#ta .ta-in{max-width:560px;margin:0 auto}
#ta .ta-top{display:flex;align-items:center;gap:10px;margin-bottom:6px}
#ta .ta-top b{font-size:18px}
#ta .ta-top button{margin-left:auto;min-height:44px;min-width:44px;border:0;border-radius:12px;background:#1a2620;color:#f3f6f2;font:inherit;font-size:22px;cursor:pointer}
#ta .ta-talk{display:grid;grid-template-columns:96px minmax(0,1fr);gap:10px;align-items:start}
#ta .ta-talk .ta-m{width:96px;height:115px}
#ta .ta-bub{position:relative;background:#fff;color:#111;border-radius:18px;padding:12px 14px;font-size:16px;line-height:1.4}
#ta .ta-bub.ta-bub2::before{display:none}#ta .ta-bub::before{content:"";position:absolute;left:-8px;top:26px;border:8px solid transparent;border-left:0;border-right-color:#fff}
#ta .ta-bub ul{margin:8px 0 0;padding-left:18px}#ta .ta-bub li{margin:4px 0}
#ta .ta-chips{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 10px}
#ta .ta-chips button{min-height:40px;border-radius:999px;border:1px solid #2a3d33;background:#14201a;color:#f3f6f2;font:inherit;font-size:14px;font-weight:600;padding:6px 12px;cursor:pointer}
#ta form{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}
#ta input{min-height:50px;border-radius:14px;background:#08110d;border:1px solid #2a3d33;color:#f3f6f2;padding:10px 14px;font:inherit;font-size:16px}
#ta form button{min-height:50px;border:0;border-radius:14px;background:#ff3b30;color:#fff;font:inherit;font-weight:800;padding:0 16px;cursor:pointer}
#ta .ta-go{width:100%;min-height:50px;border:0;border-radius:14px;background:#f3f6f2;color:#0b1410;font:inherit;font-weight:800;font-size:17px;margin-top:10px;cursor:pointer}
#ta button:focus-visible,#ta input:focus-visible{outline:3px solid #ff3b30;outline-offset:2px}
#ta .topo .antenna{transform-box:view-box;transform-origin:100px 37px;animation:tasway 3.2s ease-in-out infinite}
@keyframes tasway{50%{transform:rotate(7deg)}}
#ta .pose-saludo .arm-r{transform-box:view-box;transform-origin:132px 108px;animation:tawave .55s ease-in-out infinite alternate}
@keyframes tawave{to{transform:rotate(-16deg)}}
#ta .topo .bl{transform-box:fill-box;transform-origin:top;transform:scaleY(0);animation:tablink 4.2s infinite}
@keyframes tablink{0%,93%,100%{transform:scaleY(0)}96%{transform:scaleY(1)}}`;

function svg(pose,anim){return window.topoSVG?window.topoSVG(pose,{anim,id:'ta'+pose+Math.random().toString(36).slice(2,5)}):''}
let open=false,last='';
function answer(q,k){const t=norm(q),m=M[k];
 for(const [,keys,a] of m.f)if(new RegExp(keys).test(t))return a;
 if(/como se juega|reglas|como funciona|explica|instrucciones|que hago/.test(t))return m.hola+'<ul>'+m.r.map(x=>`<li>${x}</li>`).join('')+'</ul>';
 if(/como se gana|ganar|gano|ganador/.test(t)){const g=m.f.find(f=>/gana/.test(f[1]));if(g)return g[2];return m.r[m.r.length-1]}
 for(const [,keys,a] of GEN)if(new RegExp(keys).test(t))return a;
 for(const [kk,mm] of Object.entries(M))if(kk!==k&&new RegExp(norm(mm.n)).test(t))return `Eso es de <b>${mm.n}</b>: ${mm.r[0]}`;
 return 'Esa no la sé. Pregúntame cómo se juega, cómo se gana o cuántos pueden jugar.'}
let tab='reglas',T3=null,T3mod=null,quiz=null;
const POSE_BTN=[['saludo','Saludo'],['gol','¡Gol!'],['baile','Baile'],['cabecitas','Cabecitas'],['pensando','Pensar'],['topo','El topo'],['triste','Triste'],['dormido','Dormir']];
function stage(){return `<div class="ta-stage"><div class="ta-m2">${svg('saludo',true)}</div><canvas aria-label="El Topo en 3D: tócalo o gíralo con el dedo"></canvas><div class="ta-say" aria-live="polite"></div><div class="ta-hint">Tócalo · gíralo</div></div>`}
function say(t){const e=document.querySelector('#ta .ta-say');if(!e)return;e.textContent=t;clearTimeout(say.t);say.t=setTimeout(()=>{if(e.isConnected)e.textContent=''},4200)}
// El Topo en 3D: se carga solo al abrir el panel; si el celular no puede, queda el dibujo
async function mount3D(){const c=document.querySelector('#ta .ta-stage canvas');if(!c)return;
 try{const gl=document.createElement('canvas').getContext('webgl2');if(!gl)throw 0;
  T3mod=T3mod||await import(BASE+'mascota/topo3d.js');if(!c.isConnected)return;
  if(T3){T3.dispose();T3=null}
  T3=T3mod.mount(c,{onSay:say});document.querySelector('#ta .ta-m2')?.remove();T3.pose(tab==='juega'?'saludo':'capitan',{quiet:true});window.topoMascota=T3}
 catch(e){c.remove();document.querySelector('#ta .ta-hint')?.remove()}}
// ---------- Datos y preguntas con la base de jugadores ----------
let DB=null;
async function base(){if(DB)return DB;
 const get=async f=>{try{const r=await fetch(BASE+f);return r.ok?await r.text():''}catch(e){return ''}};
 const [a,b]=await Promise.all([get('jugadores.js'),get('datos-extra.js')]);
 try{const o=new Function(a+'\n'+b+'\nreturn {RAW,LOW,NACIO:typeof NACIO!=="undefined"?NACIO:{},TITULOS:typeof TITULOS!=="undefined"?TITULOS:{},ZURDOS:typeof ZURDOS!=="undefined"?ZURDOS:[]}')();
  const P=o.RAW.trim().split('\n').map(l=>{const [n,c,p,leg,cl]=l.split(';');return {n,c,p,leg:leg==='1',cl:[...new Set((cl||'').split('|').filter(Boolean))]}}).filter(p=>!o.LOW.has(p.n));
  const tit={};for(const [k,l] of Object.entries(o.TITULOS))for(const n of l)(tit[n]=tit[n]||[]).push(k);
  DB={P,nac:o.NACIO,tit,zur:new Set(o.ZURDOS)}}catch(e){DB={P:[],nac:{},tit:{},zur:new Set()}}
 return DB}
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const POS={POR:'arquero',DEF:'defensor',MED:'mediocampista',DEL:'delantero'};
const TIT={mundial:'el Mundial',champions:'la Champions',balon:'el Balón de Oro',copaamerica:'la Copa América',eurocopa:'la Eurocopa',libertadores:'la Libertadores'};
const lista=a=>a.length>1?a.slice(0,-1).join(', ')+' y '+a[a.length-1]:a[0];
function dato(){const D=DB;if(!D.P.length)return 'Messi jugó en Barcelona, PSG e Inter Miami.';
 for(let i=0;i<40;i++){const p=rnd(D.P),t=D.tit[p.n],y=D.nac[p.n],f=Math.floor(Math.random()*5);
  if(f===0&&p.cl.length>=3)return `<b>${esc(p.n)}</b> jugó en ${esc(p.cl.length>5?p.cl.slice(0,5).join(', ')+' y otros clubes':lista(p.cl))}.`;
  if(f===1&&t)return `<b>${esc(p.n)}</b> ganó ${lista(t.map(x=>TIT[x]))}.`;
  if(f===2&&y)return `<b>${esc(p.n)}</b> nació en ${y}${p.leg?'':', así que hoy tiene unos '+(new Date().getFullYear()-y)+' años'}.`;
  if(f===3&&D.zur.has(p.n))return `<b>${esc(p.n)}</b> es zurdo: ${POS[p.p]} de ${esc(p.c)}.`;
  if(f===4)return `<b>${esc(p.n)}</b> es ${POS[p.p]} de ${esc(p.c)}${p.leg?' y ya es leyenda':''}${p.cl.length?'. Su primer club fue '+esc(p.cl[0]):''}.`}
 return 'Ronaldinho jugó en Grêmio, PSG, Barcelona y AC Milan.'}
function pregunta(){const D=DB,P=D.P;if(P.length<20)return null;
 for(let i=0;i<60;i++){const p=rnd(P),f=Math.floor(Math.random()*4);
  if(f===0&&p.cl.length){if(!D.top){const cnt={};P.forEach(q=>q.cl.forEach(c=>cnt[c]=(cnt[c]||0)+1));D.cnt=cnt;D.top=Object.keys(cnt).sort((x,y)=>cnt[y]-cnt[x]).slice(0,45)}const known=p.cl.filter(c=>D.top.includes(c));if(!known.length)continue;const ok=rnd(known),bad=shuf(D.top.filter(c=>!p.cl.includes(c))).slice(0,2);return {q:`¿En cuál de estos clubes jugó <b>${esc(p.n)}</b>?`,o:shuf([ok,...bad]),ok}}
  if(f===1){const ps=[...new Set(P.map(q=>q.c))].filter(c=>c!==p.c);return {q:`¿De qué país es <b>${esc(p.n)}</b>?`,o:shuf([p.c,...shuf(ps).slice(0,2)]),ok:p.c}}
  if(f===2){const k=rnd(Object.keys(TIT)),win=P.filter(q=>(D.tit[q.n]||[]).includes(k)),lose=P.filter(q=>!(D.tit[q.n]||[]).includes(k)&&q.p===p.p);if(win.length&&lose.length>2){const ok=rnd(win).n;return {q:`¿Quién de estos ganó ${TIT[k]}?`,o:shuf([ok,...shuf(lose).slice(0,2).map(q=>q.n)]),ok}}}
  if(f===3){const y=D.nac[p.n];if(!y)continue;const opts=shuf([y,y+3+Math.floor(Math.random()*4),y-3-Math.floor(Math.random()*4)]);return {q:`¿En qué año nació <b>${esc(p.n)}</b>?`,o:opts.map(String),ok:String(y)}}}
 return null}
const racha={get(){try{return JSON.parse(localStorage.getItem('topo2:quiz'))||{r:0,b:0}}catch(e){return {r:0,b:0}}},set(v){try{localStorage.setItem('topo2:quiz',JSON.stringify(v))}catch(e){}}};
function juega(){const R=racha.get();
 return `<div class="ta-poses" role="group" aria-label="Poses del Topo">${POSE_BTN.map(([k,n])=>`<button type="button" data-pose="${k}">${n}</button>`).join('')}</div>
 <div class="ta-card" id="ta-quiz"><h3>Pregunta rápida</h3>${quiz?`<p>${quiz.q}</p><div class="ta-opts">${quiz.o.map(o=>`<button type="button" data-op="${esc(o)}">${esc(o)}</button>`).join('')}</div>`:`<p>Responde y suma racha. Si aciertas, el Topo lo celebra.</p><button type="button" class="ta-sec" data-quiz="1">Hazme una pregunta</button>`}<div class="ta-racha">Racha: <b>${R.r}</b> · Mejor: <b>${R.b}</b></div></div>
 <div class="ta-card"><h3>Dato futbolero</h3><p id="ta-dato">Toca el botón y te cuento algo de un jugador.</p><button type="button" class="ta-sec" data-dato="1">Otro dato</button></div>`}
function show(k,txt){const m=M[k];
 let el=document.getElementById('ta');const fresh=!el;
 if(!el){const bg=document.createElement('div');bg.id='ta-bg';bg.onclick=close;document.body.appendChild(bg);el=document.createElement('div');el.id='ta';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','El Topo');document.body.appendChild(el);
  el.innerHTML=`<div class="ta-in"><div class="ta-top"><b>El Topo · ${esc(m.n)}</b><button type="button" aria-label="Cerrar" data-ta="x">×</button></div>${stage()}<div class="ta-tabs" role="group"><button type="button" data-tab="reglas">Reglas</button><button type="button" data-tab="juega">Jugar con el Topo</button></div><div class="ta-body"></div></div>`;
  el.onclick=async e=>{const b=e.target.closest('[data-q],[data-ta],[data-tab],[data-pose],[data-quiz],[data-op],[data-dato]');if(!b)return;
   if(b.dataset.ta)return close();
   if(b.dataset.tab){tab=b.dataset.tab;if(tab==='juega')await base();show(k);T3&&T3.pose(tab==='juega'?'saludo':'capitan',{quiet:tab!=='juega'});return}
   if(b.dataset.q){const q=b.dataset.q;T3&&T3.pose('pensando',{quiet:true,back:'capitan',time:1.6});return show(k,`<b>${esc(q)}</b><br>${answer(q,k)}`)}
   if(b.dataset.pose){T3?T3.pose(b.dataset.pose):say('Mi versión 3D no carga en este celular, pero aquí sigo.');el.querySelectorAll('[data-pose]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
   if(b.dataset.dato){await base();const d=dato();el.querySelector('#ta-dato').innerHTML=d;T3&&T3.pose(rnd(['pensando','saludo','capitan']),{quiet:true});say('¿Sabías esto?');return}
   if(b.dataset.quiz){await base();quiz=pregunta();show(k);return}
   if(b.dataset.op!=null&&quiz&&!quiz.done){quiz.done=1;const R=racha.get(),ok=b.dataset.op===quiz.ok;
    el.querySelectorAll('[data-op]').forEach(x=>{x.disabled=true;if(x.dataset.op===quiz.ok)x.classList.add('ok');else if(x===b)x.classList.add('no')});
    if(ok){R.r++;R.b=Math.max(R.b,R.r);T3?T3.pose('gol'):0;say(rnd(['¡Golazo! Correcto.','¡Eso! Sabes un montón.','¡Bien! Sigue la racha.']))}
    else{R.r=0;T3&&T3.pose('triste',{quiet:true,back:'capitan',time:2.2});say('Uy… era '+quiz.ok+'.')}
    racha.set(R);const rr=el.querySelector('.ta-racha');if(rr)rr.innerHTML=`Racha: <b>${R.r}</b> · Mejor: <b>${R.b}</b>`;
    const nx=document.createElement('button');nx.type='button';nx.className='ta-sec';nx.dataset.quiz='1';nx.textContent='Otra pregunta';nx.style.marginTop='8px';el.querySelector('#ta-quiz .ta-opts').after(nx)}};
  document.addEventListener('keydown',esck);mount3D()}
 el.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tab===tab));
 const body=el.querySelector('.ta-body');
 if(tab==='juega')body.innerHTML=juega();
 else{const t=txt||(m.hola+'<ul>'+m.r.map(x=>`<li>${x}</li>`).join('')+'</ul>');
  body.innerHTML=`<div class="ta-bub ta-bub2" aria-live="polite">${t}</div>
  <div class="ta-chips">${(txt?[['¿Cómo se juega?']]:[]).concat(m.f).map(f=>`<button type="button" data-q="${esc(f[0])}">${esc(f[0])}</button>`).join('')}</div>
  <form autocomplete="off"><input placeholder="Pregúntale al Topo sobre las reglas" aria-label="Tu pregunta" enterkeyhint="send"><button>Preguntar</button></form>
  <button type="button" class="ta-go" data-ta="x">¡Entendido, a jugar!</button>`;
  body.querySelector('form').onsubmit=e=>{e.preventDefault();const v=body.querySelector('input').value.trim();if(v){T3&&T3.pose('pensando',{quiet:true,back:'capitan',time:1.6});show(k,`<b>${esc(v)}</b><br>${answer(v,k)}`)}}}
 if(fresh&&!open){open=true;st.set(k);const dot=document.querySelector('#ta-btn .ta-dot');if(dot)dot.remove();el.querySelector('[data-ta]').focus()}}
function esck(e){if(e.key==='Escape')close()}
function close(){open=false;quiz=null;if(T3){T3.dispose();T3=null;window.topoMascota=null}document.getElementById('ta')?.remove();document.getElementById('ta-bg')?.remove();document.removeEventListener('keydown',esck);document.getElementById('ta-btn')?.focus()}
function obOpen(){const o=document.getElementById('ob');return !!(o&&!o.hidden)}
function introVisible(){const i=document.getElementById('intro');return i&&!i.hidden&&!i.classList.contains('out')}
function place(){const b=document.getElementById('ta-btn');if(!b)return;
 const pos=st.pos();if(pos){b.hidden=introVisible();freeAt(b,pos);return}
 // En la portada el menú de abajo ocupa espacio en celulares
 const nav=document.getElementById('nav');const bottomNav=nav&&getComputedStyle(nav).position==='fixed'&&nav.getBoundingClientRect().top>innerHeight/2;
 const ask=document.querySelector('.ask');let off=16;if(bottomNav)off=nav.offsetHeight+12;else if(ask){const r=ask.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)off=Math.max(16,innerHeight-r.top+10)}b.style.setProperty('--ta-b',off+'px');b.hidden=introVisible()}
// ---------- Mover la mascota: arrástrala a donde no estorbe ----------
// Se guarda el lado (izquierda/derecha), la altura (0 a 1) y si está escondida en el borde.
function bounds(){const nav=document.getElementById('nav'),bn=nav&&getComputedStyle(nav).position==='fixed'&&nav.getBoundingClientRect().top>innerHeight/2;
 const top=64,bottom=innerHeight-(bn?nav.offsetHeight:0)-(document.getElementById('ta-btn')?.offsetWidth||60)-10;return {top,bottom:Math.max(top,bottom),w:innerWidth}}
function freeAt(b,pos){const k=bounds(),y=k.top+(k.bottom-k.top)*Math.min(1,Math.max(0,pos.y));
 b.classList.add('ta-free');const W=b.offsetWidth||60;b.style.left=(pos.side==='l'?10:k.w-W-10)+'px';b.style.top=y+'px';
 b.classList.toggle('ta-peek',!!pos.peek);b.style.setProperty('--ta-px',(pos.side==='l'?-1:1)*Math.round((b.offsetWidth||60)*.63)+'px');
 b.setAttribute('aria-label',pos.peek?'Mostrar al Topo':'Pregúntale al Topo por las reglas')}
function drag(b){let sx=0,sy=0,ox=0,oy=0,moved=false,id=null;
 b.addEventListener('pointerdown',e=>{if(e.button>0)return;id=e.pointerId;moved=false;sx=e.clientX;sy=e.clientY;const r=b.getBoundingClientRect();ox=sx-r.left;oy=sy-r.top});
 addEventListener('pointermove',e=>{if(e.pointerId!==id)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)<8)return;
  if(!moved){moved=true;b.classList.add('ta-free','ta-drag');b.classList.remove('ta-peek');document.getElementById('ta-tip')?.remove()}
  const W=b.offsetWidth||60;b.style.left=Math.min(innerWidth-W,Math.max(0,e.clientX-ox))+'px';b.style.top=Math.min(innerHeight-W,Math.max(0,e.clientY-oy))+'px';e.preventDefault()},{passive:false});
 const end=e=>{if(e.pointerId!==id)return;id=null;if(!moved)return;b.classList.remove('ta-drag');
  const r=b.getBoundingClientRect(),cx=r.left+r.width/2,k=bounds(),side=cx<innerWidth/2?'l':'r';
  // Si la sueltas pegada al borde, se esconde medio afuera
  const peek=side==='l'?r.left<6:r.right>innerWidth-6;
  const pos={side,y:(Math.min(k.bottom,Math.max(k.top,r.top))-k.top)/Math.max(1,k.bottom-k.top),peek};st.setPos(pos);freeAt(b,pos);
  b.__noclick=true;setTimeout(()=>{b.__noclick=false},50)};
 addEventListener('pointerup',end);addEventListener('pointercancel',end);
 b.addEventListener('dblclick',()=>{st.setPos(null);b.classList.remove('ta-free','ta-peek');b.style.left=b.style.top='';place()})}
function tip(b){if(st.tipDone()||document.querySelector('.career-create'))return;st.setTip();setTimeout(()=>{if(open||b.hidden)return;const r=b.getBoundingClientRect(),t=document.createElement('div');t.id='ta-tip';t.textContent='¿Te estorbo? Arrástrame a otro lado o pégame al borde.';
 document.body.appendChild(t);const w=t.offsetWidth;t.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+30-w/2))+'px';t.style.top=Math.max(8,r.top-t.offsetHeight-10)+'px';setTimeout(()=>t.remove(),5000)},1500)}
function init(){
 const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
 const b=document.createElement('button');b.id='ta-btn';b.type='button';b.setAttribute('aria-label','Pregúntale al Topo por las reglas');
 b.innerHTML=svg('capitan',false)+(st.get(modo())?'':'<span class="ta-dot" aria-hidden="true"></span>');b.onclick=()=>{if(b.__noclick)return;const pos=st.pos();if(pos&&pos.peek){pos.peek=false;st.setPos(pos);freeAt(b,pos);return}show(modo())};document.body.appendChild(b);drag(b);tip(b);
 place();addEventListener('resize',place);addEventListener('scroll',place,{passive:true});
 // Se abre solo la primera vez que entras a cada modo, después de la intro
 let lastMode='';
 const tick=()=>{place();const k=modo();if(k!==lastMode){lastMode=k;const dot=b.querySelector('.ta-dot');if(st.get(k)){dot&&dot.remove()}else if(!dot)b.insertAdjacentHTML('beforeend','<span class="ta-dot" aria-hidden="true"></span>');
  /* La ayuda ya no se abre sola: queda el punto rojo en el Topo para quien la quiera */}};
 tick();setInterval(tick,800);
 window.topoAyuda={open:k=>show(k||modo()),answer:(q,k)=>answer(q,k||modo())}}
function boot(){if(window.topoSVG)init();else{const sc=document.createElement('script');sc.src=BASE+'mascota/topo-svg.js';sc.onload=init;sc.onerror=init;document.head.appendChild(sc)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
