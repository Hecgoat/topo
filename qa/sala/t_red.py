"""Prueba con SDK web de Firebase y emulador Firestore local. Ver pruebas/modos.md."""
import asyncio
import os
import shutil
from pathlib import Path
from urllib.parse import urlparse
from playwright.async_api import async_playwright

SDK = Path(os.environ.get('FIREBASE_SDK', '/tmp/fb'))
BASE = 'http://127.0.0.1:8091/'

async def mobile(browser, uid, route, errors):
    ctx = await browser.new_context(viewport={'width':375,'height':812}, reduced_motion='reduce')
    await ctx.add_init_script("localStorage.setItem('topo2:intro','1');localStorage.setItem('topo2:obdone','true');window.__noIntro=true")
    async def intercept(req):
        url = urlparse(req.request.url)
        if url.hostname == '127.0.0.1':
            return await req.continue_()
        if url.hostname != 'www.gstatic.com' or 'firebasejs/' not in url.path:
            return await req.abort()
        part = url.path.split('/')[-1].split('-')[1]
        js = '' if part=='auth' else (SDK / (part+'.js')).read_text()
        if part == 'firestore':
            js += """
            ;(() => {
              const app=firebase.initializeApp({projectId:'demo-topo',apiKey:'demo',appId:'demo'});
              const user={uid:'%s'};
              const db=firebase.firestore(app);
              db.useEmulator('127.0.0.1',8787,{mockUserToken:{sub:user.uid}});
              window.firebase={apps:[app],app:()=>app,firestore:()=>db,
                auth:()=>({currentUser:user,onAuthStateChanged:f=>{queueMicrotask(f);return ()=>{}}})};
            })()""" % uid
        await req.fulfill(body=js,content_type='text/javascript')
    await ctx.route('**/*',intercept)
    p = await ctx.new_page()
    p.set_default_timeout(14000)
    p.on('pageerror',lambda e:errors.append(str(e)))
    await p.goto(BASE+route)
    return p

async def topo(b, errors):
    pages = [await mobile(b, uid, 'index.html#topo', errors) for uid in ['Ana','Leo','Max']]
    h,g,t = pages
    for p,name in zip(pages,['Ana','Leo','Max']):
        await p.fill('#nmi',name)
    await h.click('[data-a=lnew]')
    code = await h.inner_text('#topo .code')
    for p in pages[1:]:
        await p.fill('#ljc',code)
        await p.press('#ljc','Enter')
        await p.wait_for_selector('#ldor')
    await h.click('[data-a=lstart]')
    await h.wait_for_function("()=>__live.L.room.phase==='play'||__live.L.err")
    print('Topo',await h.evaluate("[__live.L.room.phase,__live.L.err]"))
    assert not await h.evaluate('__live.L.err')
    await g.wait_for_selector('#topo .fc')
    await h.click('[data-a=lvote]')
    for p in pages:
        await p.wait_for_selector('[data-a=lv]')
        who = await p.evaluate("()=>{const r=__live.L.room;return r.topo===__live.cid?r.order.find(x=>x!==__live.cid):r.topo}")
        await p.click('[data-a=lv][data-id="'+who+'"]')
    for p in pages:
        await p.wait_for_function("()=>__live.L.room.phase==='guess'")
        if await p.evaluate('__live.cid===__live.L.room.topo'):
            await p.fill('#lg','nadie')
            await p.press('#lg','Enter')
            await p.fill('#lg',await p.evaluate('__live.P[__live.L.room.pi].n'))
            await p.press('#lg','Enter')
    for p in pages:
        await p.wait_for_function("()=>__live.L.room.phase==='reveal'")
        assert await p.evaluate('__live.L.room.score[__live.L.room.topo]===2')
    print('Topo votación y salvación OK')
    await h.context.set_offline(True)
    await h.evaluate("firebase.firestore().disableNetwork()")
    await h.wait_for_selector('#topo-offline')
    await g.wait_for_function("()=>__live.L.room.host==='Leo'",timeout=48000)
    await t.wait_for_function("()=>__live.L.room.host==='Leo'")
    await h.context.set_offline(False)
    await h.evaluate("firebase.firestore().enableNetwork()")
    await h.wait_for_function("()=>__live.L.room.host==='Leo'")
    await g.wait_for_function("()=>Date.now()-__live.L.players.Ana.t<5000")
    await g.click('[data-a=lstart]')
    for p in pages:
        await p.wait_for_function("()=>__live.L.room.phase==='play'&&__live.L.room.order.length===3")
    print('Topo desconexión prolongada, elección de anfitrión y regreso OK')
    for p in pages:
        await p.context.close()

