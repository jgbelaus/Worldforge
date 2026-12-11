#!/data/data/com.termux/files/usr/bin/bash
set -eu
root=${WORLDFORGE_DATA:-$HOME/worldforge-data}
if curl -fsS --max-time 2 http://127.0.0.1:8080/api/health >/dev/null 2>&1; then echo 'Detén Worldforge con Ctrl+C antes de migrar o hacer una copia'; exit 1; fi
case ${1:-backup} in
 backup) [ -s "$root/rooms.json" ] || { echo 'No hay salas guardadas'; exit 1; }
   out=${2:-$HOME/worldforge-backup-$(date +%Y%m%d-%H%M%S).json}
   [ ! -e "$out" ] || { echo 'El archivo ya existe'; exit 1; }
   umask 077; cp -- "$root/rooms.json" "$out"; echo "Copia: $out (contiene credenciales privadas; no compartir públicamente)" ;;
 restore) src=${2:?Indica la ruta del JSON de respaldo}; [ -s "$src" ] || exit 1
   node -e 'const f=require("fs"),r=JSON.parse(f.readFileSync(process.argv[1],"utf8"));if(!r||Array.isArray(r)||typeof r!=="object"||!Object.entries(r).every(([k,v])=>/^[A-F0-9]{8}$/.test(k)&&v.code===k&&Array.isArray(v.players)&&v.players.length>0&&v.players.length<=2&&v.players.every(p=>typeof p.token==="string"&&p.character)&&Array.isArray(v.history)))throw Error("Copia de salas inválida")' "$src"
   mkdir -p "$root"; [ ! -e "$root/rooms.json" ] || { echo 'El destino contiene partidas. No se sobrescribe; mueve la carpeta antes de restaurar.'; exit 1; }
   umask 077; cp -- "$src" "$root/rooms.json"; echo 'Copia importada. Los códigos y credenciales anteriores se conservan.' ;;
 *) echo 'Uso: backup [archivo] | restore archivo'; exit 1;;
esac
