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
 page.locator('#custom textarea').fill('Explorar mercado de inventores');page.locator('#custom button').tap()
 page.wait_for_function("JSON.parse(localStorage.getItem('valdoria.campaigns'))[0].scene.location==='Mercado de Brumavieja'")
 page.locator('[data-tab=codex]').tap()
 page.get_by_text('Investigación, inventores y difusión',exact=True).tap()
 page.locator('[data-extra=specialist] button').tap()
 page.wait_for_function("JSON.parse(localStorage.getItem('valdoria.campaigns'))[0].worldState.knowledge.metal.status==='identified'")
 page.get_by_text('Almacén, fabricación y encantamientos',exact=True).tap()
 page.locator('[data-extra=stash] button').tap()
 page.wait_for_function("!JSON.parse(localStorage.getItem('valdoria.campaigns'))[0].character.inventory.includes('Espada larga')")
 page.get_by_text('Almacén, fabricación y encantamientos',exact=True).tap()
 page.locator('[data-extra=withdraw] button').tap()
 page.wait_for_function("JSON.parse(localStorage.getItem('valdoria.campaigns'))[0].character.inventory.includes('Espada larga')")
 assert not errors,errors
 print('PASS: touch inventor, stash and withdraw in mobile emulation')
 b.close()
