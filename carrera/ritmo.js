// El ritmo cambia la agenda, sin saltar años de simulación ni resolver contratos.
function careerSchedule(s,events,choose,hash,storyCount,worldCup){
  const {p,cur,flags}=s,quick=s.mode==='express',year=p.age-17;
  const agenda=[],block=Math.floor(year/4);
  const variant=hash(s.code+'-ritmo-'+block)%2;
  const slot=year%4;
  const plan=quick?slot===0:year%2===0;
  // Normal alterna plan y decisión. En Exprés, una de cada cuatro
  // temporadas se centra en el vestuario y se simulan los partidos de liga.
  const decision=quick?slot===1+variant:!plan;
  // Si ya pertenece a la selección, se reserva tiempo para el Mundial.
  const tournament=worldCup&&p.called;
  const games=quick?(decision||!year?0:1):(plan||tournament?1:2);
  cur.gamesPlanned=games;
  if(plan)agenda.push({t:'pre'});
  if(!year)agenda.push({t:'ev',id:'debut'});

  let scene;
  if(year&&decision){
    const index=flags.decisions||0;
    flags.decisions=index+1;
    const storyTurn=(index+hash(s.code+'-vestuario'))%3===0;
    const pool=events.filter(e=>e.ok()&&!flags['ev_'+e.id]);
    const follow=pool.filter(e=>['pelea2','canterano2','fundacion2'].includes(e.id));
    if(follow.length||(!storyTurn&&pool.length)){
      const event=choose(follow.length?follow:pool);
      scene={t:'ev',id:event.id};
    }else{
      const count=flags.storyCount||0;
      flags.storyCount=count+1;
      scene={t:'story',id:(hash(s.code+'-historias')+count)%storyCount};
    }
  }
  const play=()=>({t:'km',ctx:'liga',guided:quick});
  // La decisión puede llegar antes del primer partido o en mitad del curso.
  if(scene&&variant)agenda.push(scene);
  if(games===2)agenda.push(play());
  if(scene&&!variant)agenda.push(scene);
  if(games)agenda.push(play());
  agenda.push({t:'sim'});
  return agenda;
}

// En Exprés se propone una técnica que no se haya usado en las últimas jugadas.
function careerSuggestion(s,st,options,hash){
  if(!st.guided||st.ch!=null)return;
  const recent=s.flags.recentActions||[];
  const choices=options.map((o,i)=>({i,kind:o[4]}));
  const fresh=choices.filter(x=>!recent.includes(x.kind));
  const pool=fresh.length?fresh:choices.filter(x=>recent[0]!==x.kind);
  const available=pool.length?pool:choices;
  st.ch=available[hash(s.code+'-accion-'+s.p.year)%available.length].i;
}
