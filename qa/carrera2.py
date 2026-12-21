"""Con playwright y Chromium instalados, servir el repo en 8091 y ejecutar python3 qa/carrera2.py [carreras]."""
import sys
import shutil
from statistics import median
from collections import Counter
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
SIM = (ROOT/'qa/carrera2.js').read_text()
URL = sys.argv[2] if len(sys.argv)>2 else 'http://127.0.0.1:8091/carrera.html'
RUNS = int(sys.argv[1]) if len(sys.argv)>1 else 8
errors = []
def smoke(browser):
    p = browser.new_page(viewport={'width': 320, 'height': 740}, reduced_motion='reduce')
    p.on("pageerror",lambda e: errors.append(str(e)))
    p.set_default_timeout(5000)
    # Se sirve el HTML estable desde git. Todo ocurre en un perfil efímero.
    import subprocess
    baseline = subprocess.check_output(['git','show','8164494:carrera.html'],cwd=ROOT)
    p.route(URL,lambda route: route.fulfill(body=baseline,content_type='text/html'),times=1)
    p.goto(URL)
    draft = dict(name="Alex Torres",nat="Argentina",pos="DEL",style=0,dorsal=9,foot="Diestro",mode="intensa",code="TOPO2")
    p.evaluate("d=>__car.begin(d)",draft)
    p.click(".opts button:first-child")
    old = p.evaluate("localStorage.getItem('topo2:car2')")
    p.goto(URL)
    assert p.evaluate("__car.S.p.name")==draft['name']
    assert p.evaluate("!!__car.S.life")
    p.click(".notice")
    p.click("[data-action=reply] >> nth=0")
    p.click("[data-arg=Redes]")
    p.click("[data-action=post] >> nth=1")
    p.keyboard.press("Escape")
    p.click("[data-arg=wallet]")
    p.click("[data-action=buy][data-arg=boots]")
    p.click("[data-action=sponsor][data-arg='0']")
    p.reload()
    assert p.evaluate("Math.abs(__car.S.p.cash-.038)<1e-6")
    assert p.evaluate("__car.S.life.money.deal.id==='0' && __car.S.life.phone.reach>0")
    for tab in ['profile','phone','world','wallet','trophy']:
        p.click('.shortcut[data-arg='+tab+']')
        assert p.evaluate("panel.scrollWidth===panel.clientWidth && document.documentElement.scrollWidth<=innerWidth")
        if tab=='phone':
            assert not p.locator('[data-action=reply]').count()
        if tab=='wallet':
            assert not p.locator('[data-action=buy][data-arg=boots],[data-action=sponsor]').count()
        p.keyboard.press("Escape")
    assert p.evaluate("localStorage.getItem('topo2:car2')")==old
    import json
    initial = json.loads(old)
    p.evaluate("d=>__car.begin(d)",draft)
    p.click(".opts button:first-child")
    for key in ['ovr','club','pot','age','year']:
        assert p.evaluate("k=>__car.S.p[k]",key)==initial['p'][key]
    # El calendario nuevo conserva la entrada a la carrera y alterna el resto.
    assert p.evaluate("__car.S.q.slice(0,2)")==initial['q'][:2]
    assert p.evaluate("__car.S.q.at(-1).t")=="sim"
    p.click('.opts button:first-child')
    p.click('[data-d]')
    assert p.evaluate('__car.S.q[0].ctx')=='debut'
    before = p.evaluate('__car.S.q[0]')
    p.reload()
    assert p.evaluate('__car.S.q[0]')==before
    # Se validan la asistencia, el guardado durante el tiro y la prima.
    p.evaluate("""()=>{const s=__car.S;s.q=[{t:'km',ctx:'debut',sc:2,ch:2},{t:'sim'}];
        s.life.money.deal={id:0,bonus:.025};s.p.ovr=82;__car.render()}""")
    p.click('#ready')
    p.wait_for_selector('.mate:not(.marked)')
    p.click('.mate:not(.marked)')
    p.reload()
    assert p.evaluate('__car.S.cur.kmA===1 && __car.S.cur.kmG===0')
    p.click('.play .cta')
    assert p.evaluate('__car.S.last.ast>=1')
    p.click('.play .cta')
    assert p.evaluate('__car.S.life.money.pay[0].bonus===.025')
    p.reload()
    assert p.evaluate('__car.S.life.money.pay.length===1 && __car.S.hist.length===1')
    p.evaluate("""()=>{const s=__car.S;s.q=[{t:'pens',us:'Argentina',them:'Chile',kick:'Final',onDone:'natPens'}];__car.render()}""")
    p.click('[data-z="2"]')
    p.reload()
    assert p.evaluate('__car.S.q[0].a.length===1')
    # Exprés permite descartar una sugerencia antes de jugar, sin cambiar el partido.
    p.evaluate("d=>__car.begin(d)",dict(draft,mode='express',pos='DEF'))
    p.click('.opts button:first-child')
    p.evaluate("""()=>{
        const s=__car.S
        s.q=[{t:'km',ctx:'liga',sc:1,guided:true},{t:'sim'}]
        __car.render()
    }""")
    fixture=p.evaluate('__car.S.q[0].teams')
    p.reload()
    p.click('#change-play')
    assert p.evaluate('__car.S.q[0].teams')==fixture
    assert p.locator('.play [data-i]').count()==3
    p.click('.play [data-i="0"]')
    p.click('#ready')
    p.click('#ready')
    p.wait_for_selector('.brief')
    p.reload()
    assert p.evaluate('__car.S.life.matches.length===1 && __car.S.hist.length===0')
    p.click('.brief .cta')
    assert p.evaluate('__car.S.hist.length===1 && __car.S.life.money.pay.length===1')
    p.evaluate("""()=>{__car.S.q=[{t:'market',o:['Barcelona']}];__car.render()}""")
    assert 'Firmar con' in p.locator('[data-o]').inner_text()
    p.click('[data-o]')
    assert p.evaluate("__car.S.p.club==='Barcelona' && __car.S.p.ctr===3")

    p.evaluate("""()=>{Storage.prototype.setItem=()=>{throw Error('quota')};__car.render()}""")
    assert p.is_visible('#save-warning')
    assert p.evaluate("localStorage.getItem('topo2:car2')")==old
    p.close()
    assert not errors,errors
    print("OK · Partida estable, migración, móvil, compras, asistencia, nómina, penales y guardado")



with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    smoke(browser)
    page = browser.new_page(viewport={'width':390,'height':844}, reduced_motion='reduce')
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.goto(URL)
    page.set_default_timeout(4000)
    totals = Counter()
    samples = {"intensa": [], "express": []}
    for i in range(0,RUNS,4):
        try:
            result = page.evaluate(SIM,[i,min(RUNS-i,4)])
            totals.update(result['totals'])
            for sample in result['samples']:
                samples[sample['mode']].append(sample)
        except Exception:
            print(page.evaluate('[__car.S.code,__car.S.q[0]]'),errors[:3])
            raise
        assert not errors, errors[:3]
    print(dict(totals))
    for mode, group in samples.items():
        if not group:
            continue
        print(mode, len(group), 'carreras. Medianas aproximadas en segundos',
              {k: median(row[k] for row in group) for k in ('inicio','campo','decisiones','cierre','total')})
        print('Rango estimado',min(row['total'] for row in group),max(row['total'] for row in group))
    browser.close()
