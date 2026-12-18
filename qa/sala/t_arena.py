import asyncio,sys
from harness import *
async def gate(pg,v):
    await pg.wait_for_timeout(400)
    ok=await pg.query_selector(f'[data-ok={v}]')
    if ok and await ok.is_visible(): await ok.click()
async def run(game,n=3,rounds=5,leave=False):
    errs=[];store=Store()
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        names=['Hector','Ana','Beto','Cris','Dani'][:n]
        pgs=[await player(b,store,nm,'index.html#sala',errs,skew=(90000 if i==2 else 0)) for i,nm in enumerate(names)]
        for pg,nm in zip(pgs,names):
            await gate(pg,'sala')
            await until(pg,"()=>document.getElementById('ani')",what='sala lista')
            await pg.fill('#ani',nm)
        h=pgs[0]
        await h.click(f'#sala [data-a=ag][data-x={game}]');await h.click('#sala [data-a=anew]')
        await until(h,"()=>window.__arena.A.room",what='sala creada');code=await h.evaluate("window.__arena.A.code")
        for g in pgs[1:]:
            await g.fill('#ajc',code);await g.press('#ajc','Enter');await until(g,"()=>window.__arena.A.room",what='entrar')
        await until(h,f"()=>document.querySelectorAll('#sala .lineup>div:not(.empty)').length=={n}",what='alineación completa')
        await h.click('#sala [data-a=an][data-x="0"]');await until(h,"()=>window.__arena.A.room.n==5")
        await h.click('#sala [data-a=astart]')
        allp=pgs
        for r in range(1,rounds+1):
            if leave and r==3:
                await h.click('#sala [data-a=aleave]');pgs=pgs[1:];h=pgs[0]
                await until(h,"()=>window.__arena.A.room.host===window.__arena.cid",t=15000,what='relevo en la sala')
            for pg in pgs: await until(pg,f"()=>window.__arena.A.room.ph=='q'&&window.__arena.A.room.r=={r}",t=15000,what=f'ronda {r}')
            for i,pg in enumerate(pgs):
                if game=='intruso':
                    odd=await pg.evaluate("(()=>{const A=window.__arena.A;return null})()")
                    btns=await pg.query_selector_all('#sala [data-a=ai]')
                    assert len(btns)==4,f'[{pg.name}] {len(btns)} opciones'
                    await btns[i%4].click()
                else:
                    name=await pg.evaluate("window.__arena.aT(window.__arena.A.room.r).n")
                    await until(pg,"()=>document.getElementById('ati')",what='casilla tray')
                    await pg.fill('#ati',name if i!=1 else 'Kaká');await pg.press('#ati','Enter')
            if game=='tray':  # al que falló le quedan intentos: el host cierra la ronda
                await h.wait_for_timeout(500);await h.click('#sala [data-a=askip]')
            for pg in pgs: await until(pg,f"()=>window.__arena.A.room.ph!='q'||window.__arena.A.room.r>{r}",t=20000,what=f'fin ronda {r}')
        for pg in pgs: await until(pg,"()=>window.__arena.A.room.ph=='end'",t=15000,what='final')
        boards=[await pg.evaluate("[...document.querySelectorAll('#sala .aboard b')].map(x=>x.textContent).join(',')") for pg in pgs]
        if len(set(boards))>1:
            for pg in pgs: print(pg.name,await pg.evaluate("JSON.stringify(Object.values(window.__arena.A.players).map(p=>[p.name,p.pts,p.sd,p.ar]))"))
            print('store',{k:(v.get('name'),v.get('pts'),v.get('sd')) for k,v in store.docs.items() if '/players/' in k}, store.docs[[k for k in store.docs if k.count('/')==1][0]].get('seed'))
            raise AssertionError(f'marcadores distintos {boards}')
        await b.close()
    return boards[0],errs
if __name__=='__main__':
    for g,lv in [('intruso',False),('tray',False),('intruso',True)]:
        bd,errs=asyncio.run(run(g,3,5,lv));print(g,'(se va el anfitrión)' if lv else '','marcador final',bd)
        for e in errs[:8]: print('  ERROR',e)
