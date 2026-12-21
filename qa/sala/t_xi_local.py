import shutil
# Precio XI en un celular: presupuesto, turnos solo para quien necesita el puesto, descalificados y liga final
import asyncio,random,sys
from playwright.async_api import async_playwright
async def run(n,seed,pass_rate):
    rnd=random.Random(seed)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'));ctx=await b.new_context(viewport={'width':390,'height':844})
        await ctx.add_init_script("localStorage.setItem('topo2:ayuda:precio','1');localStorage.setItem('topo2:ayuda-tip','1')")
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await ctx.route('https://**',lambda r:r.abort())
        await pg.goto('http://localhost:8091/precio-xi.html');await pg.wait_for_timeout(500)
        await pg.click(f'[data-xi=count][data-i="{n}"]');await pg.click('[data-xi=start]')
        turns=0
        for _ in range(400):
            st=await pg.evaluate("XI.state().stage")
            if st=='end':break
            if st=='bid':
                info=await pg.evaluate("(()=>{const g=XI.state(),s=XI.slot(g),t=document.querySelector('.xi-turn')?.textContent||'';return {el:g.names.map((_,k)=>XI.eligible(g,k)),name:t}})()")
                who=info['name'].replace('Turno de ','').strip()
                names=await pg.evaluate("XI.state().names")
                k=names.index(who) if who in names else -1
                assert k>=0 and info['el'][k], f'le tocó a quien no necesita el puesto: {who} {info}'
                turns+=1
                if rnd.random()<pass_rate: await pg.click('[data-xi=pass]')
                else:
                    v=await pg.evaluate("(()=>{const g=XI.state();return XI.pool[g.deck[g.round]].v/100})()")
                    await pg.fill('#xi-value',str(round(max(0.5,v*rnd.uniform(.6,1.4)),1)).replace('.',','));await pg.press('#xi-value','Enter')
            elif st=='reveal': await pg.click('[data-xi=next]')
            await pg.wait_for_timeout(15)
        g=await pg.evaluate("XI.state()")
        for t in g['teams']:
            assert t['budget']>=0 and t['budget']+t['total']==50000, f"presupuesto mal {t['name']} {t['budget']} {t['total']}"
        await pg.click('[data-xi=lall]') if await pg.query_selector('[data-xi=lall]') else None
        await pg.wait_for_timeout(200)
        txt=await pg.evaluate("document.querySelector('#precio').innerText")
        head=txt.split('\n')[0:6]
        out=[t['name'] for t in g['teams'] if len(t['xi'])<11]
        await pg.screenshot(path=f'/tmp/xil{n}.png',full_page=True)
        await b.close()
        return turns,[(t['name'],len(t['xi']),t['budget']//100) for t in g['teams']],out,[l for l in txt.split('\n') if 'Campeón' in l or 'Gana' in l or 'Nadie' in l][:1],errs
if __name__=='__main__':
    for n,seed,pr in [(2,1,0),(4,2,.15),(6,3,.3)]:
        r=asyncio.run(run(n,seed,pr));print(n,'jugadores · turnos',r[0],'· equipos',r[1],'· descalificados',r[2],r[3],r[4][:3])
