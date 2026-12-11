import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import http from 'node:http';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
test('anfitrión: solicitudes lentas no sobrescriben una revisión nueva; datos personales y JSON inválido',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'wf-host-'));
 const reserve=http.createServer();await new Promise(r=>reserve.listen(0,'127.0.0.1',r));const port=reserve.address().port;await new Promise(r=>reserve.close(r));
 const base=`http://127.0.0.1:${port}/api/`;
 const env={...process.env,HOST:'127.0.0.1',PORT:String(port),WORLDFORGE_DATA:dir};delete env.WORLDFORGE_LLM_URL;
 const child=spawn(process.execPath,['server.mjs'],{env,stdio:'ignore'});
 const call=async(path,body,token)=>{const r=await fetch(base+path,{method:body===undefined?'GET':'POST',headers:{...(token?{Authorization:'Bearer '+token}:{}),...(body===undefined?{}:{'Content-Type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)})});return {status:r.status,data:await r.json()}};
 try{
  for(let i=0;i<100;i++){try{if((await call('health')).status===200)break;}catch{}await sleep(20);}
  const a=(await call('rooms',{provider:'demo',character:{name:'A',species:'Humano',klass:'Guerrero'}})).data;
  const room='rooms/'+a.state.code;
  const b=(await call(room+'/join',{character:{name:'B',species:'Humano',klass:'Guerrero'}})).data;
  const old=b.state.revision;
  const payload=JSON.stringify({revision:old,op:'note',text:'NO SOBRESCRIBIR'});
  let slowReq;const slow=new Promise((resolve,reject)=>{slowReq=http.request(base+room+'/world',{method:'POST',headers:{Authorization:'Bearer '+a.token,'Content-Type':'application/json','Content-Length':Buffer.byteLength(payload)}},res=>{let data='';res.on('data',c=>data+=c);res.on('end',()=>resolve({status:res.statusCode,data:JSON.parse(data)}));});slowReq.on('error',reject);slowReq.write(payload.slice(0,8));});
  await sleep(100);
  const fast=await call(room+'/world',{revision:old,op:'note',text:'CONSERVAR Ñ'},a.token);assert.equal(fast.status,200);
  slowReq.end(payload.slice(8));assert.equal((await slow).status,409);
  const latest=(await call(room,undefined,a.token)).data;assert.equal(latest.revision,fast.data.revision);assert.ok(latest.worldState.notes.some(n=>n.text==='CONSERVAR Ñ'));assert.ok(!latest.worldState.notes.some(n=>n.text==='NO SOBRESCRIBIR'));
  const other=(await call(room,undefined,b.token)).data;assert.equal(other.players.find(p=>p.id!==other.me).character.inventory,undefined);assert.ok(!other.worldState.notes.some(n=>n.text==='CONSERVAR Ñ'));
  assert.equal((await call(room+'/act',{option:999,revision:latest.revision},a.token)).status,400);
  assert.equal((await call(room+'/battle',{op:'end',revision:latest.revision},a.token)).status,409);
  assert.equal((await call(room+'/world',null,a.token)).status,400);
  const check=(await call(room,undefined,a.token)).data;assert.equal(check.revision,latest.revision);assert.equal(check.pending,null);
 }finally{if(child.exitCode===null){const end=new Promise(r=>child.once('exit',r));child.kill();await end;}await rm(dir,{recursive:true,force:true});}
});
