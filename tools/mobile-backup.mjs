import { backupRooms, restoreRooms, readRooms } from './room-storage.mjs';
const [op,root,path]=process.argv.slice(2);
try{
  if(!path)throw Error('Indica la ruta del archivo');
  if(op==='backup'){await backupRooms(root,path);console.log('Copia privada guardada: '+path);}
  else if(op==='restore'){await restoreRooms(root,path);console.log('Copia importada. Los códigos y credenciales se conservan.');}
  else if(op==='verify'){const {rooms}=await readRooms(path);console.log('Copia válida: '+Object.keys(rooms).length+' salas');}
  else throw Error('Operación inválida');
}catch(e){console.error(e.code==='EEXIST'?'El destino ya existe. No se sobrescribe.':e.message);process.exitCode=1;}
