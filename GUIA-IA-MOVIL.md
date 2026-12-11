# Arranque desde APK 0.13.5 (experimental)

El modelo y llama.cpp permanecen instalados en Termux; la APK no contiene el modelo. El botón nativo **IA móvil** inicia el código desde `~/worldforge` y abre `http://127.0.0.1:8080/coop.html` cuando la API confirma versión, motor y disponibilidad. No depende de una página web para ejecutar comandos.

## Configuración única en el anfitrión
Detén cualquier sesión manual (Ctrl+C) y guarda una copia de la campaña con el script de backup anterior. No borres `~/worldforge-data`, `~/wf-llama` ni `~/wf-models`.

```sh
pkg install git util-linux nodejs curl findutils coreutils
# Después de integrar 0.13.5 en main:
git clone --branch main https://github.com/jgbelaus/Worldforge.git ~/worldforge
mkdir -p ~/.termux
touch ~/.termux/termux.properties
# Conserva las demás preferencias, sustituyendo solo esta propiedad.
sed -i '/^[[:space:]]*allow-external-apps[[:space:]]*=/d' ~/.termux/termux.properties
printf '\nallow-external-apps=true\n' >> ~/.termux/termux.properties
termux-reload-settings
```
Si `~/worldforge` ya existe, no lo sobrescribas; comprueba que sea el repositorio correcto y actualiza mediante `git -C ~/worldforge pull --ff-only` con el servidor detenido. Si termux.properties no existe, créalo con `touch ~/.termux/termux.properties` antes de sed. Para repositorio privado, usa tu autenticación Git, nunca incrustes tokens en la APK.

Instala la APK correspondiente. Pulsa IA móvil y concede **Ejecutar comandos en Termux** (también desde Información de aplicación > Permisos adicionales). Autorízalo solo para Worldforge de confianza; este permiso tiene capacidad amplia dentro de Termux. Revócalo y cambia allow-external-apps a false si dejas de usar la integración. Requiere Termux compatible con RUN_COMMAND (oficial moderno, resultado por PendingIntent desde 0.109).

## Uso diario
- IA móvil > Jugar solo: loopback.
- IA móvil > Alojar partida para dos: activa el hotspot privado con contraseña; el invitado abre `http://IP_DEL_POCO:8080/coop.html` en Chrome. La IA sigue únicamente en el anfitrión.
- Abrir servidor ya iniciado: permite entrar si está ejecutándose y coincide la versión.
- Detener servidor e IA: detiene solo la sesión iniciada por el lanzador. Una sesión manual se detiene en Termux con Ctrl+C.
- Cerrar la APK no apaga el servidor: el compañero puede continuar conectado. Detén explícitamente cuando termine la partida. El perfil del servidor iniciado por APK es equilibrado.
- El servidor y la APK deben usar la misma versión. En cambios futuros actualiza el código mediante git pull con el servidor detenido. No se descargan ni ejecutan actualizaciones automáticamente.
- El almacenamiento de sesión de Chrome y WebView es distinto. Las salas permanecen en el servidor, pero una plaza existente puede requerir su credencial original; para la primera prueba APK crea una sala nueva o continúa la anterior desde Chrome. No borres el almacenamiento de Chrome.

Si el arranque falla, consulta `~/wf-launcher.log` y `~/wf-llama.log`. La APK muestra la respuesta de Termux si el comando falla y espera la salud del servidor hasta seis minutos. HyperOS puede suspender Termux; comprueba las restricciones de batería. No se valida el rendimiento ni la cancelación de llama.cpp en Android físico mediante CI.

La documentación original sigue a continuación como referencia histórica (las rutas 0.12.x y 0.13.0 corresponden a las entregas anteriores).

# Worldforge 0.12.2 — IA local sin PC (experimental)

El modelo no forma parte del ZIP. Esta ruta ejecuta llama.cpp (CPU) y Node.js en Termux, sin servicios de pago, root ni APK nueva. La APK sigue sin motor de inferencia integrado. El navegador usa el mismo cliente Worldforge y el servidor conserva la campaña. No se ha ejecutado en Android físico.

