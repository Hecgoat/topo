/* Pantalla de la jugada: campo con cámara, animación entre decisiones y opciones con su riesgo a la vista. */
(function(T){
if(!T||typeof document==='undefined')return;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),mix=(a,b,k)=>a+(b-a)*k,ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
const POS={POR:'portero',DEF:'defensa',MED:'medio',DEL:'delantero'},LET=['A','B','C','D'];
const word=p=>p>=.8?'fácil':p>=.62?'probable':p>=.42?'arriesgado':'muy difícil',tone=p=>p>=.72?'ok':p>=.5?'mid':'bad';
const lum=h=>{const n=parseInt(String(h).slice(1),16);return (n>>16)*.3+(n>>8&255)*.59+(n&255)*.11};
const CANVAS={line:'#e3f3e4b8',a:'#2c7348',b:'#286a42'};
T.play=(box,o)=>new Promise((resolve,reject)=>{
 const decisions=Array.isArray(o.decisions)?o.decisions.slice(0,36):[];
 let s;
 try{s=T.replay(o,decisions)}catch(e){s=T.create(o);decisions.length=0}
 if(s.result){resolve(s.result);return}
 const kits=o.kits||{us:{a:'#2f7fe8',b:'#ffffff'},them:{a:'#df4a5c',b:'#ffffff'}},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let fast=!!s.viva;
 let target=null,selected=null,mode='',timing=s.call==='space'?'temprano':'normal',more=false,asked=false,spaces=false,fullPitch=false,finished=false,drag=false,frame=0,anim=null,guard=0,cam=null,choices=[];
 const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;clearTimeout(guard)};
 const settle=(r,error)=>{if(finished)return;finished=true;stop();anim=null;ro?.disconnect();box._cancel=null;box.classList.add('is-done');error?reject(error):resolve(r)};
 const safe=fn=>(...a)=>{if(finished)return;try{return fn(...a)}catch(e){settle(null,e)}};let ro=null;
 box._cancel=()=>settle(null);
 box.innerHTML=`<header class="tk-head"><p class="tk-step"></p><h2></h2><p class="tk-text"></p><p class="tk-story" hidden></p></header>
 <div class="tk-body"><div class="tk-field"><div class="tk-tools"><span class="tk-role"></span><button type="button" class="tk-view" aria-pressed="false">Campo entero</button><button type="button" class="tk-space" aria-pressed="false">Espacios</button></div><canvas aria-label="Campo táctico con los 22 jugadores. Toca o arrastra para marcar tu carrera."></canvas></div>
 <div class="tk-actions"><button class="tk-switch" type="button" hidden>Más opciones</button><div class="tk-coach"><div><strong></strong><span></span></div><button type="button" class="tk-ask">Consejo</button><div class="tk-reason" hidden><p></p><button type="button" class="tk-apply"></button></div></div><p class="tk-mission"></p><p class="tk-tell" hidden></p><h3></h3><p class="tk-desc"></p><div class="tk-buttons"></div><p class="tk-note" role="status"></p>
 <details class="tk-plan"><summary>Plan y rival</summary><div></div></details><button type="button" class="tk-recover">¿No responde? Resolver con botones</button></div></div>`;
 const q=a=>box.querySelector(a),cv=q('canvas'),x=cv.getContext('2d');if(!x)throw Error('Canvas no disponible');
 if(o.drill||o.review)q('.tk-recover').textContent=o.reto?'Reiniciar el reto':'Volver a la semana';
 q('.tk-recover').onclick=()=>o.restart?o.restart():settle(null);
 // ---- Cámara: en vertical se ve el ancho completo y el tramo de campo donde pasa la jugada ----
 let W=0,H=0,D=1,port=true,k=1,view=105;
 function size(){const r=cv.getBoundingClientRect();if(!r.width)return false;D=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=Math.round(W*D);cv.height=Math.round(H*D);const compact=W<H*1.52;port=!fullPitch&&compact;q('.tk-view').hidden=!compact;
  if(port){k=W/73;view=H/k}else{k=Math.min(W/112,H/73);view=112}return true}
 const want=()=>{if(view>=112)return 52.5;const a=s.attack,f=s.ball.x*.6+s.me.x*.4+(s.phase==='set'?(a?8:-8):a?9:-9);
  const mid=(s.ball.x+s.me.x)/2,range=Math.max(0,(view-Math.abs(s.ball.x-s.me.x))/2-4);
  return clamp(clamp(f,mid-range,mid+range),view/2-4,109-view/2)};
 const xy=p=>port?{x:W/2+(p.y-34)*k,y:H/2-(p.x-cam)*k}:{x:W/2+(p.x-cam)*k,y:H/2+(p.y-34)*k};
 const world=(a,b)=>port?{x:clamp(cam-(b-H/2)/k,1,104),y:clamp(34+(a-W/2)/k,1,67)}:{x:clamp(cam+(a-W/2)/k,1,104),y:clamp(34+(b-H/2)/k,1,67)};
 // ---- Dibujo ----
 const seg=(a,b,c,w=2,dash=[])=>{const p=xy(a),z=xy(b);x.beginPath();x.setLineDash(dash);x.strokeStyle=c;x.lineWidth=w;x.moveTo(p.x,p.y);x.lineTo(z.x,z.y);x.stroke();x.setLineDash([])};
 const rect=(x0,y0,w,h,fill)=>{const a=xy({x:x0,y:y0}),b=xy({x:x0+w,y:y0+h}),r=[Math.min(a.x,b.x),Math.min(a.y,b.y),Math.abs(b.x-a.x),Math.abs(b.y-a.y)];if(fill){x.fillStyle=fill;x.fillRect(...r)}else{x.strokeStyle=CANVAS.line;x.lineWidth=1.4;x.strokeRect(...r)}};
 const ring=(p,...z)=>disc(xy(p),...z),disc=(a,r,fill,stroke,w=2)=>{x.beginPath();x.arc(a.x,a.y,r,0,7);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=w;x.stroke()}};
 const arrow=(a,b,c,w=2.5,dash=[6,5])=>{const u=xy(a),v=xy(b),l=Math.hypot(v.x-u.x,v.y-u.y);if(l<6)return;seg(a,b,c,w,dash);const g=Math.atan2(v.y-u.y,v.x-u.x);x.fillStyle=c;x.beginPath();x.moveTo(v.x,v.y);x.lineTo(v.x-10*Math.cos(g-.5),v.y-10*Math.sin(g-.5));x.lineTo(v.x-10*Math.cos(g+.5),v.y-10*Math.sin(g+.5));x.fill()};
 const pill=(p,t,bg,fg)=>{const a=xy(p);x.font='800 12px system-ui,sans-serif';const w=Math.max(20,x.measureText(t).width+12);x.fillStyle=bg;x.beginPath();if(x.roundRect)x.roundRect(a.x-w/2,a.y-10,w,20,10);else x.rect(a.x-w/2,a.y-10,w,20);x.fill();x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(t,a.x,a.y+.5)};
 let heat=null;
 function spaceMap(){
  const stamp=s.phase+'|'+s.ball.x+'|'+s.ball.y+'|'+s.turn+'|'+s.linkSteps+'|'+s.defSteps;
  if(heat&&heat.stamp===stamp)return heat.tiles;
  const a=s.attack,list=(a?s.foes:s.us).filter(p=>p.role!=='POR'),tiles=[];
  for(let i=0;i<105;i+=3)for(let j=0;j<68;j+=3.4){
   if(!(a?i>s.ball.x-16:i<s.ball.x+6))continue;
   const v=clamp((T.sep(list,{x:i+1.5,y:j+1.7})-5)/11,0,1);
   if(v>.03)tiles.push([i,j,3.05,3.45,a?'rgba(214,255,120,'+(v*.5)+')':'rgba(255,120,96,'+(v*.48)+')']);
  }
  heat={stamp,tiles};return tiles
 }
 function pitch(){
  x.fillStyle='#1d4f33';x.fillRect(0,0,W,H);for(let i=0;i<12;i++)rect(i*8.75,0,8.75,68,i%2?CANVAS.a:CANVAS.b);
  if(spaces&&!anim&&s.phase!=='set')for(const tile of spaceMap())rect(...tile);
  rect(0,0,105,68);seg({x:52.5,y:0},{x:52.5,y:68},CANVAS.line,1.4);ring({x:52.5,y:34},9.15*k,null,CANVAS.line,1.4);
  for(const e of [0,1]){const z=(a,w)=>e?105-a-w:a;rect(z(0,16.5),13.84,16.5,40.32);rect(z(0,5.5),24.84,5.5,18.32);rect(z(-2,2),30.34,2,7.32,'#ffffff30');rect(z(-2,2),30.34,2,7.32);ring({x:e?94:11,y:34},2,'#fff')}
 }
 // Separa fichas pisadas solo en el dibujo: las distancias del motor no cambian.
 const place=(all,A,r)=>{const l=all.map(p=>{const a=xy(at(p,A));return {p,x:a.x,y:a.y}}),m=r*1.9;for(let n=0;n<4;n++)for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const a=l[i],b=l[j];let u=b.x-a.x,v=b.y-a.y,d=Math.hypot(u,v);if(d>=m)continue;if(d<.5){u=1;v=.4;d=1.08}const z=(m-d)/d*(b.p.me?1:.5);a.x-=u*z;a.y-=v*z;if(!b.p.me){b.x+=u*z;b.y+=v*z}}return l};
 const at=(p,A)=>A&&A.from[p.id]?{x:mix(A.from[p.id].x,p.x,A.k),y:mix(A.from[p.id].y,p.y,A.k)}:p;
 function draw(){
  if(!W&&!size())return;if(cam===null)cam=want();x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);pitch();const A=anim;
  if(!A){
   if(s.attack&&s.phase!=='set'&&!s.build){const l=Math.max(52.5,s.ball.x,s.foes.map(p=>p.x).sort((a,b)=>b-a)[1]);seg({x:l,y:0},{x:l,y:68},'#ffd23cb0',1.6,[5,6])}
   if(s.phase==='move'){
    if(target){const v=T.preview(s,target,timing);if(s.attack)seg(s.ball,v.end,v.intercept>.65?'#ff9c93':'#d7f7a6',2,[3,6]);arrow(s.me,v.end,'#ffd23c',3);ring(v.end,8,'#ffd23c55','#ffd23c');if(s.attack&&(v.len>3||v.early||v.release.off))ring(v.release.at,5,v.release.off?'#ff8080':'#bdf888','#172320',1.8)}
    else if(!direct())choices.slice(0,4).forEach((c,i)=>{if(c.info.len<2)return;seg(s.me,c.info.end,'#ffd23c70',1.5,[3,5]);pill(c.info.end,LET[i],'#ffd23c','#14181f')});
    if(!s.attack)tellArrow();
   }
   if(s.phase==='defend')tellArrow();
   if(s.phase==='ball'){
    if(mode==='carry'&&target)arrow(s.me,target,'#ffd23c',3);
    else{const l=T.options(s).slice(0,more?10:4);for(const c of l){const on=c.p.id===selected;seg(s.me,c.p,on?'#fff6c0':c.risk>.65?'#ff9c9380':c.risk>.32?'#ffe08a80':'#d7f7a6a0',on?3:1.6);}for(const p of s.us)if(p.run)arrow(p,p.run,'#ffffffd0',2,[4,4]);}
    if(direct()&&guide){arrow(guide.from,guide.end,'#ffe45a',3,[]);ring(guide.end,9,'#e1fd7850','#fff69c',2)}
    if(direct()&&quickMode==='skill'&&!guide){for(const dir of ['dentro','fuera','freno'])arrow(s.me,T.dribbleTarget(s,dir),'#ffe96b',2.4,[4,3])}
    if(direct()&&s.runnerId){const runner=s.us.find(p=>p.id===s.runnerId);if(runner?.run){arrow(runner,runner.run,'#f5ff93',3.3,[]);ring(runner.run,8,'#ceff7040','#f5ff93',2)}}
    if(s.duel){const f=s.foes.find(f=>f.id===s.duel.id);if(f)ring(f,17,null,'#ff9c93',2)}
   }
  }
  const all=[...s.foes,...s.us.filter(p=>!p.me),s.me],r=port?clamp(k*2.15,9,13):clamp(k*1.9,6.6,14);
  slots=place(all,A,r);
  if(!A&&direct()&&s.phase==='ball'){
   for(const c of T.options(s).slice(0,4)){
    const o=slots.find(v=>v.p===c.p);
    if(o)disc(o,r+3.8,null,c.risk>.6?'#ffb797':'#c3ff8b',1.8);
   }
  }
  for(const a of slots){const p=a.p,c=p.team?kits.them:kits.us,fill=p.role==='POR'?(p.team?'#1fae7c':'#f2a730'):c.a;if(p.me)disc(a,r+5,null,'#ffd23c',3);x.fillStyle='#0005';x.beginPath();x.ellipse(a.x+1,a.y+3,r,r*.9,0,0,7);x.fill();disc(a,r,fill,p.id===selected?'#fff6c0':p.role==='POR'?'#14181f':c.b,p.id===selected?3.5:2);x.fillStyle=lum(fill)>150?'#10151b':'#fff';x.font=`800 ${Math.max(9,Math.round(r*1.02))}px system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(String(p.n),a.x,a.y+.5)}
  const b=A?A.ball:s.ball,c=!A&&s.holder?.me&&s.phase!=='set'?xy(s.me):xy(b),off=A&&A.fly?0:r*.8;x.fillStyle='#0006';x.beginPath();x.arc(c.x+off+1,c.y-off+2.5,5,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(c.x+off,c.y-off,5+(A?.lift||0)*3,0,7);x.fill();x.strokeStyle='#15181d';x.lineWidth=1.3;x.stroke();
  if(!A&&direct()){
   if(guide?.skill){const to=xy(guide.end);x.fillStyle='#ffdc50';x.font='800 12px system-ui';const tag=T.DRIB[guide.skill],w=x.measureText(tag).width+18,c=clamp(to.x,w/2+4,W-w/2-4),top=to.y<44?to.y+18:to.y-40;x.fillRect(c-w/2,top,w,24);x.fillStyle='#13211c';x.textAlign='center';x.textBaseline='middle';x.fillText(tag,c,top+12)}
   if(target&&s.attack&&s.phase==='move'){
    const v=T.preview(s,target,timing),txt=v.release.off?'Adelantado':v.release.sync<-.03?'Ajusta el pase':'En juego';
    const u=xy(v.end);x.fillStyle=v.release.off?'#ffaaa2':'#ddfd94';x.font='800 12px system-ui';const label=txt+' · '+Math.round(v.len)+' m',w=x.measureText(label).width+18,c=clamp(u.x,w/2+4,W-w/2-4),top=u.y<46?u.y+18:u.y-39;x.fillRect(c-w/2,top,w,24);x.fillStyle='#13211c';x.textAlign='center';x.textBaseline='middle';x.fillText(label,c,top+12)
   }
   if(!target&&!guide){const me=slots.find(l=>l.p.me);if(me&&me.x>16&&me.x<W-16&&me.y>28){x.fillStyle='#ffdc50';x.beginPath();x.moveTo(me.x-5,me.y-r-15);x.lineTo(me.x+5,me.y-r-15);x.lineTo(me.x,me.y-r-8);x.fill()}}
  }
  if(A?.banner){x.fillStyle='#07120ccc';x.fillRect(0,H/2-34,W,68);x.fillStyle=A.good?'#ffd23c':'#ffd0ca';x.font=`900 ${Math.min(34,W/11)}px Archivo,system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(A.banner,W/2,H/2,W-24)}
 }
 // La pista del rival, dibujada sobre el campo.
 function tellArrow(){const h=s.holder,t=s.told,c='#ffb3aa';if(!t||s.attack)return;const mate=s.foes.filter(p=>p!==h&&p.role!=='POR'&&p.x<h.x+8).sort((a,b)=>dist(a,s.me)-dist(b,s.me))[0];
  const e=t==='tiro'||t==='colocado'||t==='potente'||t==='vaselina'?{x:0,y:34}:t==='regate'?{x:mix(h.x,s.me.x,.55),y:mix(h.y,s.me.y,.55)}:t==='centro'?{x:7,y:34}:mate?{x:mate.x-(t==='espacio'?8:0),y:mate.y}:null;if(e)arrow(h,e,c,2,[3,6])}
 // ---- Animación ----
 const snap=()=>{const f={};for(const p of [...s.us,...s.foes])f[p.id]={x:p.x,y:p.y};return {f,ball:{...s.ball},moving:s.phase==='move'}};
 function act(event){
  if(anim)return;const b=snap(),camFrom=cam;s.flight2=null;const phase=s.phase;
  const r=T.step(s,event);
  decisions.push({...event,phase});if(o.checkpoint)o.checkpoint(decisions.slice());
  down=null;guide=null;quickMode="";quickAim=false;fixedClock="auto";heat=null;target=null;selected=null;mode='';more=false;timing=s.call==='space'?'temprano':'normal';asked=false;
  box.scrollTop=direct()?0:q('.tk-body').offsetTop-8;
  const res=s.result,fl=[s.flight,s.flight2].filter(Boolean),shot=fl.find(f=>f.shot),done=()=>{anim=null;stop();if(box.hidden){guard=setTimeout(safe(done),250);return}if(res)return settle(res);size();cam=want();refresh()};
  if(calm||!W){done();return}
  const P=fast?(b.moving?365:fl.length?315:275):b.moving?435:fl.length?525:335,F=f=>f.shot?365:clamp(dist(f.from,f.to)*(fast?13:17),215,560),t0=b.moving?P*(event.timing==='temprano'?Math.sqrt(.43/2):event.timing==='tarde'?1:1-Math.sqrt(.22/2)):0;let t=t0;const legs=fl.map(f=>{const l={f,a:t,b:t+F(f)};t=l.b+(f.shot?0:110);return l}),end=Math.max(P,legs.length?legs[legs.length-1].b:0),good=res&&(s.role==='POR'||!s.attack?!res.conceded:res.ok),ban=res&&(shot||res.steal)?(res.goal||res.assist||res.teamGoal?'¡GOL!':res.t.toUpperCase()):'',total=end+(ban?550:res?150:35);
  const camTo=res&&shot&&view<112?clamp(shot.to.x>50?109:0,view/2-4,109-view/2):want(),start=performance.now();anim={from:b.f,k:0,ball:b.ball,skip:done};box.classList.add('is-live');
  const tick=safe(now=>{if(!anim)return;const n=now-start;anim.k=ease(clamp(n/P,0,1));cam=mix(camFrom,camTo,ease(clamp(n/end,0,1)));const l=legs.find(l=>n<l.b)||legs[legs.length-1];
   if(l&&n>=l.a){const q=clamp((n-l.a)/(l.b-l.a),0,1);anim.ball={x:mix(l.f.from.x,l.f.to.x,q),y:mix(l.f.from.y,l.f.to.y,q)};anim.fly=l.f.shot||q<1;anim.lift=dist(l.f.from,l.f.to)>24?Math.sin(q*Math.PI):0}
   else if(!legs.length)anim.ball={x:mix(b.ball.x,s.ball.x,anim.k),y:mix(b.ball.y,s.ball.y,anim.k)};
   if(ban&&n>end){anim.banner=ban;anim.good=good}
   draw();if(n>=total)return done();frame=requestAnimationFrame(tick)});
  frame=requestAnimationFrame(tick);guard=setTimeout(safe(done),total+900);lock();return r;
 }
 const lock=()=>{box.querySelectorAll('.tk-buttons button,.tk-ask').forEach(b=>b.disabled=true)};
 // ---- Opciones ----
 const btn=(title,desc,fn,{main=false,t='',key='',wide=false}={})=>{const b=document.createElement('button');b.type='button';b.className='tk-btn'+(main?' tk-primary':'')+(wide?' tk-wide':'')+(t?' t-'+t:'');if(key){const i=document.createElement('i');i.textContent=key;b.append(i)}const n=document.createElement('b');n.textContent=title;b.append(n);if(desc){const d=document.createElement('small');d.textContent=desc;b.append(d)}b.onclick=safe(()=>{if(!anim)fn()});q('.tk-buttons').append(b);return b};
 const group=t=>{const h=document.createElement('h4');h.textContent=t;q('.tk-buttons').append(h)};
 const evalu=(a,t)=>act({action:a,target:t}),go=p=>{target=p;asked=false;refresh()},head=(t,d)=>{q('.tk-actions h3').textContent=t;q('.tk-desc').textContent=d;q('.tk-desc').hidden=!d};
 const moveInfo=c=>{const v=c.info;if(!s.attack)return c.desc;return (v.offside?'Fuera de juego':v.early?'Al límite del fuera de juego':Math.round(v.space)+' m libres')+' · pase '+(v.intercept>.65?'tapado':v.intercept>.32?'con riesgo':'limpio')+(s.expect&&c.family===s.expect?' · te esperan':'')};
 function planHTML(){const a=s.own,b=s.opp,x=T.scouting(b),rows=[['Tu DT',a.coach+(a.documented?'':' (ficticio)')+' · '+a.formation+' · '+a.name],['Tu papel',s.roleName+'. '+s.roleOrder],['Rival',b.coach+(b.documented?'':' (ficticio)')+' · '+b.formation+' · '+b.name],['Hace bien',x.strong],['Le duele',x.weak],['Momento',b.context]];
  if(a.adjust)rows.push(['Ajuste',a.adjust+(s.fit>0?': está funcionando.':s.fit<0?': al rival le viene bien.':'.')]);if(s.prep?.activities?.length)rows.push(['Preparación',s.prep.activities.join(', ')]);
  const dl=document.createElement('dl');for(const [t,d] of rows){const e=document.createElement('dt'),f=document.createElement('dd');e.textContent=t;f.textContent=d;dl.append(e,f)}q('.tk-plan>div').replaceChildren(dl)}
 // Controles directos. El gesto y su equivalente con botones comparten T.step.
 let down=null,guide=null,quickMode='',quickAim=false,slots=[],fixedClock='auto';
 const direct=()=>fast&&s.phase!=='set'&&s.phase!=='support'&&s.phase!=='follow';
 const switchMode=q('.tk-switch');
 function classic(on){
  fast=!on;target=null;selected=null;down=null;guide=null;quickMode='';asked=false;quickAim=false;mode='';
  refresh();size();cam=want();box.scrollTop=0;draw();
 }
 switchMode.onclick=safe(()=>{if(!anim)classic(fast)});
 function control(t,fn,on=false,hot=false){
  const b=document.createElement('button');b.type='button';b.textContent=t;b.className='q-control'+(on?' active':'')+(hot?' hot':'');
  b.onclick=safe(()=>{if(!anim)fn()});q('.tk-buttons').append(b);return b
 }
 function chooseMode(m){quickMode=quickMode===m?'':m;refresh()}
 function useRun(p){
  const when=fixedClock==='auto'?T.bestTiming(s,p):fixedClock;
  act({target:{x:p.x,y:p.y},timing:when,call:quickMode==='decoy'?'decoy':quickMode==='stretch'?'space':'return'});
 }
 function aimNet(){
  const net=document.createElement('div');net.className='q-net';net.setAttribute('role','group');net.setAttribute('aria-label','Dirige el disparo');
  const g=s.foes.find(p=>p.role==='POR');net.style.setProperty('--keeper',clamp(50+(g.y-34)*100/7.32,10,90)+'%');
  for(const z of [1.95,.38])for(const y of [31.3,34,36.7]){
   const b=document.createElement('button');b.type='button';
   b.setAttribute('aria-label','Tiro '+(z>1?'alto':'raso')+' '+(y===34?'al centro':y<34?'a la izquierda':'a la derecha'));
   b.onclick=safe(e=>{if(anim)return;const r=net.getBoundingClientRect();
    const spot=e.detail&&r.width?{y:30.34+clamp((e.clientX-r.left)/r.width,.025,.975)*7.32,z:clamp((r.bottom-e.clientY)/r.height,.035,.965)*2.44}:{y,z};
    const keeper=g.y;
    act({action:'aim',target:spot});
    if(!calm&&s.result){
     const reach=(spot.y-keeper)*100/7.32,save=!s.result.goal&&s.result.t==='Parada rival';
     const xAim=(spot.y-30.34)*100/7.32;
     net.style.setProperty('--shot-x',xAim+'%');
     net.style.setProperty('--shot-y',spot.z*100/2.44+'%');
     net.style.setProperty('--end-x',clamp(save?xAim-7*Math.sign(reach):(g.y-30.34)*100/7.32,6,94)+'%');
     net.style.setProperty('--dive',clamp(reach*1.6,-71,71)+'deg');
     net.style.setProperty('--jump',Math.max(0,spot.z*39-56)+'px');
     net.classList.add('q-shot');
    }
   });net.append(b)
  }
  q('.tk-buttons').append(net);control('Cancelar',()=>{quickAim=false;refresh()}).classList.add('q-full')
 }
 function quickPanel(rec){
  const gk=s.role==='POR',atk=s.attack,isBall=s.phase==='ball',distance=Math.round(dist(s.me,{x:105,y:34}));
  const header=q('.tk-head h2');
  const tick=s.flags.transition&&!atk?'¡Tras pérdida!':isBall?(s.flags.wonBack?'¡Recuperaste!':'Tienes el balón'):atk?'La tiene el #'+s.holder.n:gk?'Protege tu arco':'Defiende al #'+s.holder.n;
  header.textContent=tick;
  const ahead=s.lastMoveOff&&s.phase==='move'&&s.attack;
  const last=ahead?'Estabas adelantado. Tu compañero buscó otra opción.':s.notes.at(-1);
  q('.tk-note').textContent=last&&!quickAim&&!quickMode?last:'';
  q('.tk-note').classList.toggle('upfront',!!(ahead||s.runnerId||s.flags.transition||last?.startsWith('Recibes')||last?.startsWith('¡Regate')));
  if(isBall){
   if(quickAim){head('Apunta a la portería · '+distance+' m','Toca la red donde quieras colocar el balón.');aimNet();return}
   if(quickMode==='skill'&&s.duel){
    head('Supera al #'+s.duel.n,'Desliza desde tu jugador hacia uno de los lados o hacia atrás para recortar.');
    for(const [dir,caption] of [['fuera','Por fuera'],['freno','Recortar'],['dentro','Por dentro']])control(caption,()=>evalu('dribble',dir));
    control('Cancelar',()=>chooseMode('skill')).classList.add('q-full');return
   }
   const exhausted=s.turn>=s.turnMax,short=quickMode==='wall',deep=quickMode==='through';
   head(short?'Pared · toca un apoyo':deep?'Al hueco · toca al corredor':s.runnerId?'Busca la carrera marcada':'Toca a quien le pasas',
    short?'Elige a alguien a menos de 24 m. Después, márcale dónde quieres la devolución.':
    deep?'Toca al compañero o la punta de su flecha para anticipar el pase.':
    exhausted?'Se acabó el espacio. Pasa o finaliza.':s.runnerId?'Toca la punta de la flecha para filtrar el pase.':'Toca el césped para conducir o arrastra a un compañero para enviarlo al espacio.');
   control('Al hueco',()=>chooseMode('through'),deep);
   if(!s.build&&s.chain<1&&s.linkSteps<3)control('Pared',()=>chooseMode('wall'),short);
   if(!s.build&&distance<=39)control('Rematar',()=>{quickAim=true;refresh()},false,true);
   else control('En largo',()=>chooseMode('loft'),quickMode==='loft');
   if(quickMode==='loft')head('Pase largo','Toca al compañero al que quieres enviársela por arriba.');
   if(s.duel&&!exhausted&&!s.build)control('Regate',()=>chooseMode('skill'));
   if(!exhausted&&!s.build)control('Pausa',()=>evalu('pause'));
   if(!s.build&&distance<=39)control('Proteger',()=>evalu('shield'));
   if(!T.options(s).length)control('Asegurar',()=>evalu('shield'));
  }else if(s.phase==='move'){
   choices=T.rankChoices(s);
   if(atk){
    const decoy=quickMode==='decoy',deep=quickMode==='stretch';
    head(decoy?'Arrastra a tu marcador':deep?'Ataca el espacio':'Toca el césped para desmarcarte',
     decoy?'Tu compañero buscará a otro. Llévate a la marca para liberar el carril.':deep?'Busca la espalda de la defensa. Tu compañero intentará adelantarte el balón.':'Arrastra para ver el recorrido. Al soltar, corres y pides el pase.');
    control('Al pie',()=>{quickMode='';refresh()},!quickMode);
    control('Ruptura',()=>chooseMode('stretch'),deep);
    control('Señuelo',()=>chooseMode('decoy'),decoy);
    control('Pase · '+({auto:'Auto',temprano:'Pronto',normal:'Normal',tarde:'Tarde'})[fixedClock],()=>{const l=['auto','temprano','normal','tarde'];fixedClock=l[(l.indexOf(fixedClock)+1)%l.length];refresh()});
    control('Mantener',()=>act({action:'holdshape'}));
    if(rec?.target)control('Ruta del DT',()=>useRun(rec.target),false,true);
   }else{
    head(gk?'Toca tu posición en el área':'Toca dónde quieres cerrar',
     s.flags.transition?'Decide si llegarás a la presión o si conviene cerrar el pase interior.':'Puedes colocarte libremente o elegir una de estas coberturas.');
    for(const c of choices.slice(0,3))control(c.n,()=>useRun(c.target));
   }
  }else if(s.phase==='defend'){
   head(gk?'Elige cómo intervenir':'Decide el duelo',gk?'Lee la postura del delantero.':'Toca al poseedor para presionar o corta su pase con una de estas acciones.');
   const list=gk?['hold','close','parry','catch','sweep']:['press','intercept','delay','cover','block',s.role==='DEL'?'mark':'tackle'];
   for(const a of list)control(T.DEF_NAMES[a],()=>evalu(a),false,a===rec?.action)
  }
 }
 function hitPlayer(e){
  const cvRect=cv.getBoundingClientRect(),a=e.clientX-cvRect.left,b=e.clientY-cvRect.top;
  const hits=slots.filter(z=>!z.p.team).map(z=>({...z,d:Math.hypot(z.x-a,z.y-b)})).sort((a,b)=>a.d-b.d);
  return hits[0]?.d<=Math.max(17,Math.min(23,k*3.5))?hits[0].p:null;
 }
 function quickStart(e){
  const p=pos(e);if(!p||quickAim)return;
  const who=hitPlayer(e);down={p,who,startX:e.clientX,startY:e.clientY,id:e.pointerId};
  if(s.phase==='move'){target=p;timing=fixedClock==='auto'?T.bestTiming(s,p):fixedClock;draw()}
 }
 function skillDirection(start,p){
  if(!s.duel||s.build||s.turn>=s.turnMax)return null;
  const dx=p.x-s.me.x,dy=p.y-s.me.y;
  if(quickMode!=='skill'&&(!start.who?.me||quickMode||dx>=-2&&Math.abs(dy)<Math.max(3,dx*.42)))return null;
  return dx< -1.5?'freno':(s.me.y>34?dy:-dy)>0?'fuera':'dentro';
 }
 function quickMove(e){
  if(!down||down.id!==e.pointerId||anim||quickAim)return;
  const p=pos(e);if(!p)return;
  const far=Math.hypot(e.clientX-down.startX,e.clientY-down.startY)>10;
  if(s.phase==='move'){target=p;timing=fixedClock==='auto'?T.bestTiming(s,p):fixedClock}
  if(s.phase==='ball'&&far){
   const mover=down.who&&!down.who.me?down.who:s.me;
   const length=dist(mover,p),limit=mover.me?8:17;
   const f=Math.min(1,limit/Math.max(.1,length));
   const skill=skillDirection(down,p);
   guide=skill?{from:s.me,end:T.dribbleTarget(s,skill),skill}:{from:mover,end:{x:mix(mover.x,p.x,f),y:mix(mover.y,p.y,f)}};
  }
  if(!frame)frame=requestAnimationFrame(safe(()=>{frame=0;draw()}))
 }
 function quickEnd(e){
  if(!down||down.id!==e.pointerId||quickAim)return;
  const start=down,p=pos(e),far=Math.hypot(e.clientX-start.startX,e.clientY-start.startY)>10;
  down=null;guide=null;target=null;
  const hint=t=>{q('.tk-desc').hidden=false;q('.tk-desc').textContent=t;draw()};
  if(!p||anim){if(!anim)draw();return}
  const r=cv.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){draw();return}
  if(s.phase==='move'){useRun(p);return}
  if(s.phase==='defend'){
   if(s.role==='POR'){hint('Elige una acción de portero debajo del campo.');return}
   evalu(dist(p,s.ball)<6?'press':p.x<s.ball.x-6?'cover':'intercept');return
  }
  if(s.phase!=='ball')return;
  const skill=skillDirection(start,p);
  if(skill&&(far||quickMode==='skill')){evalu('dribble',skill);return}
  if(far&&start.who?.me&&!quickMode&&!s.build&&s.turn<s.turnMax&&dist(p,s.me)>1.3){evalu('carry',p);return}
  const ally=hitPlayer(e);
  if(far&&start.who&&!start.who.me&&start.who.role!=='POR'){
   if(s.turn>=s.turnMax){hint('Ya están encima. Suelta el balón.');return}
   if(dist(start.who,p)<2){draw();return}
   act({action:'runner',id:start.who.id,target:p});return;
  }
  const opts=T.options(s),lead=opts.filter(c=>c.p.run&&dist(c.p.run,p)<Math.max(3,14/k)).sort((a,b)=>dist(a.p.run,p)-dist(b.p.run,p))[0];
  const mate=ally&&!ally.me?ally:lead?.p;
  if(mate){
   if(!opts.some(c=>c.p===mate)){hint('Ese compañero no está disponible. Busca otra línea de pase.');return}
   if(quickMode==='wall'&&dist(mate,s.me)>=24){hint('Está demasiado lejos para una pared. Busca un apoyo más cercano.');return}
   evalu(quickMode||(!ally&&lead?'through':'pass'),mate.id);return;
  }
  if(quickMode){hint('Toca una camiseta de tu equipo o desactiva el tipo de pase.');return}
  if(s.build||s.turn>=s.turnMax){hint('Toca una camiseta para pasar.');return}
  if(dist(p,s.me)<1.3){hint('Toca el césped unos metros por delante para conducir.');return}
  evalu('carry',p)
 }

 function refresh(){
  box.classList.remove('is-live');
  box.classList.toggle('tk-fast',direct());switchMode.hidden=!s.viva||s.phase==='set';
  switchMode.textContent=fast?'Más opciones':'Tocar el campo';
  const sit=T.situation(s),tl=T.tell(s),rec=T.recommend(s);
  q('.tk-step').textContent=o.reto?o.us+' · '+o.them:o.drill?'Entrenamiento · '+o.them:o.review?'Sala de vídeo · '+o.minute+'′ · '+o.them:o.minute+'′ · Jugada '+((o.index||0)+1)+' de '+(o.total||'?');
  q('.tk-role').textContent=(s.viva?'#'+s.me.n+' ':'')+s.roleName+' · '+Math.max(0,Math.round(s.fitness-s.fatigue))+'%';q('.tk-head h2').textContent=sit[0];q('.tk-text').textContent=sit[1];
  const st=q('.tk-story');st.hidden=!o.story?.length;st.textContent=(o.story||[]).join(' ');
  q('.tk-mission').innerHTML='<b>Encargo</b> <span></span>';q('.tk-mission span').textContent=s.mission?s.mission.t:'';q('.tk-mission').hidden=!s.mission;
  const te=q('.tk-tell');te.hidden=!tl;if(tl){te.innerHTML='<b>Pista</b> <span></span><small></small>';te.querySelector('span').textContent=tl.t;te.querySelector('small').textContent='Se cumple '+Math.round(tl.rel*10)+' de cada 10 veces'}
  q('.tk-note').textContent=s.notes.slice(-2).join(' ');q('.tk-buttons').replaceChildren();q('.tk-space').hidden=s.phase==='set';
  const ask=q('.tk-ask'),apply=q('.tk-apply'),explain=q('.tk-reason');
  q('.tk-coach strong').textContent=s.own.coach+(s.own.documented?'':' (ficticio)')+' · DT';
  q('.tk-coach span').textContent=rec?rec.label:s.roleOrder;
  ask.hidden=!rec;ask.disabled=false;ask.textContent=asked?'Cerrar':'Consejo';ask.setAttribute('aria-expanded',String(asked));
  explain.hidden=!asked||!rec;
  ask.onclick=safe(()=>{if(!anim){asked=!asked;refresh()}});
  if(rec){
   q('.tk-reason p').textContent=rec.text;
   apply.textContent=rec.type==='move'?'Ver recorrido':rec.type==='pass'?'Ver tipos de pase':'Ejecutar · '+rec.label;
   apply.onclick=safe(()=>{if(anim)return;asked=false;if(rec.type==='move'){if(direct())classic(true);timing=rec.timing||'normal';go(rec.target)}else if(rec.type==='pass'){if(direct())classic(true);selected=rec.id;more=true;mode='';refresh()}else evalu(rec.action,rec.target)});
  }
  if(direct()){quickPanel(rec);box.scrollTop=0;draw();return}
  if(s.phase==='set'){head(s.attack?'Elige la jugada':'¿Qué haces?','');for(const c of s.set.options)btn(c.n,c.desc,()=>evalu(c.id))}
  else if(s.phase==='move'){
   choices=T.rankChoices(s);
   // El orden no delata la mejor: se barajan las cuatro primeras de forma estable.
   const top=choices.slice(0,4).sort((a,b)=>a.n.length*7%5-b.n.length*7%5||a.n.localeCompare(b.n));choices=[...top,...choices.slice(4)];
   if(target){const v=T.preview(s,target,timing),r=v.release;
    const legal=r.off?'Adelantado al pase':Math.abs(r.margin)<.2?'En línea al pase':'Habilitado al pase';
    const arrival=r.sync<-.03?(r.arrival<0?'El balón puede llegar antes que tú. ':'La marca tiene tiempo para alcanzarte. '):'El punto marca tu posición al salir el balón. ';
    head(s.attack?legal:'¿Confirmas la posición?',(s.attack?(r.off?'El compañero buscará otra opción. ':v.len>3?arrival:''):'')+Math.round(v.len)+' m de recorrido · '+Math.round(v.space)+' m hasta el rival.'+(v.ally<5?' Estás cerca de un compañero.':''));
    if(s.attack&&(v.len>3||v.early||r.off)){
     const bar=document.createElement('div');bar.className='tk-timing';bar.setAttribute('role','group');bar.setAttribute('aria-label','Momento del pase');
     for(const [id,title] of [['temprano','Pase pronto'],['normal','Normal'],['tarde','Pase tarde']]){
      const button=document.createElement('button');button.type='button';button.textContent=title;button.setAttribute('aria-pressed',String(timing===id));
      const off=T.releaseInfo(s,v.end,id).off;button.classList.toggle('late',off);button.title=off?'Adelantado':'En juego';
      button.onclick=safe(()=>{if(!anim){timing=id;refresh()}});bar.append(button);
     }
     q('.tk-buttons').append(bar)
    }
    btn(s.attack?'Hacer esta carrera':'Confirmar posición','',()=>act({target,timing}),{main:true});
    btn('Elegir otra','Volver a las opciones',()=>{target=null;refresh()})}
   else{head(s.attack?'¿Cómo te desmarcas?':s.role==='POR'?'¿Dónde te colocas?':'¿Cómo te colocas?',(s.expect&&s.attack?'El rival ya espera '+T.FAMILY[s.expect]+'. ':'')+'Elige una opción o toca cualquier punto del campo.');
    choices.slice(0,more?12:4).forEach((c,i)=>btn(c.n,moveInfo(c),()=>go(c.target),{key:i<4&&c.info.len>=2?LET[i]:'',t:s.attack?(c.info.offside||c.info.intercept>.65?'bad':c.info.early||c.info.intercept>.32||c.info.space<4?'mid':'ok'):''}));
    if(choices.length>4)btn(more?'Ver menos':'Más movimientos','',()=>{more=!more;refresh()},{wide:true})}
  }else if(s.phase==='follow'||s.phase==='support'){
   head(s.phase==='follow'?'La tiene el #'+s.holder.n:'No te pueden dar el balón','');
   if(s.linkSteps<3){btn('Pedirla al pie','Acércate y ofrece salida',()=>evalu('return'));btn('Pedirla al espacio','Rompe hacia delante',()=>evalu('space'));btn('Buscar otro sitio','Sin pedirla: arrastra a tu marca',()=>evalu('reposition'))}
   btn('Dejar que siga',s.holder.x>78?'Está en zona de remate':'Mantén tu posición',()=>evalu('holdshape'));
  }else if(s.phase==='defend'){
   head(s.role==='POR'?'¿Cómo lo paras?':'¿Qué haces?','Tu colocación ya cuenta. Ahora responde a lo que va a intentar.');
   const L=s.role==='POR'?[['close','Cerrar salida','Echarte encima y tapar portería'],['hold','Aguantar de pie','No regalar el primer movimiento'],['sweep','Anticipar','Salir antes de que ejecute'],['catch','Blocar','Quedarte el balón, si viene cómodo'],['parry','Desviar','Mano firme lejos del área']]:
    [['press','Presionar','Encima de él, sin entrar'],['intercept','Interceptar','Meterte en la línea de pase'],['delay','Contener','Frenarlo y que lleguen ayudas'],['mark','Seguir marca','Pegarte al que va a recibir'],['block','Bloquear','Poner el cuerpo delante del balón'],['cover','Tapar la espalda','Ceder metros y cerrar el hueco'],...(s.role==='DEL'?[]:[['tackle','Entrada','Todo o nada: riesgo de tarjeta']])];
   for(const [a,n,d] of L)btn(n,d,()=>evalu(a));
  }else if(s.phase==='ball'){
   if(mode==='carry'){head('¿Hacia dónde conduces?','Toca el campo. Máximo 8 m.');if(target)btn('Conducir hasta ahí','',()=>evalu('carry',target),{main:true});btn('Volver','',()=>{mode='';target=null;refresh()})}
   else if(mode==='dribble'){head('¿Por dónde te vas?',tl?.t||'');for(const d of ['fuera','dentro','freno'])btn(T.DRIB[d],{fuera:'Hacia la banda',dentro:'Hacia el centro',freno:'Que pase de largo'}[d],()=>evalu('dribble',d));btn('Volver','',()=>{mode='';refresh()})}
   else if(selected){const p=s.us.find(p=>p.id===selected),near=dist(p,s.me);head('¿Cómo se la das al #'+p.n+'?',p.run?'Está arrancando: el pase al espacio lo encuentra en carrera.':'');
    const L=['pass','through','loft'];if(near<18)L.push('first');if(!s.build&&s.chain<1&&near<22&&(!s.viva||s.linkSteps<3))L.push('wall');if(!s.build&&Math.abs(s.me.y-34)>13&&p.x>80)L.push('cross');const D={pass:'Al pie',through:'Por delante de él',loft:'Por encima de las líneas',first:'Sin controlar',wall:'Y te vas a buscarla',cross:'Al área'};
    L.map(a=>[a,T.passInfo(s,a,p)]).forEach(([a,i])=>btn(T.PASS_NAMES[a],D[a]+' · '+word(i.prob),()=>evalu(a,p.id),{t:tone(i.prob)}));btn('Otro compañero','',()=>{selected=null;refresh()})}
   else{head(s.build?'¿Cómo sales?':'Tienes el balón','');const l=T.options(s),bestPass=c=>Math.max(...['pass','loft',...(c.run?['through']:[])].map(a=>T.passInfo(s,a,c.p).prob));
    if(!s.build){const sh=['placed','power',...(s.foes.find(f=>f.role==='POR').x<100?['chip']:[])].map(a=>[a,T.shotInfo(s,a).quality]);if(sh.some(e=>e[1]>.05)||dist(s.me,{x:105,y:34})<36){group('Rematar · '+Math.round(dist(s.me,{x:105,y:34}))+' m');for(const [a,v] of sh)btn({placed:'Colocado',power:'Potente',chip:'Vaselina'}[a],v>.34?'Ocasión clara':v>.2?'Buena opción':v>.1?'Difícil':'Muy difícil',()=>evalu(a),{t:v>.3?'ok':v>.15?'mid':'bad'})}}
    group('Pasar');l.slice(0,more?10:4).forEach(c=>{const v=bestPass(c);btn('#'+c.p.n+' '+POS[c.p.role],(c.run?'arranca al hueco · ':c.p.x>s.me.x+6?'por delante · ':c.p.x<s.me.x-4?'apoyo atrás · ':'a tu altura · ')+word(v),()=>{selected=c.p.id;refresh()},{t:tone(v)})});if(l.length>4)btn(more?'Ver menos':'Más compañeros','',()=>{more=!more;refresh()},{wide:true});
    if(!s.build){group('Tú solo');if(s.turn<s.turnMax){if(s.duel)btn('Regatear','Elige el lado según la pista',()=>{mode='dribble';refresh()});btn('Conducir','Gana hasta 8 m',()=>{mode='carry';target=null;refresh()});btn('La pausa','Atrae rivales mientras los tuyos corren',()=>evalu('pause'))}btn('Proteger','Aguanta de espaldas y termina la jugada',()=>evalu('shield'))}}
  }
  if(box.scrollTop>q('.tk-body').offsetTop+5)box.scrollTop=q('.tk-body').offsetTop-8;
  draw();
 }
 // ---- Toques en el campo ----
 const pos=e=>{const r=cv.getBoundingClientRect();return r.width?world(e.clientX-r.left,e.clientY-r.top):null};
 const point=(e,full)=>{const p=pos(e);if(!p)return;if(s.phase==='move'||mode==='carry'){const g=s.phase==='move'&&full?choices.slice(0,4).find(c=>dist(c.info.end,p)<3.5):null;target=g?g.target:p;if(full)refresh();else if(!frame)frame=requestAnimationFrame(safe(()=>{frame=0;draw()}))}
  else if(s.phase==='ball'&&full){const a=T.options(s).map(c=>c.p).sort((a,b)=>dist(a,p)-dist(b,p))[0];if(a&&dist(a,p)<8){selected=a.id;mode='';refresh()}}};
 const release=()=>{drag=false;if(frame&&!anim){cancelAnimationFrame(frame);frame=0}};
 cv.onpointerdown=safe(e=>{if(anim){anim.skip();return}drag=true;try{cv.setPointerCapture?.(e.pointerId)}catch(_){}if(direct()){quickStart(e);return}if(target||mode==='carry')point(e,false)});
 cv.onpointermove=safe(e=>{if(drag&&direct()){quickMove(e);return}if(drag&&!anim&&(s.phase==='move'||mode==='carry'))point(e,false)});
 cv.onpointerup=safe(e=>{if(!drag)return;release();if(!anim){if(direct())quickEnd(e);else point(e,true)}});
 cv.onpointercancel=safe(()=>{if(!drag)return;release();down=null;guide=null;if(direct())target=null;if(!anim)refresh()});
 q('.tk-view').onclick=safe(()=>{if(anim)return;fullPitch=!fullPitch;q('.tk-view').setAttribute('aria-pressed',String(fullPitch));q('.tk-view').textContent=fullPitch?'Acercar':'Campo entero';size();cam=want();draw()});
 q('.tk-space').onclick=safe(()=>{spaces=!spaces;q('.tk-space').setAttribute('aria-pressed',spaces);if(!anim)draw()});
 if('ResizeObserver' in window){ro=new ResizeObserver(safe(()=>{if(!anim&&size()){cam=want();draw()}}));ro.observe(cv)}
 try{box.classList.toggle('tk-fast',direct());size();cam=want();planHTML();refresh()}catch(e){settle(null,e)}
});
T.cancel=box=>box?._cancel?.();
})(typeof window==='undefined'?globalThis.TACTICA:window.TACTICA);
