(window.careerFeatures??=[]).push(function legado(game,ui){
  const {P,esc,seasonLabel,apply,addHL}=game;
  const {life,tab,on,line,act,bind,open,icon,emit}=ui;
  const origins=[
    ['Fútbol de barrio','Los vecinos pagan tus primeras botas.',{moral:5}],
    ['Escuela de fútbol','Llegas con años de entrenamiento.',{form:5}],
    ['Familia de futbolistas','La prensa ya conoce tu apellido.',{fame:2}]
  ];
  on('origins',d=>`<div class="field"><label for="origin">Tus inicios</label><select id="origin">`+
    origins.map(([name,text],i)=>`<option value="${i}" ${i===(d.origin||0)?'selected':''}>${name}</option>`).join('')+
    '</select><p class="note" id="bio"></p></div>');
  on('mount',st=>{
    if(st.t!=='create')return;
    const select=document.getElementById('origin');
    select.onchange=()=>{
      const [,text,effect]=origins[select.value];
      document.getElementById('bio').textContent=text+' '+(effect.form?'Forma +5':effect.fame?'Fama +2':'Moral +5');
    };
    select.onchange();
  });
  on('origin',id=>{
    const [origin,,effects]=origins[id]||origins[0];
    life().originId=id||0;life().origin=origin;apply(effects);addHL('Primeros pasos · '+origin);
  });
  on('trait',t=>{
    const counts=life().traits??={};
    counts[t]=(counts[t]||0)+1;
  });
  const character=()=>Object.entries(life().traits||{}).sort((a,b)=>b[1]-a[1])[0]?.[0]||'Por descubrir';
  const bio=()=>line('Origen',life().origin||'Cantera')+line('Personalidad',character());
  on('profile',bio);

  // Cada objetivo se evalúa una vez, tras la posible final continental.
  on('sync',st=>{
    if(!game.club()||game.s.fin)return;
    const p=P(),y=p.year;
    if(life().goal?.year!==y){
      const skill=game.roleOf()[1],target=Math.max(4,Math.floor(skill*36));
      const options=[
        ['Disputa '+target+' partidos','games',target],
        ['Termina con nota de 7 o más','rt',7],
        ['Resuelve una jugada clave','kmOk',1],
        ['Gana un título con tu club','titles',1]
      ];
      if(!game.s.cur.gamesPlanned&&p.age!==17)options.splice(2,1);
      const [label,key,n]=options[p.age===17?2:(p.age+game.hashStr(game.s.code))%options.length];
      life().goal={year:y,label,key,n};
    }
    const g=life().goal;
    if(st.t!=='sum'||g.done!=null)return;
    const s=game.s.last;
    g.value=g.key==='kmOk'?game.s.cur.kmOk:g.key==='titles'?s.titles.length:s[g.key];
    g.done=g.value>=g.n;
    if(g.done){
      g.reward=apply({moral:3,fame:1}).map(x=>x[0]).join(' · ');
      (life().goals??=[]).unshift({y,label:g.label});
      emit('press','Objetivo cumplido',p.name+' completa el reto de la temporada. '+g.label+'.');
    }
  });
  function challenge(){
    const g=life().goal;
    if(!g)return '';
    const label=g.done==null?'Reto de temporada':g.done?'Reto conseguido':'Reto no conseguido';
    return `<div class="challenge"><small>${label}</small><b>${esc(g.label)}</b>${g.reward?`<span>${esc(g.reward)}</span>`:''}</div>`;
  }
  on('news',st=>st.t==='pre'?challenge():'');
  on('before',st=>{
    if(st.t==='sum'){
      if(!game.s.cur.recap)return challenge();
      const g=life().goal;
      return g?.done?'<p class="bonus-note">Reto conseguido · '+esc(g.reward||g.label)+'</p>':'';
    }
    if(st.t!=='end')return '';
    const p=P(),s=game.s,t=game.totals();
    const highlight=[...s.hist].sort((a,b)=>b.rt-a.rt)[0];
    if(!highlight)return '';
    return `<section class="farewell"><small>El último aplauso · ${p.age} años</small>
      <h2>Gracias, ${esc(p.name.split(' ')[0])}</h2>
      <p>Desde ${esc(p.first)} hasta el último partido. ${s.hist.length} temporadas, ${t.gm} partidos de club y una noche para recordar tu mejor año en ${esc(highlight.club)} (${seasonLabel(highlight.y)}).</p>
      ${act('open','Visitar mi museo','trophy')}</section>`;
  });
  let section='Palmarés';
  bind('museum',v=>{section=v;open('trophy')});
  tab('trophy','Museo',()=>{
    const s=game.s,m=life(),h=s.hist;
    const nav='<div class="seg">'+['Palmarés','Récords','Memorias'].map(k=>act('museum',k,k,k===section?'active':'')).join('')+'</div>';
    if(section==='Palmarés'){
      return nav+`<div class="cabinet">${icon('trophy')}<strong>${s.tro.length}</strong> Títulos y premios</div>`+
        (s.tro.length?s.tro.slice().reverse().map(t=>line(seasonLabel(t.y),t.n)).join(''):'<p class="fine">Aquí irá tu primer trofeo.</p>')+
        '<h3>Retos de temporada</h3>'+challenge()+line('Retos conseguidos',m.goals?.length||0);
    }
    if(section==='Récords'){
      return nav+bio()+'<h3>Marcas personales</h3>'+
        (h.length?[['Media','ovr'],['Partidos','gm'],['Nota','rt'],['Goles','g'],['Asistencias','a'],['Vallas invictas','cs']].map(([label,key])=>{
          const best=h.reduce((a,b)=>a[key]>=b[key]?a:b);
          return best[key]?line(label+' · '+seasonLabel(best.y),best[key]+' · '+best.club):'';
        }).join(''):'<p class="fine">Completa una temporada para registrar tus marcas.</p>')+
        line('Goles con la selección',P().natG)+line('Jugadas perfectas',(m.matches||[]).filter(x=>x.perfect).length);
    }
    return nav+'<h3>Tu historia</h3>'+s.hl.slice().reverse().map(x=>line(x.y,x.t)).join('')+
      '<h3>Jugadas</h3>'+(m.matches||[]).map(x=>`<article class="entry"><small>${x.year}</small><b>${esc(x.teams[0])} ${x.score.join(' – ')} ${esc(x.teams[1])}</b><p>${esc(x.comment)}</p>${x.perfect?'Perfecta':x.ok?'Conseguida':'Fallida'}</article>`).join('');
  });
});
