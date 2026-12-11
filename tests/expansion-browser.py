from playwright.sync_api import sync_playwright
from pathlib import Path
import json,subprocess
root=Path(__file__).resolve().parents[1]/'www'
sources=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),ts=require('typescript');const o={};for(const f of fs.readdirSync('www').filter(f=>f.endsWith('.mjs')))o['./'+f]=ts.transpileModule(fs.readFileSync('www/'+f,'utf8'),{fileName:f.replace('.mjs','.ts'),compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;console.log(JSON.stringify(o))"],cwd=root.parent))
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 page=b.new_page(viewport={'width':393,'height':800},has_touch=True,is_mobile=True)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'index.html').read_text().replace('<script type="module" src="app.mjs"></script>',''))
 page.add_style_tag(content=(root/'style.css').read_text())
 page.evaluate("""(sources)=>{const data=new Map();Object.defineProperty(window,'localStorage',{value:{get length(){return data.size},key:i=>[...data.keys()][i],getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k)}});const cache={};function require(k){if(cache[k])return cache[k].exports;const m={exports:{}};cache[k]=m;new Function('require','module','exports',sources[k])(require,m,m.exports);return m.exports;}require('./app.mjs');}""",sources)
 page.locator('[name=name]').fill('Prueba');page.locator('#create button[type=submit]').click();page.locator('[data-option]').first.wait_for()
 page.locator('[data-tab=codex]').tap();page.locator('#campaign-search').fill('espada');page.locator('#campaign-results').get_by_text('Espada larga',exact=True).wait_for()
 page.locator('[data-buy="Poción de curación"]').tap();page.wait_for_function("JSON.parse(localStorage.getItem('valdoria.campaigns'))[0].character.inventory.includes('Poción de curación')")
 page.locator('[data-tab=sheet]').tap();page.get_by_text('Progresión y descanso',exact=True).wait_for();page.locator('[data-sim=rest]').tap();page.wait_for_function("JSON.parse(localStorage.getItem('valdoria.campaigns'))[0].character.shortRestDay===1")
 page.locator('[data-tab=game]').tap();page.locator('#custom textarea').fill('Participar en batalla campal');page.locator('#custom button').tap();page.locator('.warbar').wait_for();assert '10.000' in page.locator('.war').inner_text() or '10000' in page.locator('.war').inner_text()
 assert not errors,errors
 print('PASS: campaign search, purchase, rest and battle strategy UI in mobile emulation')
 b.close()
