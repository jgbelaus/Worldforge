#!/data/data/com.termux/files/usr/bin/bash
set -eu
root=${WF_MODEL_DIR:-$HOME/wf-models}
mkdir -p "$root"
name=qwen2.5-3b-instruct-q4_k_m.gguf
case ${1:-list} in
 list) find "$root" -maxdepth 1 -type f -name '*.gguf' -exec ls -lh {} \; ; df -h "$root" ;;
 download) curl -fL --retry 3 -C - -o "$root/$name" "https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF/resolve/main/$name" ;;
 remove) f=${2:-}; case "$f" in ''|*/*|.*|*..*) echo 'Nombre de archivo no válido'; exit 1;; *.gguf) ;; *) echo 'Solo archivos GGUF'; exit 1;; esac
   [ -f "$root/$f" ] && [ ! -L "$root/$f" ] || exit 1
   if curl -fsS --max-time 2 http://127.0.0.1:8081/health >/dev/null 2>&1; then echo 'Detén llama.cpp antes de borrar'; exit 1; fi
   printf 'Escribe BORRAR para eliminar %s: ' "$f"; read -r yes; [ "$yes" = BORRAR ] && rm -- "$root/$f" ;;
 *) echo 'Uso: bash tools/mobile-models.sh [list|download|remove ARCHIVO.gguf]'; exit 1;;
esac
