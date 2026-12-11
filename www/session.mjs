// A recovery key represents an existing player, not a new seat in a room.
// Never include it in a URL, server log, table link or diagnostic export.
const CODE=/^[A-F0-9]{8}$/, TOKEN=/^[a-f0-9]{48}$/;
export function roomSession(value){
  if(!value||typeof value!=='object'||typeof value.code!=='string'||typeof value.token!=='string'||!CODE.test(value.code)||!TOKEN.test(value.token))return null;
  return {code:value.code,token:value.token};
}
export function recoveryKey(value){const s=roomSession(value);if(!s)throw Error('Credencial de sesión inválida');return `WF1.${s.code}.${s.token}`;}
export function parseRecoveryKey(value){const m=typeof value==='string'&&value.trim().match(/^WF1\.([A-F0-9]{8})\.([a-f0-9]{48})$/);if(!m)throw Error('Clave de recuperación inválida');return {code:m[1],token:m[2]};}
export async function verifyRecovery(value,fetcher=fetch){
  const candidate=parseRecoveryKey(value);
  const response=await fetcher('/api/rooms/'+candidate.code,{headers:{Authorization:'Bearer '+candidate.token},cache:'no-store',signal:AbortSignal.timeout(10000)});
  if(!response.ok)throw Error(response.status===401||response.status===404?'La clave no corresponde a una plaza de este servidor.':'No se pudo verificar la clave.');
  const state=await response.json();if(state.code!==candidate.code||!state.me||!Array.isArray(state.players)||!state.players.some(p=>p.id===state.me))throw Error('Respuesta de sala inválida');
  return {session:candidate,state};
}
