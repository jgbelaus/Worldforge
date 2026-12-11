#!/data/data/com.termux/files/usr/bin/bash
# Native launcher supervisor. No network stop endpoint and no PID guessing.
set -eu
cd "$(dirname "$0")/.."
command -v flock >/dev/null || { echo 'Instala util-linux en Termux (pkg install util-linux).' >&2; exit 2; }
action=${1:-}
mode=${2:-solo}
case "$mode" in solo|lan) ;; *) exit 2;; esac
case "$action" in start|stop) ;; *) echo 'Uso: mobile-app.sh start solo|lan / stop' >&2; exit 2;; esac
umask 077
state="$HOME/.worldforge-launcher"
mkdir -p "$state"
exec 8>"$state/control.lock"
exec 9>"$state/instance.lock"
flock -x 8
if [ "$action" = stop ]; then
  if flock -n 9; then echo 'No hay un servidor iniciado por la APK.' >&2; exit 3; fi
  : > "$state/stop"
  # Keep control locked so a concurrent start cannot overtake the stop.
  flock -w 25 9 || { echo "La parada sigue en curso. Consulta Termux." >&2; exit 5; }
  exit 0
fi
if ! flock -n 9; then
  if [ ! -e "$state/stop" ] && [ "$(cat "$state/mode" 2>/dev/null || true)" = "$mode" ]; then
    printf '%s\n' 'WF_ALREADY_STARTING'
    exit 0
  fi
  echo 'Ya hay un arranque administrado por la APK en otro modo o deteniéndose.' >&2; exit 4
fi
rm -f "$state/stop"
printf '%s\n' "$mode" > "$state/mode"
child=''
cleanup(){
  if [ -n "$child" ]; then kill -TERM "$child" 2>/dev/null || true; wait "$child" 2>/dev/null || true; fi
  rm -f "$state/stop" "$state/mode"
}
trap cleanup EXIT
trap 'exit 130' INT TERM
# Keep the exclusive lock in the supervisor only.
WF_PREFETCH=${WF_PREFETCH:-balanced} bash tools/mobile-start.sh "$mode" 8>&- 9>&- >> "$HOME/wf-launcher.log" 2>&1 &
child=$!
flock -u 8
exec 8>&-
while kill -0 "$child" 2>/dev/null; do
  if [ -e "$state/stop" ]; then exit 0; fi
  sleep 1
done
rc=0
wait "$child" || rc=$?
child=''
if [ "$rc" -ne 0 ]; then echo "Worldforge terminó con código $rc. Consulta ~/wf-launcher.log." >&2; fi
exit "$rc"
