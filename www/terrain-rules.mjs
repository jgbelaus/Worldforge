export const extraTerrain=['aceite','fuego','hielo','electricidad','humo','trampa','altura','barricada'];
export const difficultTerrain=['agua','escombros','aceite','fuego','hielo','electricidad'];
export const terrainDamage={fuego:{damage:2,type:'fire'},electricidad:{damage:2,type:'lightning'},trampa:{damage:4,type:'physical'}};
export const opaqueTerrain=['roca','muro','árbol','barricada','humo'];
export function transformTerrain(b,x,y,type){const t=b.terrain.find(t=>t.x===x&&t.y===y);if(!t)return false;const next=type==='fire'&&['aceite','árbol'].includes(t.kind)?'fuego':type==='cold'&&t.kind==='agua'?'hielo':type==='lightning'&&t.kind==='agua'?'electricidad':type==='water'&&t.kind==='fuego'?'humo':null;if(!next)return false;t.kind=next;return true;}
