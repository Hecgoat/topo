"""Verifica los nueve ejercicios y el regreso a la partida en un navegador efímero."""
import shutil
import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8091/carrera.html'
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    p = browser.new_page(viewport={'width': 390, 'height': 844}, reduced_motion='reduce')
    p.set_default_timeout(7000)
    p.on('pageerror', lambda e: errors.append(str(e)))
    def saved():
        return p.evaluate("localStorage.getItem('topo2:car2-pruebas')")

    p.goto(url + '?entreno=ataque')
    p.wait_for_selector('#challenge.dribble')
    assert saved() is None
    p.click('.practice-top a')
    p.fill('#fname', 'Alex Torres')
    p.click('#start')
    p.click('.opts .opt:first-child')
    p.wait_for_selector('[data-arg=profile]')
    before = saved()
    assert before
    p.click('[data-arg=profile]')
    p.click('.train-link')
    for mode in ['dribble', 'pass', 'block', 'save', 'header', 'claim', 'power', 'post', 'free']:
        p.wait_for_selector('#challenge.' + mode)
        assert p.locator('.practice nav a').count() == 9
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        p.click('#ready')
        if mode == 'dribble':
            for phase, lane in [('receive', 'balón'), ('carry', 'libre'), ('shoot', 'libre')]:
                p.click(f'#challenge[data-phase="{phase}"] [aria-label$="{lane}"]')
        elif mode == 'pass':
            p.wait_for_selector('#challenge .mate')
            assert p.locator('#challenge .play-ball, #challenge .hero-ball').count() == 1
            p.click('.mate:not(.marked)')
        elif mode in ('block', 'save'):
            p.click('#challenge .incoming')
        else:
            p.click('#ready')
        p.wait_for_selector('[data-step="trainingResult"]')
        if mode == 'dribble':
            assert '2 – 1' in p.locator('.scoreline').inner_text()
        assert saved() == before, mode
        if mode != 'free':
            p.click('.practice .cta')
    p.click('.practice-top a')
    p.wait_for_selector('[data-arg=profile]')
    assert saved() == before
    assert not errors, errors
    print('OK · Nueve jugadas y partida intacta al volver')
    browser.close()
