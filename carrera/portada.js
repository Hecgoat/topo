// Camiseta vectorial dibujada para Topo. El nombre se pinta siempre como texto.
(window.careerFeatures??=[]).push(function portada(game,ui){
  const {P,store,esc,RM,seasonLabel}=game;
  const kits=[
    ['#7dd6ff','#fff','#0d2037'],['#ffd14d','#13764e','#063e32'],
    ['#cb3743','#fff','#fff'],['#244095','#f59950','#fff'],
    ['#171f29','#f0be74','#fff'],['#f01432','#fff4f0','#fff']
  ];
  const shirt=()=>'<div id="kit-preview" class="kit-preview">'+window.careerShirt+'</div>';
  ui.on('cover',(y,draft)=>{
    const x={POR:9,DEF:25,MED:49,DEL:76}[draft.pos];
    return `<section class="cover kit-stage">
      <div class="cover-copy">
        <span class="season">Temporada ${seasonLabel(y)}</span>
        <h2><small>Modo</small> Carrera</h2>
      </div>
      <div class="shirt-frame">${shirt()}</div>
      <div class="lineup">
        <svg viewBox="0 0 96 60" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <rect x="1" y="1" width="94" height="58" rx="3"/><circle cx="48" cy="30" r="9"/>
          <path d="M48 1v58M1 15h15v30H1M95 15H80v30h15M1 23h6v14H1M95 23h-6v14h6"/>
          <circle cx="${x}" cy="30" r="10" fill="#ff243a66" stroke="none"/><circle cx="${x}" cy="30" r="5" fill="#ff1836" stroke="white"/>
        </svg>
        <div><b>${game.POS[draft.pos][0]}</b><span id="shirt-style">${game.STYLE[draft.pos][draft.style][0]}</span></div>
      </div>
    </section>`;
  });
  const best=()=>{
    const b=store.get(game.BEST,store.get('car2best',null));
    return b?`<div class="record">Récord · <b>${esc(b.name)}</b>, ${esc(b.verdict)} con ${esc(b.score)} puntos.</div>`:'';
  };
  ui.on('profile',best);
  ui.on('before',st=>st.t==='youth'?`<div class="reveal">${shirt()}<div><small>Tu primera camiseta</small><h2>${esc(P().name)}</h2>${best()}</div></div>`:'');
  let first=true;
  ui.on('mount',st=>{
    const kit=document.querySelector('#kit-preview');
    if(!kit)return;
    const field=document.getElementById('fname'),number=document.getElementById('fdor');
    const name=kit.querySelector('#print-name'),num=kit.querySelector('#print-num');
    function show(index,label,n){
      const [fabric,trim,print]=kits[index];
      kit.style.cssText=`--fabric:${fabric};--trim:${trim};--print:${print}`;
      name.textContent=label.trim().split(/\s+/).pop().toUpperCase()||'TOPO';
      name.setAttribute('font-size',Math.min(22,162/name.textContent.length));
      name.removeAttribute('textLength');
      if(name.getComputedTextLength()>154){
        name.setAttribute('lengthAdjust','spacingAndGlyphs');name.setAttribute('textLength','154');
      }
      num.textContent=n;
      num.setAttribute('font-size',String(n).length===2?127:144);
    }
    let timer,motion;
    function stop(){
      clearTimeout(timer);motion?.cancel();
      if(field)show(5,field.value,game.clamp(parseInt(number.value)||10,1,99));
      else show(5,P().name,P().dorsal);
    }
    function roll(i){
      if(!kit.isConnected)return;
      if(i<5){
        show(i,'TOPO',[7,9,11,8,4][i]);
        motion=kit.animate([{transform:'translateX(75%)',filter:'blur(8px)',opacity:0},
          {transform:'translateX(0)',filter:'blur(1px)',opacity:1,offset:.45},
          {transform:'translateX(-75%)',filter:'blur(9px)',opacity:0}],135);
        timer=setTimeout(()=>roll(i+1),135);
      }else{
        stop();
        motion=kit.animate([{transform:'translateX(55%) scale(.93)',opacity:0,filter:'blur(12px)'},
          {transform:'translateX(0) scale(1)',opacity:1,filter:'blur(0)'}],{duration:390,easing:'ease-out'});
      }
    }
    if(field)field.oninput=number.oninput=stop;
    if(!RM&&kit.animate&&(first||!field))roll(0);else stop();
    first=false;
  });
});
