/* El Topo en 3D, en vivo.
   Uso: const t = await import('./mascota/topo3d.js'); const topo = t.mount(canvas, {onSay});
   topo.pose('gol') · topo.react() · topo.setActive(false) · topo.dispose()
   Poses: capitan, saludo, gol, topo, pensando, triste, baile, cabecitas, dormido. */
import * as THREE from './three.module.min.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const RED = '#ff3b30', KIT = '#1d7a46', KIT2 = '#145a33', WHITE = '#f6f6f2';

export const POSES = {
  capitan:  {n: 'Capitán',   say: ['Soy el capitán de Topo.', 'Aquí mando yo… y la pelota.'], arms: ['cross', 'cross'], mouth: 'smile', brow: [[0, .12], [0, .12]], lid: [.82, .05], look: [0, 0], head: [0, 0, 0], ant: 0},
  saludo:   {n: 'Saludo',    say: ['¡Hola! ¿Jugamos?', '¡Bienvenido a Topo!'], arms: ['wave', 'down'], mouth: 'grin', brow: [[.03, -.15], [.03, -.15]], lid: [1, 0], look: [0, .1], head: [.07, 0, 0], ant: 0},
  gol:      {n: 'Gol',       say: ['¡Goooool!', '¡Golazo de chilena!', '¡Al ángulo!'], arms: ['up', 'up'], mouth: 'open', brow: [[.05, -.28], [.05, -.28]], lid: [1, 0], look: [0, .3], head: [0, -.12, 0], ant: 0, jump: 1, confetti: 1},
  topo:     {n: 'El topo',   say: ['Shhh… el topo eres tú.', 'Yo no fui. Bueno, quizá.'], arms: ['card', 'hip'], mouth: 'smirk', brow: [[.045, -.32], [-.012, .38]], lid: [.5, -.25], look: [-.6, 0], head: [.13, .03, -.15], ant: -.15, glasses: 1, card: 1},
  pensando: {n: 'Pensando',  say: ['¿Quién será el topo?', 'Mmm… ¿zurdo o diestro?'], arms: ['chin', 'cross'], mouth: 'flat', brow: [[.045, -.22], [0, .06]], lid: [.72, 0], look: [.5, .8], head: [-.12, -.06, .12], ant: .1},
  triste:   {n: 'Triste',    say: ['Perdimos la final…', 'Penal fallado. Qué dolor.'], arms: ['down', 'down'], mouth: 'frown', brow: [[.02, -.48], [.02, -.48]], lid: [.55, .35], look: [0, -.7], head: [0, .3, 0], ant: .75},
  baile:    {n: 'Baile',     say: ['¡A bailar como en la celebración!', '¡Esto es samba!'], arms: ['up', 'hip'], mouth: 'grin', brow: [[.04, -.2], [.04, -.2]], lid: [1, 0], look: [0, .2], head: [0, 0, 0], ant: 0, dance: 1},
  cabecitas:{n: 'Cabecitas', say: ['Mira mis cabecitas…', '¡Sin que se caiga!'], arms: ['hip', 'hip'], mouth: 'smile', brow: [[.03, -.1], [.03, -.1]], lid: [1, 0], look: [0, .9], head: [0, -.25, 0], ant: 0, ball: 1},
  dormido:  {n: 'Dormido',   say: ['Zzz… cinco minutos más…', 'Zzz… soñando con la Champions…'], arms: ['cross', 'cross'], mouth: 'flat', brow: [[-.01, -.05], [-.01, -.05]], lid: [0, 0], look: [0, -.4], head: [.18, .2, 0], ant: .6, sleep: 1}
};
export const ORDER = ['saludo', 'gol', 'baile', 'cabecitas', 'pensando', 'topo', 'triste', 'dormido', 'capitan'];
const TAP = ['¡Ey, que me haces cosquillas!', '¡Pásamela!', '¡Uy! Casi me caigo.', '¿Otra vez tú? ¡Juguemos!', '¡Eso fue falta!', '¡Tarjeta amarilla para ti!', '¡Hoy me siento Messi!'];

