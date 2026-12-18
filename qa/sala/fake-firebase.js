// Firebase de mentira para probar salas con varios navegadores a la vez (solo en pruebas).
(function(){if(window.firebase)return;
let uid=localStorage.getItem('__fakeuid');if(!uid){uid='u'+Math.random().toString(36).slice(2,9);localStorage.setItem('__fakeuid',uid)}
const L={};let n=0;window.__fsPush=(id,s)=>{const f=L[id];if(f)try{f(s)}catch(e){console.error(e)}};
const cp=x=>x==null?null:JSON.parse(JSON.stringify(x));
const call=(op,path,data,lid)=>window.__fsCall(op,path,cp(data),lid||null);
const snapD=s=>({exists:s.exists,id:s.id,data:()=>s.exists?cp(s.data):undefined});
function ref(p){return{set:o=>call('set',p,o),update:o=>call('update',p,o).then(r=>{if(r&&r.err)throw Error(r.err)}),get:()=>call('get',p).then(snapD),
 onSnapshot:(f,er)=>{const id='l'+(++n);L[id]=s=>f(snapD(s));call('sub',p,null,id);return()=>{delete L[id];call('unsub',p,null,id)}}}}
function col(p){return{onSnapshot:(f,er)=>{const id='l'+(++n);L[id]=q=>f({docs:q.map(snapD)});call('subc',p,null,id);return()=>{delete L[id];call('unsub',p,null,id)}}}}
const app={};
window.firebase={apps:[],initializeApp(){this.apps.push(app);return app},app(){return app},
 auth(){const a={currentUser:null,onAuthStateChanged(cb){setTimeout(()=>cb(a.currentUser));return()=>{}},signInAnonymously(){a.currentUser={uid};return Promise.resolve()}};return a},
 firestore(){return{doc:ref,collection:col}}};})();
