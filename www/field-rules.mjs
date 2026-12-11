// Original Worldforge extensions. No dependency on the AI provider.
export const trainingThreshold=12;
export function recordPractice(c,result){if(result?.kind!=='check'||!result.success||typeof result.skill!=='string'||!c.skills)return false;c.practice??={};const n=(c.practice[result.skill]??0)+1;c.practice[result.skill]=Math.min(trainingThreshold,n);if(n>=trainingThreshold&&!c.skills.includes(result.skill)){c.skills.push(result.skill);return true;}return false;}
export const ammoFor={'Arco largo':'Flechas','Pistola':'Cartuchos','Bólter':'Munición pesada','Bláster':'Células de energía'};
export const ammoPrices={'Flechas':2,'Cartuchos':4,'Munición pesada':6,'Células de energía':5};
export const ammoQuantity={'Flechas':20,'Cartuchos':12,'Munición pesada':8,'Células de energía':15};
export const armourProfiles={'Armadura de cuero':{base:11,dex:Infinity,weight:5},'Cota de malla':{base:16,dex:0,weight:25},'Coraza':{base:14,dex:2,weight:10}};
export function armourClass(c,state,modifier){const dex=modifier(c.scores.DES);return Math.max(10+dex,...c.inventory.flatMap((n,i)=>{const p=armourProfiles[n],s=state(c,i);return p&&s.equipped&&s.durability>0?[p.base+(p.dex===0?0:Math.min(p.dex,dex))]:[];}));}
// A carried bag belongs to the character; it does not reduce carried weight.
export const bagLimit=15;
export function bagEntries(c){return Array.isArray(c.packItems)?c.packItems:[];}
export function bagWeight(c,weight){return bagEntries(c).reduce((n,x)=>n+weight(x.name)*(x.state.quantity??1),0);}
