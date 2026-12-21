(window.careerFeatures??=[]).push(function mundo(game,ui){
  const {P,club,hashStr,CL,esc,seasonLabel,clamp,req}=game;
  const {on,tab,life,act,bind,open,line,emit}=ui;
  const names=['Álex Valle','Leo Cortés','Toni Serra','Enzo Neri','Kaito Sano','João Neves Lima',
    'Zak Knight','Matías Luján','Gabriel Amaro','Jan Kos','Nico Ledesma','Amir Saïdi'];
  const roll=(key,n)=>hashStr(game.s.code+'@'+key)%n;
  function league(){
    const w=life().world??={seasons:[],meetings:[]};
    if(w.players||!club())return w;
    const pool=CL.filter(c=>c.l===club().l&&c.n!==club().n);
    const shift=roll('names',names.length);
    w.players=names.map((_,i)=>{
      const n=names[(i+shift)%names.length];
      const c=i?CL[roll(n,CL.length)]:pool[roll(n,pool.length)]||CL[0];
      return {n,c:c.n,base:54+roll('skill'+n,9),peak:82+roll('peak'+n,13),pos:i?['DEL','MED','DEF','DEL'][i%4]:P().pos};
    });
    return w;
  }
  function rating(x,age){
    return Math.round(x.base+(x.peak-x.base)*(1-Math.exp(-(age-16)/4))-Math.max(0,age-30)**1.55);
  }
  function finishYear(w){
    const s=game.s.last,p=P();
    const data=w.players.map((x,i)=>{
      const ovr=rating(x,p.age);
      const noise=roll(x.n+p.year,17)-8;
      const rt=clamp(Math.round(63+(ovr-65)*.42+noise),52,93)/10;
      const goals=Math.max(0,Math.round(({DEL:1,MED:.44,DEF:.15,POR:0}[x.pos])*(ovr-57+noise)));
      return {name:x.n,team:x.c,rt,goals,ovr,rival:i===0};
    });
    const me={name:p.name,team:s.club,rt:s.rt,goals:s.goals,ovr:Math.round(p.ovr),me:true};
    data.push(me);
    const year={y:p.year,data,result:Math.sign(me.rt-data[0].rt)};
    w.seasons.unshift(year);
    if(w.seasons.length===1||w.seasons[1].result!==year.result){
      const r=data[0];
      emit('press',year.result===0?'Empate en el duelo generacional':(year.result===1?me:r).name+' gana el duelo del año',
        `${me.name} (${me.rt}) y ${r.name} (${r.rt}) cierran la temporada.`);
    }
  }
  on('sync',st=>{
    if(!club())return;
    const w=league(),p=P(),r=w.players[0];
    if(w.y!==p.year){
      w.y=p.year;
      for(const x of w.players){
        if(p.age>19&&roll('move'+x.n+p.year,4)===0){
          const clubs=CL.filter(c=>c.n!==x.c&&Math.abs(req(c.p)-rating(x,p.age))<6);
          if(clubs.length)x.c=clubs[roll(x.n+p.year,clubs.length)].n;
        }
      }
      const contenders=CL.filter(c=>c.n!==p.club&&Math.abs(req(c.p)-p.ovr)<4);
      w.rumor=contenders[roll('scout'+p.year,contenders.length)]?.n;
      if(w.rumor&&p.age>17)emit('press','Radar del mercado',w.rumor+' sigue a '+p.name+'. Aún no hay oferta.');
    }
    if(st.t==='sum'&&w.seasons[0]?.y!==p.year)finishYear(w);
    if(st.t==='gala'&&w.seasons[0]?.y===p.year)w.seasons[0].awards=st.aw;
    if(st.t==='market'&&st.o?.length&&w.offerYear!==p.year){
      emit('press','Ofertas confirmadas por tu agente',st.o.join(' · '));
      w.offerYear=p.year;
    }
    if(st.t==='km'&&st.ctx==='clasico'&&!st.teams&&r.c!==p.club&&game.CLUB(r.c)?.l===club().l)st.teams=[p.club,r.c];
  });
  on('before',st=>{
    if(st.t!=='km'||!st.teams||st.onDone?.startsWith('nat'))return '';
    const r=league().players[0],opp=st.teams[1];
    const note=r.c===opp?'Duelo directo con '+r.n:P().clubs.some(x=>x.n===opp)?'Reencuentro con tu exequipo, '+opp:'';
    return note?`<p class="rival">${esc(note)}</p>`:'';
  });
  on('play',(st,o,ok)=>{
    const w=league(),r=w.players[0];
    if(st.teams[1]!==r.c)return;
    w.meetings.unshift({year:P().year,ok});
    emit('press','Cara a cara con '+r.n,P().name+(ok?' destaca':' pierde su oportunidad')+' ante '+r.c+'.');
  });
  let metric='rt';
  bind('metric',m=>{metric=m;open('world')});
  tab('world','Mundo',()=>{
    if(!club())return '<p>Elige tu primera cantera para conocer a tu generación.</p>';
    const w=league(),r=w.players[0],latest=w.seasons[0],wins=w.seasons.filter(y=>y.result>0).length;
    const ranking=latest?[...latest.data].sort((a,b)=>b[metric]-a[metric]||b.rt-a.rt):[];
    return `<div class="entry"><small>Media ${rating(r,P().age)}</small>Tu rival<h3>${esc(r.n)}</h3>${esc(r.c)} · ${r.pos} · ${P().age} años</div>`+
      line('Temporadas con mejor nota',wins+' de '+w.seasons.length)+
      line('Jugadas ganadas en duelos directos',w.meetings.filter(m=>m.ok).length+' de '+w.meetings.length)+
      (w.rumor&&!game.s.fin&&w.offerYear!==P().year?line('Rumor de mercado',w.rumor):'')+
      (latest?`<h3>Tu generación · ${seasonLabel(latest.y)}</h3><div class="seg">`+
       [['rt','Nota'],['goals','Goles'],['ovr','Media']].map(([k,v])=>act('metric',v,k,k===metric?'active':'')).join('')+'</div>'+
       ranking.map((x,i)=>`<div class="item rank ${x.me?'you':''}"><b>${i+1}</b><div>${esc(x.name)}${x.rival?' · Rival':''}<small>${esc(x.team)}</small></div><b>${x[metric]}</b></div>`).join('')+
       '<h3>Historial de gala</h3>'+(w.seasons.filter(y=>y.awards).map(y=>line(seasonLabel(y.y),y.awards.join(' · '))).join('')||'<p class="fine">Aún sin nominaciones.</p>'):
       '<p class="fine">La primera clasificación llega al cerrar tu temporada.</p>');
  });
});
