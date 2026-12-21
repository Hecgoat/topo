(window.careerFeatures??=[]).push(function partido(game,ui){
  const {P,club,CL,esc,hashStr,RM}=game;
  const {on,icon,life}=ui;
  const seed=(st,key)=>hashStr([game.s.code,P().year,game.s.cur.km,st.sc,st.ch,key].join('/'));
  const national=st=>st.onDone?.startsWith('nat');
  function teams(st){
    if(national(st))return [P().nat,st.onDone==='natSemi'?game.s.tour.semiRival:game.s.tour.rival];
    const c=club(),pool=CL.filter(x=>x.l===c.l&&x.n!==c.n).sort((a,b)=>b.p-a.p);
    const rivals=st.ctx==='final'?CL.filter(x=>x.l!==c.l&&game.LG[x.l][2]===game.LG[c.l][2]):pool;
    const opp=rivals[st.ctx==='clasico'?0:seed(st,'rival')%rivals.length]||pool[0];
    return [c.n,opp?.n||'Visitante'];
  }
  function board(st,score,caption){
    const [a,b]=st.teams;
    return `<span class="scoreline"><small>${esc(caption)}</small><span><b>${esc(a)}</b><strong>${score.join(' – ')}</strong><b>${esc(b)}</b></span></span>`;
  }
  on('before',st=>{
    if(st.t!=='km')return '';
    st.teams??=teams(st);
    return board(st,st.mk,'En juego · '+st.min+'′');
  });
  on('report',(st,o,ok,perfect)=>{
    const score=st.mk.slice(),s=game.s,p=P();
    let comment=st.min+'′ · '+o[0];
    if(ok&&((game.isShot(p,o)&&p.pos!=='POR')||(perfect&&game.isPass(p,o))))score[0]++;
    else if(!ok&&p.pos==='POR')score[1]++;
    if(st.onDone){
      const pens=st.onDone==='natFinal'&&!ok;
      const won=st.onDone==='contFinal'?s.last.cont.won:st.onDone==='natSemi'?s.tour.semiOk:s.tour.win;
      if(pens){
        if(score[0]!==score[1])comment+=' · Tu equipo empata';
        score[0]=score[1];comment+=' · A penales';
      }else{
        const side=won?0:1;
        if(score[side]<=score[1-side]){
          comment+=won?' · Tu equipo decide al final':' · El rival decide al final';
          score[side]=score[1-side]+1;
        }
        comment+=' · Final';
      }
    }
    const log=life().matches??=[];
    log.unshift({year:p.year,teams:st.teams,score,comment,ok,perfect});
    if(log.length>100)log.pop();
    sound(ok?'cheer':'kick');
    return board(st,score,comment);
  });

  function type(st,o){
    if(P().pos==='POR')return 'save';
    if(o[0].startsWith('Regatear'))return 'dribble';
    if(P().pos==='DEL'&&st.sc===2&&game.isShot(P(),o))return 'free';
    if(game.isPass(P(),o))return 'pass';
    if(P().pos==='DEF'&&st.sc!==1)return 'block';
  }
  const rules={
    save:'Pulsa Preparado. Cuando veas el balón, toca su zona antes de que entre.',
    dribble:'Supera tres líneas. En cada una, toca el carril libre entre los defensas.',
    pass:'Busca al compañero verde sin marca. Toca su carril para enviarle el pase.',
    block:'Mira hacia dónde sale el balón. Cierra ese carril antes de que pase el delantero.',
    free:'Fija la altura sobre la barrera y después el efecto hacia el palo. Apunta a las dos franjas verdes.'
  };
  const wall=`<svg aria-hidden="true" viewBox="0 0 300 165">
    <defs>
      <pattern id="mesh" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M9 0H0V9" stroke="#dbfff5" stroke-width=".75" fill="none"/></pattern>
      <g id="opponent">
        <ellipse cy="34" rx="11" ry="3" fill="#062917" opacity=".5"/>
        <path d="M-4 17V34M4 17V34" stroke="white" stroke-width="5"/>
        <path d="M-4 17V26M4 17V26" stroke="#182937" stroke-width="7"/>
        <path d="M-6 0H6L12 6 8 10 7 18H-7L-8 10 -12 6Z" fill="currentColor"/>
        <circle cy="-5" r="5.5" fill="#f1ae89"/>
        <path d="M-6 -5Q-6 -13 1 -11Q6 -10 6 -6L-2 -7Z" fill="#29181b"/>
      </g>
    </defs>
    <path d="M58 80V16H242V80Z" fill="#092823"/><path d="M58 80V16H242V80Z" fill="url(#mesh)"/>
    <path d="M58 80V16H242V80" stroke="white" stroke-width="4" fill="none"/>
    <use href="#opponent" transform="translate(150 49) scale(.9)" color="#ffd768"/>
    ${[113,138,163,188].map(x=>`<use href="#opponent" x="${x}" y="81" color="#f04d51"/>`).join('')}
    <g class="fkball"><circle r="8" fill="white"/><path d="M-4 -1L0 -4 4 -1 3 3H-3Z" fill="#1b2b31"/></g>
  </svg>`;
  on('challenge',(st,o)=>{
    const mode=type(st,o);
    if(!mode)return '';
    const free=mode==='free';
    const controls=free?wall+'<div class="aim"><i></i></div>':
      [0,1,2].map(i=>`<button disabled data-lane="${i}" aria-label="${['Izquierda','Centro','Derecha'][i]}"><span></span><b>${['↖','↑','↗'][i]}</b></button>`).join('');
    return `<div class="training"><p>${rules[mode]}</p><div id="challenge" class="${mode}">${controls}</div>
      <div id="call" role="status">Dificultad ${o[2]<.17?'alta':o[2]<.24?'media':'baja'}</div>
      <button id="ready" class="big">Preparado</button></div>`;
  });
  on('startGame',(st,o,finish)=>{
    const el=document.getElementById('challenge'),ready=document.getElementById('ready'),call=document.getElementById('call');
    const mode=type(st,o),lanes=[...el.querySelectorAll('button')],p=P();
    const limit=(650+(game.s.cur.reaction||0)+o[2]*1900+(p.ovr-60)*6+p.form*2+p.moral+(st.ctx==='debut'?400:0))*(RM?2:1);
    let step=0,target,start,ended=false,perfect=true,timer,frame;
    function end(ok){
      if(ended||!el.isConnected)return;
      ended=true;clearTimeout(timer);cancelAnimationFrame(frame);
      ready.disabled=true;lanes.forEach(b=>b.disabled=true);
      call.textContent=ok?'¡Bien hecho!':'Se escapó la jugada';
      el.classList.add(ok?'win':'missed');
      st.pending=[ok,ok&&perfect];game.save();
      setTimeout(()=>{if(el.isConnected)finish(...st.pending)},RM?120:620);
    }
    function show(){
      if(!el.isConnected)return;
      target=seed(st,step)%3;
      for(const [i,b] of lanes.entries()){
        const hit=i===target;
        b.disabled=false;
        b.className=mode==='pass'?'mate'+(hit?'':' marked'):mode==='dribble'?(hit?'':'defender'):(hit?'incoming':'');
        b.querySelector('span').textContent=mode==='pass'?'●':mode==='dribble'?(hit?'':'●'):hit?'⚽':'';
        b.setAttribute('aria-label',['Izquierda','Centro','Derecha'][i]+(hit?' · '+(mode==='pass'||mode==='dribble'?'libre':'balón'):''));
      }
      if(!ui.panel.open)lanes[1].focus({preventScroll:true});
      call.textContent=mode==='dribble'?'Regate '+(step+1)+' de 3':'¡Ahora!';
      start=performance.now();timer=setTimeout(()=>end(false),limit);
    }
    lanes.forEach((b,i)=>b.onclick=()=>{
      if(ended||b.disabled)return;
      clearTimeout(timer);
      const dt=performance.now()-start;
      if(i!==target||dt>limit)return end(false);
      perfect=perfect&&dt<limit*.59;
      if(mode!=='dribble'||++step===3)return end(true);
      lanes.forEach(b=>{b.disabled=true;b.className='';b.querySelector('span').textContent=''});
      timer=setTimeout(show,200);
    });
    // En una falta se fijan dos coordenadas con pulsaciones independientes.
    let x=0,goal,width;
    function aim(){
      const axis=el.querySelector('.aim');
      el.classList.toggle('horizontal',step===1);
      goal=step?(seed(st,'bend')%2?.78:.22):.72;
      width=Math.min(.45,(o[2]+p.ovr/630)*(1+(game.s.cur.accuracy||0)/100));
      axis.style.setProperty('--start',(goal-width/2)*100+'%');
      axis.style.setProperty('--end',(goal+width/2)*100+'%');
      call.textContent=step?'2 / 2 · Efecto':'1 / 2 · Altura';
      ready.textContent=step?'Disparar':'Fijar altura';
      start=performance.now();
      function tick(t){
        if(!el.isConnected||ended)return;
        x=.5-.5*Math.cos((t-start)/(RM?610:355));
        axis.style.setProperty('--pos',x*100+'%');
        frame=requestAnimationFrame(tick);
      }
      tick(start);
      ready.onclick=()=>{
        cancelAnimationFrame(frame);
        if(step)el.style.setProperty('--land',(70+x*160)+'px');
        if(Math.abs(x-goal)>width/2)return end(false);
        perfect=perfect&&Math.abs(x-goal)<width/4;
        if(step++)end(true);else aim();
      };
    }
    if(mode!=='free'){
      el.onkeydown=e=>{
        const i=['ArrowLeft','ArrowUp','ArrowRight'].indexOf(e.key);
        if(i>=0&&!ended&&!lanes[i].disabled){e.preventDefault();lanes[i].click()}
      };
    }
    ready.onclick=()=>{
      if(mode==='free')return aim();
      ready.hidden=true;ready.disabled=true;call.textContent='Atento…';
      timer=setTimeout(show,410+seed(st,'delay')%540);
    };
  });

  // Sonidos de estadio generados localmente sólo tras un gesto.
  let ctx;
  const audio=document.createElement('button');
  audio.className='speaker';
  document.getElementById('codeChip').after(audio);
  function display(){
    const active=ctx?.state==='running';
    audio.innerHTML=icon(active?'sound':'mute');
    audio.setAttribute('aria-label',(active?'Silenciar':'Activar')+' sonido');
    audio.setAttribute('aria-pressed',String(active));
  }
  audio.onclick=async()=>{
    try{
      ctx??=new AudioContext();
      if(audio.getAttribute('aria-pressed')==='true')await ctx.suspend();
      else{await ctx.resume();sound('whistle')}
      display();
    }catch{game.toast('Audio no disponible en este navegador')}
  };
  display();
  function sound(kind){
    if(ctx?.state!=='running')return;
    const t=ctx.currentTime,g=ctx.createGain(),crowd=kind==='cheer',dur=crowd?1.45:kind==='kick'?.13:.32;
    g.connect(ctx.destination);
    g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(crowd?.34:.07,t+.03);
    g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    let src;
    if(crowd){
      const buf=ctx.createBuffer(1,Math.ceil(dur*ctx.sampleRate),ctx.sampleRate);
      const data=buf.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
      src=ctx.createBufferSource();src.buffer=buf;
      const filter=ctx.createBiquadFilter();filter.type='bandpass';filter.frequency.value=750;
      src.connect(filter).connect(g);
    }else{
      src=ctx.createOscillator();src.frequency.value=kind==='kick'?115:2020;
      src.frequency.exponentialRampToValueAtTime(kind==='kick'?38:2310,t+dur);src.connect(g);
    }
    src.start(t);src.stop(t+dur);
  }
  on('sound',sound);
  on('mount',st=>{
    if(st.t==='gala')sound('cheer');
    if(st.t==='km'&&st.ch==null)sound('whistle');
  });
});
