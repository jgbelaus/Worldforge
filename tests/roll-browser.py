from playwright.sync_api import sync_playwright
from pathlib import Path
root=Path(__file__).resolve().parents[1]/'www'
s=(root/'tactical-ui.mjs').read_text();s=s[s.index('const esc='):s.index('const terrainGlyph=')].replace('export function','function')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 page=b.new_page(viewport={'width':393,'height':800},has_touch=True,is_mobile=True)
 page.set_default_timeout(8000)
 page.set_content('<meta name="viewport" content="width=device-width, initial-scale=1"><button id="behind" style="position:fixed;inset:0;width:100%;height:100%">Acción</button>')
 page.add_style_tag(content=(root/'style.css').read_text())
 page.evaluate('''() => {const isEnemy=u=>!u.player&&!u.ally;window.clicks=0;document.querySelector('#behind').onclick=()=>window.clicks++;'''+s+'''\nwindow.test={animateRoll,combatNotice,rollIsOpen};}''')
 page.evaluate("test.animateRoll({chosen:3,total:2,success:false},'one')")
 page.locator('.roll-dialog[open]').wait_for()
 page.wait_for_timeout(1400)
 assert page.evaluate('test.rollIsOpen()')
 page.touchscreen.tap(10,10)
 page.locator('.roll-dialog[open]').wait_for(state='hidden')
 assert page.evaluate('window.clicks')==0
 page.touchscreen.tap(10,10)
 assert page.evaluate('window.clicks')==1
 print('PASS: touch on background only dismisses; next touch works; no timeout')
 page.evaluate("test.animateRoll({chosen:10,total:12,success:true},'two');test.combatNotice({status:'active',description:'Test',units:[]},'b1')")
 assert page.locator('.combat-alert[open]').count()==0
 page.locator('[data-roll-close]').tap()
 page.locator('.combat-alert[open]').wait_for()
 assert page.evaluate('window.clicks')==1
 page.locator('.combat-alert [data-close]').tap()
 assert page.evaluate('window.clicks')==1
 print('PASS: continue button and queued combat alert')
 page.evaluate("test.animateRoll({chosen:4,total:6,success:false},'three')")
 page.keyboard.press('Escape')
 page.locator('.roll-dialog[open]').wait_for(state='hidden')
 assert page.evaluate('window.clicks')==1
 print('PASS: Escape closes without underlying action')
 b.close()
