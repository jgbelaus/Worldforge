// Repair representation only; do not invent a skill, difficulty or resolved roll.
import {SKILLS,validateAction} from './engine.mjs';
const key=v=>typeof v==='string'?v.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\s-]+/g,'_'):v;
const aliases={persuasion:'persuasion',perception:'percepcion',investigation:'investigacion',stealth:'sigilo',athletics:'atletismo',acrobatics:'acrobacias',sleight_of_hand:'juego_de_manos',animal_handling:'trato_animales',trato_con_animales:'trato_animales',deception:'engano',insight:'perspicacia',performance:'interpretacion',intimidation:'intimidacion',medicine:'medicina',survival:'supervivencia',nature:'naturaleza',history:'historia'};
export function mobileAction(a){
  if(!a||typeof a!=='object'||Array.isArray(a)||a.kind!=='check')return a;
  const k=key(a.skill),skill=typeof k==='string'&&Object.hasOwn(aliases,k)?aliases[k]:k;
  const dc=typeof a.dc==='string'&&/^\d{1,2}$/.test(a.dc.trim())?Number(a.dc):a.dc;
  const m=key(a.mode);const mode=m==null||m===''?'normal':m==='advantage'?'ventaja':m==='disadvantage'?'desventaja':m;
  const invalid=[];
  if(typeof skill!=='string'||!Object.hasOwn(SKILLS,skill))invalid.push('habilidad skill no reconocida');
  if(!Number.isInteger(dc)||dc<5||dc>30)invalid.push('dc debe ser un entero de 5 a 30');
  if(!['normal','ventaja','desventaja'].includes(mode))invalid.push('mode debe ser normal, ventaja o desventaja');
  if(invalid.length)throw Error('Tirada inválida de la IA: '+invalid.join('; '));
  return validateAction({...a,skill,dc,mode});
}
export function mobileActionSchema(base){
  const p=base.properties;
  return {anyOf:[{...base,properties:{...p,kind:{enum:['check']},skill:{enum:Object.keys(SKILLS)},dc:{type:'integer',minimum:5,maximum:30}}},{...base,properties:{...p,kind:{enum:['automatic','impossible']},skill:{type:'null'},dc:{type:'null'},mode:{enum:['normal']}}}]};
}
export function mobileResponse(raw,schema){
  if(schema?.properties?.options&&Array.isArray(raw?.options))return {...raw,options:raw.options.map((a,i)=>{try{return mobileAction(a)}catch(e){throw Error('Opción '+(i+1)+': '+e.message);}})};
  if(schema?.properties?.kind)return mobileAction(raw);
  return raw;
}
