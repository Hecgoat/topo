import shutil
import asyncio
from harness import *
async def m():
    errs=[];s=Store()
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'))
        pg=await player(b,s,'A','adivina.html',errs,{'topo2:ayuda-tip':'0'})
        await pg.wait_for_timeout(2200);await pg.screenshot(path='/tmp/d0.png')
        bb=await pg.locator('#ta-btn').bounding_box();x,y=bb['x']+30,bb['y']+30
        # tap normal abre la ayuda
        await pg.mouse.click(x,y);await pg.wait_for_timeout(300);assert await pg.query_selector('#ta'),'tap no abre';await pg.keyboard.press('Escape')
        # arrastrar a la izquierda arriba
        await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.move(x-120,y-300,steps=8);await pg.mouse.move(60,200,steps=8);await pg.mouse.up();await pg.wait_for_timeout(400)
        assert not await pg.query_selector('#ta'),'arrastrar abrió la ayuda'
        bb2=await pg.locator('#ta-btn').bounding_box();print('tras arrastrar',bb2)
        print(await pg.evaluate("[document.getElementById('ta-btn').className,document.getElementById('ta-btn').style.cssText,localStorage.getItem('topo2:ayuda-pos')]"));assert bb2['x']<20,'no se pegó a la izquierda'
        await pg.screenshot(path='/tmp/d1.png')
        await pg.reload();await pg.wait_for_timeout(1200);bb3=await pg.locator('#ta-btn').bounding_box();print('tras recargar',bb3)
        assert abs(bb3['y']-bb2['y'])<5,'no recuerda la posición'
        # pegar al borde derecho: se esconde
        x,y=bb3['x']+30,bb3['y']+30;await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.move(380,500,steps=10);await pg.mouse.move(389,500,steps=3);await pg.mouse.up();await pg.wait_for_timeout(400)
        cls=await pg.get_attribute('#ta-btn','class');print('clase',cls);assert 'ta-peek' in cls
        await pg.screenshot(path='/tmp/d2.png')
        await pg.click('#ta-btn',force=True);await pg.wait_for_timeout(300);assert 'ta-peek' not in await pg.get_attribute('#ta-btn','class'),'no vuelve'
        print(errs)
asyncio.run(m())
