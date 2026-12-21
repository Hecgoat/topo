(window.careerFeatures??=[]).push(function remates(game,ui){
  const {SCN,P,hashStr,clamp,RM}=game;
  const {on,life}=ui;
  // Conservar los índices antiguos permite reanudar una jugada de la beta anterior.
  const kinds={
    DEL:[['shot','shot','dribble'],['header','shot','power'],['free','free','pass']],
    MED:[['pass','pass','power'],['power','shot','pass'],['pass','pass','dribble']],
    DEF:[['block','block','block'],['header','shot','pass'],['block','block','block']],
    POR:[['save','save','save'],['save','save','save'],['save','save','save']]
  };
  for(const [pos,scenes] of Object.entries(SCN)){
    scenes.forEach((scene,i)=>scene[2].forEach((o,j)=>o[4]=kinds[pos][i][j]));
  }
  for(const pos of ['DEL','MED']){
    for(const scene of SCN[pos])for(const option of scene[2]){
      if(option[4]==='dribble'){option[0]='Ataque combinado';option[1]='Control, regate y remate'}
    }
  }
  SCN.DEF[1][2][2][0]='Peinar para un compañero';
  SCN.POR[0][2][1][0]='Estudiar la carrera';
  SCN.POR[0][2][2][0]='Leer el pie de apoyo';
  const strike=['Remate duro','Carga la potencia',.2,1.8,'power'];
  const post=['Ajustar al palo','Apunta al poste derecho',.14,2.2,'post'];
  const header=['Cabezazo picado','Calcula el salto',.24,1.6,'header'];
  const layoff=['Dejarla de cara','Encuentra al compañero libre',.31,1,'pass'];
  const volley=['Volea de primera','Sin dejarla caer',.16,2.3,'power'];
  SCN.DEL.push(
    ['Balón suelto','El portero despeja al centro. Tienes tiempo para armar la pierna.',[strike,post,layoff]],
    ['Segundo palo','Tu marcador pierde de vista el centro que viene desde la izquierda.',[header,volley,['Amagar y regatear','Deja atrás a la defensa',.17,2,'dribble']]],
    ['Un hueco mínimo','El portero cierra el primer palo. Solo queda una esquina libre.',[post,['Rosca al segundo palo','Coloca la mira',.24,1.4,'shot'],strike]]);
  SCN.MED.push(
    ['Segunda jugada','La defensa rechaza un córner a la frontal. Ves un hueco.',[strike,post,layoff]],
    ['Balón parado','El árbitro señala falta en la media luna.',[['Rosca sobre la barrera','Altura y efecto',.22,1.7,'free'],['Pase al extremo','Encuentra al hombre libre',.29,1,'pass'],post]],
    ['Llegada desde atrás','Entras solo al área mientras el extremo centra.',[header,volley,layoff]]);
  SCN.DEF.push(
    ['Subes al ataque','En la segunda jugada del córner el balón cae a tus pies.',[strike,post,layoff]],
    ['Falta lateral','Te desmarcas entre los dos centrales. El balón viene por alto.',[header,volley,['Prolongar de cabeza','Busca el desmarque',.28,1,'pass']]],
    ['Salida bajo presión','Dos delanteros te cierran el paso dentro de tu área.',[['Romper líneas','Pase al mediocentro',.19,1.6,'pass'],['Cambiar de banda','Busca al lateral libre',.28,1,'pass'],['Balón al extremo','Lanzar la contra',.21,1.3,'pass']]]);
  SCN.POR.push(
    ['Córner cerrado','El centro se envenena sobre el área pequeña.',[['Atrapar por alto','Mide la salida',.22,1.6,'claim'],['Salir de puños','Despeja con seguridad',.3,1,'claim'],['Esperar bajo palos','Reacciona al remate',.17,2,'save']]],
    ['Saque rápido','Has atrapado el balón. Un compañero arranca solo.',[['Saque con la mano','Activa al lateral',.32,1,'pass'],['Envío de volea','Lanza la contra',.19,1.6,'pass'],['Buscar al nueve','Pase entre centrales',.14,2,'pass']]],
    ['Balón a tu espalda','El delantero corre hacia un balón bombeado.',[['Anticiparte por alto','Calcula el salto',.23,1.5,'claim'],['Aguantar en el área','Espera el disparo',.2,1.5,'save'],['Tapar el ángulo','Reacciona al toque',.27,1,'save']]]);
  on('fixture',st=>{
    if(st.sc!=null)return;
    const p=P(),s=game.s,c=s.cur;
    const regular=['liga','clasico'].includes(st.ctx);
    const slot=c.leaguePlays||0;
    if(regular)c.leaguePlays=slot+1;
    let choices=[0,1,2,3,4,5];
    if(p.pos==='DEF'&&regular){
      // En Normal se reserva una llegada a balón parado. En Exprés alternan por año.
      const attack=s.mode==='intensa'?slot===(c.gamesPlanned??2)-1:!s.flags.lastAttack;
      s.flags.lastAttack=attack;
      choices=attack?[1,3,4]:[0,2,5];
    }
    const seen=life().recentScenes??=[];
    const fresh=choices.filter(n=>!seen.includes(n));
    if(fresh.length)choices=fresh;
    st.sc=choices[hashStr([s.code,p.year,c.km,p.pos,st.ctx].join('/'))%choices.length];
    seen.unshift(st.sc);seen.length=Math.min(2,seen.length);
  });

  const instructions={
    header:['Saltar','Toca cuando el centro cruce la franja verde para ganar el salto.'],
    claim:['Salir por alto','Intercepta el centro cuando el balón cruce la franja verde.'],
    power:['Rematar','Frena la barra en verde. Con poca potencia llega el portero. Si te pasas, la mandas fuera.'],
    post:['Disparar','Frena la mira en la franja verde para marcar. En la dorada, el balón pega en el palo y entra.']
  };
  // Las posiciones de la mira, la red y el balón comparten el ancho del campo.
  const rightPost=.84;
  const sight='<div class="post-guide"><i></i></div><div class="post-zone"></div><div class="post-sight"></div>';
  const ball='<div class="matchball"></div>';
  const net='<div class="target-net"></div>';
  on('challenge',(st,o)=>{
    const kind=o[4];
    if(!instructions[kind])return '';
    const high=kind==='header'||kind==='claim';
    const uniform=kind==='claim'?'#ffbe4d':'var(--lime)';
    const jumper=`<svg class="jumper" viewBox="0 0 58 95" aria-hidden="true">
      <ellipse cx="29" cy="90" rx="25" ry="4" opacity=".25"/>
      <g class="body"><path d="M22 57L18 77 12 86M35 57L42 73 46 86" stroke="white" fill="none" stroke-width="9"/>
      <path d="M22 55L20 68M35 55L40 68" stroke="#101e27" stroke-width="14"/>
      <path d="M21 32L8 42 4 30M37 32L48 39 54 28" fill="none" stroke="#d59874" stroke-width="7"/>
      <path d="M17 23H40L50 32 43 40 41 55H16L14 40 8 32Z" fill="${uniform}"/>
      <circle cx="29" cy="14" r="11" fill="#ba7656"/><path d="M18 16Q15 -1 31 3Q41 3 40 15L37 12Q30 19 18 16" fill="#1a1a1a"/>
      <text x="29" y="46" text-anchor="middle" font-family="Archivo" font-size="17" font-weight="900" fill="#122020">${Number(P().dorsal)}</text></g></svg>`;
    return `<div class="training"><p>${instructions[kind][1]}</p>
      <div id="challenge" class="${kind}">${net}
        ${high?'<div class="landing"></div>'+jumper:kind==='post'?sight:'<div class="force"><b></b><i></i></div>'}
        ${ball}</div><div id="call" role="status">Cuando quieras</div><button id="ready" class="big">Preparado</button></div>`;
  });
  function playPost(el,msg,x,result,ok,finish){
    const ball=el.querySelector('.matchball'),wood=result==='in'||result==='out';
    const contact=wood?rightPost+(result==='in'?-.012:.012):x;
    const labels={save:'¡La para el portero!',net:'¡Gol ajustado!',in:'¡Palo y gol!',out:'¡Al palo!',wide:'¡Fuera!'};
    const point=(x,y,scale)=>({left:x*100+'%',top:y*100+'%',transform:'translate(-50%,-50%) scale('+scale+')'});
    const end={
      save:point(x,.38,.72),net:point(x-.025,.45,.62),in:point(.745,.49,.63),
      out:point(.93,.79,.93),wide:point(Math.min(.99,x+.03),.43,.55)
    }[result];
    el.dataset.result=result;
    const centered=result==='save'&&x>=.44&&x<=.58;
    const reach=x<.44?.14:-.14;
    const keeper=result==='save'?x+(centered?0:reach):.54;
    el.style.setProperty('--keeper',keeper*100+'%');
    el.classList.add('hit');
    if(!centered)el.querySelector('.rm-keeper .tf')?.classList.replace('ready',x<.44?'divel':'diver');
    const impact=()=>{
      if(!el.isConnected)return;
      el.classList.add('contact',ok?'win':'missed');
      if(wood)ui.emit('sound','kick');
      msg.textContent=labels[result];
    };
    if(RM){
      Object.assign(ball.style,end);impact();
    }else{
      msg.textContent='¡Disparo!';
      const frames=[point(.5,.89,1),{...point(.5,.89,1),offset:.1},
        {...point(.5+(contact-.5)*.56,.55,.85),offset:.38},
        {...point(contact,.38,.7),offset:.62},end];
      ball.animate(frames,{duration:850,fill:'forwards'});
      setTimeout(impact,527);
    }
    setTimeout(()=>{if(el.isConnected)finish()},RM?600:1450);
  }
  on('startGame',(st,o,finish)=>{
    const kind=o[4];
    if(!instructions[kind])return;
    const el=document.getElementById('challenge'),b=document.getElementById('ready'),msg=document.getElementById('call');
    const high=kind==='header'||kind==='claim',post=kind==='post';
    const s=game.s,p=P(),target=high?.58:.76;
    const precision=clamp(o[2]*(.55+p.ovr/220+p.form/700+p.moral/900)*(1+(s.cur.accuracy||0)/100)*(st.onDone?.86:1),.10,post?.22:.39);
    const width=post?precision*.55:precision;
    const goal=post?rightPost-width/6:target;
    if(post)el.style.setProperty('--post',rightPost*100+'%');
    el.style.setProperty('--left',(goal-width/2)*100+'%');
    el.style.setProperty('--width',width*100+'%');
    const speed=(high?1850:post?1590:1330)+(s.cur.reaction||0);
    let frame,x=0;
    b.onclick=()=>{
      const start=performance.now();
      b.textContent=instructions[kind][0];
      msg.textContent=high?'¡Llega el centro!':post?'Apunta junto al palo derecho':'Mide la potencia';
      function tick(t){
        if(!el.isConnected)return;
        const phase=Math.max(0,t-start)/(speed*(RM?1.65:1));
        x=high?phase%1:1-Math.abs(phase%2-1);
        if(post)x=.40+.56*x;
        el.style.setProperty('--cursor',x*100+'%');
        if(high)el.style.setProperty('--lift',(78-Math.sin(x*Math.PI)*58)+'px');
        frame=requestAnimationFrame(tick);
      }
      tick(start);
      b.onclick=()=>{
        cancelAnimationFrame(frame);b.disabled=true;
        if(post){
          const result=x<goal-width/2?'save':x<goal-width/6?'net':x<rightPost?'in':x<=rightPost+width/3?'out':'wide';
          const ok=result==='net'||result==='in',perfect=result==='in';
          st.postResult=result;
          if(perfect||result==='out')st.wood=result;
          st.pending=[ok,perfect];game.save();
          playPost(el,msg,x,result,ok,()=>finish(ok,perfect));
          return;
        }
        const error=Math.abs(x-goal),ok=error<=width/2,perfect=error<=width/6;
        const wood=kind==='power'&&!ok&&x>goal&&error<width*.68;
        if(kind==='power')st.short=x<goal;
        if(wood)st.wood=ok?'in':'out';
        st.pending=[ok,perfect];game.save();
        el.classList.add('hit',ok?'win':'missed');
        const ball=el.querySelector('.matchball');
        if(!RM){
          const end=high?(kind==='claim'&&ok?['58%','30px']:ok?['92%','98px']:['103%','137px']):
            ok?['26%','56px']:wood?['55%','130px']:x<goal?['50%','85px']:['94%','-16px'];
          const keyframes=[{left:ball.offsetLeft+'px',top:ball.offsetTop+'px'}];
          if(wood)keyframes.push({left:'82%',top:'45px',offset:.63});
          keyframes.push({left:end[0],top:end[1],transform:'translate(-50%,-50%) scale(.65)'});
          ball.animate(keyframes,{duration:540,easing:'ease-out',fill:'forwards'});
        }
        msg.textContent=wood?(ok?'¡Palo y gol!':'¡Al palo!'):ok?(kind==='claim'?'¡Balón fuera de peligro!':'¡Gol!'):'No salió';
        setTimeout(()=>{if(el.isConnected)finish(ok,perfect)},RM?180:900);
      };
    };
  });
});
