// Ensayos con los mismos controles del partido. Nunca se escribe la partida del navegador.
function careerTraining(){
  const drills={
    ataque:['Ataque','DEL',0,2],pase:['Pase','MED',0,0],cierre:['Cierre','DEF',0,0],
    parada:['Parada','POR',1,0],cabeza:['Cabezazo','DEF',1,0],salida:['Salida','POR',3,0],
    potencia:['Potencia','DEL',3,0],palo:['Al palo','MED',3,1],falta:['Falta','DEL',2,0]
  };
  const key=new URLSearchParams(location.search).get('entreno');
  if(!Object.hasOwn(drills,key))return null;
  const names=Object.keys(drills),[label,pos,sc,ch]=drills[key];
  const next=names[(names.indexOf(key)+1)%names.length];
  function start(s,profile){
    const club=profile?.club||'Boca Juniors';
    s.code='CAMPO'+Math.floor(Math.random()*1000000);
    s.p={name:profile?.name||'Topo',club,pos,clubs:[],age:21,dorsal:profile?.dorsal||(pos==='POR'?1:9),
      ovr:80,foot:'Diestro',form:80,moral:80,fame:10,year:2026};
    s.cur={km:0,kmOk:0,kmG:0,kmBig:0,bonus:0};
    s.q=[{t:'km',ctx:'entreno',title:label,sc,ch,kick:'Entrenamiento · '+label,min:82,mk:[1,1],
      teams:[club,club==='River Plate'?'Boca Juniors':'River Plate']}];
  }
  function frame(h){
    return `<div class="practice"><div class="practice-top"><a href="${location.pathname}">← Volver a Carrera</a><small>Práctica libre</small></div>
      <div class="play">${h}</div><nav aria-label="Practicar otra jugada">
      ${names.map(n=>`<a href="?entreno=${n}" ${key===n?'aria-current="page"':''}>${drills[n][0]}</a>`).join('')}</nav>
      <p class="fine">El entrenamiento no cambia tu partida.</p></div>`;
  }
  function result(st){
    return `<article class="card"><div class="kick">${label}</div><h2>${st.h}</h2><div class="play-recap">${st.m}</div>
      <a class="cta" href="?entreno=${next}">Siguiente · ${drills[next][0]}</a>
      <a class="again" href="?entreno=${key}">Repetir jugada</a></article>`;
  }
  return {start,frame,result};
}
