// Suma los jugadores de qa/nuevos*.txt a jugadores.js y datos-extra.js.
// Uso: node qa/merge.js        (solo revisa)   ·   node qa/merge.js --write   (escribe)
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..');
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ı/g,'i').replace(/ø/g,'o').replace(/ł/g,'l').replace(/æ/g,'ae').replace(/ß/g,'ss').replace(/đ/g,'d').trim();
const J = fs.readFileSync(path.join(DIR, 'jugadores.js'), 'utf8'), X = fs.readFileSync(path.join(DIR, 'datos-extra.js'), 'utf8');
const RAW = J.match(/const RAW=`([\s\S]*?)`/)[1];
const ctx = new Function(X + ';return {LIGA,TITULOS,ZURDOS,NACIO,COLORES}')();
const have = new Map(RAW.trim().split('\n').map(l => [norm(l.split(';')[0]), l]));
const ligasNuevas = {};
const lf = path.join(__dirname, 'ligas-nuevas.txt');
if (fs.existsSync(lf)) for (const l of fs.readFileSync(lf, 'utf8').split('\n')) { const [c, k] = l.split(';').map(s => s && s.trim()); if (c && k) ligasNuevas[c] = k; }
const MARK = {M: 'mundial', B: 'balon', C: 'champions', A: 'copaamerica', E: 'eurocopa', L: 'libertadores'};
const files = fs.readdirSync(__dirname).filter(f => /^nuevos\d+\.txt$/.test(f)).sort((a, b) => parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/)));
const bad = [], add = [], errs = [], unknown = {}, seen = new Set(), dupe = [];
for (const f of files) for (const [i, line] of fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').entries()) {
  if (!line.trim() || line[0] === '#') continue;
  const p = line.split(';'); const where = `${f}:${i + 1}`;
  if (p.length < 6) { errs.push(where + ' campos: ' + line); continue; }
  const [n, c, pos, leg, cl, y, m = ''] = p.map(s => s.trim());
  if (!['POR', 'DEF', 'MED', 'DEL'].includes(pos) || !['0', '1'].includes(leg) || !/^\d{4}$/.test(y) || +y < 1925 || +y > 2009 || !cl) { errs.push(where + ' datos: ' + line); continue; }
  if (/[^ZMBCAEL]/.test(m)) { errs.push(where + ' marcas: ' + line); continue; }
  const k = norm(n);
  if (have.has(k) || seen.has(k)) { dupe.push(n); continue; }
  // Evita «Nombre Club» repetidos con otro sufijo
  const clubW = new Set(Object.keys({...ctx.LIGA, ...ligasNuevas}).flatMap(c => norm(c).split(/\s+/)));
  const ALLOW = new Set(['willian jose','pepe reina','diego lopez rodriguez','eder citadin','luis alberto','pedro neto']);
  const pre = ALLOW.has(k) ? null : [...have.keys(), ...seen].find(h => k.startsWith(h + ' ') && (k.split(' ').length - h.split(' ').length) <= 2 && (h.includes(' ') || k.slice(h.length + 1).split(' ').some(w => clubW.has(w))));
  if (pre) { errs.push(where + ' parece repetido de «' + pre + '»: ' + n); bad.push([f, line]); continue; }
  seen.add(k);
  const clubs = cl.split('|').map(s => s.trim()).filter(Boolean);
  for (const x of clubs) if (!ctx.LIGA[x] && !ligasNuevas[x]) (unknown[x] = unknown[x] || []).push(n);
  add.push({n, c, pos, leg, clubs, y: +y, m});
}
if (process.argv.includes('--clean')) { for (const [f, l] of bad) { const fp = path.join(__dirname, f); fs.writeFileSync(fp, fs.readFileSync(fp, 'utf8').split('\n').filter(x => x !== l).join('\n')); } console.log('limpiadas', bad.length); }
console.log('archivos', files.join(', '));
console.log('nuevos', add.length, '· ya estaban', dupe.length, '· errores', errs.length);
errs.forEach(e => console.log('  ✗', e));
const uk = Object.entries(unknown);
if (uk.length) { console.log('clubes sin liga (' + uk.length + '):'); uk.forEach(([c, l]) => console.log('  ' + c + ' ← ' + l.slice(0, 3).join(', '))); }
if (process.argv.includes('--write')) {
  if (errs.length || uk.length) { console.log('No se escribe: hay errores o clubes sin liga.'); process.exit(1); }
  const lines = add.map(a => [a.n, a.c, a.pos, a.leg, a.clubs.join('|')].join(';'));
  let J2 = J.replace(/const RAW=`([\s\S]*?)`/, (_, r) => 'const RAW=`' + r.replace(/\s*$/, '') + '\n' + lines.join('\n') + '`');
  const lowF = path.join(__dirname, 'low-nuevos.txt');
  if (fs.existsSync(lowF)) { const names = new Set(add.map(a => a.n)); const low = fs.readFileSync(lowF, 'utf8').split(',').map(s => s.trim()).filter(n => names.has(n));
    J2 = J2.replace(/const LOW=new Set\(\[([\s\S]*?)\]\);/, (m, l) => 'const LOW=new Set([' + l.replace(/\s*$/, '') + ', ' + low.map(n => JSON.stringify(n)).join(', ') + ']);'); console.log('poco conocidos: ' + low.length); }
  fs.writeFileSync(path.join(DIR, 'jugadores.js'), J2);
  const T = JSON.parse(JSON.stringify(ctx.TITULOS)), Z = [...ctx.ZURDOS], N = {...ctx.NACIO}, L = {...ctx.LIGA, ...ligasNuevas};
  for (const a of add) { N[a.n] = a.y; if (a.m.includes('Z')) Z.push(a.n); for (const ch of a.m) if (MARK[ch]) { T[MARK[ch]].push(a.n); T[MARK[ch]].sort(); } }
  let X2 = X;
  const rep = (name, val) => { const re = new RegExp('const ' + name + '=([\\s\\S]*?);\\n'); if (!re.test(X2)) throw Error('no encuentro ' + name); X2 = X2.replace(re, () => 'const ' + name + '=' + JSON.stringify(val) + ';\n'); };
  rep('LIGA', L); rep('TITULOS', T); rep('ZURDOS', [...new Set(Z)].sort()); rep('NACIO', N);
  fs.writeFileSync(path.join(DIR, 'datos-extra.js'), X2);
  console.log('Escrito: ' + add.length + ' jugadores nuevos.');
}
