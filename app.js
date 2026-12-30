// Topo como app: activa la copia para abrir sin conexión.
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
// Visitas (GoatCounter, sin cookies). Vacío = apagado. Antes de encenderlo, cámbialo también en privacidad.html.
const CONTADOR='';
if(CONTADOR&&location.hostname==='hecgoat.github.io'){const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter='https://'+CONTADOR+'.goatcounter.com/count';document.head.append(s)}
