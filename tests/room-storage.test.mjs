import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,readFile,rm,readdir,stat} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {parseRooms,recoverRooms,backupRooms,restoreRooms} from '../tools/room-storage.mjs';
const sample={ABCDEF12:{code:'ABCDEF12',history:[],players:[{token:'a'.repeat(48),character:{name:'Aldric'}}]}};
const raw=JSON.stringify(sample);
async function fixture(t){const dir=await mkdtemp(join(tmpdir(),'wf-storage-'));t.after(()=>rm(dir,{recursive:true,force:true}));return {dir,db:join(dir,'rooms.json')};}
test('room storage rejects malformed structures but permits empty and legacy valid rooms',()=>{for(const v of ['null','[]','{"ABCDEF12":null}','{"invalid":{}}'])assert.throws(()=>parseRooms(v));assert.deepEqual(parseRooms('{}'),{});assert.deepEqual(parseRooms(raw),sample);});
test('missing or malformed primary recovers newest valid backup, preserves damaged original',async t=>{const {dir,db}=await fixture(t);await writeFile(db+'.bak1','null');await writeFile(db+'.bak2',raw);let s=await recoverRooms(db);assert.equal(s.recoveredFrom,2);assert.equal(await readFile(db,'utf8'),raw);await writeFile(db,'[]');s=await recoverRooms(db);assert.equal(s.recoveredFrom,2);const damaged=(await readdir(dir)).find(x=>x.startsWith('rooms.json.corrupt-'));assert.equal(await readFile(join(dir,damaged),'utf8'),'[]');assert.equal(await readFile(db+'.bak2','utf8'),raw);assert.equal((await stat(db)).mode&0o777,0o600);});
test('missing database without backups is fresh; damaged copies never silently reset',async t=>{const {db}=await fixture(t);assert.deepEqual((await recoverRooms(db)).rooms,{});await writeFile(db+'.bak1','null');await assert.rejects(recoverRooms(db),/válida/);await writeFile(db,'{}');assert.deepEqual((await recoverRooms(db)).rooms,{});});
test('backup and restore validate and atomically refuse overwriting, preserve credentials',async t=>{const {dir,db}=await fixture(t);const out=join(dir,'backup.json');await writeFile(db,raw);await backupRooms(dir,out);assert.equal(await readFile(out,'utf8'),raw);assert.equal((await stat(out)).mode&0o777,0o600);await assert.rejects(backupRooms(dir,out),{code:'EEXIST'});await assert.rejects(restoreRooms(dir,out),{code:'EEXIST'});await restoreRooms(join(dir,'restored'),out);assert.deepEqual(parseRooms(await readFile(join(dir,'restored','rooms.json'),'utf8')),sample);await writeFile(db,'null');await assert.rejects(backupRooms(dir,join(dir,'bad.json')));assert.ok(!(await readdir(dir)).some(x=>x.includes('.tmp-')||x==='bad.json'));});

test('backup CLI refuses while the mobile worker lock is held', {skip:process.platform!=='linux'}, async t=>{
  const {spawnSync}=await import('node:child_process');
  const {mkdir}=await import('node:fs/promises');
  const {fileURLToPath}=await import('node:url');
  if(spawnSync('flock',['--version']).status!==0){t.skip('flock unavailable');return;}
  const {dir,db}=await fixture(t);await writeFile(db,raw);
  const lock=join(dir,'.worldforge-launcher');await mkdir(lock);
  const script=fileURLToPath(new URL('../tools/mobile-backup.sh',import.meta.url));
  const out=join(dir,'copy.json');
  const r=spawnSync('flock',['-x',join(lock,'worker.lock'),'bash',script,'backup',out],{env:{...process.env,HOME:dir,WORLDFORGE_DATA:dir},encoding:'utf8',timeout:5000});
  assert.equal(r.status,1);assert.match(r.stderr,/Detén Worldforge/);
  assert.ok(!(await readdir(dir)).includes('copy.json'));
});
