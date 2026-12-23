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
 let target=null,selected=null,mode='',timing=s.call==='space'?'temprano':'normal',more=false,asked=false,spaces=false,fullPitch=false,finished=false,drag=false,frame=0,anim=null,guard=0,cam=null,choices=[];
 const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;clearTimeout(guard)};
 const settle=(r,error)=>{if(finished)return;finished=true;stop();anim=null;ro?.disconnect();box._cancel=null;box.classList.add('is-done');error?reject(error):resolve(r)};
 const safe=fn=>(...a)=>{if(finished)return;try{return fn(...a)}catch(e){settle(null,e)}};let ro=null;
 box._cancel=()=>settle(null);
 box.innerHTML=`<header class="tk-head"><p class="tk-step"></p><h2></h2><p class="tk-text"></p><p class="tk-story" hidden></p></header>
 <div class="tk-body"><div class="tk-field"><div class="tk-tools"><span class="tk-role"></span><button type="button" class="tk-view" aria-pressed="false">Campo entero</button><button type="button" class="tk-space" aria-pressed="false">Espacios</button></div><canvas aria-label="Campo táctico con los 22 jugadores. Toca o arrastra para marcar tu carrera."></canvas></div>
 <div class="tk-actions"><div class="tk-coach"><div><strong></strong><span></span></div><button type="button" class="tk-ask">Consejo</button><div class="tk-reason" hidden><p></p><button type="button" class="tk-apply"></button></div></div><p class="tk-mission"></p><p class="tk-tell" hidden></p><h3></h3><p class="tk-desc"></p><div class="tk-buttons"></div><p class="tk-note" role="status"></p>
 <details class="tk-plan"><summary>Plan y rival</summary><div></div></details><button type="button" class="tk-recover">¿No responde? Resolver con botones</button></div></div>`;
 const q=a=>box.querySelector(a),cv=q('canvas'),x=cv.getContext('2d');if(!x)throw Error('Canvas no disponible');
 if(o.drill||o.review)q('.tk-recover').textContent='Volver a la semana';
 q('.tk-recover').onclick=()=>settle(null);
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
    else choices.slice(0,4).forEach((c,i)=>{if(c.info.len<2)return;seg(s.me,c.info.end,'#ffd23c70',1.5,[3,5]);pill(c.info.end,LET[i],'#ffd23c','#14181f')});
    if(!s.attack)tellArrow();
   }
   if(s.phase==='defend')tellArrow();
   if(s.phase==='ball'){
    if(mode==='carry'&&target)arrow(s.me,target,'#ffd23c',3);
    else{const l=T.options(s).slice(0,more?10:4);for(const c of l){const on=c.p.id===selected;seg(s.me,c.p,on?'#fff6c0':c.risk>.65?'#ff9c9380':c.risk>.32?'#ffe08a80':'#d7f7a6a0',on?3:1.6);}for(const p of s.us)if(p.run)arrow(p,p.run,'#ffffffd0',2,[4,4]);}
    if(s.duel){const f=s.foes.find(f=>f.id===s.duel.id);if(f)ring(f,17,null,'#ff9c93',2)}
   }
  }
  const all=[...s.foes,...s.us.filter(p=>!p.me),s.me],r=port?clamp(k*2.15,9,13):clamp(k*1.9,6.6,14);
  for(const a of place(all,A,r)){const p=a.p,c=p.team?kits.them:kits.us,fill=p.role==='POR'?(p.team?'#1fae7c':'#f2a730'):c.a;if(p.me)disc(a,r+5,null,'#ffd23c',3);x.fillStyle='#0005';x.beginPath();x.ellipse(a.x+1,a.y+3,r,r*.9,0,0,7);x.fill();disc(a,r,fill,p.id===selected?'#fff6c0':p.role==='POR'?'#14181f':c.b,p.id===selected?3.5:2);x.fillStyle=lum(fill)>150?'#10151b':'#fff';x.font=`800 ${Math.max(9,Math.round(r*1.02))}px system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(String(p.n),a.x,a.y+.5)}
  const b=A?A.ball:s.ball,c=!A&&s.holder?.me&&s.phase!=='set'?xy(s.me):xy(b),off=A&&A.fly?0:r*.8;x.fillStyle='#0006';x.beginPath();x.arc(c.x+off+1,c.y-off+2.5,5,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(c.x+off,c.y-off,5+(A?.lift||0)*3,0,7);x.fill();x.strokeStyle='#15181d';x.lineWidth=1.3;x.stroke();
  if(A?.banner){x.fillStyle='#07120ccc';x.fillRect(0,H/2-34,W,68);x.fillStyle=A.good?'#ffd23c':'#ffd0ca';x.font=`900 ${Math.min(34,W/11)}px Archivo,system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(A.banner,W/2,H/2,W-24)}
 }
 // La pista del rival, dibujada sobre el campo.
 function tellArrow(){const h=s.holder,t=s.told,c='#ffb3aa';if(!t||s.attack)return;const mate=s.foes.filter(p=>p!==h&&p.role!=='POR'&&p.x<h.x+8).sort((a,b)=>dist(a,s.me)-dist(b,s.me))[0];
  const e=t==='tiro'||t==='colocado'||t==='potente'||t==='vaselina'?{x:0,y:34}:t==='regate'?{x:mix(h.x,s.me.x,.55),y:mix(h.y,s.me.y,.55)}:t==='centro'?{x:7,y:34}:mate?{x:mate.x-(t==='espacio'?8:0),y:mate.y}:null;if(e)arrow(h,e,c,2,[3,6])}
 // ---- Animación ----
 const snap=()=>{const f={};for(const p of [...s.us,...s.foes])f[p.id]={x:p.x,y:p.y};return {f,ball:{...s.ball},moving:s.phase==='move'}};
 function act(event){
  if(anim)return;const b=snap(),camFrom=cam;s.flight2=null;const phase=s.phase;
  const r=phase==='move'?T.runMove(s,event.target,event.timing):T.evaluate(s,event.action,event.target);
  decisions.push({...event,phase});if(o.checkpoint)o.checkpoint(decisions.slice());
  heat=null;target=null;selected=null;mode='';more=false;timing=s.call==='space'?'temprano':'normal';asked=false;
  box.scrollTop=q('.tk-body').offsetTop-8;
  const res=s.result,fl=[s.flight,s.flight2].filter(Boolean),shot=fl.find(f=>f.shot),done=()=>{anim=null;stop();if(box.hidden){guard=setTimeout(safe(done),250);return}if(res)return settle(res);size();cam=want();refresh()};
  if(calm||!W){done();return}
  const P=b.moving?435:fl.length?525:335,F=f=>f.shot?430:clamp(dist(f.from,f.to)*17,260,620),t0=b.moving?P*(event.timing==='temprano'?Math.sqrt(.43/2):event.timing==='tarde'?1:1-Math.sqrt(.22/2)):0;let t=t0;const legs=fl.map(f=>{const l={f,a:t,b:t+F(f)};t=l.b+(f.shot?0:110);return l}),end=Math.max(P,legs.length?legs[legs.length-1].b:0),good=res&&(s.role==='POR'||!s.attack?!res.conceded:res.ok),ban=res&&(shot||res.steal)?(res.goal||res.assist||res.teamGoal?'¡GOL!':res.t.toUpperCase()):'',total=end+(ban?550:res?150:35);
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
 function refresh(){
  box.classList.remove('is-live');const sit=T.situation(s),tl=T.tell(s),rec=T.recommend(s);
  q('.tk-step').textContent=o.drill?'Entrenamiento · '+o.them:o.review?'Sala de vídeo · '+o.minute+'′ · '+o.them:o.minute+'′ · Jugada '+((o.index||0)+1)+' de '+(o.total||'?');
  q('.tk-role').textContent=s.roleName+' · '+Math.max(0,Math.round(s.fitness-s.fatigue))+'%';q('.tk-head h2').textContent=sit[0];q('.tk-text').textContent=sit[1];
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
   apply.onclick=safe(()=>{if(anim)return;asked=false;if(rec.type==='move'){timing=rec.timing||'normal';go(rec.target)}else if(rec.type==='pass'){selected=rec.id;more=true;mode='';refresh()}else evalu(rec.action,rec.target)});
  }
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
    const L=['pass','through','loft'];if(near<18)L.push('first');if(!s.build&&s.chain<1&&near<22)L.push('wall');if(!s.build&&Math.abs(s.me.y-34)>13&&p.x>80)L.push('cross');const D={pass:'Al pie',through:'Por delante de él',loft:'Por encima de las líneas',first:'Sin controlar',wall:'Y te vas a buscarla',cross:'Al área'};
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
 cv.onpointerdown=safe(e=>{if(anim){anim.skip();return}drag=true;try{cv.setPointerCapture?.(e.pointerId)}catch(_){}if(target||mode==='carry')point(e,false)});
 cv.onpointermove=safe(e=>{if(drag&&!anim&&(s.phase==='move'||mode==='carry'))point(e,false)});
 cv.onpointerup=safe(e=>{if(!drag)return;release();if(!anim){point(e,true)}});
 cv.onpointercancel=safe(()=>{if(!drag)return;release();if(!anim)refresh()});
 q('.tk-view').onclick=safe(()=>{if(anim)return;fullPitch=!fullPitch;q('.tk-view').setAttribute('aria-pressed',String(fullPitch));q('.tk-view').textContent=fullPitch?'Acercar':'Campo entero';size();cam=want();draw()});
 q('.tk-space').onclick=safe(()=>{spaces=!spaces;q('.tk-space').setAttribute('aria-pressed',spaces);if(!anim)draw()});
 if('ResizeObserver' in window){ro=new ResizeObserver(safe(()=>{if(!anim&&size()){cam=want();draw()}}));ro.observe(cv)}
 try{size();cam=want();planHTML();refresh()}catch(e){settle(null,e)}
});
T.cancel=box=>box?._cancel?.();
})(typeof window==='undefined'?globalThis.TACTICA:window.TACTICA);
