import asyncio,sys
from playwright.async_api import async_playwright
async def m(runs=1,shots=True):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        tot={'km':0,'pens':0,'fin':0};errs=[]
        for run in range(runs):
            ctx=await b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce')
            await ctx.add_init_script("localStorage.setItem('topo2:ayuda:carrera','1');localStorage.setItem('topo2:ayuda-tip','1')")
            pg=await ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.goto('http://localhost:8091/carrera.html');await pg.wait_for_timeout(800)
            if run>0:
                pos=['POR','DEF','MED','DEL'][run%4]
                b0=await pg.query_selector(f'[data-pos="{pos}"]')
                if b0: await b0.click()
            snapk=snapp=0
            for i in range(int(sys.argv[2]) if len(sys.argv)>2 else 500):
                t=await pg.evaluate("window.__car.S.q[0]&&window.__car.S.q[0].t")
                if await pg.evaluate("window.__car.S.fin"):tot['fin']+=1;break
                if t=='km':
                    if await pg.query_selector('#shoot'):
                        await pg.wait_for_timeout(300+(i*137)%900)
                        await pg.click('#shoot');tot['km']+=1
                        if shots and snapk<2 and await pg.query_selector('#arco'):
                            await pg.wait_for_timeout(700);await pg.screenshot(path=f'/tmp/k{run}{snapk}.png');snapk+=1
                        await pg.wait_for_function("()=>!document.getElementById('shoot')||!document.getElementById('shoot').disabled",timeout=8000)
                    else: await pg.click('.opt')
                elif t=='pens':
                    z=await pg.query_selector('#g6 button:not([disabled])');g=await pg.query_selector('#pgo')
                    if z or g:
                        await (z.click() if z else g.click());tot['pens']+=1
                        if shots and snapp<1:await pg.wait_for_timeout(700);await pg.screenshot(path=f'/tmp/p{run}.png');snapp+=1
                        await pg.wait_for_timeout(520)
                    else: await pg.click('.cta')
                else:
                    if t=='create':
                        inp=await pg.query_selector('input')
                        if inp: await inp.fill('Hector Gómez')
                    b2=await pg.query_selector('.cta, .opt, .opts button, button.big, [data-i]')
                    if not b2: print('atasco',t);await pg.screenshot(path='/tmp/atasco.png');break
                    await b2.click()
                await pg.wait_for_timeout(60)
            await ctx.close()
        print(tot,errs[:5])
asyncio.run(m(int(sys.argv[1]) if len(sys.argv)>1 else 1,shots=False))
