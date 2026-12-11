#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail
root=${WF_LLAMA_DIR:-$HOME/wf-llama}
model=${WF_MODEL:-$HOME/wf-models/qwen2.5-3b-instruct-q4_k_m.gguf}
command -v node >/dev/null || { echo 'Instala nodejs: pkg install nodejs'; exit 1; }
node --version
bin=$(find "$root" -type f -name llama-server -print -quit)
[ -n "$bin" ] || { echo 'No se encuentra llama-server'; exit 1; }
chmod +x "$bin"
export LD_LIBRARY_PATH="$(dirname "$bin"):$(dirname "$bin")/../lib:${LD_LIBRARY_PATH:-}"
"$bin" --version
[ -s "$model" ] || { echo 'Falta el modelo GGUF'; exit 1; }
ls -lh "$model"
node -e 'const fs=require("fs"),fd=fs.openSync(process.argv[1],"r"),b=Buffer.alloc(4);fs.readSync(fd,b,0,4,0);fs.closeSync(fd);if(b.toString()!=="GGUF")throw Error("Archivo no es GGUF");console.log("Cabecera GGUF correcta")' "$model"
if [ "${1:-}" = --hash ]; then sha256sum "$model"; fi
if [ "${1:-}" = --live ]; then
  curl -fsS --max-time 5 http://127.0.0.1:8081/health; echo
  curl -fsS --max-time 5 http://127.0.0.1:8080/api/health; echo
  response=$(curl -fsS --max-time 120 http://127.0.0.1:8081/v1/chat/completions -H 'Content-Type: application/json' -d '{"model":"worldforge-local","messages":[{"role":"user","content":"Responde en español con una frase breve: soy el Dungeon Master."}],"max_tokens":16,"temperature":0,"stream":false}') || { echo 'La inferencia no respondió; consulta ~/wf-llama.log' >&2; exit 1; }
  printf '%s' "$response" | node -e 'let s="";process.stdin.on("data",d=>s+=d);process.stdin.on("end",()=>{const j=JSON.parse(s);const m=j.choices?.[0]?.message?.content;if(!m)throw Error("Respuesta vacía");console.log(m);console.log(JSON.stringify(j.usage??{}));})'
fi
