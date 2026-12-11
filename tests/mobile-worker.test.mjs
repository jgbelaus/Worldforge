import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,copyFile,writeFile,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawn,spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const linux=process.platform==='linux'&&spawnSync('flock',['--version']).status===0;
const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn){for(let i=0;i<160;i++){if(await fn())return;await delay(50)}throw Error('timeout');}

test('mobile worker: shared lock blocks manual duplicates and stops Node if llama exits',{skip:!linux,timeout:20000},async t=>{
  const root=await mkdtemp(join(tmpdir(),'wf-worker-'));const home=join(root,'home'),tools=join(root,'tools'),bin=join(root,'bin'),llama=join(home,'wf-llama'),models=join(home,'wf-models');
  for(const d of [home,tools,bin,llama,models])await mkdir(d);
  await copyFile(fileURLToPath(new URL('../tools/mobile-start.sh',import.meta.url)),join(tools,'mobile-start.sh'));
  await writeFile(join(models,'qwen2.5-3b-instruct-q4_k_m.gguf'),'mock');
  await writeFile(join(llama,'llama-server'),`#!/bin/bash
trap 'rm -f "$HOME/ready"; exit 0' TERM INT
sleep 0.2
: > "$HOME/ready"
while [ ! -e "$HOME/fail-llama" ]; do sleep 0.1; done
rm -f "$HOME/ready"
exit 7
`,{mode:0o700});
  await writeFile(join(bin,'curl'),`#!/bin/bash
case "$*" in *8081/health*) test -e "$HOME/ready";; *) exit 1;; esac
`,{mode:0o700});
  await writeFile(join(bin,'node'),`#!/bin/bash
trap 'echo stopped >> "$HOME/events"; exit 0' TERM INT
echo started >> "$HOME/events"
while :; do sleep 0.1; done
`,{mode:0o700});
  const children=new Set();
  t.after(async()=>{for(const c of children)c.kill('SIGTERM');await Promise.allSettled([...children].map(c=>c.done));await rm(root,{recursive:true,force:true});});
  function run(){const c=spawn('bash',[join(tools,'mobile-start.sh'),'solo'],{env:{...process.env,HOME:home,PATH:bin+':'+process.env.PATH},stdio:['ignore','pipe','pipe']});children.add(c);let output='';for(const stream of [c.stdout,c.stderr]){stream.setEncoding('utf8');stream.on('data',s=>output+=s)}c.done=new Promise((resolve,reject)=>{c.once('error',reject);c.once('close',code=>{children.delete(c);resolve({code,output})})});return c;}
  async function events(){try{return await readFile(join(home,'events'),'utf8')}catch{return '';}}
  const first=run();await until(async()=> (await events()).includes('started'));
  const duplicate=await run().done;assert.equal(duplicate.code,1);assert.match(duplicate.output,/ya se está iniciando/);
  await writeFile(join(home,'fail-llama'),'');const stopped=await first.done;assert.equal(stopped.code,1);assert.match(stopped.output,/llama.cpp se ha detenido/);assert.match(await events(),/stopped/);
  await rm(join(home,'fail-llama'));const second=run();await until(async()=> (await events()).match(/started/g)?.length===2);second.kill('SIGTERM');await second.done;assert.equal((await events()).match(/stopped/g).length,2);
});
