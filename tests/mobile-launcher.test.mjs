import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, copyFile, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const linux=process.platform==='linux'&&spawnSync('flock',['--version']).status===0;
const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function eventually(fn){for(let i=0;i<100;i++){if(await fn())return;await delay(50)}throw Error('timeout')}
async function fixture(t,fail=false){
  const root=await mkdtemp(join(tmpdir(),'wf-launcher-'));const home=join(root,'home'),tools=join(root,'tools');
  await mkdir(home);await mkdir(tools);
  await copyFile(fileURLToPath(new URL('../tools/mobile-app.sh',import.meta.url)),join(tools,'mobile-app.sh'));
  await writeFile(join(tools,'mobile-start.sh'),fail?'#!/bin/bash\nexit 7\n':`#!/bin/bash
trap 'echo stopped >> "$HOME/events"; exit 0' TERM INT
echo "started:$1:$WF_PREFETCH" >> "$HOME/events"
while :; do sleep 0.1; done
`);
  const children=new Set();
  t.after(async()=>{for(const c of children){c.kill('SIGTERM')}await Promise.allSettled([...children].map(c=>c.done));await rm(root,{recursive:true,force:true})});
  function run(...args){
    const c=spawn('bash',[join(tools,'mobile-app.sh'),...args],{env:{...process.env,HOME:home,WF_PREFETCH:'balanced'},stdio:['ignore','pipe','pipe']});
    children.add(c);let stderr='',stdout='';c.stderr.setEncoding('utf8');c.stderr.on('data',s=>stderr+=s);c.stdout.setEncoding('utf8');c.stdout.on('data',s=>stdout+=s);
    c.done=new Promise((resolve,reject)=>{c.once('error',reject);c.once('close',code=>{children.delete(c);resolve({code,stderr,stdout})})});return c;
  }
  async function events(){try{return await readFile(join(home,'events'),'utf8')}catch{return ''}}
  return {run,events};
}

test('Termux supervisor: duplicate start blocked, managed stop, LAN restart', {skip:!linux,timeout:20000}, async t=>{
  const {run,events}=await fixture(t);
  const first=run('start','solo');await eventually(async()=> (await events()).includes('started:solo:balanced'));
  const duplicate=await run('start','lan').done;assert.equal(duplicate.code,4);
  assert.equal((await run('stop').done).code,0);assert.equal((await first.done).code,0);
  assert.match(await events(),/stopped/);
  const second=run('start','lan');await eventually(async()=> (await events()).includes('started:lan:balanced'));
  assert.equal((await run('stop').done).code,0);assert.equal((await second.done).code,0);
  assert.equal((await events()).match(/started:/g).length,2);
  assert.equal((await run('stop').done).code,3);
});

test('Termux supervisor: failed launch releases lock and invalid modes rejected', {skip:!linux,timeout:10000}, async t=>{
  const {run}=await fixture(t,true);
  assert.equal((await run('start','invalid').done).code,2);
  assert.equal((await run('start','solo').done).code,7);
  assert.equal((await run('start','lan').done).code,7);
  assert.equal((await run('stop').done).code,3);
});

test('Termux supervisor: reopening during load does not start a duplicate process', {skip:!linux,timeout:10000}, async t=>{
  const {run,events}=await fixture(t);
  const first=run('start','solo');await eventually(async()=> (await events()).includes('started:solo:balanced'));
  const same=await run('start','solo').done;
  assert.equal(same.code,0);assert.equal(same.stdout.trim(),'WF_ALREADY_STARTING');
  assert.equal((await events()).match(/started:/g).length,1);
  assert.equal((await run('stop').done).code,0);assert.equal((await first.done).code,0);
});
