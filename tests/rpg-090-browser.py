from playwright.sync_api import sync_playwright
from pathlib import Path
import json, subprocess
root=Path(__file__).resolve().parents[1]/'www'
sources=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),ts=require('typescript');const o={};for(const f of fs.readdirSync('www').filter(f=>f.endsWith('.mjs')))o['./'+f]=ts.transpileModule(fs.readFileSync('www/'+f,'utf8'),{fileName:f.replace('.mjs','.ts'),compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;console.log(JSON.stringify(o))"],cwd=root.parent))
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 page=b.new_page(viewport={'width':393,'height':800},has_touch=True,is_mobile=True);page.set_default_timeout(8000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<meta name="viewport" content="width=device-width, initial-scale=1"><main id="root"></main>');page.add_style_tag(content=(root/'style.css').read_text())
 page.evaluate('''sources=>{const cache={};function require(k){if(cache[k])return cache[k].exports;const m={exports:{}};cache[k]=m;new Function('require','module','exports',sources[k])(require,m,m.exports);return m.exports;}const engine=require('./engine.mjs'),sim=require('./simulation.mjs'),world=require('./world-state.mjs'),combat=require('./combat.mjs'),ui=require('./tactical-ui.mjs');const root=document.querySelector('#root');const c={id:'test',day:1,world:engine.VALDORIA,config:{magic:'Común'},history:[],scene:{location:'Posada'},character:engine.createCharacter({name:'A',species:'Humano',klass:'Mago'})};world.initializeWorld(c,()=>0);c.character.level=3;c.character.gold=100;window.c=c;window.renderSheet=()=>{root.innerHTML=sim.progressionHTML(c,c.character);sim.bindSimulation(root,cmd=>{sim.simCommand(c,c.character,cmd);renderSheet()})};window.renderBattle=()=>{const players=[{id:'p',character:c.character}];let n=0;const b=combat.startCombat({description:'Prueba',terrain:[{kind:'aceite',x:3,y:3}],enemies:[{type:'guardia',x:7,y:3}]},players,()=>n++===0?.99:0,c.config);window.battle=b;const paint=()=>{root.innerHTML=ui.combatHTML(b,players,'p');ui.bindBattle(root,cmd=>{combat.combatAction(b,players,'p',cmd,()=>0);paint()},b,players,'p')};paint()};renderSheet()}''',sources)
 page.get_by_text('Especializaciones de otros RPG (adaptaciones)',exact=True).tap();page.locator('[data-subclass^=wf-mago-]').first.tap();assert page.evaluate('c.character.subclass.startsWith("wf-mago-")')
 page.locator('[data-char-extra=background] select').select_option('Erudito');page.locator('[data-char-extra=background] button').tap();assert page.evaluate('c.character.background')=='Erudito'
 page.evaluate('renderBattle()');page.locator('#terrain-spell [name=spell]').select_option('flame');page.locator('#terrain-spell button').tap();assert page.evaluate('battle.terrain[0].kind')=='fuego';assert page.evaluate('c.character.spentSpells')==1
 assert not errors,errors
 print('PASS: subclass selection, background, spell-driven terrain and mobile re-render');b.close()
