// Camiseta vectorial dibujada para Topo. El nombre se pinta siempre como texto.
(window.careerFeatures??=[]).push(function portada(game,ui){
  const {P,store,esc,RM,seasonLabel}=game;
  const kits=[
    ['#7dd6ff','#fff','#0d2037'],['#ffd14d','#13764e','#063e32'],
    ['#cb3743','#fff','#fff'],['#244095','#f59950','#fff'],
    ['#171f29','#f0be74','#fff'],['#c4f76b','#102c27','#0e2922']
  ];
  const svg=`<svg viewBox="0 0 320 304" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <path id="kit-shape" d="M123 13Q160 21 197 13L261 33Q273 37 279 49L312 113 258 138 249 120 251 282Q161 300 69 282L71 120 62 138 8 113 41 49Q47 37 59 33Z"/>
      <clipPath id="kit-edge"><use href="#kit-shape"/></clipPath>
      <pattern id="kit-knit" width="4" height="4" patternUnits="userSpaceOnUse">
        <path d="M0 0l2 2 2-2" fill="none" stroke="#001711" opacity=".2" stroke-width=".9"/>
      </pattern>
      <pattern id="kit-stripe" width="24" height="16" patternUnits="userSpaceOnUse" x="4">
        <path d="M0 0V16" stroke="#0a170f" opacity=".12" stroke-width="2"/>
      </pattern>
      <linearGradient id="kit-volume">
        <stop stop-opacity=".33"/><stop offset=".17" stop-opacity="0"/><stop offset=".22" stop-opacity=".34"/>
        <stop offset=".28" stop-color="white" stop-opacity=".11"/><stop offset=".38" stop-opacity=".06"/>
        <stop offset=".58" stop-color="white" stop-opacity=".11"/><stop offset=".72" stop-opacity=".07"/>
        <stop offset=".78" stop-opacity=".29"/><stop offset=".82" stop-color="white" stop-opacity=".1"/><stop offset="1" stop-opacity=".36"/>
      </linearGradient>
      <linearGradient id="kit-fall" x2="0" y2="1">
        <stop stop-color="#fff" stop-opacity=".38"/><stop offset=".17" stop-opacity="0"/>
        <stop offset=".72" stop-opacity="0"/><stop offset="1" stop-opacity=".17"/>
      </linearGradient>
    </defs>
    <use href="#kit-shape" fill="var(--fabric)"/>
    <g clip-path="url(#kit-edge)">
      <use href="#kit-shape" fill="url(#kit-stripe)"/>
      <path d="M-2 111L70 78 71 120 43 160ZM322 111L250 78 249 120 277 160Z" fill="var(--trim)"/>
      <path d="M1 105L70 73M319 105L250 73M106 15Q69 48 70 125M214 15Q251 48 250 125" fill="none" stroke="var(--trim)" stroke-width="2.5"/>
      <path d="M60 32L113 13M260 32L207 13" stroke="var(--trim)" stroke-width="11"/>
      <path d="M105 6Q160 64 215 6Z" fill="var(--trim)"/>
      <path d="M126 14Q160 39 194 14Z" fill="#091713"/>
      <path d="M70 128L121 174 70 144M249 110L218 160 249 132M71 270L193 242 71 260M249 261L197 252 249 270" opacity=".09"/>
      <path d="M66 274Q160 292 254 274" fill="none" stroke="var(--trim)" stroke-width="2" opacity=".75"/>
      <g fill="var(--print)" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900">
        <text id="print-name" x="160" y="91" font-size="23" letter-spacing="1.2">TOPO</text>
        <text id="print-num" x="160" y="218" font-size="145" font-stretch="condensed" letter-spacing="-7">10</text>
        <path d="M155 43h10v13h-10Z" transform="rotate(12 160 49)"/>
      </g>
      <use href="#kit-shape" fill="url(#kit-knit)"/><use href="#kit-shape" fill="url(#kit-volume)"/>
      <use href="#kit-shape" fill="url(#kit-fall)"/>
    </g></svg>`;
  const shirt=()=>'<div id="kit-preview" class="kit-preview">'+svg+'</div>';
  ui.on('cover',y=>`<section class="cover">${shirt()}<div class="cover-copy">
    <span class="eyebrow"><i></i> Temporada ${seasonLabel(y)}</span>
    <h2>Modo <em>Carrera</em></h2></div></section>`);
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
      name.setAttribute('font-size',Math.min(23,187/name.textContent.length));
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
