// API-Football adapter. Only fixed league IDs; no arbitrary upstream URLs.
const leagues={esp:140,eng:39,ita:135,ger:78,fra:61,por:94,ned:88,arg:128,bra:71,uru:268,col:239,ecu:242,par:250,chi:265,per:281,ven:299,mex:262,usa:253,crc:162,hon:234,mar:200,nga:332,jpn:98,ksa:307};
const calendarYear=new Set(['bra','arg','uru','col','ecu','par','chi','per','ven','usa','jpn']);
async function get(path,id,year){
 const u=new URL('https://v3.football.api-sports.io/'+path);
 u.searchParams.set('league',id);u.searchParams.set('season',year);
 const r=await fetch(u,{headers:{'x-apisports-key':process.env.API_FOOTBALL_KEY},signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw new Error('upstream');
 const j=await r.json();if(j.errors&&Object.keys(j.errors).length){const k=Object.keys(j.errors);if(k.some(x=>/plan|season|subscription/i.test(x))||/free plan|available seasons|season is not/i.test(JSON.stringify(j.errors)))return null;throw new Error('upstream limit or configuration')}
 return Array.isArray(j.response)?j.response:[];
}
module.exports=async function(req,res){
 res.setHeader('Content-Type','application/json; charset=utf-8');
 if(req.method!=='GET')return res.status(405).json({error:'Método no admitido'});
 const l=req.query.league,kind=req.query.kind;if(typeof l!=='string'||!Object.hasOwn(leagues,l)||(kind!==undefined&&kind!=='teams')||Object.keys(req.query).some(k=>!['league','kind'].includes(k)))return res.status(400).json({error:'Liga no admitida'});
 if(!process.env.API_FOOTBALL_KEY)return res.status(503).json({error:'La clave de fútbol no está configurada'});
 const now=new Date(),year=now.getUTCFullYear()-(now.getUTCMonth()<6&&!calendarYear.has(l)?1:0),id=leagues[l];
 try{
  if(kind==='teams'){
   for(const y of [2024,2023]){
    const raw=await get('teams',id,y);
    const teams=raw?.filter(t=>Number.isInteger(t.team?.id)&&t.team?.name).map(t=>({id:t.team.id,name:t.team.name}));
    if(teams?.length){res.setHeader('Cache-Control','public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400');return res.status(200).json({source:'API-Football',teams})}
   }
   res.setHeader('Cache-Control','public, max-age=300, s-maxage=3600');return res.status(404).json({error:'Escudos no disponibles'});
  }
  for(const y of [year,year-1,year-2]){
   const standings=await get('standings',id,y);
   const groups=standings?.[0]?.league?.standings;
   if(!groups?.length)continue;
   const raw=await get('fixtures',id,y);if(!raw?.length)continue;
   const table=groups.flatMap(g=>g.map(r=>({id:r.team.id,name:r.team.name,rank:r.rank,points:r.points,played:r.all?.played,gd:r.goalsDiff,group:r.group})));
   const teams=new Map(table.map(t=>[t.id,{id:t.id,name:t.name}]));
   const fixtures=raw.filter(f=>f.fixture?.id&&f.teams?.home?.id&&f.teams?.away?.id).map(f=>{
    for(const t of [f.teams.home,f.teams.away])teams.set(t.id,{id:t.id,name:t.name});
    return {id:f.fixture.id,date:f.fixture.date,round:f.league.round,home:f.teams.home.id,away:f.teams.away.id,status:f.fixture.status.short};
   }).sort((a,b)=>a.date.localeCompare(b.date));
   res.setHeader('Cache-Control','public, max-age=600, s-maxage=43200, stale-while-revalidate=86400');
   return res.status(200).json({source:'API-Football',season:y,current:y===year,updated:now.toISOString(),table,teams:[...teams.values()],fixtures});
  }
  res.setHeader('Cache-Control','public, max-age=300, s-maxage=3600');
  return res.status(404).json({error:'No hay una temporada con datos disponibles en tu plan gratuito'});
 }catch(e){console.error('Football provider unavailable');res.setHeader('Cache-Control','public, max-age=60, s-maxage=300');return res.status(503).json({error:'Proveedor temporalmente no disponible. Puede haberse alcanzado el límite gratuito.'})}
};