## Preparación en el POCO (12 GB de RAM)

1. Instala Termux desde https://f-droid.org/en/packages/com.termux/ (o su GitHub oficial https://github.com/termux/termux-app/releases). No mezcles firmas de distintas fuentes.
2. Descarga el ZIP worldforge-alpha-0.12.2.zip en Descargas. En https://github.com/ggml-org/llama.cpp/releases busca el archivo `llama-...-bin-android-arm64.tar.gz` de CPU (no macOS, Windows, Linux x64 ni Vulkan). Descárgalo en Descargas. Si no hay ese archivo o no incluye `llama-server`, no uses ejecutables de procedencia desconocida; consulta https://github.com/ggml-org/llama.cpp/blob/master/docs/android.md. 
3. En Termux ejecuta:

```sh
pkg update
pkg install nodejs unzip curl tar coreutils findutils
termux-setup-storage
```

Concede permiso de almacenamiento. Comprueba que las dos descargas están disponibles:

```sh
ls ~/storage/downloads
mkdir -p ~/worldforge-0122 ~/wf-llama ~/wf-models
unzip -o ~/storage/downloads/worldforge-alpha-0.12.2.zip -d ~/worldforge-0122
```

Extrae la descarga de llama.cpp sustituyendo `NOMBRE_REAL` por el nombre exacto que aparezca en el listado (sin descargar otro binario):

```sh
tar -xzf ~/storage/downloads/NOMBRE_REAL.tar.gz -C ~/wf-llama
find ~/wf-llama -name llama-server
```

La última orden debe devolver una ruta. Descarga el modelo oficial Qwen2.5-3B-Instruct Q4_K_M (~2,1 GB, licencia Qwen Research; prueba privada):

```sh
cd ~/wf-models
curl -fL --retry 3 -C - -o qwen2.5-3b-instruct-q4_k_m.gguf https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF/resolve/main/qwen2.5-3b-instruct-q4_k_m.gguf
sha256sum qwen2.5-3b-instruct-q4_k_m.gguf
```

SHA256 esperado: `626b4a6678b86442240e33df819e00132d3ba7dddfe1cdc4fbb18e0a9615c62d`.
Reserva 5–6 GB de almacenamiento libre como margen práctico. Comienza con 4 hilos y contexto 4096; son ajustes iniciales, no un benchmark. Si hay cierre por memoria o exceso térmico, prueba `WF_CONTEXT=4096 WF_THREADS=2` (el contexto podría resultar insuficiente para escenas complejas). No ejecutes Gallery y llama.cpp simultáneamente.

## Una persona

```sh
cd ~/worldforge-0122
bash tools/mobile-start.sh solo
```

Mantén Termux abierto. Abre Chrome en `http://127.0.0.1:8080/api/health`; debe devolver `ok:true`, `ollama:true` y `backend:"openai-local"`. Luego `http://127.0.0.1:8080/coop.html`. Crea sala, selecciona Ollama (etiqueta heredada), modelo `worldforge-local`, preferiblemente Valdoria, para que sea una prueba acotada. No es necesario un segundo jugador. La sala queda en `~/worldforge-data`.

## Dos personas

Detén el servidor con Ctrl+C y arráncalo en modo LAN:

```sh
cd ~/worldforge-0122
bash tools/mobile-start.sh lan
```

Usa una red privada de confianza o el punto de acceso privado del POCO (contraseña). No uses una red pública de hotel en modo LAN. El POCO abre la misma URL local; el segundo móvil abre `http://IP_DEL_POCO:8080/coop.html`. La IP aparece en los detalles de la red Wi-Fi del anfitrión; en un hotspot, consulta la puerta de enlace del segundo teléfono. Introduce el código de la sala. La IA solo se ejecuta en el POCO; el otro teléfono no descarga el modelo. No publiques los puertos ni habilites acceso desde Internet; la aplicación de pruebas no está diseñada para una red hostil. Si la red aísla los clientes, usa el hotspot privado.

## Pruebas y diagnóstico

