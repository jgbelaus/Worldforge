#!/data/data/com.termux/files/usr/bin/bash
set -eu
cd "$(dirname "$0")/.."
mode=${1:-solo}
case "$mode" in solo) host=127.0.0.1;; lan) host=0.0.0.0;; *) echo 'Uso: bash tools/mobile-start.sh [solo|lan]'; exit 1;; esac
for cmd in node curl find seq flock; do command -v "$cmd" >/dev/null || { echo "Falta $cmd en Termux." >&2; exit 1; }; done
umask 077
mkdir -p "$HOME/.worldforge-launcher"
exec 7>"$HOME/.worldforge-launcher/worker.lock"
flock -n 7 || { echo 'Worldforge ya se está iniciando o ejecutando (manual o APK).' >&2; exit 1; }
root=${WF_LLAMA_DIR:-$HOME/wf-llama}
model=${WF_MODEL:-$HOME/wf-models/qwen2.5-3b-instruct-q4_k_m.gguf}
[ -d "$root" ] || { echo "Falta el directorio de llama.cpp: $root" >&2; exit 1; }
bin=$(find "$root" -type f -name llama-server -print -quit)
[ -n "$bin" ] && [ -s "$model" ] || { echo 'Falta llama-server o el modelo. Consulta GUIA-IA-MOVIL.md'; exit 1; }
chmod +x "$bin"
export LD_LIBRARY_PATH="$(dirname "$bin"):$(dirname "$bin")/../lib:${LD_LIBRARY_PATH:-}"
if curl -fsS --max-time 2 http://127.0.0.1:8081/health >/dev/null 2>&1; then echo 'Puerto 8081 ocupado; detén el servidor anterior.'; exit 1; fi
if curl -fsS --max-time 2 http://127.0.0.1:8080/api/health >/dev/null 2>&1; then echo 'Puerto 8080 ocupado; detén Worldforge anterior.'; exit 1; fi
"$bin" -m "$model" --alias worldforge-local --host 127.0.0.1 --port 8081 -c "${WF_CONTEXT:-4096}" -t "${WF_THREADS:-4}" -ngl 0 -np 1 > "$HOME/wf-llama.log" 2>&1 &
llm=$!
echo "Cargando IA. Registro: $HOME/wf-llama.log"
nodepid=''
cleanup(){ if [ -n "$nodepid" ]; then kill "$nodepid" 2>/dev/null || true; fi; kill "$llm" 2>/dev/null || true; if [ -n "$nodepid" ]; then wait "$nodepid" 2>/dev/null || true; fi; wait "$llm" 2>/dev/null || true; if command -v termux-wake-unlock >/dev/null; then termux-wake-unlock || true; fi; }
trap cleanup EXIT
trap 'exit 130' INT TERM
if command -v termux-wake-lock >/dev/null; then termux-wake-lock || true; fi
for i in $(seq 1 180); do
  if ! kill -0 "$llm" 2>/dev/null; then tail -30 "$HOME/wf-llama.log"; exit 1; fi
  if curl -fsS --max-time 2 http://127.0.0.1:8081/health >/dev/null 2>&1; then break; fi
  if [ $((i % 10)) -eq 0 ]; then echo "La IA sigue cargándose ($i comprobaciones)"; fi
  sleep 1
done
curl -fsS --max-time 2 http://127.0.0.1:8081/health >/dev/null || { tail -30 "$HOME/wf-llama.log"; exit 1; }
export HOST="$host" PORT=8080 WORLDFORGE_DATA="$HOME/worldforge-data" WORLDFORGE_LLM_URL=http://127.0.0.1:8081/v1 WORLDFORGE_LLM_MODEL=worldforge-local WORLDFORGE_LLM_CONTEXT="${WF_CONTEXT:-4096}"
node server.mjs &
nodepid=$!
echo 'Abre http://127.0.0.1:8080/coop.html en el anfitrión. Ctrl+C para detener ambos servidores.'
# If either child exits, stop the sibling and release resources.
while kill -0 "$nodepid" 2>/dev/null && kill -0 "$llm" 2>/dev/null; do sleep 1; done
if ! kill -0 "$llm" 2>/dev/null; then
  echo 'llama.cpp se ha detenido; cerrando Worldforge.' >&2
  tail -30 "$HOME/wf-llama.log" >&2 || true
  exit 1
fi
wait "$nodepid"
