# El topo atrapado escribe el nombre: con una errata antes, sin tildes, tocando la sugerencia y con la pantalla redibujándose.
import asyncio
from harness import *
async def run():
    errs=[];store=Store()
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pgs=[await player(b,store,nm,'index.html#topo',errs) for nm in ['Hector','Ana','Beto']]
        for pg in pgs:
            await until(pg,"()=>document.querySelector('#topo [data-a=lnew]')&&!document.querySelector('#topo [data-a=lnew]').disabled");await pg.fill('#nmi',pg.name)
        h=pgs[0];await h.click('#topo [data-a=lnew]');await until(h,"()=>window.__live.L.code&&window.__live.L.room")
        code=await h.evaluate("window.__live.L.code")
        for g in pgs[1:]: await g.fill('#ljc',code);await g.press('#ljc','Enter');await until(g,"()=>window.__live.L.room")
        await until(h,"()=>Object.keys(window.__live.L.players).length==3")
        assert await h.evaluate("window.__live.L.room.f")==2,'Por defecto salen los actuales'
        for modo in ['errata y luego bien','sugerencia','redibujado','ambiguo']:
            await until(h,"()=>document.querySelector('#topo [data-a=lstart]')&&!document.querySelector('#topo [data-a=lstart]').disabled",what='botón de empezar')
            await h.click('#topo [data-a=lstart]');await until(h,"()=>window.__live.L.room.phase=='play'")
            obj='Cristiano Ronaldo' if modo=='ambiguo' else 'Pedri'
            pi=await h.evaluate("n=>window.__live.P.findIndex(p=>p.n===n)",obj);store.docs['rooms/'+code]['pi']=pi;store.notify('rooms/'+code)
            for pg in pgs: await until(pg,"i=>window.__live.L.room.pi===i",pi)
            await h.click('#topo [data-a=lvote]')
            for pg in pgs: await until(pg,"()=>document.querySelector('#topo [data-a=lv]')")
            r=store.docs['rooms/'+code];topo=None
            for pg in pgs:
                me=await pg.evaluate("window.__live.cid")
                if me==r['topo']: topo=pg
                await pg.click(f"#topo [data-a=lv][data-id=\"{r['topo'] if me!=r['topo'] else [x for x in r['order'] if x!=me][0]}\"]")
            await until(topo,"()=>document.getElementById('lg')",what='pantalla de adivinar')
            if modo=='errata y luego bien':
                await topo.fill('#lg','xxxxxx');await topo.press('#lg','Enter');await topo.fill('#lg','pedri');await topo.click('#lgf button')
            elif modo=='sugerencia':
                await topo.type('#lg','ped');await topo.click('.sugs [data-elige="Pedri"]')
            elif modo=='redibujado':
                await topo.type('#lg','Pedri González');await topo.evaluate("document.activeElement.blur()")
                store.docs['rooms/'+code]['t']+=1;store.notify('rooms/'+code)
                for x in list(store.docs):
                    if '/players/' in x: store.docs[x]['t']+=1;store.notify(x)
                await topo.wait_for_timeout(600);assert await topo.input_value('#lg')=='Pedri González','Se borró lo escrito'
                await topo.click('#lgf button')
            else:
                await topo.fill('#lg','ronaldo');await topo.click('#lgf button');await until(topo,"()=>document.querySelectorAll('.sugs button').length>1",what='elegir entre varios')
                assert await h.evaluate("window.__live.L.room.phase")=='guess';await topo.click(f'.sugs [data-elige="{obj}"]')
            for pg in pgs: await until(pg,"()=>window.__live.L.room.phase=='reveal'",what='resultado')
            res=await h.evaluate("window.__live.L.room.res");assert 'se salvó' in res and obj in res,res
            print(modo,'→',res)
        assert not errs,errs
        await b.close()
asyncio.run(run());print('Nombres OK')
