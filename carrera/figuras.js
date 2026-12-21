// Figuras de futbolistas y transiciones de Carrera.
// Dibuja jugadores con camiseta del club, porteros, barreras y rivales, y anima los cambios de pantalla.
// No toca el motor: mira lo que se pinta en #app y lo mejora.
(window.careerFeatures??=[]).push(function figuras(game,ui){
  const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const lum=h=>{const n=parseInt(String(h||'#888').replace('#','').padEnd(6,'0').slice(0,6),16);return .299*(n>>16)+.587*(n>>8&255)+.114*(n&255)};
  const shade=(h,k)=>{const n=parseInt(String(h).replace('#','').slice(0,6),16);const c=[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k))));return '#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')};
  const hash=s=>{let h=2166136261;for(const ch of String(s))h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0};
  const SKIN=['#f2c7a5','#e0a983','#c58c62','#a86f4c','#7d4f35','#5b3826'];
  const HAIR=['#1b1411','#2c1d14','#4a2f1d','#7a5230','#c99a5b','#0f0f0f'];
  const GK=['#ffd60a','#ff9f0a','#30d158','#bf5af2','#64d2ff','#1c1f24','#ff375f'];

  // ---------- Una figura ----------
  // viewBox 0 0 60 100 · pies en y=94 · centro en x=30
  function fig(o={}){
    const kit=o.kit||'#30d158',seed=hash(o.seed||kit+o.num),skin=o.skin||SKIN[seed%SKIN.length],hair=o.hair||HAIR[(seed>>3)%HAIR.length];
    const cur=kit==='currentColor',ink=cur?'#fff':(lum(kit)>150?'#0b1410':'#ffffff');
    const shorts=o.shorts||(cur?'#1b2530':lum(kit)>165?'#1b2530':'#f2f4f1'),socks=o.socks||(cur?'currentColor':kit),boot=o.boot||'#11161b';
    const trim=cur?'#ffffff':shade(kit,lum(kit)>150?-.35:.55),dark=cur?'#00000033':shade(kit,-.28);
    const gk=!!o.gk,back=!!o.back,glove=o.glove||'#f4f4f4';
    const hs=(seed>>6)%4;
    const hairFront=[
      'M21 10Q21 0 30 0Q40 0 39 10Q35 6 30 7Q25 6 21 10Z',
      'M20 12Q19 -1 31 -1Q42 1 40 12L38 8Q33 4 26 6Q22 8 20 12Z',
      'M20 11Q18 1 24 -1Q30 -3 36 -1Q42 1 40 11Q38 4 34 5Q30 2 26 5Q22 4 20 11Z',
      'M21 9Q22 2 30 2Q38 2 39 9Q35 5 30 5Q25 5 21 9Z'][hs];
    const hairBack=['M20 12Q20 -1 30 -1Q40 -1 40 12Q40 18 37 20H23Q20 18 20 12Z','M19 13Q18 -2 31 -2Q43 0 41 13Q41 19 37 21H23Q19 19 19 13Z','M19 12Q18 0 26 -2Q34 -3 41 2Q42 8 40 14Q39 19 36 20H24Q20 18 19 12Z','M21 12Q21 1 30 1Q39 1 39 12Q39 17 36 19H24Q21 17 21 12Z'][hs];
    const sleeve=gk?kit:kit,fore=gk?(cur?'currentColor':shade(kit,-.12)):skin;
    const arm=(side)=>{const s=side==='l'?-1:1,x=30+s*12;
      return `<g class="arm a${side}"><path d="M${x} 25 L${x+s*5} 35" stroke="${sleeve}" stroke-width="6.5" stroke-linecap="round"/><path d="M${x+s*5} 34 L${x+s*7} 45" stroke="${fore}" stroke-width="5" stroke-linecap="round"/>${gk?`<circle cx="${x+s*7.3}" cy="47" r="3.9" fill="${glove}"/><path d="M${x+s*5.2} 46.5h${s*4.4}" stroke="${shade(glove==='currentColor'?'#888888':glove,-.3)}" stroke-width="1"/>`:`<circle cx="${x+s*7.2}" cy="46.5" r="2.7" fill="${skin}"/>`}</g>`};
    const leg=(side)=>{const s=side==='l'?-1:1,x=30+s*5;
      return `<g class="leg l${side}"><path d="M${x} 54 L${x+s*.6} 70" stroke="${skin}" stroke-width="6.4" stroke-linecap="round"/><path d="M${x+s*.6} 68 L${x+s*1} 86" stroke="${socks}" stroke-width="6.6" stroke-linecap="round"/><path d="M${x+s*1-3.6} 79.5h7.2" stroke="${cur?'#ffffff88':trim}" stroke-width="1.6"/><path d="M${x+s*1-(back?3.5:4.5)} 90.5Q${x+s*1-4.5} 85 ${x+s*1} 85.4Q${x+s*1+(back?3.5:6.5)} 86 ${x+s*1+(back?3.5:6.5)} 90.2Q${x+s*1+3} 92.6 ${x+s*1-(back?3.5:4.5)} 92Z" fill="${boot}"/><path d="M${x+s*1-3} 92.6h6" stroke="#cfd6dc" stroke-width="1.1" stroke-dasharray="1.2 1.3"/></g>`};
    const num=o.num!=null&&o.num!==''?String(o.num):'';
    return `<svg class="tf ${o.pose||'idle'}${back?' back':''}${gk?' gk':''}" viewBox="0 0 60 100" aria-hidden="true" overflow="visible">
      <ellipse class="tf-sh" cx="30" cy="94" rx="14" ry="3" fill="#000" opacity=".28"/>
      ${leg('l')}${leg('r')}
      <path d="M18.5 47H41.5L43 58.5H32.5L30 55L27.5 58.5H17Z" fill="${shorts}"/>
      <path d="M18.5 47H41.5L41.8 49.5H18.2Z" fill="#00000022"/>
      ${back?arm('l')+arm('r'):''}
      <g class="tr">
        <path d="M19 21Q30 17.6 41 21L47 28.5L43 35L40.6 32.8V48.5Q30 50.5 19.4 48.5V32.8L17 35L13 28.5Z" fill="${kit}"/>
        <path d="M30 19V49" stroke="${dark}" stroke-width="0" />
        <path d="M33 20.4Q38 21 41 21L47 28.5L43 35L40.6 32.8V48.5Q36 49.6 33 49.7Z" fill="#000" opacity=".13"/>
        <path d="M19 21Q22 20 24 19.8L21 26L19.4 32.8L17 35L13 28.5Z" fill="#fff" opacity=".12"/>
        ${back?`<path d="M25.5 19.3Q30 21 34.5 19.3" stroke="${trim}" stroke-width="2" fill="none"/>`:`<path d="M25.5 19.6L30 24.4L34.5 19.6" stroke="${trim}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>`}
        ${num?(back?`<text x="30" y="42.5" text-anchor="middle" font-family="Archivo,Arial,sans-serif" font-weight="900" font-size="15" fill="${ink}">${num}</text>`:`<text x="35.5" y="31" text-anchor="middle" font-family="Archivo,Arial,sans-serif" font-weight="900" font-size="6.5" fill="${ink}">${num}</text><path d="M23.4 26.6h5.2v5.6Q26 33.6 23.4 32.2Z" fill="${trim}" opacity=".85"/>`):''}
      </g>
      ${back?'':arm('l')+arm('r')}
      <g class="hd">
        <path d="M27 15.5H33V21H27Z" fill="${skin}"/>
        <path d="M27 19.5Q30 21.3 33 19.5V21H27Z" fill="#00000022"/>
        <ellipse cx="21.3" cy="11.2" rx="1.8" ry="2.6" fill="${skin}"/><ellipse cx="38.7" cy="11.2" rx="1.8" ry="2.6" fill="${skin}"/>
        <ellipse cx="30" cy="10" rx="8.6" ry="9.4" fill="${skin}"/>
        ${back?`<path d="${hairBack}" fill="${hair}"/>`:`<path d="${hairFront}" fill="${hair}"/>
          <g class="fc"><path d="M25.3 9.4h2.7M32 9.4h2.7" stroke="${hair}" stroke-width="1.1" stroke-linecap="round"/><circle cx="26.7" cy="11.6" r="1.05" fill="#14181c"/><circle cx="33.3" cy="11.6" r="1.05" fill="#14181c"/><path d="M27.6 15.6Q30 16.9 32.4 15.6" stroke="#7a3b2a" stroke-width="1" fill="none" stroke-linecap="round"/></g>`}
      </g>
    </svg>`;
  }
  const nest=(svg,x,y,w,h)=>svg.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
  window.TopoFig={fig,lum};

  // ---------- Colores del partido ----------
  function teams(){
    const st=game.s.q[0],p=game.P();
    const rival=st.teams?.[1]||st.them;
    const us=game.club()?.c||'#bdf557';
    let them=game.CLUB(rival)?.c||'#e8483f';
    const rgb=c=>c.slice(1).match(/../g).map(x=>parseInt(x,16));
    const away=rgb(them);
    if(Math.hypot(...rgb(us).map((v,i)=>v-away[i]))<95)them=lum(us)>150?'#1c2b6b':'#f2f2f2';
    return {us,them,rival,st,p};
  }
  const keeperKit=(avoid)=>GK.find(c=>Math.abs(lum(c)-lum(avoid))>55&&c!==avoid)||'#ffd60a';
  const meFig=(pose,back=true)=>{const {us,p}=teams();return fig({kit:us,num:p.dorsal,back,pose,seed:p.name})};

  // ---------- Mejoras sobre lo que pinta el juego ----------
  const done=new WeakSet();
  function upgradeArco(ar){
    if(done.has(ar))return;done.add(ar);
    const {us,them,st,p}=teams(),gk=p.pos==='POR',pk=ar.classList.contains('pk');
    const kp=ar.querySelector('.kp');
    if(kp){const me=kp.classList.contains('me');
      const kit=me?keeperKit(us):keeperKit(them);
      kp.innerHTML=fig({gk:true,kit,num:me?p.dorsal:1,pose:'ready',seed:me?p.name:st.them||'gk'})}
    // Quien patea: tú, un compañero o el rival
    let kit=us,num=p.dorsal,seed=p.name;
    if(pk){const ours=st.a&&st.b?st.a.length<=st.b.length:true,k=ours?(st.a||[]).length+1:0,mine=ours&&!gk&&k===3;
      if(!ours){kit=them;num=[9,10,7,11,8][(st.b||[]).length%5];seed=st.them+num}
      else if(!mine){num=[9,7,11,10,8][(st.a||[]).length%5];seed='mate'+num;if(num===p.dorsal)num=num+1}}
    else if(gk){kit=them;num=9;seed='rival9'}
    const sh=document.createElement('div');sh.className='shooter';sh.innerHTML=fig({kit,num,back:true,pose:'ready',seed});
    ar.appendChild(sh);
    const ball=ar.querySelector('.ball');
    if(ball)new MutationObserver(()=>{if(ball.style.transform&&!sh.classList.contains('kick')){sh.classList.add('kick');ball.classList.add('fly')}}).observe(ball,{attributes:true,attributeFilter:['style']});
  }
  function goalBurst(text){
    if(RM)return;
    const play=document.querySelector('#app .play');if(!play||play.querySelector('.gol-burst'))return;
    const b=document.createElement('div');b.className='gol-burst';b.setAttribute('aria-hidden','true');
    const cols=['#c9ff57','#ffffff','#ffd60a','#30d158','#ff375f'];
    b.innerHTML=`<strong>${text}</strong>`+Array.from({length:34},(_,i)=>`<i style="--x:${(Math.random()*2-1)*170}px;--y:${-90-Math.random()*170}px;--r:${Math.random()*720-360}deg;--d:${(Math.random()*.25).toFixed(2)}s;background:${cols[i%5]}"></i>`).join('');
    play.appendChild(b);setTimeout(()=>b.remove(),1700);
  }
  function watchShout(root){
    const s=root.querySelector('.shout');if(!s||done.has(s))return;done.add(s);
    new MutationObserver(()=>{if(s.classList.contains('ok')&&/GOL/.test(s.textContent))goalBurst(s.textContent.replace(/!/g,'').replace('¡','')+'!')}).observe(s,{attributes:true,childList:true,characterData:true,subtree:true});
  }
  // Carriles: regate, pase, cierre y atajada
  function upgradeLanes(ch){
    if(done.has(ch))return;done.add(ch);
    const mode=['dribble','pass','block','save'].find(m=>ch.classList.contains(m));if(!mode)return;
    const {us,them,p}=teams(),lanes=[...ch.querySelectorAll('button[data-lane]')];
    const hero=document.createElement('div');hero.className='hero lane1 '+mode;
    hero.innerHTML=mode==='save'?fig({gk:true,kit:keeperKit(them),num:p.dorsal,pose:'ready',seed:p.name}):fig({kit:us,num:p.dorsal,back:true,pose:mode==='dribble'?'run':'ready',seed:p.name});
    ch.appendChild(hero);
    // Un único balón viaja entre el jugador y el carril elegido.
    const ball=document.createElement('i');
    ball.className='play-ball';
    if(mode==='pass'||mode==='dribble')ch.appendChild(ball);
    const laneX=i=>((i+.5)*100/3)+'%';
    const paint=b=>{
      let f=b.querySelector('.lf');if(!f){f=document.createElement('div');f.className='lf';b.prepend(f)}
      const c=b.className,key=mode+'|'+c;if(f.dataset.k===key)return;f.dataset.k=key;
      if(mode==='dribble'){
        if(c==='incoming'){
          ball.style.left=laneX(lanes.indexOf(b));
          f.innerHTML=fig({kit:us,num:p.dorsal===8?6:8,pose:'kick',seed:'sender'});
        }else if(c==='defender'){
          const keeper=ch.dataset.phase==='shoot'&&lanes.find(x=>x.classList.contains('defender'))===b;
          f.innerHTML=fig({kit:keeper?keeperKit(us):them,gk:keeper,num:keeper?1:4+lanes.indexOf(b),pose:keeper?'ready':'guard',seed:'def'+lanes.indexOf(b)});
        }else f.innerHTML='';
      }
      else if(mode==='pass')f.innerHTML=c.includes('mate')?`<div class="pair${c.includes('marked')?' marked':''}">${fig({kit:us,num:[7,10,11][lanes.indexOf(b)],pose:c.includes('marked')?'ready':'call',seed:'mate'+lanes.indexOf(b)})}${c.includes('marked')?`<div class="marker">${fig({kit:them,num:[3,5,2][lanes.indexOf(b)],pose:'guard',seed:'m'+lanes.indexOf(b)})}</div>`:''}</div>`:'';
      else if(mode==='block')f.innerHTML=c.includes('incoming')?`<div class="striker">${fig({kit:them,num:9,pose:'run',seed:'st9'})}<span class="hero-ball"></span></div>`:'';
      else f.innerHTML='';
      if(f.innerHTML)b.dataset.fig='';else delete b.dataset.fig;
    };
    lanes.forEach(b=>{paint(b);new MutationObserver(()=>paint(b)).observe(b,{attributes:true,attributeFilter:['class']})});
    lanes.forEach((b,i)=>b.addEventListener('click',()=>{
      const shoot=ch.dataset.phase==='shoot';
      if(!shoot&&mode!=='pass')hero.className='hero lane'+i+' '+mode+' go';
      if(mode==='dribble'||mode==='pass'){
        ball.style.left=laneX(i);
        if(shoot||mode==='pass'){
          hero.firstElementChild.classList.remove('run');
          hero.firstElementChild.classList.add('kick');
          ball.classList.add('struck');
        }
      }
      if(mode==='save')hero.firstElementChild?.classList.add(i===0?'divel':i===2?'diver':'jump');
      if(mode==='block')hero.firstElementChild?.classList.replace('ready','slide');
    },true));
    if(mode==='dribble')new MutationObserver(()=>{
      if(!ch.classList.contains('win'))return;
      setTimeout(()=>{
        if(!ch.isConnected)return;
        hero.firstElementChild.classList.replace('kick','celebrate');
        goalBurst('¡GOL!');
      },370);
    }).observe(ch,{attributes:true,attributeFilter:['class']});
  }
  // Barrera de la falta: figuras más trabajadas y salto al patear
  function upgradeWall(ch){
    if(done.has(ch))return;done.add(ch);
    const g=ch.querySelector('#opponent');if(!g)return;
    g.innerHTML=nest(fig({kit:'currentColor',pose:'wall',seed:'wall'}),-15,-16,30,50);
    const {p,us}=teams();
    const sh=document.createElement('div');sh.className='fk-taker';sh.innerHTML=fig({kit:us,num:p.dorsal,back:true,pose:'ready',seed:p.name});ch.appendChild(sh);
    new MutationObserver(()=>{if(/win|missed/.test(ch.className))sh.firstElementChild?.classList.add('kick')}).observe(ch,{attributes:true,attributeFilter:['class']});
  }
  // Cabezazo, salida por alto, remate y palo
  function upgradeRemate(ch){
    if(done.has(ch))return;done.add(ch);
    const {us,them,p}=teams();
    const j=ch.querySelector('.jumper .body');
    if(j){const kit=ch.classList.contains('claim')?keeperKit(them):us;
      j.innerHTML=nest(fig({kit,num:p.dorsal,gk:ch.classList.contains('claim'),pose:'jump',seed:p.name}),-1,-4,60,100);
      j.closest('svg').querySelector('ellipse')?.remove()}
    if(ch.classList.contains('power')||ch.classList.contains('post')){
      const sh=document.createElement('div');sh.className='rm-shooter';sh.innerHTML=fig({kit:us,num:p.dorsal,back:true,pose:'ready',seed:p.name});ch.appendChild(sh);
      const kp=document.createElement('div');kp.className='rm-keeper';kp.innerHTML=fig({gk:true,kit:keeperKit(them),num:1,pose:'ready',seed:'gk'});ch.appendChild(kp);
      new MutationObserver(()=>{if(!ch.classList.contains('hit'))return;sh.firstElementChild?.classList.add('kick');
        if(!ch.classList.contains('post'))kp.firstElementChild?.classList.add(ch.classList.contains('win')?'diver':'jump')}).observe(ch,{attributes:true,attributeFilter:['class']});
    }
    new MutationObserver(()=>{if(ch.classList.contains('win')&&(ch.classList.contains('header')||ch.classList.contains('power')))setTimeout(()=>goalBurst('¡GOL!'),380)}).observe(ch,{attributes:true,attributeFilter:['class']});
  }

  // ---------- Transiciones entre pantallas ----------
  let lastStep=null,lastCh=null,lastScore=null;
  function transitions(){
    const st=game.s?.q?.[0];if(!st)return;
    const play=document.querySelector('#app .play');if(!play)return;
    const card=play.lastElementChild;
    if(st!==lastStep){
      lastStep=st;lastCh=st.ch;
      if(card&&!RM){card.classList.remove('fx-in');void card.offsetWidth;card.classList.add('fx-in')}
      const sb=play.querySelector('.scoreline');
      if(sb&&st.t==='km'&&st.ch==null&&!RM){sb.classList.add('fx-match')}
    }else if(st.ch!==lastCh){
      lastCh=st.ch;
      const scene=play.querySelector('.arco,.training,.barw');
      if(scene&&!RM){scene.classList.add('fx-zoom')}
    }
    // El marcador se mueve cuando cambia
    const sc=play.querySelector('.scoreline strong');
    if(sc){const v=sc.textContent;if(lastScore&&v!==lastScore&&!RM){sc.classList.remove('fx-flip');void sc.offsetWidth;sc.classList.add('fx-flip')}lastScore=v}
  }

  function scan(){
    const app=document.getElementById('app');if(!app)return;
    app.querySelectorAll('.arco').forEach(a=>{upgradeArco(a);watchShout(a)});
    app.querySelectorAll('#challenge').forEach(ch=>{
      if(ch.classList.contains('free'))upgradeWall(ch);
      else if(ch.querySelector('button[data-lane]'))upgradeLanes(ch);
      else upgradeRemate(ch);
    });
    transitions();
  }
  let queued=false;
  const kick=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;try{scan()}catch(e){console.warn('figuras',e)}})};
  const start=()=>{const app=document.getElementById('app');if(!app)return setTimeout(start,50);new MutationObserver(kick).observe(app,{childList:true,subtree:true});kick()};
  start();
});
