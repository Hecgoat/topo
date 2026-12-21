# El cuadro «¿Te pasaron un código?» de cualquier juego lleva a la sala que sea (Topo, Precio XI o Muerte súbita)
import asyncio
from harness import *
from t_arena import gate
async def join_with(b,store,errs,code,name):
    g=await player(b,store,name,'index.html#ms',errs);await gate(g,'sala')
    await until(g,"()=>document.getElementById('ajc')",what='cuadro de código');await g.fill('#ani',name);await g.fill('#ajc',code);await g.press('#ajc','Enter');return g
async def run():
    errs=[];store=Store();out=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        # Topo: creada desde Topo → Con amigos
        h=await player(b,store,'Hector','index.html#topo',errs);await until(h,"()=>document.querySelector('[data-ok=topo]')");await h.click('[data-ok=topo]')
        await h.click('#topo [data-a=way][data-x="0"]');await until(h,"()=>document.getElementById('nmi')");await h.fill('#nmi','Hector');await h.click('#topo [data-a=lnew]')
        await until(h,"()=>window.__live.L.room&&window.__live.L.code",t=12000,what='sala de Topo');tc=await h.evaluate("window.__live.L.code")
        g=await join_with(b,store,errs,tc,'Ana');await until(g,"()=>window.__live.L.room&&document.body.dataset.view==='topo'",t=12000,what='entrar a Topo con el código');out.append('Topo OK')
        # Precio XI: creada desde Precio XI → Con amigos
        h2=await player(b,store,'Beto','precio-xi.html',errs);await until(h2,"()=>document.querySelector('[data-xi=online]')");await h2.click('[data-xi=online]')
        await until(h2,"()=>document.getElementById('xiname')");await h2.fill('#xiname','Beto');await h2.click('[data-xi=create]')
        await until(h2,"()=>XI.room()",t=12000,what='sala de Precio XI');xc=await h2.inner_text('.xi-box h2')
        g2=await join_with(b,store,errs,xc,'Cris');await until(g2,"()=>location.pathname.endsWith('precio-xi.html')&&window.XI&&XI.room()",t=15000,what='entrar a Precio XI con el código')
        await until(h2,"()=>document.body.textContent.includes('2/8')",what='los dos en Precio XI');out.append('Precio XI OK')
        # Muerte súbita
        h3=await player(b,store,'Dani','index.html#ms',errs);await gate(h3,'sala');await until(h3,"()=>document.getElementById('ani')");await h3.fill('#ani','Dani')
        await h3.click('#sala [data-a=hnew]');await until(h3,"()=>window.__arena.A.room");mc=await h3.evaluate("window.__arena.A.code")
        g3=await join_with(b,store,errs,mc,'Eva');await until(g3,"()=>window.__arena.A.room&&window.__arena.A.room.g==='ms'",what='entrar a Muerte súbita');out.append('Muerte súbita OK')
        g4=await join_with(b,store,errs,'ZZZZ','Fran');await until(g4,"()=>document.body.textContent.includes('No hay ninguna sala con el código ZZZZ')",what='aviso de código inexistente');out.append('Código inexistente OK')
        await b.close()
    return out,errs
if __name__=='__main__':
    out,errs=asyncio.run(run());print(' | '.join(out))
    for e in errs[:8]: print('  ERROR',e)
