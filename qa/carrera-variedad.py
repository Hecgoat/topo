"""Pruebas independientes de temporada, tienda, rivales y tiros en Carrera."""
import shutil
import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv)>1 else "http://127.0.0.1:8091/carrera.html"
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    p = browser.new_page(viewport={"width":390,"height":844},reduced_motion="no-preference")
    p.set_default_timeout(7500)
    p.on("pageerror",lambda e: errors.append(str(e)))
    p.goto(url)
    p.evaluate("""localStorage.setItem('topo2:car2-pruebas-best',JSON.stringify({name:'Hector Gomez',score:967,verdict:'Leyenda eterna'}))""")
    p.reload()
    assert "967 puntos" not in p.locator('#app').inner_text()
    p.fill('#fname','Alex Torres')
    p.fill('#fdor','23')
    p.click('#fpos [data-v=DEF]')
    p.click('#start')
    p.wait_for_function("document.querySelector('#print-name')?.textContent==='TORRES'")
    assert p.locator('#print-num').text_content()=='23'
    assert '967 puntos' in p.locator('.reveal').inner_text()
    p.click('.opts button:first-child')
    p.click('.shop-link')
    p.click('[data-arg=party]')
    p.click('[data-arg=diet]')
    assert p.locator('[data-action=purchase]').count()==0
    p.reload()
    assert p.evaluate("""()=>{const s=__car.S;return Math.abs(s.p.cash-.037)<1e-6&&s.p.moral===84&&s.p.form===71&&s.life.money.spending.length===2}""")
    p.click('.plans summary')
    assert p.locator('.plans details .opt:visible').count()==30
    # Se restaura la misma partida antes de cada elección.
    print(p.evaluate("""()=>{
        const car=__car,base=JSON.stringify(car.S),titles=new Set();
        for(let i=0;i<30;i++){
          car.S=JSON.parse(base);car.render();
          const el=document.querySelector('.plans details [data-plan="'+i+'"]');
          el.click();
          const s=car.S;
          if(s.q[0].id!=='debut'||!s.cur.planEffect||!Number.isFinite(s.p.form+s.cur.extraRisk+s.cur.bonus))throw Error('Plan '+i);
          titles.add(s.cur.plan);
        }
        if(titles.size!==30)throw Error('Planes duplicados');
        for(let i=0;i<16;i++){
          for(let j=0;j<2;j++){
            car.S=JSON.parse(base);car.S.q.unshift({t:'story',id:i});car.render();
            document.querySelectorAll('[data-story]')[j].click();
            if(car.S.q[0].t!=='msg')throw Error('Historia '+i);
          }
        }
        car.S=JSON.parse(base);
        let played=0;
        for(const club of car.CL){
          const s=car.S;s.p.club=club.n;
          const rivals=new Set();
          for(let i=0;i<5;i++){
            s.q=[{t:'km',ctx:'liga'}];car.render();
            const st=s.q[0];
            rivals.add(st.teams[1]);
            if(st.teams[0]===st.teams[1])throw Error(club.n);
            played++;
          }
          if(rivals.size!==5)throw Error('Rival repetido en '+club.n);
        }
        car.S=JSON.parse(base);car.render();
        return {plans:titles.size,storyChoices:32,clubs:car.CL.length,fixtures:played};
    }"""))
    # Pulsa sobre la animación de cada tipo y verifica marcador y goles personales.
    for pos,scene,choice,offset,score,goals,text in [
        ('DEF',1,0,0,'2 – 1',1,'Gol de cabeza'),
        ('DEF',3,0,0,'2 – 1',2,'remate sale'),
        ('DEF',3,1,0,'2 – 1',3,'Palo y gol'),
        ('DEF',3,1,.34,'1 – 1',3,'Al palo'),
        ('DEF',3,1,-.33,'2 – 1',4,'entra pegado al poste'),
        ('DEF',3,1,-1.5,'1 – 1',4,'demasiado centrado'),
        ('DEF',3,1,1.1,'1 – 1',4,'junto al poste derecho'),
        ('POR',3,0,0,'1 – 1',4,'Atrapas el centro')]:
        p.evaluate("""([pos,sc,ch])=>{const s=__car.S;s.p.pos=pos;s.q=[{t:'km',ctx:'liga',sc,ch,min:90,mk:[1,1]},{t:'pre'}];__car.render()}""",[pos,scene,choice])
        p.click('#ready')
        p.evaluate("""offset=>new Promise((resolve,reject)=>{
          const el=document.querySelector('#challenge'),read=k=>parseFloat(el.style.getPropertyValue('--'+k));
          const w=read('width'),x=read('left')+w*(.5+offset),start=performance.now();
          function tick(){
            if(Math.abs(read('cursor')-x)<w*.13){document.getElementById('ready').click();resolve()}
            else if(performance.now()-start>6000)reject(Error('Tiempo agotado'));
            else requestAnimationFrame(tick)
          }tick();
        })""",offset)
        p.wait_for_selector('.play .cta')
        assert p.locator('.scoreline strong').inner_text()==score
        assert p.evaluate('__car.S.cur.kmG')==goals
        assert text in p.locator('.play').inner_text()
    assert not errors,errors[:3]
    print('OK · Portada, récord, tienda, planes, historias, rivales y remates')
    browser.close()