async def ms(b,errors):
    h,g,t=[await mobile(b,u,'index.html#ms',errors) for u in ['Ana','Leo','Max']]
    for p,n in zip([h,g,t],['Ana','Leo','Max']):
        await p.fill('#ani',n)
    await h.click('[data-a=hnew]')
    await h.wait_for_selector('.acode')
    code=await h.evaluate('__arena.A.code')
    assert await h.is_disabled('[data-a=astart]')
    for p in [g,t]:
        await p.fill('#ajc',code)
        await p.press('#ajc','Enter')
        await p.wait_for_selector('.acode')
    await h.click('[data-a=af][data-x="1"]')
    await g.wait_for_function('()=>__arena.A.room.f===1')
    await h.click('[data-a=astart]')
    for p in [h,g,t]:
        await p.wait_for_selector('#ami')
        assert await p.evaluate('''()=>{const x=__arena, r=x.A.room;
          return r.co.length===3&&r.cn.length===3&&x.P.some(p=>p.leg&&r.cn.filter(c=>x.msHit(p,c)).length>=2)}''')
    await h.fill('#ami','Lionel Messi')
    await h.press('#ami','Enter')
    assert await h.evaluate("!document.getElementById('ami').validity.valid")
    best=await h.evaluate('''()=>{const x=__arena,r=x.A.room;
        return x.P.find(p=>p.leg&&!LOW.has(p.n)&&r.cn.filter(c=>x.msHit(p,c)).length>=2).n}''')
    await h.fill('#ami',best)
    await h.press('#ami','Enter')
    await g.wait_for_function('()=>__arena.A.players.Ana.ar===1')
    assert await g.evaluate("[...document.querySelectorAll('.aboard b')].every(b=>b.textContent==='0')")
    await g.context.set_offline(True)
    await g.fill('#ami',best)
    await g.press('#ami','Enter')
    assert await g.evaluate('!__arena.A.players.Leo.ar')
    await g.context.set_offline(False)
    await g.press('#ami','Enter')
    await h.wait_for_function('()=>__arena.A.players.Leo.ar===1')
    await g.reload()
    await g.click('[data-a=aback]')
    await g.wait_for_function("()=>__arena.A.room?.ph==='q'&&__arena.A.players.Leo.ar===1")
    assert await g.locator('#ami').count()==0
    await h.click('[data-a=aleave]')
    await g.wait_for_function('()=>__arena.A.room.host==="Leo"')
    await t.fill('#ami',best)
    await t.press('#ami','Enter')
    for p in [g,t]:
        await p.wait_for_selector('.msr')
        assert await p.evaluate('__arena.A.players.Leo.pts===__arena.A.players.Max.pts')
    print('Súbita filtro, marcador oculto, corte, recarga, relevo y empate OK')
    for p in [g,t]:
        await p.wait_for_function("()=>__arena.A.room.r===2")
    for p in [h,g,t]:
        await p.context.close()

async def xi(b,errors):
    h,g=[await mobile(b,u,'precio-xi.html',errors) for u in ['Ana','Leo']]
    for p,n in zip([h,g],['Ana','Leo']):
        await p.click('[data-xi=online]')
        await p.fill('#xiname',n)
    await h.click('[data-xi=create]')
    await h.wait_for_function('()=>XI.room()')
    await g.fill('#xicode',await h.inner_text('.xi-box h2'))
    await g.press('#xicode','Enter')
    await h.click('[data-xi=launch]')
    await g.fill('#xi-value','12,5')
    await h.fill('#xi-value','21')
    await h.press('#xi-value','Enter')
    await g.wait_for_function("()=>document.getElementById('xi-done').textContent==='1'")
    assert await g.input_value('#xi-value')=='12,5'
    await g.press('#xi-value','Enter')
    for p in [g,h]:
        await p.wait_for_function("()=>XI.state().stage==='reveal'")
    assert await g.evaluate('XI.state()')==await h.evaluate('XI.state()')
    print('Precio XI, entrada con Enter, pujas y resolución OK')
    for p in [g,h]:
        await p.context.close()

async def adivina(b,errors):
    p=await mobile(b,'Ana','adivina.html#diario',errors)
    await p.click('#hint')
    name=await p.evaluate('__adv.S.g.player')
    await p.reload()
    assert await p.evaluate('__adv.S.g.hints===1')
    await p.fill('#qi',name)
    await p.press('#qi','Enter')
    await p.wait_for_selector('#share')
    assert await p.evaluate('__adv.S.g.pts===92')
    await p.click('#home')
    await p.click('[data-m=libre]')
    await p.click('#give')
    await p.click('#again')
    await p.click('#give')
    await p.click('#home')
    await p.click('[data-m=amigos]')
    await p.click('#go')
    names=[]
    for i in range(2):
        await p.click('#go')
        name=await p.evaluate('__adv.S.g.player')
        names.append(name)
        await p.fill('#qi',name)
        await p.press('#qi','Enter')
        if not i: await p.click('#nextp')
    assert len(set(names))==2
    assert await p.locator('.rank>div>b:first-child').all_text_contents()==['1','1']
    print('Adivina diario, recarga, libre, turnos y empate OK')
    await p.context.close()

async def main():
    errors=[]
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'))
        await topo(b,errors)
        await ms(b,errors)
        await xi(b,errors)
        await adivina(b,errors)
        await b.close()
    assert not errors,errors

if __name__=='__main__':
    asyncio.run(main())
