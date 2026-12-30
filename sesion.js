/* TOPO · Dónde se guarda el progreso.
   Con sesión iniciada queda en este navegador, dentro de tu perfil.
   Como invitado vive solo mientras sigues dentro: al cerrar o volver a abrir Topo empiezas de cero.
   Recargar y pasar de una página de Topo a otra no cuenta como salir. */
(function(){
'use strict';
const PRE='topo2:',mem=new Map();
const zona=n=>{try{const z=window[n];z.getItem('x');return z}catch(e){return null}};
const L=zona('localStorage'),T=zona('sessionStorage');
const crudo={get:(z,k)=>{try{return z?z.getItem(PRE+k):null}catch(e){return null}},del:(z,k)=>{try{z?.removeItem(PRE+k)}catch(e){}}};
const lee=(z,k,d)=>{const v=crudo.get(z,k);if(!v)return d;try{return JSON.parse(v)}catch(e){return d}};
const perfiles=()=>{const l=lee(L,'profiles',[]);return Array.isArray(l)?l:[]};
const sesion=()=>{const id=lee(L,'pcur',null);return id&&perfiles().some(p=>p.id===id)?id:null};
const CARRERA=['car2','car2-backup','car2best'],SUYAS=['car5','reto','racha','ibest','ibest60','xi-v1'],SUELTAS=['guest',...CARRERA,...SUYAS.map(k=>'v16:guest:'+k)];
// Progreso de invitado: temporal. Lo demás (sonido, logos, perfiles, salas) no cambia de sitio.
const temporal=k=>SUELTAS.includes(k)||k.startsWith('v16:guest:')||k==='adv-best'&&!sesion();
// Lo que un invitado guardó antes de este cambio se conserva una visita más, con aviso, y luego se borra.
const vieja=()=>SUELTAS.filter(k=>{const v=crudo.get(L,k);return v&&!['null','{}','[]','0','{"n":0,"last":0}','{"ph":"setup"}'].includes(v)});
// ¿Se acaba de abrir Topo, o es una recarga o un salto entre sus páginas?
const paso=Number(crudo.get(T,'paso'))||0,tipo=(()=>{try{return performance.getEntriesByType('navigation')[0]?.type}catch(e){return ''}})(),mismo=(()=>{try{const u=new URL(document.referrer);return u.origin===location.origin&&u.pathname!==location.pathname&&/\/(index|carrera|campo|adivina|precio-xi)(\.html)?$/.test(u.pathname)}catch(e){return false}})();
const nueva=!['reload','back_forward'].includes(tipo)&&Date.now()-paso>15000&&!mismo;crudo.del(T,'paso');
let toque=0;try{addEventListener('click',()=>{toque=Date.now()},true);addEventListener('pagehide',()=>{if(Date.now()-toque<4000)try{T?.setItem(PRE+'paso',String(Date.now()))}catch(e){}})}catch(e){}
if(nueva&&T)try{for(let i=T.length-1;i>=0;i--){const k=T.key(i);if(k?.startsWith(PRE)&&(SUELTAS.includes(k.slice(6))||k.startsWith(PRE+'v16:guest:')||k===PRE+'adv-best'))T.removeItem(k)}}catch(e){}
let aviso=false;
if(L&&!sesion()){
 const v=vieja();
 if(v.length){if(crudo.get(L,'aviso-invitado')&&nueva)for(const k of SUELTAS)crudo.del(L,k);else{aviso=true;try{L.setItem(PRE+'aviso-invitado','1')}catch(e){}}}
}
const sitio=k=>temporal(k)&&crudo.get(L,k)===null?T:L;
const store={
 get(k,d){const z=sitio(k),v=z?crudo.get(z,k):mem.get(k);if(!v)return d;try{return JSON.parse(v)}catch(e){return d}},
 set(k,v){const z=sitio(k),t=JSON.stringify(v);if(!z){mem.set(k,t);return temporal(k)}try{z.setItem(PRE+k,t);return true}catch(e){return false}},
 del(k){crudo.del(L,k);crudo.del(T,k);mem.delete(k)}
};
const clave=(k,id=sesion())=>id?k+':'+id:k;
// Pasa la carrera de invitado al perfil. Si el perfil ya tiene una, no la pisa salvo que se pida.
function adoptaCarrera(id,pisa){
 const g=store.get('car2',null),suya=store.get(clave('car2',id),null);
 if(g?.p&&(pisa||!suya?.p)){store.set(clave('car2',id),g);store.del(clave('car2-backup',id));store.del('car2');store.del('car2-backup')}
 const b=store.get('car2best',null),b2=store.get(clave('car2best',id),null);if(b){if(!b2||b.score>b2.score)store.set(clave('car2best',id),b);store.del('car2best')}
}
function crea(nombre){
 const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6),l=perfiles(),st=store.get('guest',{})||{};
 l.push({id,name:nombre,color:['#ff3b30','#0a84ff','#30d158','#ffd60a','#bf5af2','#ff9f0a','#64d2ff','#ff375f'][l.length%8],club:'',st});
 if(!store.set('profiles',l))return null;
 for(const k of SUYAS){const v=store.get('v16:guest:'+k,undefined);if(v!==undefined&&v!==null)store.set('v16:'+id+':'+k,v);store.del('v16:guest:'+k)}
 store.del('guest');return id;
}
const entra=id=>store.set('pcur',id);
// Sesión iniciada con la carrera de antes, que era común a todos los perfiles: pasa a este.
{const id=sesion();if(id&&crudo.get(L,'car2'))adoptaCarrera(id)}
store.sesion={id:sesion,perfil:()=>perfiles().find(p=>p.id===sesion())||null,perfiles,clave,adoptaCarrera,crea,entra,sale:()=>store.set('pcur',null),olvida:id=>CARRERA.forEach(k=>store.del(clave(k,id))),aviso:()=>aviso};
// Freno contra abusos: como mucho n veces cada ms en este navegador. Devuelve true si se pasó.
store.freno=(k,n,ms)=>{const c='freno:'+k,a=Date.now(),raw=store.get(c,[]),l=(Array.isArray(raw)?raw:[]).filter(t=>a-t<ms&&t<=a);if(l.length>=n)return true;l.push(a);store.set(c,l);return false};
window.TOPO_ALMACEN=store;
})();
