import test from 'node:test';
import assert from 'node:assert/strict';
import {roomSession,recoveryKey,parseRecoveryKey,verifyRecovery} from '../www/session.mjs';
const session={code:'ABCDEF12',token:'a'.repeat(48)};
test('recovery key: strict format, no token in URL, validates authenticated player',async()=>{
  const key=recoveryKey(session);assert.deepEqual(parseRecoveryKey(' '+key+' '),session);
  assert.equal(roomSession({...session,token:[session.token]}),null);
  for(const invalid of ['ABCDEF12','WF1.ABCDEF12.x',key+'x','https://x/#'+key])assert.throws(()=>parseRecoveryKey(invalid));
  const state={code:session.code,me:'player-a',players:[{id:'player-a'}]};
  const recovered=await verifyRecovery(key,async(url,opts)=>{assert.equal(url,'/api/rooms/ABCDEF12');assert.equal(opts.headers.Authorization,'Bearer '+session.token);assert.equal(opts.cache,'no-store');return new Response(JSON.stringify(state));});
  assert.deepEqual(recovered,{session,state});
});
test('recovery key: rejects missing room, bad credential or inconsistent state',async()=>{
  const key=recoveryKey(session);
  for(const status of [401,404,503])await assert.rejects(verifyRecovery(key,async()=>new Response('{}',{status})));
  await assert.rejects(verifyRecovery(key,async()=>new Response(JSON.stringify({code:session.code,me:'unknown',players:[{id:'player-a'}]}))),/inválida/);
});
