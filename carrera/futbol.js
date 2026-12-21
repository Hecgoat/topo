// Archivo histórico local. Estos clubes completan el calendario sin alterar las canteras.
(window.careerFeatures??=[]).push(function futbol(game,ui){
  const {P,club,CL,LG,hashStr,esc}=game;
  const {life,on}=ui;
  const extra={
    esp:['Osasuna','Girona','Mallorca','Espanyol'],eng:['Everton','Fulham','Crystal Palace'],
    ita:['Torino','Bologna','Genoa'],ger:['Werder Bremen','Friburgo'],fra:['Rennes','Nantes'],
    por:['Vitória de Guimarães','Boavista'],ned:['Twente','Utrecht'],
    arg:["Newell’s Old Boys",'Huracán','Gimnasia de La Plata','Lanús','Banfield'],
    bra:['Vasco da Gama','Santos','Cruzeiro','Atlético Mineiro'],
    uru:['Liverpool de Montevideo','Wanderers'],col:['Deportivo Cali','Santa Fe','Once Caldas'],
    ecu:['Emelec','Aucas','Deportivo Cuenca'],par:['Guaraní','Nacional de Asunción','Sportivo Luqueño'],
    chi:['Palestino','Unión Española','Audax Italiano'],per:['Melgar','Cienciano','Sport Boys'],
    ven:['Zamora','Carabobo','Deportivo La Guaira','Academia Puerto Cabello'],
    mex:['Pachuca','Atlas','Santos Laguna'],usa:['New York City FC','Portland Timbers'],
    crc:['Herediano','Cartaginés','San Carlos','Pérez Zeledón'],
    hon:['Marathón','Real España','Olancho','Victoria'],
    mar:['FAR Rabat','FUS Rabat','Berkane','Maghreb de Fez'],
    nga:['Kano Pillars','Enugu Rangers','Shooting Stars','Remo Stars'],
    jpn:['Gamba Osaka','Vissel Kobe','Yokohama F. Marinos'],ksa:['Al-Shabab','Al-Ettifaq']
  };
  const derbies=[
    ['Boca Juniors','River Plate','Superclásico'],['Racing','Independiente','Clásico de Avellaneda'],
    ['Rosario Central','Newell’s Old Boys','Clásico rosarino'],['San Lorenzo','Huracán','Clásico de barrio'],
    ['Estudiantes','Gimnasia de La Plata','Clásico platense'],['Barcelona','Real Madrid','El Clásico'],
    ['Real Madrid','Atlético de Madrid','Derbi madrileño'],['Real Betis','Sevilla','El Gran Derbi'],
    ['Barcelona','Espanyol','Derbi de Barcelona'],['Real Sociedad','Athletic Club','Derbi vasco'],
    ['Manchester City','Manchester United','Derbi de Manchester'],['Liverpool','Everton','Derbi de Merseyside'],
    ['Arsenal','Tottenham','Derbi del norte de Londres'],['Inter','Milan','Derby della Madonnina'],
    ['Juventus','Torino','Derby della Mole'],['Roma','Lazio','Derby della Capitale'],
    ['Bayern Múnich','Borussia Dortmund','Der Klassiker'],['PSG','Marsella','Le Classique'],
    ['Benfica','Porto','O Clássico'],['Ajax','Feyenoord','De Klassieker'],['Flamengo','Fluminense','Fla-Flu'],
    ['Palmeiras','Corinthians','Derby Paulista'],['Internacional','Grêmio','Grenal'],
    ['Nacional','Peñarol','Clásico uruguayo'],['Atlético Nacional','Independiente Medellín','Clásico paisa'],
    ['Millonarios','Santa Fe','Clásico capitalino'],['Barcelona SC','Emelec','Clásico del Astillero'],
    ['Olimpia','Cerro Porteño','Superclásico paraguayo'],['Colo-Colo','Universidad de Chile','Superclásico chileno'],
    ['Alianza Lima','Universitario','Clásico peruano'],['Caracas FC','Deportivo Táchira','Clásico venezolano'],
    ['América','Chivas','Clásico Nacional'],['Monterrey','Tigres','Clásico Regio'],
    ['LAFC','LA Galaxy','El Tráfico'],['Saprissa','Alajuelense','Clásico nacional'],
    ['Olimpia (HON)','Motagua','Clásico capitalino'],['Wydad','Raja','Derbi de Casablanca'],['Al-Hilal','Al-Nassr','Derbi de Riad']
  ];
  const stadium={
    'Boca Juniors':'La Bombonera','River Plate':'El Monumental',Racing:'El Cilindro',Independiente:'Libertadores de América',
    'Real Madrid':'Santiago Bernabéu',Barcelona:'Camp Nou','Athletic Club':'San Mamés',Valencia:'Mestalla',
    'Manchester United':'Old Trafford',Liverpool:'Anfield',Chelsea:'Stamford Bridge',Arsenal:'Emirates Stadium',
    Inter:'San Siro',Milan:'San Siro',Napoli:'Diego Armando Maradona',Roma:'Olímpico de Roma',Lazio:'Olímpico de Roma',
    Flamengo:'Maracaná',Fluminense:'Maracaná','Bayern Múnich':'Allianz Arena',PSG:'Parque de los Príncipes',
    'Peñarol':'Campeón del Siglo',Porto:'Estádio do Dragão',Benfica:'Estádio da Luz',Ajax:'Johan Cruijff ArenA'
  };
  // Baraja persistente. Al agotarla tampoco se repite el último adversario.
  on('fixture',st=>{
    if(st.teams)return;
    const s=game.s,p=P(),c=club();
    if(st.onDone?.startsWith('nat')){
      st.teams=[p.nat,st.onDone==='natSemi'?s.tour.semiRival:s.tour.rival];
      return;
    }
    const final=st.ctx==='final',calendar=life().calendar??={};
    const key=(final?'continental/':'local/')+c.n;
    const deck=calendar[key]??={round:0,left:[],away:false};
    if(!deck.left.length){
      const pool=final?CL.filter(x=>x.l!==c.l&&LG[x.l][2]===LG[c.l][2]).map(x=>x.n):
        CL.filter(x=>x.l===c.l&&x.n!==c.n).map(x=>x.n).concat(extra[c.l]||[]);
      const random=n=>hashStr([s.code,key,deck.round,n].join('/'));
      deck.left=pool.sort((a,b)=>random(a)-random(b));
      if(deck.left[0]===deck.last&&deck.left.length>1)deck.left.push(deck.left.shift());
      deck.round++;
    }
    const opp=deck.last=deck.left.shift();
    st.teams=[c.n,opp];
    if(final)return;
    const derby=derbies.find(([a,b])=>(a===p.club&&b===opp)||(b===p.club&&a===opp));
    if(st.ctx!=='debut'){
      st.ctx=derby?'clasico':'liga';
      st.title=derby?.[2]||LG[c.l][0];
    }
    const venue=stadium[deck.away?opp:c.n];
    st.venue=(deck.away?'Visitante':'Local')+(venue?' · '+venue:'');
    deck.away=!deck.away;
  });
  const history=[
    ['Uruguay 1930','Uruguay venció 4–2 a Argentina en la primera final mundialista, en el Estadio Centenario.'],
    ['Brasil 1950','Uruguay remontó ante Brasil en el Maracaná y ganó 2–1 el partido decisivo.'],
    ['Suecia 1958','Pelé marcó dos goles en la final contra Suecia con 17 años. Brasil ganó 5–2.'],
    ['México 1970','Brasil se convirtió en tricampeón al derrotar 4–1 a Italia en el Estadio Azteca.'],
    ['México 1986','Argentina venció 3–2 a Alemania Federal. Burruchaga marcó el gol decisivo.'],
    ['Estados Unidos 1994','Brasil e Italia disputaron la primera final de un Mundial masculino resuelta en penales.'],
    ['Francia 1998','Zidane marcó de cabeza dos goles de córner en la final contra Brasil.'],
    ['Corea y Japón 2002','Ronaldo hizo los dos goles del 2–0 ante Alemania. Brasil ganó su quinto Mundial.'],
    ['Sudáfrica 2010','En el minuto 116 de la final, Iniesta marcó el gol del primer Mundial de España.'],
    ['Brasil 2014','Götze controló de pecho y remató de zurda en la prórroga para darle el título a Alemania.'],
    ['Rusia 2018','Francia venció 4–2 a Croacia en la primera final mundialista de la selección croata.'],
    ['Catar 2022','Argentina ganó 4–2 en penales tras empatar 3–3 con Francia. Mbappé anotó tres goles.'],
    ['Estambul 2005','Liverpool empató en seis minutos una final de Champions que perdía 3–0 contra el Milan. Después ganó en penales.'],
    ['Lisboa 2014','Sergio Ramos empató de cabeza en el descuento. El Real Madrid ganó 4–1 en la prórroga al Atlético.'],
    ['Madrid 2018','River Plate ganó 3–1 a Boca Juniors en la vuelta de la final de la Libertadores, disputada en el Bernabéu.'],
    ['Lima 2019','Flamengo dio la vuelta a la final de la Libertadores con dos goles de Gabigol en los últimos minutos.']
  ];
  on('archive',()=>{
    const [year,text]=history[(hashStr(game.s.code)+P().year)%history.length];
    return `<article class="entry"><small>Archivo real</small><b>${esc(year)}</b><p>${esc(text)}</p></article>`;
  });
});