export function mount(canvas, opt = {}) {
  const say = t => opt.onSay && opt.onSay(t);
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const r = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true, powerPreference: 'low-power'});
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.setClearColor(0, 0);
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.localClippingEnabled = true;
  const sc = new THREE.Scene();

  // Entorno propio (sin archivos extra): una caja con paneles de luz para los brillos
  {
    const env = new THREE.Scene();
    const room = new THREE.Mesh(new THREE.BoxGeometry(10, 6, 10), new THREE.MeshBasicMaterial({color: '#1b2a22', side: THREE.BackSide}));
    env.add(room);
    const panel = (w, h, p, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide})); m.position.copy(p); m.lookAt(0, 0, 0); env.add(m); };
    panel(4, 2, V(-3, 2.6, 3), '#ffffff', 6); panel(3, 3, V(4, 1, 2), '#dbe8ff', 2.5); panel(5, 1.5, V(0, 2.9, -3), '#9affc8', 2); panel(6, 1, V(0, -2.9, 0), '#2fbf63', .6);
    const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(env, .04).texture; pm.dispose();
  }
  const cam = new THREE.PerspectiveCamera(30, 1, .05, 50);

  // ---------- Texturas ----------
  const tex = (w, h, f, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  // Huellitas y granos de plastilina
  const bump = tex(256, 256, (x, w, h) => {
    x.fillStyle = '#808080'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { const g = 110 + Math.random() * 40; x.fillStyle = `rgba(${g},${g},${g},.35)`; x.beginPath(); x.arc(Math.random() * w, Math.random() * h, Math.random() * 2.2, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(150,150,150,.25)'; x.lineWidth = 1.2;
    for (let k = 0; k < 5; k++) { const cx = Math.random() * w, cy = Math.random() * h; for (let j = 3; j < 26; j += 3) { x.beginPath(); x.ellipse(cx, cy, j, j * .7, k, 0, 6.28); x.stroke(); } }
  }, false);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(3, 3);
  const clay = new THREE.MeshPhysicalMaterial({color: RED, roughness: .45, clearcoat: .3, clearcoatRoughness: .35, sheen: .35, sheenColor: new THREE.Color('#ffb0a2'), bumpMap: bump, bumpScale: .6});
  const clayDark = new THREE.MeshPhysicalMaterial({color: '#9e1f17', roughness: .5});
  const eyeM = new THREE.MeshPhysicalMaterial({color: '#fff3ee', roughness: .25, clearcoat: .6});
  // Camiseta: escudo adelante, «10» y TOPO atrás, pantalón más oscuro
  const kit = tex(1024, 512, x => {
    x.fillStyle = KIT; x.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 1024; i += 64) { x.fillStyle = 'rgba(255,255,255,.045)'; x.fillRect(i, 0, 32, 290); }
    x.fillStyle = WHITE; x.fillRect(0, 30, 1024, 12); x.fillRect(0, 280, 1024, 12);
    x.fillStyle = KIT2; x.fillRect(0, 292, 1024, 220);
    x.fillStyle = WHITE; x.fillRect(0, 300, 1024, 6);
    // escudo
    x.save(); x.translate(300, 140); x.fillStyle = WHITE; x.beginPath(); x.moveTo(-22, -26); x.lineTo(22, -26); x.lineTo(22, 4); x.quadraticCurveTo(22, 24, 0, 32); x.quadraticCurveTo(-22, 24, -22, 4); x.closePath(); x.fill();
    x.fillStyle = RED; x.rotate(-.18); x.beginPath(); x.roundRect(-8, -14, 16, 22, 3); x.fill(); x.restore();
    // número adelante chico y atrás grande
    x.fillStyle = WHITE; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '900 46px Arial,sans-serif'; x.fillText('10', 212, 140);
    x.font = '900 150px Arial,sans-serif'; x.fillText('10', 768, 175);
    x.font = '800 40px Arial,sans-serif'; x.fillText('TOPO', 768, 72);
  });
  const cloth = new THREE.MeshPhysicalMaterial({map: kit, roughness: .62, sheen: .6, sheenColor: new THREE.Color('#bfe8cf'), sheenRoughness: .5});
  const greenM = new THREE.MeshPhysicalMaterial({color: KIT, roughness: .55});
  const whiteM = new THREE.MeshPhysicalMaterial({color: WHITE, roughness: .5});
  const bootM = new THREE.MeshPhysicalMaterial({color: '#111611', roughness: .25, clearcoat: 1, clearcoatRoughness: .1});
  const studM = new THREE.MeshPhysicalMaterial({color: '#d9d9d2', roughness: .3, metalness: .4});
  const pupilM = new THREE.MeshPhysicalMaterial({color: '#0b0b0b', roughness: .04, clearcoat: 1, clearcoatRoughness: .02});
  const glintM = new THREE.MeshBasicMaterial({color: new THREE.Color(2.4, 2.4, 2.4)});
  const lensM = new THREE.MeshPhysicalMaterial({color: '#0a0b0c', roughness: .05, clearcoat: 1});
  const frameM = new THREE.MeshPhysicalMaterial({color: '#141414', roughness: .3, clearcoat: .8});
  const cardM = new THREE.MeshPhysicalMaterial({color: RED, roughness: .25, clearcoat: 1, emissive: new THREE.Color(RED), emissiveIntensity: .15});
  const cheekM = new THREE.MeshBasicMaterial({color: '#ff8a7a', transparent: true, opacity: .45, depthWrite: false});

  // ---------- Personaje ----------
  const root = new THREE.Group(); sc.add(root);            // gira con el dedo
  const char = new THREE.Group(); char.position.y = -.335; root.add(char);
  const body = new THREE.Group(); body.position.y = .335; char.add(body);
  const mesh = (g, m, par = body) => { const o = new THREE.Mesh(g, m); par.add(o); return o; };
  const sph = (rad, p, m = clay, par = body, s) => { const o = mesh(new THREE.SphereGeometry(rad, 48, 32), m, par); o.position.copy(p); if (s) o.scale.set(...s); return o; };
  function limb(pts, rad, m = clay, par = body, closed = false) {
    const L = {m: mesh(new THREE.BufferGeometry(), m, par), c0: closed ? null : sph(rad, pts[0], m, par), c1: closed ? null : sph(rad * 1.12, pts[pts.length - 1], m, par)};
    L.set = p => { L.p = p; L.m.geometry.dispose(); L.m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, closed), closed ? 48 : 32, rad, 14, closed); if (!closed) { L.c0.position.copy(p[0]); L.c1.position.copy(p[p.length - 1]); } };
    L.set(pts); return L;
  }
  const lerpP = (a, b, t) => a.map((p, i) => p.clone().lerp(b[i], t));
  const mir = p => p.map(v => V(-v.x, v.y, v.z));

  sph(1, V(0, .55, 0), cloth, body, [.42, .56, .36]);
  const headG = new THREE.Group(); headG.position.set(0, 1.05, 0); headG.scale.setScalar(1.1); body.add(headG);
  const HC = V(0, .27, .02), HA = .33, HB = .3135, HCZ = .3036;
  const surf = (x, y, off = 0) => { const yy = y - 1.32, z = HCZ * Math.sqrt(Math.max(0, 1 - (x / HA) ** 2 - (yy / HB) ** 2)); const n = V(x / HA ** 2, yy / HB ** 2, z / HCZ ** 2).normalize(); return [V(x, y - 1.05, .02 + z).add(n.clone().multiplyScalar(off)), n]; };
  sph(.33, HC, clay, headG, [1, .95, .92]);
  root.updateMatrixWorld(true);
  // Cachetes
  for (const s of [1, -1]) { const [p, n] = surf(.2 * s, 1.27, .004); const c = mesh(new THREE.CircleGeometry(.055, 24), cheekM, headG); c.position.copy(p); c.lookAt(headG.localToWorld(p.clone().add(n))); c.scale.y = .6; }

  // Ojos con párpados, pupilas y cejas
  const eyes = [];
  for (const s of [1, -1]) {
    const [p, n] = surf(.19 * s, 1.43, -.012);
    const disc = sph(1, p, eyeM, headG, [.11, .11, .05]); disc.lookAt(headG.localToWorld(p.clone().add(n)));
    const pg = new THREE.Group(); pg.position.copy(p.clone().add(n.clone().multiplyScalar(.045))); headG.add(pg);
    const pu = mesh(new THREE.SphereGeometry(.045, 24, 16), pupilM, pg); pu.scale.set(1, 1, .6);
    const gl = new THREE.Mesh(new THREE.SphereGeometry(.012, 10, 8), glintM); gl.position.set(.015, .018, .03); pg.add(gl);
    const lidM = clay.clone(); lidM.clippingPlanes = [new THREE.Plane()]; const lp = new THREE.Plane(V(0, 1, 0), -1);
    const lid = sph(1, p, lidM, headG, [.122, .122, .086]); lid.quaternion.copy(disc.quaternion);
    const bg = new THREE.Group(); bg.position.copy(p.clone().add(V(0, .135, 0)).add(n.clone().multiplyScalar(.035))); headG.add(bg);
    bg.lookAt(headG.localToWorld(bg.position.clone().add(n))); const bq = bg.quaternion.clone();
    limb([V(-.065, -.006, 0), V(-.02, .01, 0), V(.02, .01, 0), V(.065, -.006, 0)], .018, clayDark, bg);
    eyes.push({s, p, n, pg, base: pg.position.clone(), lid, lidM, lp, bg, bq});
  }

  // Boca
  const MOUTH = {
    smile: [[-.15, 1.215], [-.06, 1.165], [.06, 1.165], [.15, 1.215]],
    grin: [[-.175, 1.23], [-.07, 1.15], [.07, 1.15], [.175, 1.23]],
    smirk: [[-.13, 1.18], [-.04, 1.175], [.06, 1.182], [.155, 1.235]],
    flat: [[-.085, 1.172], [-.02, 1.168], [.04, 1.17], [.095, 1.18]],
    frown: [[-.14, 1.12], [-.055, 1.175], [.055, 1.175], [.14, 1.12]],
    open: Array.from({length: 12}, (_, i) => { const a = i / 12 * Math.PI * 2; return [Math.cos(a) * .1, 1.16 + Math.sin(a) * .065]; })
  };
  let mouth = null, mouthType = '';
  const [cp, cn] = surf(0, 1.16, -.012);
  const cavity = sph(1, cp, new THREE.MeshPhysicalMaterial({color: '#3a0a05', roughness: .6}), headG, [.088, .055, .03]); cavity.lookAt(headG.localToWorld(cp.clone().add(cn)));
  const tongue = sph(1, surf(0, 1.125, -.004)[0], new THREE.MeshPhysicalMaterial({color: '#ff6f6a', roughness: .5}), headG, [.05, .022, .02]);
  function setMouth(t) {
    if (t === mouthType) return; mouthType = t; const pts = MOUTH[t].map(([x, y]) => surf(x, y, .012)[0]);
    if (mouth) { headG.remove(mouth.m); mouth.m.geometry.dispose(); mouth.c0 && headG.remove(mouth.c0); mouth.c1 && headG.remove(mouth.c1); }
    mouth = limb(pts, t === 'open' ? .03 : .04, clay, headG, t === 'open'); cavity.visible = tongue.visible = t === 'open';
  }
  setMouth('smile');

  // Antena con resorte
  const ant = new THREE.Group(); ant.position.set(0, .55, -.01); headG.add(ant);
  const A = (x, y, z) => V(x, y - 1.6, z + .01);
  mesh(new THREE.ConeGeometry(.11, .3, 32), clay, ant).position.copy(A(0, 1.68, -.01));
  const antP = [A(0, 1.6, -.01), A(0, 1.9, -.03), A(.01, 2.15, -.04), A(-.04, 2.3, -.02), A(-.16, 2.34, .01), A(-.24, 2.27, .03)];
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(antP), 64, .055, 16, false), clay, ant); sph(.055, antP[0], clay, ant); sph(.066, antP[5], clay, ant);

  // Gafas de topo
  const glasses = new THREE.Group(); headG.add(glasses);
  {
    const lens = [];
    for (const E of eyes) { const lp = E.p.clone().add(E.n.clone().multiplyScalar(.085)); lp.x *= .93; const l = sph(1, lp, lensM, glasses, [.135, .115, .035]); l.lookAt(headG.localToWorld(lp.clone().add(V(E.n.x * .35, E.n.y * .3, 1)))); lens.push(l); }
    const a = lens[0].position, b = lens[1].position;
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(a.x - .12, a.y + .03, a.z + .005), V(0, a.y + .045, a.z + .03), V(b.x + .12, b.y + .03, b.z + .005)]), 20, .014, 8), frameM, glasses);
  }
  glasses.visible = false;

  // Cuello y brazos (con manitos de pulgar)
  const ring = mesh(new THREE.TorusGeometry(.31, .055, 20, 64), clay); ring.rotation.x = Math.PI / 2; ring.position.set(0, 1.03, 0); ring.scale.set(1, .85, 1);
  const ARM = {
    cross: [[V(.3, 1.02, .08), V(.3, .9, .28), V(.12, .78, .38), V(-.12, .7, .37)], [V(-.3, 1, .08), V(-.31, .86, .26), V(-.1, .66, .4), V(.13, .6, .37)]],
    up: [[V(.3, 1.02, .08), V(.44, 1.2, .12), V(.52, 1.44, .12), V(.56, 1.68, .06)], null],
    wave: [[V(.3, 1.02, .08), V(.46, 1.12, .14), V(.6, 1.32, .16), V(.62, 1.56, .14)], null],
    down: [[V(.3, 1, .08), V(.42, .86, .1), V(.47, .66, .1), V(.45, .48, .12)], null],
    chin: [[V(.3, 1.02, .08), V(.34, .88, .3), V(.2, .97, .43), V(.06, 1.12, .37)], null],
    card: [[V(.3, 1.02, .08), V(.46, 1.14, .2), V(.52, 1.34, .3), V(.48, 1.55, .34)], null],
    hip: [[V(.3, 1, .08), V(.46, .86, .08), V(.52, .7, .02), V(.4, .62, .12)], null]
  };
  const armPts = (k, side) => side === 0 ? ARM[k][0] : (ARM[k][1] || mir(ARM[k][0]));
  const arms = [limb(armPts('cross', 0), .055), limb(armPts('cross', 1), .055)];
  const thumbs = arms.map(() => sph(.032, V(0, 0, 0)));
  const card = mesh(new THREE.BoxGeometry(.15, .21, .01), cardM); card.visible = false;
  // Brazalete de capitán
  const band = mesh(new THREE.TorusGeometry(.062, .022, 12, 32), new THREE.MeshPhysicalMaterial({color: '#ffd60a', roughness: .4}));
  // Piernas, medias y botines con tapones
  const legB = [V(.18, .14, .06), V(.23, -.02, .1), V(.26, -.17, .14), V(.25, -.27, .2)];
  for (const p of [legB, mir(legB)]) {
    limb(p, .052); const e = p[3];
    const sk = mesh(new THREE.TorusGeometry(.06, .028, 12, 32), greenM); sk.position.copy(p[2].clone().lerp(p[3], .3)); sk.rotation.x = Math.PI / 2 - .4;
    const sk2 = mesh(new THREE.TorusGeometry(.056, .012, 8, 32), whiteM); sk2.position.copy(p[2].clone().lerp(p[3], .15)); sk2.rotation.x = Math.PI / 2 - .4;
    const bt = mesh(new THREE.SphereGeometry(1, 32, 20), bootM); bt.scale.set(.088, .062, .135); bt.position.set(e.x, e.y - .02, e.z + .045);
    const sole = mesh(new THREE.SphereGeometry(1, 24, 12), greenM, bt); sole.scale.set(1.04, .32, 1.04); sole.position.y = -.72;
    const lace = mesh(new THREE.SphereGeometry(1, 16, 10), whiteM, bt); lace.scale.set(.35, .25, .45); lace.position.set(0, .78, .25);
    for (const [sx, sz] of [[.45, .55], [-.45, .55], [.45, -.2], [-.45, -.2], [0, -.65]]) { const st = mesh(new THREE.CylinderGeometry(.18, .12, .3, 8), studM, bt); st.position.set(sx, -1.05, sz); }
  }

  // Pelota (para cabecitas)
  const ball = new THREE.Group(); root.add(ball); ball.visible = false;
  {
    sph(.13, V(0, 0, 0), new THREE.MeshPhysicalMaterial({color: '#fafafa', roughness: .35, clearcoat: .6}), ball);
    const ico = new THREE.IcosahedronGeometry(.13, 0), pos = ico.attributes.position, seen = new Set(), dark = new THREE.MeshPhysicalMaterial({color: '#151515', roughness: .4});
    for (let i = 0; i < pos.count; i++) { const v = V(pos.getX(i), pos.getY(i), pos.getZ(i)); const k = v.toArray().map(n => n.toFixed(3)).join(); if (seen.has(k)) continue; seen.add(k); const d = sph(1, v.clone().multiplyScalar(.985), dark, ball, [.045, .045, .012]); d.lookAt(v.clone().multiplyScalar(2)); }
  }

  // Sombra de contacto
  const csh = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({transparent: true, depthWrite: false, map: tex(128, 128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(.5, 'rgba(0,0,0,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); })}));
  csh.rotation.x = -Math.PI / 2; csh.position.y = -.33; root.add(csh);

  // Luces
  sc.add(new THREE.HemisphereLight(0xffffff, 0x1d3a2a, .9));
  const key = new THREE.DirectionalLight(0xfff6ec, 2.4); key.position.set(-2.5, 6, 5); sc.add(key);
  const fill = new THREE.DirectionalLight(0xdbe8ff, .8); fill.position.set(4, 2, 3); sc.add(fill);
  const rim = new THREE.DirectionalLight(0x8affc0, 1.6); rim.position.set(2.5, 3, -4); sc.add(rim);
  const rim2 = new THREE.DirectionalLight(0xffb0a0, 1.2); rim2.position.set(-3, 2.5, -3.5); sc.add(rim2);

  // Confeti
  const CN = 160, conf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.045, .075), new THREE.MeshStandardMaterial({side: THREE.DoubleSide, roughness: .4}), CN); conf.visible = false; sc.add(conf);
  const ccol = [RED, '#2fbf63', '#ffffff', '#ffd60a'].map(c => new THREE.Color(c));
  const CP = [...Array(CN)].map((_, i) => { conf.setColorAt(i, ccol[i % 4]); return {p: V(0, 0, 0), v: V(0, 0, 0), r: new THREE.Euler(), w: 2 + Math.random() * 7}; });
  let confT = -99;
  function confetti() { if (reduce) return; conf.visible = true; confT = clock.getElapsedTime(); CP.forEach(q => { q.p.set((Math.random() - .5) * .8, 1.9 + Math.random() * .4, (Math.random() - .5) * .8); const a = Math.random() * 6.283, s = .5 + Math.random() * 1.3; q.v.set(Math.cos(a) * s, 1.4 + Math.random() * 2.2, Math.sin(a) * s); }); }

  // «Zzz» cuando duerme
  const zz = [0, 1, 2].map(i => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: tex(64, 64, x => { x.fillStyle = '#e9f7ef'; x.font = '900 52px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Z', 32, 34); }), transparent: true, depthWrite: false})); s.scale.setScalar(.14 + i * .04); sc.add(s); s.visible = false; return s; });

  // ---------- Cámara y tamaño ----------
  function size() { const w = canvas.clientWidth || 300, h = canvas.clientHeight || 300; r.setSize(w, h, false); cam.aspect = w / h; cam.fov = 30; const d = w < h ? 7.2 : 6.6; cam.position.set(0, 1.25, d); cam.lookAt(0, 1.0, 0); cam.updateProjectionMatrix(); }
  const ro = new ResizeObserver(size); ro.observe(canvas); size();

  // ---------- Estado y poses ----------
  const clock = new THREE.Clock();
  let cur = 'capitan', trS = 0, tr = 1, back = null, backT = 0, lastInput = 0;
  const st = {brow: [[0, .12], [0, .12]], lid: [.82, .05], look: [0, 0], head: [0, 0, 0], ant: 0, g: 0, cardV: 0};
  let armFrom = [armPts('cross', 0), armPts('cross', 1)], armTo = armFrom;
  const ptr = {x: 0, y: 0, on: false};
  function pose(k, opts = {}) {
    if (!POSES[k]) return; cur = k; const P = POSES[k];
    armFrom = arms.map(a => a.p.map(v => v.clone())); armTo = [armPts(P.arms[0], 0), armPts(P.arms[1], 1)]; trS = clock.getElapsedTime(); tr = 0;
    if (!opts.quiet) say(P.say[Math.floor(Math.random() * P.say.length)]);
    if (P.confetti) confetti();
    back = opts.back || null; backT = opts.back ? trS + (opts.time || 2.2) : 0; lastInput = trS;
  }
  // Tocarlo: salta, dice algo y vuelve a lo que estaba
  let hop = -9;
  function react() {
    const t = clock.getElapsedTime(); lastInput = t; hop = t;
    if (cur === 'dormido') { pose('saludo', {quiet: true}); say('¡Uy! Me dormí… ¿Jugamos?'); return; }
    const prev = back || cur;
    if (Math.random() < .35) { pose('gol', {back: prev, time: 2.4}); return; }
    say(TAP[Math.floor(Math.random() * TAP.length)]);
  }

  // Arrastrar para girar; tocar para reaccionar
  let drag = null, spin = 0, spinV = 0;
  canvas.style.touchAction = 'pan-y';
  const down = e => { drag = {x: e.clientX, y: e.clientY, s: spin, moved: false, id: e.pointerId}; };
  const move = e => {
    const b = canvas.getBoundingClientRect(); ptr.x = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / (b.width / 1.5))); ptr.y = Math.max(-1, Math.min(1, -(e.clientY - (b.top + b.height * .35)) / (b.height / 1.5))); ptr.on = true; ptr.t = clock.getElapsedTime();
    if (!drag || drag.id !== e.pointerId) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) drag.moved = true; if (drag.moved) { const ns = drag.s + dx * .012; spinV = (ns - spin) * 30; spin = ns; }
  };
  const up = e => { if (!drag || drag.id !== e.pointerId) return; if (!drag.moved) react(); drag = null; };
  canvas.addEventListener('pointerdown', down); addEventListener('pointermove', move, {passive: true}); addEventListener('pointerup', up); addEventListener('pointercancel', up);

  // ---------- Bucle ----------
  let last = 0, nextBlink = 2.5, blinkS = -9, prevY = 0, raf = 0, active = true;
  const av = V(0, 0, 0), ar = V(0, 0, 0), o3 = new THREE.Object3D();
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, L = (a, b, k) => a + (b - a) * k;
  function frame() {
    raf = active ? requestAnimationFrame(frame) : 0;
    const t = clock.getElapsedTime(), dt = Math.min(t - last, .05); last = t; let P = POSES[cur];
    if (back && t > backT) { pose(back, {quiet: true}); P = POSES[cur]; }
    // Se duerme si nadie lo toca un buen rato
    if (!reduce && cur !== 'dormido' && !back && t - lastInput > 45) pose('dormido');
    tr = Math.min((t - trS) / .55, 1); const e = ease(tr), k = 1 - Math.exp(-dt * 9);
    // Brazos
    let ap = [lerpP(armFrom[0], armTo[0], e), lerpP(armFrom[1], armTo[1], e)];
    if (P.dance && !reduce) { const w = (Math.sin(t * 6) + 1) / 2; ap = [lerpP(armPts('up', 0), armPts('hip', 0), w), lerpP(armPts('hip', 1), armPts('up', 1), w)].map((a, i) => lerpP(ap[i], a, e)); }
    if (P.arms[0] === 'wave' && !reduce) { const w = Math.sin(t * 9) * .07 * e; ap[0][3].x += w; ap[0][2].x += w * .4; }
    arms[0].set(ap[0]); arms[1].set(ap[1]);
    arms.forEach((a, i) => { const h = a.p[3], d = h.clone().sub(a.p[2]).normalize(); thumbs[i].position.copy(h).add(V(i ? .03 : -.03, .02, .04)).addScaledVector(d, .02); });
    band.position.copy(ap[1][1].clone().lerp(ap[1][2], .5)); band.lookAt(ap[1][2].clone().add(V(0, 1.03, 0)).sub(V(0, 1.03, 0))); band.quaternion.setFromUnitVectors(V(0, 0, 1), ap[1][2].clone().sub(ap[1][1]).normalize());
    // Tarjeta roja
    st.cardV = L(st.cardV, P.card ? 1 : 0, k); card.visible = st.cardV > .05; card.scale.setScalar(Math.max(.001, st.cardV));
    const hnd = ap[0][3]; card.position.set(hnd.x - .02, hnd.y + .14, hnd.z + .04); card.rotation.set(-.15, -.35, -.12 + (reduce ? 0 : Math.sin(t * 2) * .05));
    // Cara
    if (tr >= .5) setMouth(P.mouth);
    for (let i = 0; i < 2; i++) { st.brow[i][0] = L(st.brow[i][0], P.brow[i][0], k); st.brow[i][1] = L(st.brow[i][1], P.brow[i][1], k); }
    st.lid[0] = L(st.lid[0], P.lid[0], k); st.lid[1] = L(st.lid[1], P.lid[1], k);
    // Mira tu dedo o el mouse (salvo que duerma o esté concentrado)
    const follow = ptr.on && !P.sleep && !P.ball && t - (ptr.t || 0) < 4;
    const lx = follow ? ptr.x : P.look[0], ly = follow ? ptr.y : P.look[1];
    st.look[0] = L(st.look[0], lx, k); st.look[1] = L(st.look[1], ly, k);
    for (let i = 0; i < 3; i++) st.head[i] = L(st.head[i], P.head[i] + (follow && i === 2 ? ptr.x * .25 : 0) + (follow && i === 1 ? -ptr.y * .12 : 0), k);
    st.ant = L(st.ant, P.ant, k);
    st.g = L(st.g, P.glasses ? 1 : 0, k * 1.4); glasses.visible = st.g > .03; glasses.scale.setScalar(.6 + .4 * st.g); glasses.position.y = (1 - st.g) * .12;
    if (!P.sleep && t > nextBlink) { blinkS = t; nextBlink = t + 2.4 + Math.random() * 3; }
    const bk = t - blinkS, blink = bk < .16 ? 1 - Math.abs(bk - .08) / .08 : 0;
    headG.updateMatrixWorld(true);
    eyes.forEach(E => {
      const [by, ba] = st.brow[E.s > 0 ? 0 : 1];
      E.bg.quaternion.copy(E.bq); E.bg.rotateZ(E.s * ba); E.bg.position.copy(E.p).add(V(0, .135 + by, 0)).add(E.n.clone().multiplyScalar(.035));
      const open = Math.max(0, st.lid[0] * (1 - blink)), h = -1 + 2 * open * 1.02, tt = st.lid[1];
      E.lp.normal.set(E.s * Math.sin(tt), Math.cos(tt), 0); E.lp.constant = -h;
      E.lid.updateMatrixWorld(true); E.lidM.clippingPlanes[0].copy(E.lp).applyMatrix4(E.lid.matrixWorld);
      E.pg.position.copy(E.base).add(V(st.look[0] * .018, st.look[1] * .016, 0));
    });
    // Cabeza, cuerpo, saltos
    const sway = P.dance && !reduce ? Math.sin(t * 6) * .12 : 0;
    headG.rotation.set(st.head[1] + (reduce ? 0 : Math.sin(t * .5) * .02), st.head[2], st.head[0] + (reduce ? 0 : Math.sin(t * .7) * .03) - sway * .6);
    let jy = 0, sq = 0;
    if (P.jump && !reduce) { const ph = (t * 1.25) % 1; jy = ph < .55 ? Math.sin(ph / .55 * Math.PI) * .45 : 0; sq = ph > .55 && ph < .7 ? Math.sin((ph - .55) / .15 * Math.PI) * .1 : 0; }
    if (P.dance && !reduce) { jy = Math.abs(Math.sin(t * 6)) * .08; }
    const hp = t - hop; if (hp < .5 && !reduce) jy += Math.sin(hp / .5 * Math.PI) * .25;
    char.position.y = -.335 + jy; char.rotation.z = sway; const br = reduce ? 0 : Math.sin(t * (P.sleep ? 1.2 : 2.1)) * (P.sleep ? .02 : .012);
    char.scale.set(1 + sq + br, 1 - sq - br * .5, 1 + sq + br);
    // Cabecitas: la pelota rebota en la cabeza
    ball.visible = !!P.ball;
    if (P.ball) {
      const per = .85, ph = (t % per) / per, top = 1.75 + jy, hgt = reduce ? 0 : .55;
      ball.position.set(.02, top - .12 + 4 * hgt * ph * (1 - ph), .36); ball.rotation.x += dt * 6;
      if (ph < .12 && !reduce) { headG.rotation.x -= .18 * (1 - ph / .12); }
    }
    // Antena con resorte
    const vy = (char.position.y - prevY) / Math.max(dt, 1e-3); prevY = char.position.y;
    const tgx = st.ant - vy * .2 + (reduce ? 0 : Math.sin(t * 1.9) * .04), tgz = (reduce ? 0 : Math.sin(t * 2.6) * .07) - sway;
    av.x += ((tgx - ar.x) * 60 - av.x * 7) * dt; av.z += ((tgz - ar.z) * 60 - av.z * 7) * dt; ar.addScaledVector(av, dt); ant.rotation.x = ar.x; ant.rotation.z = ar.z;
    csh.material.opacity = Math.max(.2, 1 - jy * 1.4);
    // Giro con inercia y vuelta suave al frente
    if (!drag) { spin += spinV * dt; spinV *= Math.pow(.02, dt); if (Math.abs(spinV) < .3) spin = L(spin, Math.round(spin / (Math.PI * 2)) * Math.PI * 2, 1 - Math.exp(-dt * 1.5)); }
    root.rotation.y = spin + (reduce ? 0 : Math.sin(t * .4) * .12);
    // Zzz
    zz.forEach((s, i) => { s.visible = !!P.sleep && !reduce; if (s.visible) { const ph = ((t * .35) + i / 3) % 1; s.position.set(.35 + ph * .35, 1.75 + ph * .7, .1); s.material.opacity = Math.sin(ph * Math.PI); } });
    // Confeti
    if (conf.visible) {
      CP.forEach((q, i) => { q.v.y -= 3.2 * dt; q.v.multiplyScalar(.982); q.p.addScaledVector(q.v, dt); if (q.p.y < -.32) { q.p.y = -.32; q.v.set(0, 0, 0); } else { q.r.x += dt * q.w; q.r.y += dt * q.w * .6; } o3.position.copy(q.p); o3.rotation.copy(q.r); o3.updateMatrix(); conf.setMatrixAt(i, o3.matrix); });
      conf.instanceMatrix.needsUpdate = true; if (t - confT > 5) conf.visible = false;
    }
    r.render(sc, cam);
  }
  raf = requestAnimationFrame(frame);

  return {
    pose, react, POSES, ORDER,
    get current() { return cur; },
    setActive(v) { v = !!v; if (v === active) return; active = v; if (v && !raf) { last = clock.getElapsedTime(); raf = requestAnimationFrame(frame); } },
    snapshot() { r.render(sc, cam); return canvas.toDataURL('image/png'); },
    dispose() { active = false; cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); r.dispose(); r.forceContextLoss && r.forceContextLoss(); }
  };
}
