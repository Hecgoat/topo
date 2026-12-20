import asyncio,sys
from harness import *
from t_arena import gate
BEST="""(lvl)=>{const X=window.__arena,R=X.A.room,sc=p=>R.cn.filter(c=>X.msHit(p,c)).length;const l=X.P.filter(p=>typeof KNOWN!=="function"||KNOWN(p)).sort((a,b)=>sc(b)-sc(a));return l[Math.min(l.length-1,lvl*40)].n}"""
async def run(n=3,goal_idx=0,tie=False):
    errs=[];store=Store()
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        names=['Hector','Ana','Beto','Cris'][:n]
        pgs=[await player(b,store,nm,'index.html#sala',errs,skew=(60000 if i==1 else 0)) for i,nm in enumerate(names)]
        for pg,nm in zip(pgs,names):
            await gate(pg,'sala');await until(pg,"()=>document.getElementById('ani')");await pg.fill('#ani',nm)
        h=pgs[0];await h.click('#sala [data-a=hg][data-x=ms]');await h.click('#sala [data-a=hnew]')
        await until(h,"()=>window.__arena.A.room",what='sala');code=await h.evaluate("window.__arena.A.code")
        for g in pgs[1:]:
            await g.fill('#ajc',code);await g.press('#ajc','Enter');await until(g,"()=>window.__arena.A.room")
        await until(h,"()=>document.body.textContent.includes('Puntos para ganar')",what='opción de meta')
        await h.click(f'#sala [data-a=amg][data-x="{goal_idx}"]');await until(h,"()=>window.__arena.A.room.goal==3")
        await until(h,f"()=>document.querySelectorAll('#sala .lineup>div:not(.empty)').length=={n}")
        await h.click('#sala [data-a=astart]');rounds=0;log=[]
        while True:
            for pg in pgs: await until(pg,"()=>['q','end'].includes(window.__arena.A.room.ph)",t=20000,what='ronda o final')
            if await h.evaluate("window.__arena.A.room.ph")=='end':break
            rounds+=1;r=await h.evaluate("window.__arena.A.room.r")
            for pg in pgs: await until(pg,f"()=>window.__arena.A.room.r=={r}&&document.getElementById('ami')&&document.querySelectorAll('#sala .msc>div').length>={max(2,n)}",what='condiciones visibles')
            conds=await h.evaluate("[...document.querySelectorAll('#sala .msc b')].map(x=>x.textContent).join(' | ')")
            for i,pg in enumerate(pgs):
                nm=await pg.evaluate(BEST,0 if (i==0 or (tie and rounds==1)) else i)
                await pg.fill('#ami',nm);await pg.press('#ami','Enter')
            for pg in pgs: await until(pg,"()=>window.__arena.A.room.ph!=='q'",t=15000,what='todos eligieron → resultado')
            res=await h.evaluate("[...document.querySelectorAll('#sala .msr>div')].map(d=>d.querySelector('b').textContent+':'+d.querySelector('em').textContent).join(' ')")
            log.append(f'R{r}: {conds}  →  {res}')
            if rounds>15: raise AssertionError('no termina')
        boards=[await pg.evaluate("[...document.querySelectorAll('#sala .aboard b')].map(x=>x.textContent).join(',')") for pg in pgs]
        assert len(set(boards))==1,boards
        win=await h.evaluate("document.querySelector('#sala .vit b').textContent")
        await b.close()
    return log,boards[0],win,errs
if __name__=='__main__':
    for n,tie in [(3,False),(4,True)]:
        log,bd,win,errs=asyncio.run(run(n,0,tie))
        print(f'--- {n} jugadores{" (empate en la ronda 1)" if tie else ""}');print('\n'.join(log));print('final',bd,'| ganador:',win)
        for e in errs[:8]: print('  ERROR',e)
