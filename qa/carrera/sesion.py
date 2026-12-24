# Invitado: se borra al cerrar. Con sesión: se queda. Uso: python3 qa/carrera/sesion.py (desde la raíz)
import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8199'],stdout=-3,stderr=-3);time.sleep(1);U='http://localhost:8199/';errs=[]
def pag(c,u='carrera.html'):
    p=c.new_page();p.on('pageerror',lambda e:errs.append(str(e)[:200]));p.goto(U+u);p.wait_for_timeout(500);return p
nombre=lambda p:p.evaluate('__car.S.p&&__car.S.p.name')
def nueva(p,n):
    p.fill('#fname',n);p.click('#start');p.wait_for_timeout(200);p.click('#app .opt');p.wait_for_timeout(300)
def si(c,t):
    print('PASS' if c else 'FALLA',t);assert c,t
try:
  with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome');c=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce')
    p=pag(c);nueva(p,'Ana');si(p.is_visible('.ses-aviso'),'el invitado ve el aviso');p.screenshot(path='/tmp/s1.png')
    p.reload();p.wait_for_timeout(400);si(nombre(p)=='Ana','recargar no borra');p.click('.back');p.wait_for_timeout(1200);p.evaluate("document.querySelector('.cover-carrera .play-mode').click()");p.wait_for_timeout(600);p.wait_for_timeout(400);si(nombre(p)=='Ana','ir a la portada y volver no borra')
    p.click('.back');p.wait_for_timeout(500);p.goto(U+'carrera.html');p.wait_for_timeout(400)
    # Abrirla otra vez en la misma pestaña (como hace la vista previa) también es empezar de cero
    p.goto('about:blank');p.wait_for_timeout(200);p.evaluate('0');si(True,'fuera');import time as _t;_t.sleep(16);p.goto(U+'carrera.html');p.wait_for_timeout(400);si(nombre(p) is None,'volver a abrirla empieza de cero')
    nueva(p,'Eva');p.click('[data-cero]');p.click('[data-cero]');p.wait_for_timeout(300);si(nombre(p) is None,'empezar de nuevo');nueva(p,'Ana')
    p.close();p=pag(c);si(nombre(p) is None,'cerrar la pestaña borra la carrera de invitado')
    nueva(p,'Beto');p.click('[data-ses]');p.wait_for_timeout(200);p.screenshot(path='/tmp/s2.png');p.click('[data-crea]');si('nombre' in p.inner_text('.ses-mal'),'pide un nombre');p.fill('#sesNom','Hector');p.click('[data-crea]');p.wait_for_timeout(400)
    si(nombre(p)=='Beto' and not p.query_selector('.ses-aviso') and p.inner_text('#sesBtn')=='Hector','crear perfil conserva la carrera');p.close()
    p=pag(c);si(nombre(p)=='Beto','con sesión sigue al volver');p.click('#sesBtn');p.click('[data-sale]');p.wait_for_timeout(300);si(nombre(p) is None,'cerrar sesión deja la carrera en el perfil')
    nueva(p,'Caro');p.click('#sesBtn');p.click('.ses-op');p.wait_for_timeout(200);si('Con cuál' in p.inner_text('.ses-caja'),'pregunta si hay dos carreras');p.screenshot(path='/tmp/s3.png');p.click('[data-que=suya]');p.wait_for_timeout(300);si(nombre(p)=='Beto','recupera la del perfil')
    p.goto(U+'index.html#inicio');p.wait_for_timeout(900);si('Hector' in p.evaluate("document.getElementById('pbtn').innerText+document.getElementById('hub').innerText"),'la portada usa la misma sesión');si(p.evaluate("!!document.querySelector('#hub a[href=\"carrera.html\"]')"),'la portada ofrece continuar')
    s=p.evaluate("localStorage.getItem('topo2:car2:'+JSON.parse(localStorage.getItem('topo2:pcur')))");c.close()
    c=b.new_context();p=pag(c,'campo.html');p.evaluate("s=>localStorage.setItem('topo2:car2',s)",s);p.close()
    p=pag(c);si(nombre(p)=='Beto' and 'de antes' in p.inner_text('.ses-aviso'),'la carrera antigua se avisa');p.close();p=pag(c);si(nombre(p) is None,'y se borra en la visita siguiente');c.close()
    c=b.new_context();p=pag(c,'campo.html');p.evaluate("s=>{localStorage.setItem('topo2:car2',s);localStorage.setItem('topo2:profiles','[{\"id\":\"x1\",\"name\":\"Leo\",\"color\":\"#ff3b30\",\"club\":\"\",\"st\":{}}]');localStorage.setItem('topo2:pcur','\"x1\"')}",s);p.close();p=pag(c);si(nombre(p)=='Beto' and p.evaluate("!localStorage.getItem('topo2:car2')"),'con sesión previa, la antigua pasa al perfil');c.close()
    c=b.new_context(viewport={'width':390,'height':844});p=pag(c);nueva(p,'Dani');p.goto(U+'index.html#inicio');p.wait_for_timeout(900);p.evaluate("document.getElementById('pbtn').click()");p.wait_for_timeout(300);p.click('#perfil [data-p=new]');p.fill('#pn','Dani');p.click('#perfil [data-p=save]');p.wait_for_timeout(300);p.evaluate("location.assign('carrera.html')");p.wait_for_timeout(700);si(nombre(p)=='Dani' and p.inner_text('#sesBtn')=='Dani','iniciar sesión en la portada guarda la carrera');si(p.evaluate('document.documentElement.scrollWidth-innerWidth')<=0,'sin desborde')
    b.close();si(not errs,'sin errores '+str(errs[:2]))
finally:srv.kill()
