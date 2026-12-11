# Cambios

## 0.13.5 — Recuperación de datos y copias seguras
- Valida estructura de salas al iniciar, recupera la copia válida más reciente incluso si falta el fichero principal, conserva el fichero dañado y no rota la copia corrupta sobre las buenas durante la recuperación.
- No crea una base vacía si existen copias dañadas sin una recuperación válida.
- Backup y restauración validan el JSON y publican ficheros completos sin sobrescribir destinos; bloqueo compartido con el arranque del anfitrión y comando verify.
- Cinco regresiones nuevas: 139/139 pruebas Node en dos ejecuciones locales consecutivas. No se compila APK ni se ejecuta CI.
- GOALS.md: contrato para continuar el roadmap en sesiones autónomas de Codex.

## 0.13.4 — Recuperación de personaje y detección del anfitrión
- Exportación e importación de clave privada WF1, autenticada antes de sustituir la sesión. Permite transferir un personaje entre Chrome y WebView sin consumir otra plaza.
- Validación estricta de credenciales almacenadas y aviso si falla su persistencia local.
- Detección del modelo de IA local en el vestíbulo; el servidor fija el modelo configurado en el anfitrión.
- Límite de espera de las consultas GET y validación de índice de opción en escenas privadas.
- 134 pruebas Node, dos regresiones ampliadas y tres recorridos de navegador (transporte simulado/controlado). Sin compilar APK, sin ejecutar GitHub Actions.

## 0.13.3 — Estabilidad del lanzador, pruebas reproducibles y CI manual
- Corrige el extra de resultado RUN_COMMAND_PENDING_INTENT y usa identificador de callback por ejecución.
- Reconexión a una carga en curso del mismo modo, parada serializada y bloqueo común de inicio manual/APK.
- Detiene Node si llama.cpp finaliza y comprueba dependencias antes de arrancar.
- Estabiliza la prueba de cautiverio mediante RNG fijo exclusivamente en el proceso de prueba. No altera la aleatoriedad de producción.
- 132 pruebas Node locales superadas en tres ejecuciones; scripts y módulos comprobados sintácticamente. Las pruebas de procesos son simuladas en Linux.
- GitHub Actions solo manual en esta rama; sin nueva APK compilada ni validación física.

## 0.13.2 — Lanzador móvil desde APK
- Menú nativo de inicio solo/LAN, conexión al servidor local, estado y errores de Termux.
- Supervisor con bloqueo exclusivo, parada administrada, perfil equilibrado por defecto y protección contra doble arranque.
- Comprobación de versión/motor/modo; no se modifica el modo PC. Requiere una instalación inicial y permiso RUN_COMMAND.
- Dos pruebas de supervisor con procesos simulados. Validación física en POCO pendiente.

## 0.13.1 — revisión del anfitrión y migración de fuente
- Validación de revisión después de recibir el cuerpo HTTP: evita sobrescribir estado nuevo con peticiones lentas.
- Bloqueo de consultas durante escrituras y de escrituras durante consultas; JSON inválido y operaciones fuera de contexto rechazadas.
- Ficha pública del compañero limitada a nombre, clase, especie, nivel, atributos y PV; inventario personal no se transmite.
- Ignorar respuestas antiguas del sondeo cooperativo.
- Solicitar wake lock durante la carga del modelo.
- CI desde código fuente, artefactos APK y fuente, releases por etiqueta, firma persistente opcional mediante secretos.
- 128 pruebas Node superadas localmente; validación Android real pendiente.
- No se declara cierre del roadmap; se conserva la arquitectura de IA PC.

## 0.13.0
Precálculo especulativo, tiradas reservadas, streaming, perfiles de rendimiento y caché. Véase ESTADO-WORLDFORGE-0.13.0.md.

## Versiones anteriores
Consultar README y los documentos ESTADO-WORLDFORGE de cada entrega.