1. Verifica conexión, creación de escena, tres opciones y respuesta a una consulta. 2. Realiza una acción libre, comprueba que el dado se conserva si falla la IA. 3. Comprueba historial e inventario. 4. Desde dos móviles, une la sala y alterna acciones. 5. Prueba guardar, cerrar la pestaña y recuperar usando el mismo navegador. 6. Si falla, exporta diagnóstico de Worldforge y ejecuta `tail -50 ~/wf-llama.log` en otra sesión de Termux. No compartas tokens, códigos, datos privados de campaña ni claves. Comprueba consumo y temperatura; si el teléfono se calienta demasiado, detén la prueba. Si Android suspende Termux, revisa la restricción de batería de Termux solo durante la prueba. Ctrl+C detiene los dos servidores. No borres `~/worldforge-data` si quieres conservar salas.

El endpoint modelo se mantiene en loopback (8081); solo Worldforge escucha en LAN cuando se elige explícitamente. La UI antigua puede mostrar Ollama o PC aunque el adaptador sea llama.cpp. La API de modelo se ha probado con respuestas simuladas, no con llama.cpp en Android. No se garantiza calidad narrativa, cumplimiento de JSON ni velocidad en Qwen 3B. 

## Alternativa para probar solo el modelo (sin Worldforge)

Google AI Edge Gallery, https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery, permite descargar modelos Gemma disponibles en su catálogo. Sirve para medir respuesta, RAM y temperatura; no conecta automáticamente con Worldforge. No se necesita para la ruta Termux.

## Diagnóstico y herramientas de la versión 0.12.2

Con llama-server y el GGUF ya descargados, no repitas esas descargas. Comprueba el entorno desde la carpeta del proyecto:

```sh
bash tools/mobile-doctor.sh
bash tools/mobile-models.sh list
```

Cuando el servidor esté activo, abre otra sesión de Termux y ejecuta `bash ~/worldforge-0122/tools/mobile-doctor.sh --live`. Este test realiza una inferencia breve directamente contra llama.cpp, además de consultar los dos servicios. Si responde, prueba la creación de sala. No presupone que la narración compleja funcione.

Para migrar salas entre anfitriones, detén Worldforge, ejecuta `bash tools/mobile-backup.sh backup` y copia de manera privada el JSON resultante. En el nuevo anfitrión, con Worldforge detenido y sin `rooms.json` en el destino, ejecuta `bash tools/mobile-backup.sh restore RUTA_JSON`. El archivo contiene credenciales de jugadores: no lo subas a GitHub ni lo compartas públicamente. Las sesiones guardadas por Chrome no se trasladan automáticamente a otro origen IP. La restauración se niega a sobrescribir partidas existentes.

`bash tools/mobile-models.sh list` muestra GGUF y espacio libre; `download` descarga Qwen con reanudación; `remove NOMBRE.gguf` pide confirmación. No borres el modelo mientras esté cargado.

## Corrección 0.12.2
La interfaz cooperativa permite consultar las pestañas durante la generación, pero bloquea mutaciones hasta que termine. El diálogo de dados conserva su bloqueo modal. El perfil móvil limita la salida ordinaria a 750 tokens, las consultas a 200 y la clasificación de acciones a 150; una escena compleja o un reintento de formato puede requerir hasta 1200. La memoria enviada se resume de forma determinista: la partida guardada no se recorta. La velocidad y coherencia se deben medir en el teléfono.

## Corrección narrativa 0.12.2
La acción y su resultado explícito encabezan la petición. El contexto móvil no repite el texto íntegro del historial reciente y el límite normal baja a 550 tokens; el reintento por JSON inválido admite 850. Si el modelo local repite una escena, se registra una resolución local conservadora con opciones alternativas sin tirar de nuevo. Se identifica en el texto y diagnóstico. No sustituye una simulación completa de consecuencias.

## Actualizar a 0.13.0 y probar el precálculo

Detén el servidor anterior con Ctrl+C. Haz una copia con `bash tools/mobile-backup.sh backup` desde su carpeta actual (por ejemplo `~/worldforge-0121` o `~/worldforge-0122`). Descarga el nuevo ZIP a Descargas. No vuelvas a descargar el modelo GGUF ni llama.cpp.

