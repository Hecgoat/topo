(window.careerFeatures??=[]).push(function vida(game,ui){
  const {P,club,esc,apply,hashStr,seasonLabel}=game;
  const {life,on,tab,act,line,bind,open,emit}=ui;
  const phone=()=>life().phone??={inbox:[],posts:[],press:[],reach:0};
  function add(channel,data){
    const list=phone()[channel];
    list.unshift({year:P().year,...data});
    if(list.length>35)list.pop();
  }
  const press=(title,text)=>add('press',{title,text});
  on("press",(title,text)=>{press(title,text)});
  const pending=m=>!m.answer&&m.year===P().year&&!game.s.fin;
  const unread=()=>phone().inbox.filter(pending).length;
  const count=n=>Math.round(n).toLocaleString('es-ES');
  const fans=()=>Math.max(0,Math.round(80+P().fame**3*28+phone().reach));
  const name=()=>P().name.split(' ')[0];
  // Cada respuesta conserva el texto que vio el jugador y sus efectos.
  function situations(){
    const p=P();
    return [
      ['Familia',`¡${name()}, por fin en ${club().n}! ¿Vienes a cenar o te quedas a entrenar?`,
        ['Voy a casa. Guardadme un plato.',{moral:6},'Familia','Tu sitio sigue al lado de la ventana.'],
        ['Hoy me quedo a practicar.',{form:5,moral:-1},'Disciplina','Mañana nos cuentas cómo te fue.']],
      ['Entrenador','El capitán quiere que hables antes del clásico. ¿Te animas?',
        ['Voy a hablar con el equipo.',{moral:3,fame:1},'Liderazgo','Te escucharon hasta los veteranos.'],
        ['Prefiero repasar las jugadas.',{form:5},'Disciplina','Mañana ensayamos juntos.']],
      ['Representante',`Quieren grabar un documental sobre tu vida en ${club().n}. ¿Les abro la puerta?`,
        ['Que vengan al entrenamiento.',{fame:3,form:-3},'Ambición','El tráiler ya está en redes.'],
        ['Prefiero mantener mi privacidad.',{moral:5},'Familia','He cancelado las entrevistas.']],
      ['Familia','Los peques de tu barrio juegan una final el domingo. ¿Vienes?',
        ['Voy con camisetas firmadas.',{fame:2,moral:2},'Familia','Todavía están cantando tu nombre.'],
        ['Les mando un vídeo. Toca descansar.',{form:4},'Disciplina','Lo pusieron antes de salir.']],
      ['Entrenador','El nuevo ha fallado dos penales. Se ha quedado solo en el campo.',
        ['Me quedo con él.',{moral:6},'Liderazgo','Me pidió que te diera las gracias.'],
        ['Quiero lanzar el próximo.',{fame:2,moral:-1},'Ambición','Te toca responder en el campo.']],
      ['Representante','Un periodista dice que te vas. Hay una cámara en la puerta.',
        ['Voy a desmentirlo.',{moral:4},'Liderazgo','El vestuario respira tranquilo.'],
        ['Que sigan hablando.',{fame:3,moral:-4},'Ambición','El club no está contento. Habrá preguntas.','rumor']],
      ['Capitán','Se filtra una discusión en el descanso. ¿Salimos a dar la cara?',
        ['Salgo yo. Dejad al míster fuera.',{moral:4},'Liderazgo','El equipo está contigo.'],
        ['Voy a contar mi versión.',{fame:3,moral:-3},'Ambición','Tu entrevista divide a la grada.','rumor']],
      ['Cantera',`Los chicos de ${p.first||p.club} quieren aprender contigo. ¿Qué hacemos?`,
        ['Una sesión en el campo.',{form:4},'Disciplina','Tienes madera de entrenador.'],
        ['Una charla con sus familias.',{fame:1,moral:4},'Familia','Algunos han venido desde muy lejos.']]
    ];
  }
  on('sync',st=>{
    if(st.t==="youth")view="Mensajes";
    if(!club()||game.s.fin)return;
    const f=phone(),p=P(),y=p.year;
    if(f.season!==y){
      f.season=y;
      if(f.rumor&&f.rumor<y){
        const stayed=f.team===p.club;
        const effects=apply(stayed?{moral:3}:{fame:2,moral:-2});
        press(stayed?'La grada vuelve a confiar':'El cambio que encendió las redes',
          p.name+(stayed?' sigue en '+p.club:' deja '+f.team)+' tras la polémica. '+effects.map(x=>x[0]).join(' · '));
        delete f.rumor;
      }
      const pool=situations(),index=p.age===17?0:1+(p.age+hashStr(game.s.code))%(pool.length-1);
      const [from,text,...choices]=pool[index];
      add('inbox',{from,text,choices});
      if(p.age===17)press('Un nombre en la cantera',p.name+' sueña con debutar en '+p.club+'.');
    }
    if(st.t==='sum'&&f.summary!==y){
      f.summary=y;
      const s=game.s.last;
      press(game.headline(s),`${s.club} termina en el puesto ${s.pos} de ${s.lg}. ${p.name} disputa ${s.games} partidos con una nota de ${s.rt}.`);
      add('posts',{from:'Tribuna local',text:s.titles.length?'¡A celebrar! '+s.titles.join(' y '):s.rt>=7.3?'¿Quién más quiere ver a '+p.name+' con el brazalete?':'Se acaba la temporada. ¿Qué cambiaríais en '+s.club+'?'});
    }
  });
  on('transfer',(from,to,why)=>{press(why+' · '+P().name,from+' → '+to);});
  on('event',(title,text)=>{press(title,text)});
  on('play',(st,o,ok,perfect)=>{
    if(!perfect&&st.ctx==='liga'&&phone().posts[0]?.year===P().year)return;
    add('posts',{from:ok?'Grada norte':'La tertulia',text:`${o[0]} · ${st.min}′. ${ok?'¡Qué jugada de '+P().name+'!':'Se le escapó a '+P().name+'. ¿Había otra opción?'}`});
  });
  on('news',()=>{
    const m=phone().inbox.find(pending);
    return m?act('inbox',`<b>${esc(m.from)}</b> <span>${esc(m.text)}</span>`,'','notice'):'';
  });
  let view='Mensajes';
  bind('inbox',()=>{view='Mensajes';open('phone')});
  bind('view',v=>{view=v;open('phone')});
  function reply(record,choice){
    const [answer,effects,trait,follow,rumor]=choice,f=phone();
    record.answer=answer;record.follow=follow;
    record.changes=apply(effects).map(x=>x[0]).join(' · ');
    if(rumor){f.rumor=P().year;f.team=P().club;press('Polémica en '+f.team,P().name+' divide a la afición. «'+answer+'»')}
    emit('trait',trait);
    open('phone');
  }
  bind('reply',arg=>{
    const [i,j]=arg.split('-'),m=phone().inbox[i];
    if(m&&pending(m)&&m.choices[j])reply(m,m.choices[j]);
  });
  const publish=()=>[
    ['«Esto es por la gente que siempre está».',{moral:2},'Familia','La afición comparte tu mensaje.'],
    ['«Este año vamos a callar muchas bocas».',{fame:2,moral:-3},'Ambición','El vestuario pide calma.','rumor']
  ];
  bind('post',i=>{
    const f=phone();
    if(!club()||game.s.fin||f.posted===P().year||!publish()[i])return;
    f.posted=P().year;const gain=Math.round(fans()*(i==='0'?.02:.05))+100;
    f.reach+=gain;add('posts',{from:P().name,text:'+'+count(gain)+' seguidores'});
    reply(f.posts[0],publish()[i]);
  });
  tab('phone','Móvil',()=>{
    const f=phone(),isChat=view==='Mensajes',isFeed=view==='Redes';
    const records=isChat?f.inbox:isFeed?f.posts:f.press;
    const controls=['Mensajes','Redes','Noticias'].map(v=>act('view',v,v,v===view?'active':'')).join('');
    const composer=isFeed&&club()&&!game.s.fin&&f.posted!==P().year?
      '<h3>Publicar esta temporada</h3>'+publish().map(([a],i)=>act('post',esc(a),i)).join(''):'';
    return `<div class="seg">${controls}</div>`+line('Seguidores',count(fans()))+composer+
      (records.map((m,i)=>`<article class="entry"><small>${seasonLabel(m.year)}</small><b>${esc(m.from||m.title)}</b><p>${esc(m.text)}</p>`+
        (m.answer?`<p class="reply">${esc(m.answer)}</p><p>${esc(m.follow)}</p><strong>${esc(m.changes)}</strong>`:
        isChat?(pending(m)?m.choices.map(([a],j)=>act('reply',esc(a),i+'-'+j)).join(''):'<small>Conversación cerrada</small>'):'')+'</article>').join('')||
        '<p class="fine">Aquí aparecerán las novedades de tu carrera.</p>');
  },unread);
  on('profile',()=>line('Seguidores',count(fans())));
});
