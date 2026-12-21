// Transporte común para Topo, Muerte súbita y Precio XI.
(() => {
  const loaded = new Map();
  function sdk(part) {
    if (!loaded.has(part)) loaded.set(part, new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.src = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-' + part + '-compat.js';
      tag.onload = resolve;
      tag.onerror = () => { loaded.delete(part); tag.remove(); reject(Error(part)); };
      document.head.appendChild(tag);
    }));
    return loaded.get(part);
  }

  async function connect(config) {
    await sdk('app');
    await Promise.all([sdk('auth'), sdk('firestore')]);
    const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(config);
    const auth = firebase.auth(app);
    await new Promise((resolve, reject) => {
      const stop = auth.onAuthStateChanged(() => { stop(); resolve(); }, reject);
    });
    if (!auth.currentUser) await auth.signInAnonymously();
    const fs = firebase.firestore(app);
    return transport(fs,auth.currentUser.uid);
  }
  function transport(fs,uid) {
    return {
      uid,
      doc: path => fs.doc(path),
      collection: path => fs.collection(path),
      // Los tres juegos comparten códigos. Dos creadores simultáneos no deben pisarse.
      async createRoom(kind, data, alphabet) {
        for (let i = 0; i < 6; i++) {
          const code = Array.from(crypto.getRandomValues(new Uint32Array(4)), x => alphabet[x % alphabet.length]).join('');
          const paths = ['rooms', 'arena'].map(k => fs.doc(k + '/' + code));
          const reserve = async tx => {
            const docs = await Promise.all(paths.map(p => tx ? tx.get(p) : p.get()));
            if (docs.some(s => s.exists)) return false;
            const ref = fs.doc(kind + '/' + code);
            if (tx) tx.set(ref, data);
            else await ref.set(data);
            return true;
          };
          if (await (fs.runTransaction ? fs.runTransaction(reserve) : reserve())) return code;
        }
        throw Error('Sin código libre');
      },
      // No arrastrar un envío tardío a otra ronda después de un corte de red.
      async submit(path, uid, valid, patch) {
        const room = fs.doc(path), me = fs.doc(path + '/players/' + uid);
        async function write(tx) {
          const [s, p] = await Promise.all([room, me].map(ref => tx ? tx.get(ref) : ref.get()));
          if (!s.exists || !p.exists || !valid(s.data(), p.data())) throw Error('Ronda cerrada');
          if (tx) tx.update(me, patch);
          else await me.update(patch);
        }
        return fs.runTransaction ? fs.runTransaction(write) : write();
      }
    };
  }

  function start(config, onState) {
    let running = false, ready = false;
    function retry() {
      if (ready || running) return;
      running = true;
      document.getElementById('offb')?.remove();
      onState('wait');
      const timer = setTimeout(() => showError(true), 12000);
      function showError(slow) {
        onState('no');
        const bar = document.getElementById('offb') || document.createElement('div');
        bar.id = 'offb';
        bar.setAttribute('role', 'status');
        bar.style.cssText = 'padding:10px;text-align:center;background:#ffd60a;color:#111;font:600 15px system-ui';
        bar.textContent = slow ? 'Las salas tardan en conectar. ' : 'Sin conexión a las salas. ';
        const button = document.createElement('button');
        button.textContent = slow ? 'Recargar' : 'Reintentar';
        button.onclick = slow ? () => location.reload() : retry;
        bar.append(button);
        document.body.prepend(bar);
      }
      connect(config).then(db => {
        clearTimeout(timer);
        ready = true;
        document.getElementById('offb')?.remove();
        onState('ok', db);
      }, () => {
        clearTimeout(timer);
        running = false;
        showError(false);
      });
    }
    addEventListener('online', retry);
    retry();
  }
  window.TopoNet = {start, transport};
})();
