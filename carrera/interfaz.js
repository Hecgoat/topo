// Los paneles consultan el estado actual sin consumir el azar de la simulación.
function careerUI(game){
  const {P,esc,club,roleOf,seasonLabel,fmtM,pcard,value,totals,POS,STYLE,save}=game;
  const panel=document.getElementById('panel');
  const paths={
    arrow:'M4 12h16m-7-7 7 7-7 7',close:'M6 6l12 12M18 6 6 18',
    profile:'M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2M16 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
    phone:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M10 18h4',
    world:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c6 6 6 14 0 20-6-6-6-14 0-20',
    wallet:'M20 9V6H5a2 2 0 0 1 0-4h12v4M3 4v14a2 2 0 0 0 2 2h15v-5M22 10h-6a2 2 0 0 0 0 5h6z',
    trophy:'M6 3h12v5a6 6 0 0 1-12 0zM6 5H2q0 7 6 7M18 5h4q0 7-6 7M12 14v6m-5 1h10',
    sound:'M2 9h4l6-5v16l-6-5H2zM16 8q4 4 0 8m3-11q6 7 0 14',
    mute:'M2 9h4l6-5v16l-6-5H2zM16 9l6 6m0-6-6 6'
  };
  const icon=k=>`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
  const tabs=new Map(),actions={},hooks={};
  function on(event,cb){(hooks[event]??=[]).push(cb)}
  function emit(event,...args){return (hooks[event]||[]).map(cb=>cb(...args)).join('')}
  const tab=(key,label,content,badge)=>tabs.set(key,{label,content,badge});
  const bind=(key,handler)=>{actions[key]=handler};
  const act=(key,label,arg='',cls='option')=>`<button class="${cls}" data-action="${key}" data-arg="${esc(arg)}">${label}</button>`;
  const line=(k,v)=>`<div class="item"><span>${esc(k)}</span><b>${esc(v)}</b></div>`;
  const life=()=>game.s.life??={};
  let opened='';
  function open(k){
    const page=tabs.get(k);if(!page)return;
    opened=k;
    panel.innerHTML=`<header>${icon(k)}<h2 id="panel-title">${page.label}</h2>${act('close',icon('close'),'','dismiss')}</header><section class="sheet">${page.content()}</section>`;
    panel.querySelector('.dismiss').setAttribute('aria-label','Volver a la carrera');
    if(!panel.open)panel.showModal();
    panel.scrollTop=0;save();
  }
  panel.addEventListener('close',()=>{opened='';refresh()});
  panel.addEventListener('click',e=>{if(e.target===panel&&e.target.getBoundingClientRect().top>e.clientY)panel.close()});
  function refresh(){
    const aside=document.getElementById('profile');
    if(aside&&P())aside.innerHTML=sidebar(game.s.q[0]);
    save();
  }
  bind('open',open);bind('close',()=>panel.close());
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-action]');
    if(b&&!b.disabled)actions[b.dataset.action]?.(b.dataset.arg,b);
  });
  tab('profile','Mi ficha',()=>{
    const p=P(),t=totals();
    return pcard()+line('País',p.nat)+line('Estilo',STYLE[p.pos][p.style][0])+line('Pierna',p.foot)+
      line('Partidos de club',t.gm)+line(p.pos==='POR'?'Vallas invictas':'Goles',p.pos==='POR'?t.cs:t.g)+line('Asistencias',t.a)+line('Selección',p.caps+' partidos')+
      emit('profile')+`<h3>Partida</h3>`+line('Código',game.s.code)+
      '<p class="fine">Tu progreso se guarda en este navegador.</p>'+act('restart','Empezar otra carrera');
  });
  bind('restart',()=>{if(confirm('¿Empezar de cero? Se sustituirá la partida de prueba.')){panel.close();game.restart()}});
  const api={icon,tab,on,emit,bind,act,line,life,open,refresh,panel,get opened(){return opened}};
  for(const fn of window.careerFeatures||[])fn(game,api);
  function sidebar(st){
    const p=P(),s=game.s,c=club(),diff=Math.round(p.ovr)-Math.round(p.prevOvr??p.ovr);
    const kit=c?.c||'#bdf557';
    const info=c?esc(c.n)+' · '+roleOf()[0]:esc(p.nat)+' · Cantera';
    const season=seasonLabel(p.year);
    const nav=[...tabs].map(([k,t])=>{
      const n=t.badge?.();
      return act('open',icon(k)+`<span>${t.label}</span>`+(n?`<i>${n}</i>`:''),k,'shortcut');
    }).join('');
    const big=['pre','youth','end'].includes(st.t);
    return `<section class="passport ${big?'large':''}" style="--kit:${kit}">
      <div class="identity">
        <div class="grade">${Math.round(p.ovr)}<small>${p.pos}${diff?` · ${diff>0?'+':''}${diff}`:''}</small></div>
        <div><small>${season} · ${p.age} años</small><h2>${esc(p.name)}</h2><div class="clubname">${info}</div></div>
        <div class="jersey" style="color:${game.lum(kit)>145?'#07100d':'white'}">${p.dorsal}</div>
      </div>
      <div class="vitals">${[['Forma',p.form],['Moral',p.moral],['Fama',p.fame]].map(([k,v])=>`<span>${k} <b>${Math.round(v)}</b><i style="--v:${Math.round(v)}%"></i></span>`).join('')}</div>
    </section>
    <nav class="shortcuts" aria-label="Mi carrera">${nav}</nav>
    ${c&&big?emit('news',st):''}`;
  }
  return {...api,
    frame(st,h){
      if(st.t==='create')return h;
      emit('sync',st);
      return `<div class="game"><aside id="profile">${sidebar(st)}</aside><div class="play">${emit('before',st)}${h}</div></div>`;
    },
    bind(st){emit('mount',st)}
  };
}
