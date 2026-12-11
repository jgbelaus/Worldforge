import test from 'node:test';import assert from 'node:assert/strict';import {createCharacter,check,resolve,validateAction,validateScene,context,VALDORIA} from '../www/engine.mjs';import {DemoProvider} from '../www/providers.mjs';
const c=createCharacter({name:'Aldric',species:'Humano',klass:'Guerrero'});
test('ficha nivel 1, HP y competencia',()=>{assert.equal(c.hp,12);assert.equal(c.scores.FUE,15);assert.equal(check(c,'atletismo',10,'normal',()=>0.45).total,14)});
test('1 natural no es fallo automático en prueba',()=>{assert.equal(check(c,'atletismo',5,'normal',()=>0).success,true)});
test('20 natural no garantiza éxito en prueba',()=>{assert.equal(check(c,'arcana',30,'normal',()=>0.99).success,false)});
test('ventaja y desventaja',()=>{for(const [mode,want] of [['ventaja',20],['desventaja',1]]){let seq=[0,0.99];assert.equal(check(c,'atletismo',10,mode,()=>seq.shift()).chosen,want);}});
test('sin tirada no llama al RNG',()=>{assert.equal(resolve(c,{text:'Caminar',kind:'automatic'},()=>{throw Error('no')}).success,true);});
test('rechaza habilidad y dificultad inválidas',()=>{assert.throws(()=>validateAction({text:'x',kind:'check',skill:'hack',dc:1,mode:'normal'}));});
test('demo inicia y progresa con tres opciones',async()=>{const p=new DemoProvider(),campaign={character:c,world:VALDORIA,history:[]};campaign.scene=validateScene(await p.start(context(campaign)));const action=campaign.scene.options[2];const scene=validateScene(await p.next(context(campaign),action,resolve(c,action)));assert.equal(scene.location,'Camino a la torre');assert.equal(scene.options.length,3);});
