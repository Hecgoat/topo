const S=require(__dirname+'/../../partido/momentos.js');let e=[],op=0,des=0,fijas=[];const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const VAL={gol:10,asis:10,ocasion:6,robo:9,evita:8,para:9,bien:6,neutro:4,falta:3,fuera:3,perdida:2,contra:0,roja:0,sigue:8};
const val=r=>r.sig?Math.max(...r.sig.op.map(o=>val(o.r[0]))):(r.val??VAL[r.f]);
const ids=new Set();
for(const s of S){if(ids.has(s.id))e.push('id '+s.id);ids.add(s.id);const mejores=[];
 for(let v=0;v<s.v.length;v++){const pos={yo:s.yo,gk:[102.5,34],gkn:[3,34]};s.mios.forEach((p,i)=>pos['m'+i]=p);s.ellos.forEach((p,i)=>pos['r'+i]=p);for(const k in s.v[v].m){if(!pos[k])e.push(s.id+' clave '+k);pos[k]=s.v[v].m[k]}
  const tag=s.id+'/'+v;const ks=Object.keys(pos);for(const a of ks){const [x,y]=pos[a];if(x<0||x>105||y<0||y>68)e.push(tag+' fuera '+a);for(const b of ks)if(a<b&&D(pos[a],pos[b])<1&&a!=='gkn'&&b!=='gkn')e.push(tag+' encima '+a+b)}
  const run=(r,p0,t)=>{des++;const p=JSON.parse(JSON.stringify(p0));if(VAL[r.f]===undefined)e.push(t+' tipo '+r.f);let gol=false,gc=false;const lin=()=>Math.max(52.5,Object.keys(p).filter(k=>/^r|^gk$/.test(k)).map(k=>p[k][0]).sort((a,b)=>b-a)[1]);let bx=(s.balon==='yo'?p.yo:p[s.balon])[0];
   for(const et of r.a.split('|')){const l0=lin();const antes=JSON.parse(JSON.stringify(p));for(const m of et.split('+')){const w=m.trim().split(/\s+/);if(p[w[0]]){const q=w[1]?.split(',').map(Number);if(!q||q.length!==2||q.some(isNaN))e.push(t+' mal '+m);else{if(q[0]<0||q[0]>105||q[1]<0||q[1]>68)e.push(t+' sale '+m);const d=D(q,p[w[0]]);if(d>45)e.push(t+' carrera '+d.toFixed(0)+'m '+m);p[w[0]]=q;if(t.includes('yo?'));}}
     else if(['pase','alto','corta'].includes(w[0])){let c=w[1];if(/,/.test(c)){}else if(!p[c])e.push(t+' destino '+m);else{if(!s.saque&&w[0]!=='corta'&&/^m|^yo$/.test(c)&&antes[c][0]>52.5&&antes[c][0]>l0+.1&&antes[c][0]>bx+.1&&r.f!=='fuera'&&s.pos!=='x')e.push(t+' fuera de juego '+m+' x='+antes[c][0]+' línea '+l0+' balón '+bx);if(r.f==='fuera'&&!(antes[c][0]>l0+.1&&antes[c][0]>bx))e.push(t+' dice fuera de juego y no lo está '+antes[c][0]+' '+l0);if(w[2])p[c]=w[2].split(',').map(Number);bx=p[c][0]}}
     else if(['tiro','tirolejos','vaselina','tirocontra'].includes(w[0])){if(!['gol','para','fuera','palo','bloqueo'].includes(w[1]))e.push(t+' tiro '+m);if(w[1]==='gol'){w[0]==='tirocontra'?gc=true:gol=true}}
     else if(w[0]!=='robas')e.push(t+' orden '+m)}
    if(p.yo&&bx===antes.yo[0])bx=p.yo[0]}
   if(gol!==['gol','asis'].includes(r.f))e.push(t+' gol no cuadra');if(gc!==(r.f==='contra'))e.push(t+' gol en contra no cuadra');
   if(r.sig){if(r.sig.gk)p.gk=r.sig.gk;const vs=r.sig.op.map(o=>val(o.r[0]));if(vs.filter(x=>x===Math.max(...vs)).length>1)e.push(t+' sig sin mejor');r.sig.op.forEach((o,i)=>{op++;run(o.r[0],p,t+'>'+i)})}else if(r.f==='sigue')e.push(t+' sigue sin paso')};
  const vs=s.op.map((o,i)=>{if(o.r.length!==s.v.length)e.push(tag+' faltan desenlaces '+o.n);run(o.r[v],pos,tag+'.'+i);return val(o.r[v])});const mx=Math.max(...vs);if(vs.filter(x=>x===mx).length>1)e.push(tag+' empate '+vs);if(mx<8)e.push(tag+' mejor flojo '+vs);mejores.push(vs.indexOf(mx))}
 op+=s.op.length;if(new Set(mejores).size<Math.min(s.v.length,s.op.length))fijas.push(s.id+' '+mejores)}
console.log(S.length,'situaciones',S.reduce((a,s)=>a+s.v.length,0),'lecturas',op,'opciones',des,'desenlaces');for(const p of ['DEL','MED','DEF','POR'])console.log(p,S.filter(s=>s.pos===p).length);console.log('siempre la misma respuesta:',fijas);console.log('PROBLEMAS',e.length);e.forEach(x=>console.log(' -',x));

process.exit(e.length?1:0);
