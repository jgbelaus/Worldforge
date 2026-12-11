import {allowsPrepared} from './spell-preparation.mjs';
import {slotCapacity,spellClassAccess,pickSlot} from './spell-slots.mjs';
import {activeClasses,classLevel} from './multiclass.mjs';
// Original compact Worldforge spell rules, not the complete SRD.
import {archetypeTrait} from './archetypes.mjs';
export const casterStats={Mago:'INT',Clérigo:'SAB',Druida:'SAB',Bardo:'CAR',Hechicero:'CAR',Brujo:'CAR',Paladín:'CAR',Explorador:'SAB'};
export const spells={
 heal:{name:'Curación',kind:'heal',range:6,classes:['Clérigo','Druida','Bardo','Paladín','Explorador']},
 burst:{name:'Explosión arcana',kind:'area',range:6,type:'force',classes:['Mago','Hechicero','Brujo']},
 frost:{name:'Rayo de escarcha',kind:'damage',range:6,type:'cold',condition:'slowed',classes:['Mago','Hechicero','Druida']},
 flame:{name:'Llama',kind:'damage',range:6,type:'fire',classes:['Mago','Clérigo','Hechicero','Brujo','Druida']},
 shock:{name:'Descarga eléctrica',kind:'damage',range:6,type:'lightning',classes:['Mago','Hechicero','Druida']},
 water:{name:'Oleada de agua',kind:'damage',range:6,type:'water',classes:['Druida','Clérigo']},
 ward:{name:'Protección sostenida',kind:'ward',range:6,concentration:true,classes:['Clérigo','Paladín','Bardo','Mago','Druida','Brujo','Hechicero']},
 fear:{name:'Terror',kind:'condition',range:6,condition:'frightened',concentration:true,classes:['Bardo','Brujo','Hechicero','Mago']},
 mark:{name:'Marca del cazador',kind:'condition',range:6,condition:'marked',concentration:true,classes:['Explorador','Brujo']},
 mend:{name:'Toque restaurador',kind:'heal',level:1,range:1,healingDie:4,classes:['Clérigo','Druida']},
 spark:{name:'Chispa arcana',kind:'damage',level:0,range:5,type:'fire',dice:1,die:6,classes:['Mago','Hechicero','Brujo']},
 venom:{name:'Veneno etéreo',kind:'damage',level:1,range:5,type:'poison',condition:'poisoned',dice:2,die:6,classes:['Druida','Brujo','Mago']},
 radiance:{name:'Luz purificadora',kind:'damage',level:1,range:6,type:'radiant',dice:2,die:8,classes:['Clérigo','Paladín']},
 binding:{name:'Raíces atrapantes',kind:'condition',level:1,range:6,condition:'restrained',concentration:true,classes:['Druida','Explorador']},
 blindness:{name:'Velo de oscuridad',kind:'condition',level:2,range:6,condition:'blinded',classes:['Mago','Hechicero','Brujo','Clérigo']},
 healingWave:{name:'Ola restauradora',kind:'heal',level:2,range:8,healingDice:2,healingDie:8,classes:['Clérigo','Bardo','Druida']},
 acid:{name:'Salpicadura corrosiva',kind:'area',level:2,range:7,type:'acid',dice:3,die:6,classes:['Mago','Hechicero']},
 firestorm:{name:'Tormenta de llamas',kind:'area',level:3,range:8,type:'fire',dice:6,die:6,radius:2,classes:['Mago','Hechicero','Druida']},
 froststorm:{name:'Tormenta de escarcha',kind:'area',level:3,range:8,type:'cold',dice:5,die:6,radius:2,condition:'slowed',classes:['Mago','Hechicero','Druida']},
 terrorAura:{name:'Dominio del miedo',kind:'condition',level:3,range:8,condition:'frightened',concentration:true,classes:['Brujo','Bardo','Hechicero']},
 shockwave:{name:'Onda atronadora',kind:'area',level:4,range:8,type:'lightning',dice:7,die:6,radius:2,classes:['Mago','Hechicero','Druida']},
 greaterHeal:{name:'Restauración mayor',kind:'heal',level:5,range:6,healingDice:5,healingDie:8,classes:['Clérigo','Druida','Bardo']},
 forceStorm:{name:'Tormenta de fuerza',kind:'area',level:5,range:8,type:'force',dice:8,die:6,radius:2,classes:['Mago','Hechicero','Brujo']},
 solarFlare:{name:'Fulgores solares',kind:'area',level:6,range:8,type:'radiant',dice:8,die:8,radius:2,classes:['Clérigo','Druida','Mago']},
 renewal:{name:'Renovación vital',kind:'heal',level:6,range:6,healingDice:8,healingDie:8,classes:['Clérigo','Druida']},
 polarNight:{name:'Noche polar',kind:'area',level:7,range:8,type:'cold',dice:10,die:8,radius:2,condition:'slowed',classes:['Mago','Hechicero','Druida']},
 soulAegis:{name:'Égida espiritual',kind:'ward',level:7,range:6,concentration:true,wardTurns:10,wardAmount:5,classes:['Bardo','Clérigo','Mago']},
 starfall:{name:'Caída estelar',kind:'area',level:8,range:9,type:'force',dice:12,die:8,radius:2,classes:['Mago','Hechicero']},
 stillness:{name:'Quietud absoluta',kind:'condition',level:8,range:8,condition:'restrained',concentration:true,classes:['Bardo','Mago','Hechicero']},
 celestialTempest:{name:'Tempestad celestial',kind:'area',level:9,range:9,type:'lightning',dice:16,die:8,radius:3,classes:['Mago','Hechicero','Druida']},
 lifeWell:{name:'Manantial de vida',kind:'heal',level:9,range:8,healingDice:12,healingDie:8,classes:['Clérigo','Druida','Bardo']}

};
export const spellOptions=c=>Object.entries(spells).filter(([id,s])=>s.classes.some(k=>spellClassAccess(c,k,s.level??1)&&((s.level??1)===0||allowsPrepared(c,k,id))));
export const spellLimit=c=>{const cap=slotCapacity(c);return cap.normal.reduce((n,x)=>n+x,0)+(cap.pact?.count??0);};
export const castingClass=(c,s)=>{const id=Object.keys(spells).find(id=>spells[id]===s);const eligible=s.classes.filter(k=>spellClassAccess(c,k,s.level??1)&&((s.level??1)===0||allowsPrepared(c,k,id)));return eligible.includes(c.klass)?c.klass:eligible[0];};
export const canCast=(c,s)=>!!castingClass(c,s)&&!!pickSlot(c,s,castingClass(c,s));
export const condition=(u,k)=>!!u.conditions?.some(c=>c.kind===k);
export function setCondition(u,kind,turns=2,source=null){u.conditions??=[];u.conditions=u.conditions.filter(c=>!(c.kind===kind&&c.source===source));u.conditions.push({kind,turns,source});}
export function tickConditions(u){u.conditions=(u.conditions??[]).map(c=>({...c,turns:c.turns-1})).filter(c=>c.turns>0);}
export function stopConcentration(b,u){if(!u.concentration)return;for(const t of b.units)t.conditions=(t.conditions??[]).filter(c=>c.source!==u.id);delete u.concentration;}
export function adjustedDamage(u,character,amount,type='physical'){if(u.immunities?.includes(type))return 0;if(u.resistances?.includes(type))amount=Math.floor(amount/2);if(u.vulnerabilities?.includes(type))amount*=2;if(condition(u,'rage')&&type==='physical')amount=Math.floor(amount/2);if(condition(u,'warded'))amount-=Math.max(2,...(u.conditions??[]).filter(c=>c.kind==='warded').map(c=>c.amount??2));if(archetypeTrait(character,'guard'))amount--;return Math.max(0,amount);}
export function damageUnit(b,u,ch,amount,type,rng,mod){amount=adjustedDamage(u,ch,amount,type);if(ch){const absorb=Math.min(ch.tempHp??0,amount);ch.tempHp=(ch.tempHp??0)-absorb;ch.hp=Math.max(0,ch.hp-amount+absorb);if(ch.hp===0){stopConcentration(b,u);if(amount>absorb&&u.deathSaves&&!u.stable&&!u.dead){u.deathSaves.failure++;if(u.deathSaves.failure>=3)u.dead=true;}if(u.stable&&amount>absorb){delete u.stable;u.deathSaves={success:0,failure:1};}}}else u.hp=Math.max(0,u.hp-amount);if(u.concentration&&amount>0){const save=1+Math.floor(rng()*20)+(ch?mod(ch.scores.CON):1);if(save<Math.max(10,Math.floor(amount/2))){stopConcentration(b,u);b.log.push(u.name+' pierde la concentración.');}}if(!ch&&u.hp===0)stopConcentration(b,u);return amount;}
export function deathSave(u,ch,rng){u.deathSaves??={success:0,failure:0};const d=1+Math.floor(rng()*20),s=u.deathSaves;if(d===20){ch.hp=1;delete u.deathSaves;delete u.stable;return {die:d,revived:true};}if(d===1)s.failure+=2;else if(d>=10)s.success++;else s.failure++;if(s.failure>=3)u.dead=true;else if(s.success>=3)u.stable=true;return {die:d,...s,dead:!!u.dead,stable:!!u.stable};}
// One class technique per short/long rest. Original simplified actions, not official progressions.
export const classTechniques={Bárbaro:{name:'Furia',kind:'rage'},Bardo:{name:'Inspirar aliado',kind:'inspire'},Clérigo:{name:'Preservar vida',kind:'heal'},Druida:{name:'Forma protectora',kind:'shift'},Guerrero:{name:'Segundo aliento',kind:'selfheal'},Monje:{name:'Golpe de mano abierta',kind:'push'},Paladín:{name:'Imposición de manos',kind:'heal'},Explorador:{name:'Identificar punto débil',kind:'mark'},Pícaro:{name:'Acción astuta',kind:'disengage'},Hechicero:{name:'Potenciar magia',kind:'empower'},Brujo:{name:'Protección del pacto',kind:'shift'},Mago:{name:'Recuperación arcana',kind:'recover'}};
