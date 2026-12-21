import asyncio
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');ctx=await b.new_context(viewport={'width':390,'height':844})
        await ctx.add_init_script("localStorage.setItem('topo2:intro','1');localStorage.setItem('topo2:obdone','true');localStorage.setItem('topo2:ayuda-tip','1');['sala','inicio'].forEach(m=>localStorage.setItem('topo2:ayuda:'+m,'1'))")
        pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8091/index.html#ms');await pg.wait_for_timeout(9000)
        ok=await pg.query_selector('[data-ok=sala]')
        if ok and await ok.is_visible(): await ok.click()
        await pg.click('#sala [data-a=hmo][data-x="1"]');await pg.click('#sala [data-a=hbot]')
        await pg.wait_for_function("()=>window.__arena.A.room&&document.querySelector('#sala [data-a=astart]')",timeout=8000)
        await pg.locator('#sala').screenshot(path='/tmp/b0.png')
        await pg.click('#sala [data-a=astart]')
        for r in range(12):
            await pg.wait_for_function("()=>['q','end'].includes(window.__arena.A.room.ph)",timeout=20000)
            if await pg.evaluate("window.__arena.A.room.ph")=='end':break
            await pg.wait_for_function("()=>document.getElementById('ami')",timeout=8000)
            await pg.fill('#ami','Lionel Messi');await pg.press('#ami','Enter')
            await pg.wait_for_function("()=>window.__arena.A.room.ph==='rev'",timeout=30000)
            if r==0: await pg.wait_for_timeout(400);await pg.locator('#sala').screenshot(path='/tmp/b1.png')
            print('R',r+1,await pg.evaluate("[...document.querySelectorAll('#sala .msr>div')].map(d=>d.querySelector('b').textContent+':'+d.querySelector('em').textContent).join(' ')"))
        print('final',await pg.evaluate("document.querySelector('#sala .vit b')?.textContent"),errs)
        # trayectoria tambien
        await pg.click('#sala [data-a=aleave]');await pg.wait_for_timeout(500)
        await pg.evaluate("location.hash='#tray'");await pg.wait_for_timeout(600);await pg.click('#sala [data-a=hmo][data-x="1"]');await pg.click('#sala [data-a=hbot]')
        await pg.wait_for_function("()=>document.querySelector('#sala [data-a=astart]')",timeout=8000);await pg.click('#sala [data-a=astart]')
        await pg.wait_for_function("()=>window.__arena.A.room.ph==='rev'",timeout=50000)
        print('tray r1',await pg.evaluate("[...document.querySelectorAll('#sala .aboard b')].map(x=>x.textContent).join(',')"),errs)
asyncio.run(m())
