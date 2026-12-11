from playwright.sync_api import sync_playwright
from pathlib import Path
import json, subprocess
root=Path(__file__).resolve().parents[1]/'www'
sources=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),ts=require('typescript');const o={};for(const f of fs.readdirSync('www').filter(f=>f.endsWith('.mjs')))o['./'+f]=ts.transpileModule(fs.readFileSync('www/'+f,'utf8'),{fileName:f.replace('.mjs','.ts'),compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;console.log(JSON.stringify(o))"],cwd=root.parent))
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 page=b.new_page(viewport={'width':393,'height':800},has_touch=True,is_mobile=True)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<meta name="viewport" content="width=device-width, initial-scale=1"><main id="root"></main>')
 page.add_style_tag(content=(root/'style.css').read_text())
 page.evaluate('''sources=>{const cache={};function require(k){if(cache[k])return cache[k].exports;const m={exports:{}};cache[k]=m;new Function('require','module','exports',sources[k])(require,m,m.exports);return m.exports;}const q=require('./qol.mjs'), world=require('./world-state.mjs'), engine=require('./engine.mjs'), combat=require('./combat.mjs'), ui=require('./tactical-ui.mjs');const root=document.querySelector('#root');const c={id:'test',config:{technology:'Medieval',discoveries:'Ocasionales'},world:engine.VALDORIA,history:[],day:1,character:engine.createCharacter({name:'Aldric',species:'Humano',klass:'Guerrero'}),scene:{location:'Posada'}};world.initializeWorld(c,()=>0);for(const [id,name] of [['metal','Metalurgia'],['mechanics','Mecánica de precisión'],['steam','Vapor']])world.applyWorld(c,{location:'Posada',events:[{type:'knowledge',id,name,status:'rumor'}]});c.worldState.knowledge.metal.status='understood';window.commands=[];window.renderResearch=(blocked=false)=>{root.innerHTML=q.researchHTML(c,blocked);q.bindWorld(root,cmd=>commands.push(cmd))};window.renderBattle=()=>{const pc=engine.createCharacter({name:'Aldric',species:'Humano',klass:'Explorador'});pc.inventory=['Arco largo','Flechas','Espada larga'];const players=[{id:'p',character:pc}];let n=0;const b=combat.startCombat({description:'Muro de prueba',terrain:[{x:4,y:3,kind:'muro'}],enemies:[{type:'bandido',x:7,y:3},{type:'bandido',x:7,y:5}]},players,()=>n++===0?.99:0);window.battle=b;root.innerHTML=ui.combatHTML(b,players,'p');ui.bindBattle(root,cmd=>commands.push(cmd),b,players,'p')};renderResearch();}''',sources)
 assert page.locator('[data-tech-node]').count()==3
 assert page.locator('[data-tech-node=electric]').count()==0
 node=page.locator('[data-tech-node=mechanics]');node.tap();assert page.locator('#research-select').input_value()=='mechanics';assert page.evaluate('commands.length')==0
 node.tap();assert page.evaluate('commands.length')==1;assert page.evaluate('commands[0].id')=='mechanics';node.tap();assert page.evaluate('commands.length')==1
 page.evaluate('renderResearch()');page.locator('[data-tech-node=metal]').tap();page.locator('[data-tech-node=metal]').tap();assert page.evaluate('commands.length')==1;assert page.locator('#research-go').is_disabled()
 page.locator('#research-select').select_option('steam');assert page.locator('[data-tech-node=steam]').get_attribute('aria-pressed')=='true';page.locator('#research-go').tap();assert page.evaluate('commands.length')==2
 page.evaluate('renderResearch(true)');node=page.locator('[data-tech-node=mechanics]');node.tap();node.tap();assert page.evaluate('commands.length')==2
 page.evaluate('renderBattle()');ray=page.locator('.target-ray');page.locator('[data-enemy=enemy-0]').tap();assert ray.get_attribute('data-trajectory')=='blocked';assert page.locator('#battle-attack button').is_disabled();assert ray.evaluate('e=>getComputedStyle(e).stroke')=='rgb(255, 106, 104)';assert page.evaluate('commands.length')==2
 page.locator('[data-enemy=enemy-1]').tap();assert ray.get_attribute('data-trajectory')=='clear';assert not page.locator('#battle-attack button').is_disabled();assert ray.evaluate('e=>getComputedStyle(e).stroke')=='rgb(143, 224, 164)'
 page.locator('#battle-attack [name=weapon]').select_option('2');assert ray.get_attribute('data-trajectory')=='far';assert page.locator('#battle-attack button').is_disabled()
 page.locator('#map-zoom').tap();assert page.locator('.battle-map.zoomed').count()==1;assert ray.get_attribute('data-trajectory')=='far';assert not errors,errors
 print('PASS: touch research (single/double, no duplicate, selector, blocked and understood), line red/green/amber, blocked attack, non-intercepting overlay and zoom')
 b.close()
