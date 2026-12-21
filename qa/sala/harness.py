import asyncio, json, os, random, sys
from playwright.async_api import async_playwright
BASE='http://localhost:8091/'
FAKE=open(os.path.join(os.path.dirname(__file__),'fake-firebase.js')).read()
class Store:
    def __init__(s): s.docs={}; s.subs={}; s.writes=0
    def parent(s,p): return p.rsplit('/',1)[0]
    def snap(s,p): return {'exists':p in s.docs,'id':p.rsplit('/',1)[1],'data':s.docs.get(p)}
    def colsnap(s,c): return [s.snap(p) for p in sorted(s.docs) if s.parent(p)==c and p.count('/')==c.count('/')+1]
    def push(s,page,lid,payload):
        asyncio.ensure_future(page.evaluate('([i,x])=>window.__fsPush&&window.__fsPush(i,x)',[lid,payload]))
    def notify(s,p):
        for (page,lid),(kind,path) in list(s.subs.items()):
            if page.is_closed(): continue
            if kind=='doc' and path==p: s.push(page,lid,s.snap(p))
            elif kind=='col' and s.parent(p)==path: s.push(page,lid,s.colsnap(path))
    async def call(s,src,op,path,data,lid):
        page=src['page']
        if op=='get': return s.snap(path)
        if op=='set': s.docs[path]=data; s.writes+=1; s.notify(path); return None
        if op=='update':
            if path not in s.docs: return {'err':'not-found '+path}
            d=s.docs[path]
            for k,v in data.items():
                if '.' in k:
                    a=k.split('.'); t=d
                    for x in a[:-1]: t=t.setdefault(x,{})
                    t[a[-1]]=v
                else: d[k]=v
            s.writes+=1; s.notify(path); return None
        if op=='sub': s.subs[(page,lid)]=('doc',path); s.push(page,lid,s.snap(path)); return None
        if op=='subc': s.subs[(page,lid)]=('col',path); s.push(page,lid,s.colsnap(path)); return None
        if op=='unsub': s.subs.pop((page,lid),None); return None
async def player(browser,store,name,url,errs,extra_ls=None,skew=0):
    ctx=await browser.new_context(viewport={'width':390,'height':844})
    await ctx.expose_binding('__fsCall',lambda src,op,path,data,lid: store.call(src,op,path,data,lid))
    async def route(r):
        u=r.request.url
        if 'firebase-app-compat' in u: await r.fulfill(body=FAKE,content_type='text/javascript')
        elif 'firebasejs' in u: await r.fulfill(body='',content_type='text/javascript')
        elif 'localhost' in u or 'jsdelivr' in u: await r.continue_()
        else: await r.abort()
    await ctx.route('**/*',route)
    ls={'topo2:intro':'1','topo2:obdone':'true'}
    for m in ['inicio','topo','tray','sala','precio','carrera','adivina']: ls['topo2:ayuda:'+m]='1'
    ls.update(extra_ls or {})
    await ctx.add_init_script('(()=>{const o=%s;for(const k in o)if(localStorage.getItem(k)==null)localStorage.setItem(k,o[k]);try{sessionStorage.setItem("topo2:intro-s","1")}catch(e){}})()'%json.dumps(ls))
    if skew: await ctx.add_init_script('(()=>{const k=%d,D=Date,N=D.now.bind(D);class S extends D{constructor(...a){super(...(a.length?a:[N()+k]))}static now(){return N()+k}};window.Date=S})()'%skew)
    pg=await ctx.new_page(); pg.name=name
    pg.on('pageerror',lambda e:errs.append(f'{name}: {e}'))
    pg.on('console',lambda m:errs.append(f'{name} console: {m.text}') if m.type=='error' and 'net::' not in m.text and 'Failed to load resource' not in m.text else None)
    await pg.goto(BASE+url)
    return pg
async def until(pg,js,arg=None,t=8000,what=''):
    try: await pg.wait_for_function(js,arg=arg,timeout=t)
    except Exception: raise AssertionError(f'[{pg.name}] no llegó: {what or js}')
