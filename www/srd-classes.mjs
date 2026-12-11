import {classLevel,activeClasses} from './multiclass.mjs';
import {archetypes} from './archetypes.mjs';
// Names from SRD 5.2.1 (Wizards of the Coast LLC, CC BY 4.0).
// Worldforge does not yet implement the entire feature progression.
export const additionalClasses={Bardo:{hit:8,order:['CAR','DES','CON','SAB','INT','FUE'],skills:['interpretacion','persuasion','engano'],gear:['Daga','Equipo de explorador']},Druida:{hit:8,order:['SAB','CON','DES','INT','CAR','FUE'],skills:['naturaleza','supervivencia'],gear:['Bastón','Equipo de explorador']},Monje:{hit:8,order:['DES','SAB','CON','FUE','INT','CAR'],skills:['acrobacias','perspicacia'],gear:['Bastón','Equipo de explorador']},Paladín:{hit:10,order:['FUE','CAR','CON','SAB','DES','INT'],skills:['atletismo','religion'],gear:['Espada larga','Escudo','Equipo de explorador']},Hechicero:{hit:6,order:['CAR','CON','DES','INT','SAB','FUE'],skills:['arcana','engano'],gear:['Daga','Equipo de explorador']},Brujo:{hit:8,order:['CAR','CON','DES','INT','SAB','FUE'],skills:['arcana','intimidacion'],gear:['Bastón','Equipo de explorador']}};
export const srdSubclasses={
 Bárbaro:{id:'berserker',name:'Senda del berserker',feature:'Frenesí, furia y represalias',implemented:'Catálogo; furia completa pendiente'},
 Bardo:{id:'lore',name:'Colegio del saber',feature:'Competencias adicionales, palabras cortantes',implemented:'Tres competencias adicionales fijas (adaptación provisional)'},
 Clérigo:{id:'life',name:'Dominio de la vida',feature:'Discípulo de la vida, preservación de vida',implemented:'Bonificación a la curación de nivel 1'},
 Druida:{id:'land',name:'Círculo de la tierra',feature:'Conjuros del círculo y recuperación natural',implemented:'Catálogo; selección de terreno y forma salvaje pendientes'},
 Guerrero:{id:'champion',name:'Campeón',feature:'Crítico mejorado y atleta notable',implemented:'Críticos 19–20, 18–20 desde nivel 15; ventaja en Atletismo e iniciativa'},
 Monje:{id:'open-hand',name:'Guerrero de la mano abierta',feature:'Técnica de mano abierta',implemented:'Catálogo; economía de foco y ataques adicionales pendientes'},
 Paladín:{id:'devotion',name:'Juramento de devoción',feature:'Arma sagrada y aura de devoción',implemented:'Catálogo; canalizar divinidad y auras pendientes'},
 Explorador:{id:'hunter',name:'Cazador',feature:'Presa del cazador',implemented:'Matador de colosos: 1d8 adicional contra objetivo herido una vez por turno'},
 Pícaro:{id:'thief',name:'Ladrón',feature:'Manos rápidas y trabajo en las alturas',implemented:'Catálogo; trepar y acción adicional pendientes'},
 Hechicero:{id:'draconic',name:'Hechicería dracónica',feature:'Resistencia dracónica',implemented:'PV extra por nivel y CA alternativa sin armadura'},
 Brujo:{id:'fiend',name:'Patrón infernal',feature:'Bendición del oscuro',implemented:'PV temporales al derrotar un enemigo (sin disparadores de aliados aún)'},
 Mago:{id:'evoker',name:'Evocador',feature:'Esculpir conjuros y evocación potenciada',implemented:'Catálogo; protección aliada de conjuros oficiales pendiente'}
};
export const rarityNames=['Común','Poco común','Rara','Épica','Legendaria','Artefacto','Única'];
export function chosenSubclass(ch,k=ch.klass){return ch.subclasses?.[k]??(k===ch.klass?ch.subclass:null);}
export function chooseSubclass(ch,id,klass=ch.klass){const s=[srdSubclasses[klass],...(archetypes[klass]??[])].find(x=>x?.id===id);if(classLevel(ch,klass)<3||chosenSubclass(ch,klass)||!s)throw Error('Subclase no disponible');ch.subclasses??={};ch.subclasses[klass]=id;if(klass===ch.klass)ch.subclass=id;if(id==='lore'){const available=['historia','investigacion','perspicacia','arcana','religion','naturaleza'].filter(k=>!ch.skills.includes(k));ch.skills.push(...available.slice(0,3));}if(id==='draconic'){ch.maxHp+=classLevel(ch,klass);ch.hp+=classLevel(ch,klass);}return s;}
export const hasSubclass=(ch,id)=>!!ch&&activeClasses(ch).some(k=>classLevel(ch,k)>=3&&chosenSubclass(ch,k)===id);
export const critThreshold=ch=>hasSubclass(ch,'champion')?(classLevel(ch,'Guerrero')>=15?18:19):20;
// A limited set of SRD feats with implemented effects. Other feats are not selectable yet.
export const feats={alert:{name:'Alerta',effect:'Suma competencia a la iniciativa (intercambio de iniciativa pendiente).'},tough:{name:'Duro',effect:'2 PV máximos adicionales por nivel.'},skilled:{name:'Habilidoso',effect:'Tres nuevas competencias (selección fija provisional).'}};
export const hasFeat=(ch,id)=>Array.isArray(ch.feats)&&ch.feats.includes(id);
export function improvementSlots(ch){return Math.max(0,activeClasses(ch).reduce((n,k)=>n+[4,8,12,16,19,...(k==='Guerrero'?[6,14]:k==='Pícaro'?[10]:[])].filter(l=>l<=classLevel(ch,k)).length,0)-(ch.improvements??0));}
export function improveCharacter(ch,id,ability){if(improvementSlots(ch)<=0)throw Error('Sin mejora de nivel disponible');if(id==='asi'){if(!['FUE','DES','CON','INT','SAB','CAR'].includes(ability)||ch.scores[ability]>18)throw Error('Atributo no puede aumentar dos puntos');ch.scores[ability]+=2;if(ability==='CON'){ch.maxHp+=ch.level;ch.hp+=ch.level;}}else{if(!Object.hasOwn(feats,id)||hasFeat(ch,id))throw Error('Dote no disponible');if(id==='skilled'){const skills=['atletismo','acrobacias','sigilo','juego_de_manos','arcana','historia','investigacion','naturaleza','religion','percepcion','perspicacia','medicina','supervivencia','trato_animales','engano','intimidacion','interpretacion','persuasion'].filter(k=>!ch.skills.includes(k));if(skills.length<3)throw Error('No hay tres competencias disponibles');ch.skills.push(...skills.slice(0,3));}if(id==='tough'){ch.maxHp+=2*ch.level;ch.hp+=2*ch.level;}ch.feats??=[];ch.feats.push(id);}ch.improvements=(ch.improvements??0)+1;}
