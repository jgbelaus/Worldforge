// Shared, conservative validation for the server and offline backup tool.
import { readFile, open, rename, link, unlink, mkdir } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
export function parseRooms(raw){
  const rooms=JSON.parse(raw);
  if(!object(rooms)||!Object.entries(rooms).every(([key,r])=>/^[A-F0-9]{8}$/.test(key)&&object(r)&&r.code===key&&Array.isArray(r.history)&&Array.isArray(r.players)&&r.players.length>=1&&r.players.length<=2&&r.players.every(p=>object(p)&&typeof p.token==='string'&&p.token.length>0&&object(p.character))))throw Error('Estructura de salas inválida');
  return rooms;
}
export async function readRooms(path){const raw=await readFile(path,'utf8');return {raw,rooms:parseRooms(raw)};}
// Publish only a complete file; exclusive mode must never overwrite an existing path.
export async function publishPrivate(path,raw,{replace=false}={}){
  const tmp=path+'.tmp-'+randomBytes(12).toString('hex');let handle;
  try{handle=await open(tmp,'wx',0o600);await handle.writeFile(raw,'utf8');await handle.sync();await handle.close();handle=null;
    if(replace)await rename(tmp,path);else await link(tmp,path);
  }finally{if(handle)await handle.close().catch(()=>{});await unlink(tmp).catch(()=>{});}
}
export async function recoverRooms(db){
  let primaryError;try{return {...await readRooms(db),recoveredFrom:null};}catch(e){primaryError=e;}
  let foundInvalidBackup=false;
  for(let i=1;i<=3;i++){
    const path=db+'.bak'+i;let backup;try{backup=await readRooms(path);}catch(e){if(e.code!=='ENOENT')foundInvalidBackup=true;continue;}
    // Keep the damaged primary for diagnosis, without rotating it into good backups.
    if(primaryError.code!=='ENOENT'){
      const damaged=await readFile(db,'utf8');
      await publishPrivate(db+'.corrupt-'+randomBytes(8).toString('hex'),damaged);
    }
    await publishPrivate(db,backup.raw,{replace:true});
    return {...backup,recoveredFrom:i};
  }
  if(primaryError.code==='ENOENT'&&!foundInvalidBackup)return {rooms:{},recoveredFrom:null};
  throw Error('No se ha encontrado una copia de salas válida',{cause:primaryError});
}
export async function backupRooms(root,out){const {raw}=await readRooms(root+'/rooms.json');await publishPrivate(out,raw);}
export async function restoreRooms(root,src){const {raw}=await readRooms(src);await mkdir(root,{recursive:true});await publishPrivate(root+'/rooms.json',raw);}
