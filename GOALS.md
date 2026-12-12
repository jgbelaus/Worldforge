# Worldforge — objetivo persistente de Codex

## Base y resultado solicitado
Partir de la rama work/roadmap-next. Leer AGENTS.md, ROADMAP.md, GOALS.md, CHANGELOG.md, GUIA-IA-MOVIL.md y ESTADO-WORLDFORGE-0.13.5.md. Las diez nuevas mejoras NUE-01..10 están autorizadas. El alcance completo son los 82 bloques del roadmap más OPS-01..04. No añadir otros objetivos.

**Objetivo:** completar todas las tareas desarrollables de A y C, y de D solo cuando sus requisitos estén satisfechos. Preparar y documentar B sin falsear pruebas físicas. Continuar mientras quede trabajo seguro, independiente y verificable, sin límite artificial de horas; respetar límites reales de uso, permisos y entorno. No detenerse al terminar un primer lote si quedan otros realizables. No prometer duración ni ejecutar indefinidamente un bucle sin progreso. Si se alcanza un límite, guardar un checkpoint reproducible con tarea siguiente y comandos.

## Prioridad actual (12/12/2026)

El propietario probará con el servidor del ordenador, Ollama y dos móviles como clientes. No dedicar la siguiente sesión a optimizar Termux: aplazar OPS-01/02/03 e IA-05 hasta disponer de nuevas mediciones o petición expresa. Conservar código móvil y H1. Preparar pruebas de integración de PC con transporte Ollama simulado, privacidad, concurrencia, memoria y persistencia. No cambiar arquitectura IA de PC ni introducir dependencia de red externa. Priorizar A restante y continuar C, con las diez NUE y las reglas de aceptación existentes. Una prueba PC no demuestra rendimiento Android. Mantener la candidata de prueba fijada al commit 7a4884dd746786637488d7fdb2b14d82b4228638; desarrollar solo en rama work/codex-* separada. No instalar ni ejecutar nada en el PC del propietario.

## Orden de ejecución

1. Crear rama propia work/codex-* desde work/roadmap-next. Confirmar que el workflow solo tiene workflow_dispatch y que no se activarán workflows al publicar. Ejecutar baseline Node y registrar resultados exactos.
2. A/OPS-04: revisar anfitrión PC existente, privacidad, concurrencia, recuperación y memoria. Aplazar OPS-01/02/03 e IA-05 conforme a la prioridad vigente. Implementar los bloques A, incluidas NUE-02,03,04,06,09; priorizar riesgos de pérdida de datos y filtración. Mantener una candidata reversible con tests verdes. Si un detalle requiere hardware/credenciales, registrar en B y seguir con el siguiente.
3. B: dejar protocolo de instalación, recuperación de sesión, pruebas solo/dúo, inferencia Qwen, firma, métricas y campaña larga. No ejecutar GitHub Actions, no usar el móvil, no pedir/crear claves reales ni simular resultados. Si el entorno permite compilación Android local, verificarla y guardar evidencia; no declarar prueba física por compilar.
4. C: desarrollar los bloques independientes, incluyendo NUE-01,05,07,08,10, después del candidato de A. Ordenar por dependencias reales, reutilizar diario/estado/eventos existentes. Comenzar por narrativa y mundo vivo, luego progresión, magia, táctico, NPC y resto. Dividir elementos grandes en subhitos verificables, sin marcarlos completos prematuramente. D queda bloqueado hasta la evidencia B requerida.
5. Tras cada iteración: inspeccionar diff, reproducir problemas, implementar mínimo completo, añadir regresiones, ejecutar pruebas pertinentes y suite completa; corregir antes de avanzar o revertir el cambio defectuoso. Guardar commit pequeño, actualizar roadmap/changelog/worklog. Repetir las pruebas completas dos veces al final. Si no quedan tareas realizables, concluir con estado y evidencia por ID.

## Contrato de ejecución

- Crear una rama propia work/codex-* a partir de work/roadmap-next. No modificar main ni ramas ajenas. Usar un worktree si el entorno es compartido. Evitar agentes concurrentes editando los mismos archivos.
- NO ejecutar, despachar, reintentar ni activar GitHub Actions. NO abrir PR contra main, fusionar, crear tags o releases ni editar secretos. Mantener workflow_dispatch como único disparador en la rama. Cada commit lleva [skip ci]. No publicar automáticamente si no se puede verificar que la rama y los cambios no disparan CI.
- Trabajar en entorno local/aislado con Node 22 y dependencias ya disponibles. No utilizar credenciales o datos de partidas reales. No incurrir en servicios de pago adicionales ni ampliar permisos. Compilar Android localmente solo si SDK/Gradle están disponibles.
- Baseline y tras cada bloque: node --test tests/*.test.mjs. Comprobar sintaxis de server.mjs, speculation.mjs, www/, tools/ y tests/ con node --check; bash -n tools/*.sh (iterar cada script). Ejecutar recorridos de navegador disponibles y pruebas específicas. Repetir suite completa al menos dos veces al final; registrar fallos reales, no relajar assertions para obtener verde.
- Cada cambio funcional requiere prueba de regresión o aceptación; commits pequeños, reversibles y documentados. Actualizar ROADMAP.md por ID con estado y evidencia únicamente del alcance probado y CHANGELOG.md. Mantener un WORKLOG.md con hipótesis, archivos, resultados exactos, comandos y siguiente paso.
- Priorizar defectos reproducibles y estabilidad antes de añadir las mecánicas autorizadas. Si hay un bloqueo externo, registrar evidencia y cambiar al siguiente elemento independiente. No simular éxito. Si no quedan tareas seguras, se alcanza el límite de uso o el objetivo verificable se cumple, detenerse.
- Entrega: resumen de commits, recuento real de tests, resultados de navegador/Android separados, instrucciones de prueba manual de uno/dos jugadores, riesgos conocidos y siguiente objetivo. Ninguna APK se declara lista sin compilación real; ningún rendimiento físico se declara probado sin dispositivo.



## Criterio de parada verificable
Terminar cuando todos los elementos A/C realizables estén implementados y verificados localmente, las D realizables también lo estén, y los demás tengan un bloqueo concreto y protocolo B; o cuando se alcance un límite real de sesión/recursos/seguridad. No inventar evidencia ni relajar assertions. Si faltan tareas independientes, continuar hasta ese límite. No borrar pruebas o funcionalidades para conseguir verde. Registrar commit base, último commit, IDs completados/parciales/bloqueados y comandos con resultados.

## Prompt para iniciar

/goal Ejecuta de forma autónoma GOALS.md y ROADMAP.md de Worldforge desde work/roadmap-next. Completa A realizable según la prioridad PC vigente y todas las mejoras independientes C, incluidas las diez NUE, y D solo con las pruebas requeridas. No te detengas tras el primer lote: continúa todo el tiempo que permita la sesión mientras exista trabajo verificable. Prepara B sin inventar pruebas físicas. Haz cambios pequeños, pruebas locales y correcciones, commits [skip ci] en work/codex-* y actualiza WORKLOG, ROADMAP y CHANGELOG por ID. Prohibido ejecutar o activar GitHub Actions, abrir PR hacia main, fusionar, etiquetar, publicar releases o tocar datos reales. Detente solo al cumplir el objetivo, alcanzar un límite real o quedar bloqueado sin tareas independientes; deja un checkpoint exacto.
