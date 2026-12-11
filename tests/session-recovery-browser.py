from playwright.sync_api import sync_playwright
from pathlib import Path
import json, os, socket, subprocess, tempfile, time, urllib.request, urllib.error
ROOT=Path(__file__).resolve().parents[1]
sources=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),ts=require('typescript');const o={};for(const f of fs.readdirSync('www').filter(f=>f.endsWith('.mjs')))o['./'+f]=ts.transpileModule(fs.readFileSync('www/'+f,'utf8'),{fileName:f.replace('.mjs','.ts'),compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;console.log(JSON.stringify(o))"],cwd=ROOT))
with tempfile.TemporaryDirectory() as data:
    with socket.socket() as sock:
        sock.bind(('127.0.0.1',0)); port=sock.getsockname()[1]
    base=f'http://127.0.0.1:{port}'
    env={**os.environ,'HOST':'127.0.0.1','PORT':str(port),'WORLDFORGE_DATA':data}; env.pop('WORLDFORGE_LLM_URL',None)
    server=subprocess.Popen(['node','server.mjs'],cwd=ROOT,env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    try:
        for _ in range(100):
            try:
                with urllib.request.urlopen(base+'/api/health',timeout=1) as r: assert r.status==200
                break
            except OSError: time.sleep(.05)
        else: raise RuntimeError('server unavailable')
        def http_call(url,opts):
            if not url.startswith('/api/'): raise ValueError('unexpected URL')
            req=urllib.request.Request(base+url,data=opts['body'].encode() if isinstance(opts.get('body'),str) else None,headers=opts.get('headers') or {},method=opts.get('method') or 'GET')
            try: response=urllib.request.urlopen(req,timeout=10)
            except urllib.error.HTTPError as e: response=e
            with response: return {'status':response.status,'body':response.read().decode()}
        def load(pg,initial=None):
            pg.set_content((ROOT/'www/coop.html').read_text().replace('<script type="module" src="coop.mjs"></script>',''));pg.add_style_tag(content=(ROOT/'www/style.css').read_text())
            pg.expose_function('wfHttp',http_call)
            pg.evaluate('''({sources,initial})=>{const data=new Map(initial?[['wf.room',JSON.stringify(initial)]]:[]);Object.defineProperty(window,'localStorage',{value:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k),get length(){return data.size},key:i=>[...data.keys()][i]}});window.fetch=async(u,o={})=>{const {status,body}=await wfHttp(u,{method:o.method,headers:o.headers,body:o.body});return new Response(body,{status,headers:{'Content-Type':'application/json'}})};const cache={};function require(k){if(cache[k])return cache[k].exports;const m={exports:{}};cache[k]=m;new Function('require','module','exports',sources[k])(require,m,m.exports);return m.exports;}require('./coop.mjs');}''',{'sources':sources,'initial':initial})
        with sync_playwright() as p:
            b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
            c1=b.new_context(viewport={'width':393,'height':800},has_touch=True,is_mobile=True)
            c2=b.new_context(viewport={'width':393,'height':800},has_touch=True,is_mobile=True)
            page=c1.new_page(); other=c2.new_page(); errors=[]
            for pg in [page,other]: pg.on('pageerror',lambda e:errors.append(str(e)));pg.set_default_timeout(10000)
            load(page);page.locator('[name=name]').fill('Aldric');page.locator('[name=provider]').select_option('demo');page.locator('[name=operation][value=create]').tap();page.locator('[data-opt]').first.wait_for()
            session=page.evaluate("JSON.parse(localStorage.getItem('wf.room'))")
            page.locator('#menu-toggle').tap();page.locator('[data-menu=home]').tap();keys=[]
            def capture(d):
                keys.append(d.default_value);d.dismiss()
            page.once('dialog',capture);page.locator('#session-export').tap();assert keys==['WF1.'+session['code']+'.'+session['token']]
            load(other);other.once('dialog',lambda d:d.accept('WF1.BAD'));other.locator('#session-restore').tap();other.get_by_text('Clave de recuperación inválida',exact=True).wait_for();assert other.evaluate("localStorage.getItem('wf.room')") is None
            other.once('dialog',lambda d:d.accept(keys[0]));other.locator('#session-restore').tap();other.locator('[data-opt]').first.wait_for();assert other.evaluate("JSON.parse(localStorage.getItem('wf.room'))")==session
            recovered=other.evaluate("JSON.parse(localStorage.getItem('wf.room'))");other.close();other=c2.new_page();other.on('pageerror',lambda e:errors.append(str(e)));load(other,recovered);other.locator('[data-opt]').first.wait_for();assert other.evaluate("JSON.parse(localStorage.getItem('wf.room'))")==session
            assert not errors,errors
            print('PASS: private recovery key, invalid import, existing player, independent browser context and restored storage (bridged HTTP)');b.close()
    finally:
        server.terminate();server.wait(timeout=10)
