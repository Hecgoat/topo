// Comprueba que los juegos de adivinar solo usan jugadores conocidos.
const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/../index.html','utf8'),jug=fs.readFileSync(__dirname+'/../jugadores.js','utf8');
const raw=jug.slice(jug.indexOf('const RAW=`')+11);const names=new Set(raw.slice(0,raw.indexOf('`')).trim().split('\n').map(l=>l.split(';')[0]));
const low=JSON.parse(jug.match(/const LOW=new Set\((\[[^\]]*\])\)/)[1]);
low.forEach(n=>assert(names.has(n),'No existe en la base: '+n));
assert(/const pool=f=>P\.filter\(p=>FAMOSO\(p\)/.test(html),'pool() debe filtrar por FAMOSO');
const fam=JSON.parse(jug.match(/const FAMOSOS=new Set\((\[[^\]]*\])\)/)[1]);fam.forEach(n=>assert(names.has(n)&&!low.includes(n),'Famoso mal puesto: '+n));
assert(html.includes("P.filter(p=>KNOWN(p)&&p.cl.length>=4),'reto-v2'"),'El reto diario debe usar conocidos');
const mk=fs.readFileSync(__dirname+'/../precio-mercado.js','utf8');
const mlow=JSON.parse(mk.match(/const MARKET_LOW=new Set\((\[[^\]]*\])\)/)[1]);
const mnames=new Set(mk.slice(mk.indexOf('`')+1,mk.lastIndexOf('`')).trim().split('\n').map(l=>l.split('|')[0]));
mlow.forEach(n=>assert(mnames.has(n),'No existe en el mercado: '+n));
console.log(`${names.size-low.length} de ${names.size} jugadores en los juegos; ${mnames.size-mlow.length} conocidos primero en Precio XI`);

// Cada puesto de Precio XI tiene conocidos de sobra para 8 equipos, y siempre alguno barato.
const mk2=mk.slice(mk.indexOf('`')+1,mk.lastIndexOf('`')).trim().split('\n').map(l=>l.split('|')),ml=new Set(mlow);
for(const [r,min] of Object.entries({POR:10,LD:10,LI:10,DFC:20,MCD:10,MC:20,ED:10,EI:10,DC:10})){const k=mk2.filter(p=>p[5]===r&&!ml.has(p[0]));assert(k.length>=min,'Pocos conocidos de '+r+': '+k.length);assert(k.some(p=>+p[3]<=15),'Falta uno barato de '+r)}
// Buscador de nombres
const vm=require('vm'),c={};vm.runInNewContext(jug+"\nthis.b=(v)=>buscaNombre(v,L);const L=RAW.trim().split('\\n').map(l=>({n:l.split(';')[0]}));this.F=[...FAMOSOS];",c);
for(const n of c.F){assert.equal(c.b(n)[0].n,n);assert.equal(c.b(n.toUpperCase()+' ')[0].n,n)}
for(const [v,n] of [['pedri','Pedri'],['Pedri González','Pedri'],['pedry','Pedri'],['mbape','Kylian Mbappé'],['vini','Vinícius Júnior'],['cr7','Cristiano Ronaldo'],['lamine','Lamine Yamal'],['halland','Erling Haaland'],['odegaard','Martin Ødegaard'],['gyokeres','Viktor Gyökeres'],['de bruyne','Kevin De Bruyne'],['allison','Alisson Becker'],['bellingam','Jude Bellingham'],['lewandoski','Robert Lewandowski']])assert.equal(c.b(v)[0]?.n,n,v+' → '+c.b(v).map(p=>p.n));
assert(c.b('ronaldo').length>1);assert.equal(c.b('zzzz').length,0);
console.log('Famosos en Topo y Adivina:',fam.length,'· buscador de nombres correcto');
