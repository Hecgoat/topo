// Los efectos deportivos duran una temporada. Los cambios personales se aplican al elegir.
(window.careerFeatures??=[]).push(function temporada(game,ui){
  const {P,hashStr,esc,apply,advance,STEPS,card,resultStep,seasonLabel}=game;
  const {on,emit,line}=ui;
  const attributes={form:'Forma',moral:'Ánimo',fame:'Fama',risk:'Lesión',accuracy:'Precisión',reaction:'Reacción',training:'Progreso',rating:'Nota'};
  const sign=v=>v>0?'+'+v:String(v).replace('-','−');
  function describe(e){
    return Object.entries(e).map(([k,v])=>attributes[k]+' '+sign(v).replace('.',',')+
      (k==='risk'?' pp':k==='reaction'?' ms':['training','accuracy'].includes(k)?' %':'')).join(' · ');
  }
  function effect(e){
    const c=game.s.cur,now={};
    for(const [k,v] of Object.entries(e)){
      if(['form','moral','fame'].includes(k))now[k]=v;
      else if(k==='risk')c.extraRisk+=v/100;
      else if(k==='rating')c.bonus+=v/2;
      else c[k]=(c[k]||0)+v;
    }
    return apply(now);
  }
  on('bonus',e=>{effect(e)});
  on('describe',describe);
  const groups=[
    ['Preparación física',
      ['Doble sesión',{training:30,risk:10,form:5}],
      ['Series en cuesta',{form:12,risk:5}],
      ['Fuerza explosiva',{reaction:115,form:4,risk:4}],
      ['Entrenamiento en altura',{rating:.2,form:-6}],
      ['Circuito de resistencia',{form:9,moral:-3,training:10}]],
    ['Técnica',
      ['Sesiones de precisión',{accuracy:14,form:-3}],
      ['Pies rápidos',{reaction:160,training:-8}],
      ['Pierna menos hábil',{training:18,accuracy:5,moral:-4}],
      ['Trabajo individual',{accuracy:9,reaction:70,moral:-6}],
      ['Control orientado',{reaction:90,training:10}]],
    ['Recuperación',
      ['Descanso activo',{risk:-6,training:-15,moral:6}],
      ['Piscina y movilidad',{form:6,risk:-3}],
      ['Fisioterapia intensiva',{risk:-8,form:-3}],
      ['Higiene del sueño',{form:5,reaction:65}],
      ['Semana en la costa',{moral:11,risk:-2,training:-10}]],
    ['Vestuario',
      ['Pedir el brazalete',{fame:3,moral:-5,rating:.1}],
      ['Apadrinar a un juvenil',{moral:7,fame:1}],
      ['Organizar una convivencia',{moral:10,form:-2}],
      ['Hablar con el psicólogo',{moral:15,training:-8}],
      ['Coordinar la presión',{rating:.15,reaction:45,risk:3}]],
    ['Táctica',
      ['Analizar al rival',{accuracy:6,rating:.1}],
      ['Ensayar jugadas de estrategia',{accuracy:10,training:8,risk:2}],
      ['Vídeo con el míster',{rating:.2,moral:-5}],
      ['Partidos a puerta cerrada',{training:22,form:-5}],
      ['Entrenamiento mixto',{form:4,moral:4,training:5}]],
    ['Fuera del campo',
      ['Gira de verano',{fame:5,form:-7}],
      ['Campus en tu barrio',{fame:2,moral:6,form:-3}],
      ['Presentación de la camiseta',{fame:3,training:-6}],
      ['Desconexión digital',{moral:9,fame:-1,reaction:40}],
      ['Torneo solidario',{moral:7,fame:3,risk:4}]]
  ];
  const plans=groups.flatMap(g=>g.slice(1));
  const year=()=>seasonLabel(P().year);
  const button=i=>{
    const [name,e]=plans[i];
    return `<button class="opt" data-plan="${i}"><b>${name}</b><small>${describe(e)}</small></button>`;
  };
  STEPS.pre=()=>{
    const featured=groups.map(([group],i)=>5*i+(hashStr(game.s.code+group)+P().year)%5);
    const list=groups.map(([group],i)=>'<h3>'+group+'</h3>'+plans.slice(i*5,i*5+5).map((_,j)=>button(i*5+j)).join('')).join('');
    return card(year()+' · '+P().age+' años','Pretemporada','Elige un plan para esta temporada en '+esc(P().club)+'.',
      `<div class="plans"><div class="opts">${featured.map(button).join('')}</div>
      <details><summary>Ver los 30 planes</summary><p class="fine">La lesión se mide en puntos porcentuales de riesgo. La reacción añade tiempo para decidir. El progreso modifica el crecimiento anual.</p>${list}</details></div>`);
  };
  STEPS.pre.after=()=>document.querySelector('.plans').onclick=e=>{
    const b=e.target.closest('[data-plan]');if(!b)return;
    const s=game.s,[name,fx]=plans[b.dataset.plan];
    s.cur.plan=name;s.cur.planEffect=describe(fx);
    effect(fx);
    // Una historia entre partidos, sin desplazar el debut ni alargar el modo exprés.
    if(s.mode==='intensa'){
      const at=s.q.findLastIndex(step=>step.t==='km');
      if(at>0)s.q.splice(at,0,{t:'story',id:(hashStr(s.code)+P().year)%stories.length});
    }
    advance();
  };
  on('profile',()=>game.s.cur.plan?line('Plan del año',game.s.cur.plan)+'<p class="fine">'+esc(game.s.cur.planEffect)+'</p>':'');
  const stories=[
    ['El último autobús','Un compañero de la cantera se ha quedado sin transporte después de entrenar.',
      ['Acompañarlo a casa','Al día siguiente te guarda un sitio a su lado en el vestuario.',{moral:6,form:-2}],
      ['Organizar turnos de coches','El capitán propone mantener el sistema todo el año.',{fame:1,moral:2}]],
    ['Ruido en la grada','Una parte de la afición silba a un compañero tras un error.',
      ['Pedir aplausos','El estadio acaba coreando su nombre.',{moral:8}],
      ['Asumir la siguiente jugada','Te llega el balón y la grada contiene el aliento.',{fame:2,accuracy:4,moral:-3}]],
    ['Un campo encharcado','El árbitro da luz verde. Apenas rueda la pelota.',
      ['Jugar en largo','Un envío directo acaba en una ocasión clara.',{rating:.1}],
      ['Arriesgar por abajo','Practicas el control sobre mojado y terminas con molestias.',{training:9,risk:3}]],
    ['Una silla vacía','La familia de un socio histórico te pide que dediques una victoria a su memoria.',
      ['Ir a su peña','Te enseñan fotos de tu primer año en el club.',{moral:6,fame:1}],
      ['Preparar un homenaje con el club','La grada levanta un mosaico en el minuto uno.',{fame:3,form:-3}]],
    ['Un mentor inesperado','Un veterano se ofrece a quedarse contigo después de entrenar.',
      ['Revisar tus errores','Ves una línea de pase que no habías detectado.',{reaction:100}],
      ['Repetir la jugada','Las últimas repeticiones salen perfectas.',{accuracy:9,form:-4}]],
    ['La víspera del partido','El hotel está lleno de aficionados que piden fotos hasta tarde.',
      ['Bajar a firmar','Las fotos llegan a la portada local.',{fame:3,form:-4}],
      ['Dormir ocho horas','Llegas fresco al calentamiento.',{form:6}]],
    ['Un gesto en el túnel','Un rival te ofrece cambiar la camiseta antes del partido.',
      ['Aceptar','El intercambio se convierte en un recuerdo especial.',{moral:6}],
      ['Reservarla para la grada','Un niño se marcha con tu dorsal y una sonrisa.',{fame:2}]],
    ['Cambio de sistema','El entrenador prueba una defensa de tres a mitad de temporada.',
      ['Estudiar las coberturas','Empiezas a anticiparte a los movimientos del rival.',{reaction:90}],
      ['Pedir libertad','Encuentras más espacios a costa de recorrer más kilómetros.',{rating:.18,risk:3}]],
    ['La cancha del barrio','El campo en el que empezaste necesita una nueva red.',
      ['Organizar un partido benéfico','Se llena la grada y sobra dinero para balones.',{fame:3,risk:2}],
      ['Llamar a los antiguos compañeros','Volvéis a jugar juntos por primera vez en años.',{moral:9}]],
    ['Botas de estreno','El utilero te trae un prototipo la mañana de un partido importante.',
      ['Probarlo','Mejora el agarre, aunque te deja una pequeña ampolla.',{accuracy:8,form:-3}],
      ['Seguir con las de siempre','Sales al campo con confianza.',{moral:4}]],
    ['Una semana, tres partidos','El cuerpo técnico te pregunta si puedes jugar los tres.',
      ['Pedir una rotación','Recuperas las piernas a tiempo para el domingo.',{risk:-4,form:3}],
      ['Jugarlo todo','Ganas presencia en el equipo, pero acumulas fatiga.',{rating:.2,risk:6}]],
    ['La charla del descanso','El equipo va perdiendo y el entrenador deja que habléis.',
      ['Levantar el ánimo','El equipo vuelve al césped cantando.',{moral:8}],
      ['Señalar un desajuste','Tus compañeros corrigen la presión tras el descanso.',{rating:.12}]],
    ['Entrega de diplomas','La academia del club te invita a entregar los diplomas de fin de curso.',
      ['Contar tu primer fracaso','Al salir, te espera una fila de jóvenes para abrazarte.',{moral:6}],
      ['Dar una clase práctica','El club comparte los mejores momentos.',{fame:2,training:4}]],
    ['El viaje se alarga','Una tormenta deja al equipo en el aeropuerto durante seis horas.',
      ['Hacer estiramientos','El fisio te enseña una rutina para los viajes.',{risk:-3}],
      ['Montar un torneo de cartas','Entre risas, se os pasa la noche.',{moral:10,form:-3}]],
    ['Una sesión a oscuras','Se estropean los focos a media sesión.',
      ['Entrenar en el gimnasio','Mejoras la fuerza en los apoyos.',{form:5}],
      ['Ver vídeos del rival','Aprendes a leer su primer movimiento.',{reaction:80}]],
    ['La cinta del capitán','El capitán se retira lesionado y te entrega el brazalete por unos minutos.',
      ['Ordenar al equipo','Tus indicaciones dan seguridad a la última línea.',{rating:.12,moral:2}],
      ['Animar a la grada','Las cuatro tribunas se levantan a la vez.',{fame:2,moral:3}]]
  ];
  STEPS.story=st=>{
    const [title,text,...options]=stories[st.id];
    return card(year()+' · Vestuario',title,text,'<div class="opts">'+options.map(([label,,fx],i)=>
      `<button class="opt" data-story="${i}"><b>${label}</b><small>${describe(fx)}</small></button>`).join('')+'</div>');
  };
  STEPS.story.after=st=>document.querySelector('.play .opts').onclick=e=>{
    const b=e.target.closest('[data-story]');if(!b)return;
    const [title,,...choices]=stories[st.id],[,text,fx]=choices[b.dataset.story];
    const changes=effect(fx);
    emit('event',title,text);
    resultStep(year(),title,text,'ne',changes.length?changes:[[describe(fx),true]]);
  };
});
