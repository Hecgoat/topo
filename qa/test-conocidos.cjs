// Comprueba que los juegos de adivinar solo usan jugadores conocidos.
const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/../index.html','utf8'),jug=fs.readFileSync(__dirname+'/../jugadores.js','utf8');
const raw=jug.slice(jug.indexOf('const RAW=`')+11);const names=new Set(raw.slice(0,raw.indexOf('`')).trim().split('\n').map(l=>l.split(';')[0]));
const low=JSON.parse(jug.match(/const LOW=new Set\((\[[^\]]*\])\)/)[1]);
low.forEach(n=>assert(names.has(n),'No existe en la base: '+n));
assert(/const pool=f=>P\.filter\(p=>KNOWN\(p\)/.test(html),'pool() debe filtrar por KNOWN');
assert(html.includes("P.filter(p=>KNOWN(p)&&p.cl.length>=4),'reto-v2'"),'El reto diario debe usar conocidos');
const mk=fs.readFileSync(__dirname+'/../precio-mercado.js','utf8');
const mlow=JSON.parse(mk.match(/const MARKET_LOW=new Set\((\[[^\]]*\])\)/)[1]);
const mnames=new Set(mk.slice(mk.indexOf('`')+1,mk.lastIndexOf('`')).trim().split('\n').map(l=>l.split('|')[0]));
mlow.forEach(n=>assert(mnames.has(n),'No existe en el mercado: '+n));
console.log(`${names.size-low.length} de ${names.size} jugadores en los juegos; ${mnames.size-mlow.length} conocidos primero en Precio XI`);
