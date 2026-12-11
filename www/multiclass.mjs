// Original multiclass allocation layer. Primary class determines subclass; secondary class
// provides its first-level technique and spell access, not the full official progression.
export const requirements={Bárbaro:['FUE'],Bardo:['CAR'],Clérigo:['SAB'],Druida:['SAB'],Guerrero:['FUE','DES'],Monje:['DES','SAB'],Paladín:['FUE','CAR'],Explorador:['DES','SAB'],Pícaro:['DES'],Hechicero:['CAR'],Brujo:['CAR'],Mago:['INT']};
export const hitAverage={Bárbaro:7,Bardo:5,Clérigo:5,Druida:5,Guerrero:6,Monje:5,Paladín:6,Explorador:6,Pícaro:5,Hechicero:4,Brujo:5,Mago:4};
export const classLevel=(c,k=c.klass)=>c.classLevels?.[k]??(k===c.klass?(c.level??1):0);
export const activeClasses=c=>Object.keys(requirements).filter(k=>classLevel(c,k)>0);
export function meets(c,k){const a=requirements[k];return !!a&&(k==='Guerrero'?a.some(x=>c.scores[x]>=13):a.every(x=>c.scores[x]>=13));}
export function chooseNextClass(c,k){if(!Object.hasOwn(requirements,k)||(c.level??1)>=20)throw Error('Clase no disponible');if(k!==c.klass&&(!meets(c,c.klass)||!meets(c,k)))throw Error('No cumples los atributos mínimos de multiclase (13)');c.nextClass=k;}
export function distributeLevel(c,klass){if(!c.classLevels)c.classLevels={[c.klass]:c.level??1};c.classLevels[klass]=(c.classLevels[klass]??0)+1;}