```bash
mkdir -p ~/worldforge-0130
unzip -o ~/storage/downloads/worldforge-alpha-0.13.0.zip -d ~/worldforge-0130
cd ~/worldforge-0130
bash tools/mobile-start.sh solo
```

Abre en Chrome `http://127.0.0.1:8080/coop.html`. Si ves la interfaz anterior recarga la pestaña. Conserva los datos en `$HOME/worldforge-data` y las credenciales locales de Chrome. En menú lateral > Ajustes > Precálculo narrativo están los perfiles y estadísticas. Máximo prepara las tres ramas, Equilibrado las dos primeras, Ahorro ninguna. No cierres Termux mientras juegas.

Pruebas: (1) elegir de inmediato, (2) dejar un intervalo mientras consultas inventario y elegir primera alternativa, (3) elegir tercera alternativa después de un intervalo largo, (4) enviar acción libre mientras se prepara una rama, (5) modificar equipamiento y elegir para comprobar invalidación, (6) cambiar a Ahorro, (7) probar con dos clientes en una red privada y comprobar escenas privadas. Mide el tiempo percibido y revisa Ajustes > Precálculo narrativo. El registro `tail -f ~/wf-llama.log` permite ver si llama.cpp cancela y reutiliza contexto. No ejecutes el doctor --live simultáneamente con la partida sin desactivar antes el precálculo.

Si notas calor o consumo excesivo, usa perfil Ahorro; también puedes imponer un límite para ambos teléfonos al arrancar: `WF_PREFETCH=balanced bash tools/mobile-start.sh solo` (o `lan` en una red privada). `WF_PREFETCH=off` deshabilita el precálculo para todos. Chrome no puede leer la temperatura del anfitrión de forma fiable. Para terminar, Ctrl+C en la sesión principal. Las ramas no elegidas se pierden al reiniciar, la partida y sus tiradas aceptadas no.

## Revisión 0.13.5
Se añade bloqueo compartido del worker entre arranque manual y APK. Si llama.cpp termina, se detiene el servidor Node. Volver a abrir la app en el mismo modo durante la carga no inicia otro modelo. La corrección de la clave RUN_COMMAND_PENDING_INTENT permite recibir el resultado de Termux. El flujo APK sigue pendiente de validar físicamente. GitHub Actions queda exclusivamente manual en esta rama; no lanzar builds sin autorización del propietario.

## Recuperar un personaje al cambiar de Chrome a APK
En el cliente actual, abre Menú > Sala y campaña > Ver clave privada de recuperación. Copia la clave WF1 en un lugar privado. En la APK conectada al mismo servidor, elige Recuperar personaje con clave privada e introdúcela. La credencial permite controlar ese personaje: no la envíes a otras personas ni la publiques. No es el código de sala. El segundo jugador debe unirse con el código de sala y utilizar su propia credencial. La clave permite recuperar el acceso si conservas una copia; no se puede reconstruir una clave perdida sin acceso a un backup privado del anfitrión. No utilices dos clientes para jugar simultáneamente con la misma identidad.

## Copias seguras desde 0.13.5
Detén el servidor y la IA antes de crear/restaurar copias (incluida la fase de carga). Usa `bash tools/mobile-backup.sh backup` en Termux. Verifica una copia con `bash tools/mobile-backup.sh verify RUTA`; no modifica partidas. La restauración `bash tools/mobile-backup.sh restore RUTA` nunca sobrescribe el rooms.json existente. Usa el directorio privado HOME de Termux para los archivos: el mecanismo de publicación exclusiva usa enlaces físicos y puede fallar en almacenamiento compartido Android. Las copias contienen credenciales privadas. No las subas a GitHub. Si falta o se daña rooms.json, el servidor intenta recuperar la primera copia válida entre bak1, bak2 y bak3. Si ninguna es válida, informa de error y no reinicia la campaña silenciosamente. Una copia recuperada puede no incluir los últimos cambios.
