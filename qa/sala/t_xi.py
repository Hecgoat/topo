import shutil
import asyncio,sys
from harness import *
async def run(n=3,leave_host=False):
    errs=[];store=Store()
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'))
        names=['Hector','Ana','Beto','Cris'][:n]
        pgs=[await player(b,store,nm,'precio-xi.html',errs,skew=(-180000 if i==1 else 0)) for i,nm in enumerate(names)]
        for pg,nm in zip(pgs,names):
            await until(pg,"()=>document.querySelector('[data-xi=online]')",what='menú');await pg.click('[data-xi=online]')
            await until(pg,"()=>document.getElementById('xiname')");await pg.fill('#xiname',nm)
        h=pgs[0];await h.click('[data-xi=create]');await until(h,"()=>XI.room()",t=12000,what='sala creada')
        code=(await h.evaluate("location.hash+JSON.stringify(XI.room())"),await h.inner_text('.xi-box h2'))[1]
        for g in pgs[1:]:
            await g.fill('#xicode',code);await g.click('[data-xi=join]');await until(g,"()=>XI.room()",t=12000,what='entrar')
        await until(h,f"()=>document.querySelector('[data-xi=launch]')&&document.body.textContent.includes('{n}/8')",what='todos en el lobby')
        await h.click('[data-xi=launch]')
        rounds=0;host=h;active=list(pgs)
        while True:
            for pg in active: await until(pg,"()=>XI.state()&&['bid','reveal','end'].includes(XI.state().stage)",t=12000,what='partida')
            st=await host.evaluate("XI.state().stage")
            if st=='end':break
            if st=='bid':
                rounds+=1
                for i,pg in enumerate(active):
                    if await pg.query_selector('#xi-value'):
                        await pg.fill('#xi-value',str(10+i*7+rounds));await pg.press('#xi-value','Enter')
                for pg in active: await until(pg,"()=>XI.state().stage!=='bid'",t=12000,what=f'resolver ronda {rounds}')
            # el anfitrión se va a la mitad
            if leave_host and rounds==4 and host is h:
                await h.click('[data-xi=leave]');active=pgs[1:]
                await until(active[0],"()=>XI.isHost()",t=15000,what='relevo de anfitrión');host=active[0]
            st=await host.evaluate("XI.state().stage")
            if st=='reveal':
                await until(host,"()=>document.querySelector('[data-xi=next]')",what='botón siguiente');r0=await host.evaluate("XI.state().round");await host.click('[data-xi=next]')
                await until(host,"r=>XI.state().stage!=='reveal'||XI.state().round!==r",r0,what='avanza')
            if rounds>60: raise AssertionError('no termina')
        finals=[await pg.evaluate("JSON.stringify(XI.state().teams.map(t=>[t.total,t.points]))") for pg in active]
        assert len(set(finals))==1,f'resultados distintos {finals}'
        await b.close()
    return rounds,finals[0],errs
if __name__=='__main__':
    for n,lh in ([(4,True)] if 'relevo' in sys.argv else [(2,False),(3,False),(4,True)]):
        r,f,errs=asyncio.run(run(n,lh));print(f'Precio XI {n} jugadores{" (se va el anfitrión)" if lh else ""}: {r} rondas, final {f}')
        for e in errs[:8]: print('  ERROR',e)
