(window.careerFeatures??=[]).push(function finanzas(game,ui){
  const {P,club,CLUB,fmtM,value,esc,apply,hashStr,seasonLabel,card}=game;
  const {on,life,act,line,bind,tab,open,emit}=ui;
  const wallet=()=>life().money??={items:{},factor:1,pay:[]};
  const products={
    boots:['Botas a medida',.012,'Zona de precisión un 5 % más ancha en remates con mira.'],
    coach:['Preparador personal',.12,'Hasta los 28 años, +0,3 de media al año mientras no alcances tu potencial.'],
    physio:['Fisioterapeuta',.18,'Reduce en 4 puntos porcentuales el riesgo anual de lesión.'],
    car:['Deportivo',.35,'+3 de fama al comprarlo.',{fame:3}],
    home:['Casa para la familia',.8,'+8 de moral y +2 al iniciar cada temporada.',{moral:8}]
  };
  function pay(c,factor){
    return Math.max(.05,value()*.11*(c.l==='ksa'?3:1))*factor;
  }
  const salary=()=>pay(club(),wallet().factor);
  const fmt=v=>Math.round(v*1000000).toLocaleString('es-ES')+' €';
  const active=()=>club()&&!game.s.fin;
  const canSign=()=>active()&&game.s.last?.y!==P().year&&!wallet().deal;
  // Precios en millones, al igual que el saldo del motor. Los consumibles se renuevan cada temporada.
  const catalog={
    dinner:['Cena con el equipo',.001,{moral:6}],
    headphones:['Auriculares para los viajes',.0004,{moral:3,reaction:25}],
    rest:['Colchón de recuperación',.004,{form:6,risk:-2}],
    party:['Fiesta de cumpleaños',.005,{moral:12,form:-8}],
    gym:['Bono de gimnasio',.003,{training:14,form:5,risk:3}],
    diet:['Plan de nutrición',.008,{form:9,moral:-3}],
    family:['Viaje para ver a tu familia',.006,{moral:14,form:-4}],
    partyVIP:['Palco para amigos',.018,{fame:3,moral:8,form:-6}],
    gear:['Equipo de análisis de vídeo',.026,{reaction:130,accuracy:6}],
    pr:['Campaña de imagen',.065,{fame:6,training:-10}],
    recovery:['Clínica de recuperación',.09,{risk:-7,form:12}],
    studio:['Entrenamiento privado',.2,{training:18,accuracy:12,risk:4}],
    foundation:['Fundación deportiva',.75,{fame:6,moral:12,form:-4}],
    yacht:['Crucero con la plantilla',1.1,{moral:22,fame:4,form:-12}],
    centre:['Centro de alto rendimiento',2.5,{rating:.25,training:15,reaction:100}]
  };
  const spending=()=>wallet().spending??=[];
  const purchases=()=>(wallet().spending||[]).filter(x=>x.year===P().year);
  const trading=()=>active()&&game.s.last?.y!==P().year;
  function canBuy(id){
    return trading()&&catalog[id]&&P().cash>=catalog[id][1]&&purchases().length<2&&!purchases().some(x=>x.id===id);
  }
  let shop=false;
  bind('store',()=>{shop=true;open('wallet')});
  bind('accounts',()=>{shop=false;open('wallet')});
  ui.panel.addEventListener('close',()=>{shop=false});
  bind('purchase',id=>{
    if(!canBuy(id))return;
    const [name,price,effects]=catalog[id],p=P(),before={...p};
    apply({cash:-price});emit('bonus',effects);
    const actual={...effects};
    for(const k of ['form','moral','fame'])if(k in actual)actual[k]=Math.round((p[k]-before[k])*10)/10;
    spending().unshift({year:p.year,id,name,price,changes:emit('describe',actual)});
    emit('trait',id==='family'?'Familia':effects.fame?'Ambición':'Disciplina');
    open('wallet');
  });
  function storePage(){
    const bought=purchases();
    return act('accounts','← Volver a mis cuentas')+
      line('Saldo',fmt(P().cash))+line('Compras esta temporada',bought.length+' / 2')+
      bought.map(x=>`<div class="receipt"><b>${x.name} · −${fmt(x.price)}</b><small>${x.changes}</small></div>`).join('')+
      '<h3>Tienda</h3><p class="fine">'+(!trading()?'Vuelve al iniciar la próxima temporada.':
      'Dos compras distintas al año. La forma, el ánimo y la fama cambian al pagar. Las demás ventajas duran esta temporada. Los efectos se acumulan con tu plan.')+'</p>'+
      Object.entries(catalog).map(([id,[name,price,fx]])=>{
        const owned=bought.some(x=>x.id===id);
        const label=`<b>${name}</b> · ${owned?'Comprado':fmt(price)}<small>${emit('describe',fx)}</small>`;
        return canBuy(id)?act('purchase',label,id):'<button class="option" disabled>'+label+'</button>';
      }).join('');
  }
  on('news',st=>st.t==='pre'?act('store','Tienda <b>'+fmt(P().cash)+' →</b>','','shop-link'):'');
  on('profile',()=>purchases().map(x=>line(x.name,x.changes)).join(''));

  const sponsors=[
    ['Barrio FC','Juega al menos 5 partidos',s=>s.games>=5,.025],
    ['Norte Sport','Logra una nota de 7,2 o superior',s=>s.rt>=7.2,.14],
    ['Cumbre','Gana un título de club',s=>s.titles.length>0,.55]
  ];
  bind('sponsor',id=>{
    if(!canSign()||!sponsors[id])return;
    wallet().deal={id,bonus:sponsors[id][3]*(1+P().fame/20)};
    open('wallet');
  });
  bind('buy',id=>{
    const w=wallet(),item=products[id];
    if(!active()||!item||w.items[id]||P().cash<item[1])return;
    apply({cash:-item[1],...item[3]});w.items[id]=P().year;
    emit('trait',id==='home'?'Familia':id==='car'?'Ambición':'Disciplina');
    open('wallet');
  });
  on('sync',()=>{
    if(!active())return;
    const w=wallet();
    if(w.year!==P().year){
      w.year=P().year;
      if(w.items.home)apply({moral:2});
    }
  });
  on('pay',s=>{
    const w=wallet(),d=w.deal,base=salary();
    if(w.pay[0]?.year===s.y)return;
    const partner=d&&sponsors[d.id],bonus=d&&partner[2](s)?d.bonus:0;
    apply({cash:base+bonus});
    w.pay.unshift({year:s.y,base,bonus,brand:partner?.[0]});
    if(partner)emit('press',partner[0]+(bonus?' paga la prima':' · Objetivo pendiente'),
      P().name+(bonus?' cobra '+fmtM(bonus)+' de patrocinio.':' termina la campaña sin prima.'));
    delete w.deal;
  });
  on('transfer',()=>{wallet().factor=1});
  tab('wallet','Finanzas',()=>{
    const w=wallet(),p=P(),d=w.deal;
    if(!club())return '<p>Elige tu cantera para firmar tu primer contrato.</p>';
    if(shop)return storePage();
    return `<div class="entry">Saldo disponible<h3>${fmt(p.cash)}</h3>${esc(p.club)}</div>`+
      (active()?act('store','Tienda · '+purchases().length+'/2 compras <small>Ánimo, rendimiento y vida personal →</small>'):'')+
      (active()?line('Contrato',Math.max(0,p.ctr)+' años')+line('Sueldo anual estimado',fmt(salary()))+
      '<p class="fine">Se revisa según tu valor de mercado. El pago llega al cerrar cada temporada.</p>':'')+
      (canSign()?'<h3>Elige un patrocinador</h3><p class="fine">Una campaña por temporada. Cobras si cumples el objetivo.</p>'+
        sponsors.map(([name,goal,,amount],i)=>act('sponsor',name+' · '+fmtM(amount*(1+p.fame/20))+'<small>'+goal+'</small>',i)).join(''):
       d?line(sponsors[d.id][0],fmtM(d.bonus))+'<p class="fine">'+sponsors[d.id][1]+'</p>':'')+
      '<h3>Patrimonio y equipo</h3>'+Object.entries(products).map(([k,[name,price,info]])=>{
        if(w.items[k])return line(name,'Desde '+w.items[k]);
        if(!active())return '';
        const label=name+' · '+fmtM(price)+'<small>'+info+'</small>';
        return p.cash<price?'<button class="option" disabled>'+label+'</button>':act('buy',label,k);
      }).join('')+
      (spending().length?'<h3>Últimas compras</h3>'+spending().slice(0,4).map(x=>line(x.year+' · '+x.name,'−'+fmt(x.price))).join(''):'')+
      (w.pay.length?'<h3>Últimos ingresos</h3>'+w.pay.slice(0,4).map(x=>line(seasonLabel(x.year)+' · Salario',fmt(x.base))+
        (x.brand?line(x.brand,x.bonus?fmt(x.bonus):'Sin prima'):'')).join(''):'');
  });

  on('terms',c=>'3 años · '+fmt(pay(c,1))+'/año · ');
  on('negotiation',st=>{
    if(st.neg==null)return '';
    const n=st.o[st.neg],c=CLUB(n),base=pay(c,1);
    return card('Mercado · Contrato',n,
      'El director deportivo te ofrece tres temporadas. Tu prima de fichaje sería de '+fmt(value()*.04)+'.',
      `<div class="opts"><button class="opt pri" data-a="sign"><b>Firmar · ${fmt(base)} al año</b><small>Sueldo inicial, revisable según tu valor</small></button>
       <button class="opt" data-a="counter"><b>Pedir un 20 % más · ${fmt(base*1.2)}</b><small>El club podría retirar su oferta</small></button>
       <button class="opt" data-a="cancel"><b>Volver a las ofertas</b></button></div>`,c.c);
  });
  on('offer',(st,a)=>{
    const n=st.o[st.neg],p=P(),old=club(),counter=a==='counter';
    if(a==='cancel'){delete st.neg;game.render();return}
    const risk=game.s.flags.star?.22:.38;
    if(counter&&hashStr([game.s.code,p.year,n,'salario'].join('/'))%100<risk*100){
      st.o.splice(st.neg,1);delete st.neg;
      game.s.q.unshift({t:'msg',k:'Negociación',h:'Se retira la oferta',m:esc(n+' no acepta la subida. Tu agente revisará las demás opciones.'),tone:'ko'});
      game.render();return;
    }
    const promised=game.s.flags.captain===old.n;
    game.transfer(n,'Traspaso');
    p.ctr=3;wallet().factor=counter?1.2:1;
    const fx=apply({fame:4,moral:promised?-6:4,cash:value()*.04});
    game.resultStep('Mercado de verano','¡Fichaje por '+n+'!',
      esc('Firmas tres temporadas por '+fmt(salary())+' el primer año.'+(promised?' En '+old.n+' lamentan que se vaya el capitán.':'')),'ok',fx);
  });
  on('before',st=>{
    if(st.t!=='msg'||!st.h.startsWith('¡Fichaje por '))return '';
    return `<div class="signing" style="--kit:${club().c}"><div class="jersey" style="color:${game.lum(club().c)>145?'black':'white'}">${P().dorsal}</div><b>${esc(P().name)}</b><small>${esc(P().club)}</small></div>`;
  });
});
