#!/data/data/com.termux/files/usr/bin/bash
set -eu
script_dir=$(cd "$(dirname "$0")" && pwd)
root=${WORLDFORGE_DATA:-$HOME/worldforge-data}
for cmd in node curl flock; do command -v "$cmd" >/dev/null || { echo "Falta $cmd en Termux." >&2; exit 1; }; done
op=${1:-backup}
case "$op" in backup) path=${2:-$HOME/worldforge-backup-$(date +%Y%m%d-%H%M%S).json};; restore|verify) path=${2:?Indica la ruta del JSON de respaldo};; *) echo 'Uso: backup [archivo] | restore archivo | verify archivo'; exit 1;; esac
# Verification only reads an independent snapshot. Mutations share the worker lock.
if [ "$op" != verify ]; then
  umask 077
  mkdir -p "$HOME/.worldforge-launcher"
  exec 7>"$HOME/.worldforge-launcher/worker.lock"
  flock -n 7 || { echo 'Detén Worldforge y la IA antes de copiar o restaurar.' >&2; exit 1; }
  if curl -fsS --max-time 2 http://127.0.0.1:8080/api/health >/dev/null 2>&1; then echo 'Detén el servidor anterior antes de copiar o restaurar.' >&2; exit 1; fi
fi
node "$script_dir/mobile-backup.mjs" "$op" "$root" "$path"
