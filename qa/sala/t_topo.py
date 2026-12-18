import asyncio,sys,random
from harness import *
LIVE='window.__live'
async def run(n=4,variant=0,rounds=2):
    errs=[];store=Store()
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        names=['Hector','Ana','Beto','Cris','Dani','Eva','Fran'][:n]
        pgs=[await player(b,store,nm,'index.html#topo',errs,skew=(-240000 if i==1 else 0)) for i,nm in enumerate(names)]
        for pg,nm in zip(pgs,names):
            await until(pg,"()=>document.querySelector('[data-ok=topo]')",what='reglas Topo')
            await pg.click('[data-ok=topo]')
            await pg.click('#topo [data-a=way][data-x="0"]')
            await until(pg,"()=>document.getElementById('nmi')",what='Firebase conectado')
            await pg.fill('#nmi',nm)
        h=pgs[0];await h.click('#topo [data-a=lnew]')
        await until(h,"()=>window.__live.L.code&&window.__live.L.room",what='sala creada')
        code=await h.evaluate("window.__live.L.code")
        for g in pgs[1:]:
            await g.fill('#ljc',code.lower());await g.press('#ljc','Enter')
            await until(g,"()=>window.__live.L.room",what='entrar a la sala')
        await until(h,f"()=>Object.keys(window.__live.L.players).length=={n}",what=f'{n} jugadores en la sala')
        for pg in pgs: await until(pg,f"()=>document.querySelectorAll('#topo .chips .chip').length=={n}",what='lista de jugadores')
        if variant: await h.click(f'#topo [data-a=lvar][data-x="{variant}"]');await until(h,f"()=>window.__live.L.room.v=={variant}")
        log=[]
        for rd in range(rounds):
            if rd==0: await pgs[-1].focus('#ldor')  # alguien está escribiendo su dorsal
            await h.click('#topo [data-a=lstart]')
            for pg in pgs: await until(pg,"()=>document.querySelector('#topo .fc, #topo .note')&&!document.getElementById('ldor')",what='pantalla de juego (aunque estuviera escribiendo)')
            for pg in pgs: await until(pg,f"()=>window.__live.L.room.phase=='play'",what='ronda empieza')
            r=await h.evaluate("window.__live.L.room");ids=r['order']
            # cada uno ve su carta: el topo no ve al futbolista
            pl=await h.evaluate("i=>window.__live.P[i].n",r['pi'])
            for pg in pgs:
                me=await pg.evaluate("window.__live.cid");html=await pg.inner_html('#topo')
                if me in ids:
                    istopo= me in (r['topo'],r['topo2'])
                    assert (pl in html)!=istopo, f'[{pg.name}] carta incorrecta (topo={istopo})'
            await h.click('#topo [data-a=lvote]')
            for pg in pgs: await until(pg,"()=>window.__live.L.room.phase=='vote'&&document.querySelector('#topo [data-a=lv]')",what='botones de voto')
            # todos votan al topo menos uno (que vota a otro)
            for i,pg in enumerate(pgs):
                me=await pg.evaluate("window.__live.cid");tgt=r['topo'] if me!=r['topo'] else [x for x in ids if x!=me][0]
                await pg.click(f'#topo [data-a=lv][data-id="{tgt}"]')
            await until(h,"()=>['guess','reveal'].includes(window.__live.L.room.phase)",what='cierre automático de votación')
            ph=await h.evaluate("window.__live.L.room.phase")
            if ph=='guess':
                t=[pg for pg in pgs if await pg.evaluate("window.__live.cid")==r['topo']][0]
                await until(t,"()=>document.getElementById('lg')",what='topo puede adivinar')
                await t.fill('#lg',pl if rd%2 else ('Kaká' if pl!='Kaká' else 'Pelé'));await t.press('#lg','Enter')
            for pg in pgs: await until(pg,"()=>window.__live.L.room.phase=='reveal'",what='resultado')
            res=await h.evaluate("[window.__live.L.room.res,window.__live.L.room.score]")
            # todos ven el mismo marcador
            for pg in pgs: await until(pg,"s=>JSON.stringify(window.__live.L.room.score)===s",json.dumps(res[1],separators=(',',':')),what='mismo marcador')
            log.append(res[0])
        # Extra: entra alguien con la ronda empezada, sale el anfitrión y otro toma el mando
        await h.click('#topo [data-a=lstart]')
        for pg in pgs: await until(pg,"()=>window.__live.L.room.phase=='play'")
        late=await player(b,store,'Tarde','index.html#topo',errs)
        await until(late,"()=>document.querySelector('[data-ok=topo]')");await late.click('[data-ok=topo]')
        await late.click('#topo [data-a=way][data-x="0"]');await until(late,"()=>document.getElementById('nmi')");await late.fill('#nmi','Tarde')
        await late.fill('#ljc',code);await late.press('#ljc','Enter')
        await until(late,"()=>document.querySelector('#topo').textContent.includes('Jugarás desde la')",what='aviso de entrar tarde')
        await h.click('#topo [data-a=lleave]');await h.click('#topo [data-a=lleave]')
        rest=pgs[1:]+[late]
        await until(rest[0],"()=>window.__live.L.room.host===window.__live.cid",t=12000,what='nuevo anfitrión')
        nh=rest[0];await until(nh,"()=>document.querySelector('#topo [data-a=lvote]')",what='botón del nuevo anfitrión')
        await nh.click('#topo [data-a=lvote]')
        r=await nh.evaluate("window.__live.L.room")
        for pg in rest:
            me=await pg.evaluate("window.__live.cid")
            if me in r['order']:
                await until(pg,"()=>document.querySelector('#topo [data-a=lv]')",what='voto tras relevo')
                tgt=[x for x in r['order'] if x!=me and x!=await h.evaluate("window.__live.cid")][0]
                await pg.click(f'#topo [data-a=lv][data-id="{tgt}"]')
        await until(nh,"()=>['guess','reveal'].includes(window.__live.L.room.phase)",t=12000,what='votación se cierra sin el anfitrión que se fue')
        if len(rest)>=3 and variant!=2:
            await nh.click('#topo [data-a=lskipguess]') if await nh.query_selector('#topo [data-a=lskipguess]') else None
            await until(nh,"()=>window.__live.L.room.phase=='reveal'");await nh.click('#topo [data-a=lstart]')
            await until(late,"()=>window.__live.L.room.phase=='play'&&window.__live.L.room.order.includes(window.__live.cid)",what='el que llegó tarde juega la siguiente')
        log.append('relevo OK')
        await b.close()
    return log,errs,store.writes
if __name__=='__main__':
    for n,v in ([(int(a.split(':')[0]),int(a.split(':')[1])) for a in sys.argv[1:]] or [(3,0),(4,0),(6,1),(5,2)]):
        log,errs,w=asyncio.run(run(n,v,2))
        print(f'{n} jugadores, variante {v}:',' | '.join(log),'| escrituras',w)
        for e in errs[:8]: print('  ERROR',e)
