// Ejecutar con qa/carrera2.py. Se aceleran sólo las esperas en esta simulación.
([first,runs])=>{
 const car=window.__car, totals={}, samples=[], timers=new Map(), timeout=window.setTimeout, cancel=window.clearTimeout;
 let k=0;
 window.setTimeout=(fn,ms)=>{timers.set(++k,[fn,ms]);return k};
 window.clearTimeout=id=>timers.delete(id);
 const count=key=>totals[key]=(totals[key]||0)+1;
 const $=s=>document.querySelector(s);
 function fireNext(){
   const next=[...timers.entries()].sort((a,b)=>a[1][1]-b[1][1])[0];
   if(!next)throw Error('Sin próxima acción');
   timers.delete(next[0]);next[1][0]();
 }
 try{
  for(let i=first;i<first+runs;i++){
   const pos=['DEL','MED','DEF','POR'][i%4];
   car.begin({name:'QA '+i,nat:Object.keys(car.NAT)[i%Object.keys(car.NAT).length],pos,style:i%3,foot:'Diestro',
     dorsal:10,mode:i%8<4?'intensa':'express',code:String(10000+i)});
   let steps=0,prior='';
   const plansByYear=new Set(), matchesByYear=new Map();
   const lastOpp=new Map(),defChances=new Set();
   const s=car.S;
   // Modelo de lectura y juego, separado de las esperas aceleradas de Playwright.
   const pace={mode:s.mode,inicio:20,campo:0,decisiones:0,cierre:0};
   const seenEvents=new Set();
   while(!s.fin&&++steps<1400){
    const st=s.q[0];
    count(st.t);
    if(st.t==='km'){
      const type=$('#challenge')?.className;
      pace.campo+=st.ch==null?3:({free:7,dribble:6,pass:4,block:4,save:4}[type]||5);
    }else if(st.t==='pens')pace.campo+=2;
    else if(st.t==='msg'&&st.m?.includes('scoreline'))pace.campo+=2;
    else if(['ev','pre','story','market'].includes(st.t)){
      pace.decisiones+=st.t==='pre'?6:st.t==='market'?4:st.id==='debut'?2:5;
      if(st.t==='ev'||st.t==='story'){
        const key=st.t+st.id;
        if(seenEvents.has(key))throw Error('Evento repetido '+key);
        seenEvents.add(key);
      }
    }else if(st.t!=='youth')pace.cierre+=st.t==='sum'?4:2;
    timers.clear();
    if(st.t==='pre'){
      plansByYear.add(s.p.age);
      const plans=[...document.querySelectorAll('.plans .opts [data-plan]')].map(b=>b.dataset.plan).join(',');
      if(!plans||plans===prior||document.querySelectorAll('.plans details [data-plan]').length!==30)throw Error('Rotación de planes');
      prior=plans;
    }
    if(st.t==='km'&&(st.ch==null||st.guided)&&!st.onDone){
      const [home,away]=st.teams;
      matchesByYear.set(s.p.age,(matchesByYear.get(s.p.age)||0)+1);
      if(st.ctx!=='debut'&&s.mode==='express'&&!$('#change-play'))throw Error('Falta alternativa en Exprés');
      if(!away||home===away||lastOpp.get(home)===away)throw Error('Calendario incorrecto '+st.teams);
      lastOpp.set(home,away);
      if(pos==='DEF'&&[1,3,4].includes(st.sc))defChances.add(s.p.year);
      count(st.ctx);
    }
    if(st.t==='sum'){
      const year=s.p.age-17,quick=s.mode==='express';
      const plan=year%(quick?4:2)===0;
      if(plansByYear.has(s.p.age)!==plan)throw Error('Calendario de pretemporada');
      const played=matchesByYear.get(s.p.age)||0;
      if(played!==s.cur.gamesPlanned+(year===0?1:0)||played>(quick?1:2))throw Error('Número de jugadas');
      if(!played&&s.life.goal.key==='kmOk')throw Error('Reto imposible');
      if(!played&&!s.cur.recap&&s.last.cont?.r!==4)throw Error('Temporada vacía');
    }
    if(st.t==='sum'&&pos==='DEF'&&s.mode==='intensa'&&!defChances.has(s.p.year))throw Error('Faltó ocasión de gol para defensa');
    if($('#challenge')){
      const mode=$('#challenge').className;count(mode);
      $('#ready').click();
      if(['free','claim','header','post','power'].includes(mode))$('#ready').click();
      else for(let j=0;j<(mode==='dribble'?3:1);j++){
        fireNext();
        $('#challenge button:is(.incoming,.mate:not(.marked),[class=""])').click();
      }
      fireNext();
    }else if($('#shoot')){$('#shoot').click();fireNext()}
    else if($('#g6')){($('#pgo')||$('#g6 button:not(:disabled)')).click();fireNext()}
    else{
      const opts=[...document.querySelectorAll('.play .opts button:not(:disabled)')];
      const b=opts.length?opts[(i+steps)%opts.length]:$('.play .cta');
      if(!b)throw Error('Sin botón en '+JSON.stringify(st));
      b.click();
    }
    if(!Number.isFinite(s.p.ovr+s.p.cash+s.p.form+s.p.moral+s.p.fame)||s.p.cash<0)throw Error('Atributos inválidos');
   }
   if(!s.fin||s.q[0].t!=='end'||s.hist.length!==s.p.age-16||!Number.isFinite(car.scoreOf()))throw Error('Retiro incorrecto '+JSON.stringify(s.q[0]));
   pace.total=pace.inicio+pace.campo+pace.decisiones+pace.cierre;
   samples.push(pace);
   count('completadas');
   totals.temporadas=(totals.temporadas||0)+s.hist.length;
  }
 }finally{window.setTimeout=timeout;window.clearTimeout=cancel}
 return {totals,samples};
}
