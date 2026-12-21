import asyncio,json,sys
from playwright.async_api import async_playwright
DRIVER=r"""async(N)=>{const C=window.__car,cnt={},per=[],errs=[];const w=()=>new Promise(r=>window.__st(r,0));
 for(let k=0;k<N;k++){
  let guard=0,seasons=0,evs=0;
  while(!(C.S&&C.S.fin)&&guard++<4000){const st=C.S.q[0];if(!st){await w();continue}const t=st.t,app=document.getElementById('app');
   if(t==='create'){const i=app.querySelector('input');if(i&&!i.value)i.value='Bot '+k;const pos=app.querySelectorAll('[data-pos]');if(pos.length)pos[k%pos.length].click()}
   if(t==='ev'&&st.id!=='debut'&&!st._c){st._c=1;cnt[st.id]=(cnt[st.id]||0)+1;evs++}
   if(t==='sum')seasons++;
   const b=app.querySelector('#g6 button:not([disabled])')||app.querySelector('#pgo')||app.querySelector('#shoot:not([disabled])')||app.querySelector('.opt[data-i]:not(.pri)')||app.querySelector('.opt')||app.querySelector('.cta')||app.querySelector('button.big:not([disabled])')||app.querySelector('[data-i]');
   if(!b){await w();continue}
   const os=app.querySelectorAll('.opts [data-i]');if(os.length&&t==='ev'){os[Math.floor(Math.random()*os.length)].click()}else b.click();await w();await w()}
  per.push([seasons,evs]);if(guard>=4000)errs.push('atasco '+(C.S.q[0]&&C.S.q[0].t))}
 return {cnt,per,errs}}"""
async def m(N):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');ctx=await b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce')
        await ctx.add_init_script("window.__st=setTimeout;window.setTimeout=(f,ms,...a)=>window.__st(f,0,...a);localStorage.setItem('topo2:ayuda:carrera','1');localStorage.setItem('topo2:ayuda-tip','1')")
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8091/carrera.html');await pg.wait_for_timeout(600)
        tot={};per=[];er=[]
        for k in range(N):
            await pg.evaluate("localStorage.removeItem('topo2:car2')");await pg.reload();await pg.wait_for_timeout(300)
            r=await pg.evaluate(DRIVER,1);[tot.__setitem__(a,tot.get(a,0)+c) for a,c in r['cnt'].items()];per+=r['per'];er+=r['errs']
        print(json.dumps(dict(sorted(tot.items(),key=lambda x:-x[1])),ensure_ascii=False))
        print('carreras',len(per),'temporadas prom',sum(a for a,_ in per)/len(per),'eventos prom',sum(b for _,b in per)/len(per),'distintos',len(tot),er[:3],errs[:3])
asyncio.run(m(int(sys.argv[1])))
