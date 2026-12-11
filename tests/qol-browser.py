from playwright.sync_api import sync_playwright
from pathlib import Path
import mimetypes, subprocess, json
root=Path(__file__).resolve().parents[1]/'www'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 page=b.new_page(viewport={'width':393,'height':800},has_touch=True,is_mobile=True)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 # Load the exact ES modules through an in-memory CommonJS transpilation because
 # this sandbox blocks all browser navigation (including intercepted URLs).
 sources=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),ts=require('typescript');const o={};for(const f of fs.readdirSync('www').filter(f=>f.endsWith('.mjs')))o['./'+f]=ts.transpileModule(fs.readFileSync('www/'+f,'utf8'),{fileName:f.replace('.mjs','.ts'),compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;console.log(JSON.stringify(o))"],cwd=root.parent))
 page.set_content((root/'index.html').read_text().replace('<script type="module" src="app.mjs"></script>',''))
 page.add_style_tag(content=(root/'style.css').read_text())
 page.evaluate("""(sources)=>{const data=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k)}});const cache={};function require(k){if(cache[k])return cache[k].exports;const m={exports:{}};cache[k]=m;new Function('require','module','exports',sources[k])(require,m,m.exports);return m.exports;}require('./app.mjs');}""",sources)
 page.locator('[name=name]').fill('Prueba')
 page.locator('#create button[type=submit]').click()
 page.locator('[data-option]').first.wait_for()
 page.locator('[data-option]').first.tap()
 page.locator('.roll-dialog[open]').wait_for()
 assert page.locator('.roll-breakdown').count()==1
 page.locator('[data-roll-close]').tap()
 page.locator('[data-option]').first.wait_for()
 page.locator('#ask-dm textarea').fill('¿Dónde estoy?')
 page.locator('#ask-dm button').tap()
 page.locator('#ask-dm + p').wait_for()
 assert page.evaluate("JSON.parse(localStorage.getItem('valdoria.campaigns'))[0].history.length")==1
 page.locator('[data-tab=codex]').tap();page.locator('.world-map').wait_for();page.locator('#map-note textarea').fill('Mi nota');page.locator('#map-note button').tap();page.get_by_text('Mi nota',exact=False).first.wait_for()
 page.locator('[data-tab=inventory]').tap();page.locator('[data-item]').first.tap();page.locator('[data-op=favorite]').tap();page.locator('[data-item]').first.tap();assert page.locator('[data-op=salvage]').is_disabled();page.locator('[data-close]').tap()
 page.locator('#item-search').fill('espada');assert page.locator('[data-item]:visible').count()==1
 page.locator('[data-tab=journal]').tap();page.get_by_text('Diario de misiones',exact=True).wait_for()
 page.locator('[data-tab=game]').tap();page.locator('[data-option="2"]').tap();page.locator('[data-option="1"]').tap();page.locator('.combat-alert[open]').wait_for();page.locator('.combat-alert [data-close]').tap();page.locator('.battle-map').wait_for();page.locator('#map-zoom').tap();assert page.locator('.battle-map.zoomed').count()==1
 assert not errors,errors
 print('PASS: full mobile demo, roll, read-only question, map note, inventory favorite/search, quest log, combat and zoom')
 b.close()
