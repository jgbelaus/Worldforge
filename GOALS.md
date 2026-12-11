# Worldforge — sesiones autónomas de Codex

Base: rama work/mobile-storage-0135. Leer AGENTS.md, ROADMAP.md, CHANGELOG.md, GUIA-IA-MOVIL.md y ESTADO-WORLDFORGE-0.13.5.md antes de editar. El roadmap es el límite de alcance, no una orden de implementar todo de golpe.

## Objetivo nocturno inicial: candidato estable de anfitrión

Resultado: avanzar los elementos de ROADMAP.md que permiten jugar con uno o dos móviles usando el POCO como anfitrión, con pruebas locales reproducibles. No considerar terminado lo que necesita Android o Qwen real.

### Orden de trabajo (propuesto, cambiar según evidencia)

1. Reproducir regresiones y auditar el lanzador nativo, permisos, estado durante carga, cierre inesperado y gestión de procesos. Verificar las constantes de Termux con su documentación oficial. Mejorar diagnóstico y gestión de errores sin exponer partidas ni tokens.
2. Revisar la conservación y migración de partidas, autenticación de recuperación, duplicación de acciones, revisiones, separación de grupo y privacidad. Añadir pruebas de integración con dos clientes, reconexión y reinicio. No invalidar credenciales anteriores sin diseño de migración.
3. Avanzar control térmico, gestión segura de modelos y actualización del servidor desde APK, si resulta viable sin infraestructura adicional. No descargar GGUF ni instalar en el teléfono. Validar descargas con hash, no ejecutar contenido remoto sin autorización, no modificar datos existentes. Cualquier instalación o actualización real se confirma por el usuario.
4. Si los pasos anteriores tienen regresiones verdes, avanzar de forma incremental pendientes de RPG, magia, táctico, NPC, mundo y objetos según ROADMAP.md. Elegir un subconjunto comprobable por iteración: mecánica, persistencia, integración cooperativa, UI, tests. No declarar cobertura completa del SRD sin evidencia y respetar licencia.
5. Revisar el código propio, ejecutar de nuevo la suite completa, actualizar los documentos y producir un informe de entrega. No abrir nuevas líneas de producto. IA de PC y voz siguen fuera de alcance.

## Contrato de ejecución

- Crear una rama propia work/codex-* a partir de work/mobile-storage-0135. No modificar main ni ramas ajenas. Usar un worktree si el entorno es compartido. Evitar agentes concurrentes editando los mismos archivos.
- NO ejecutar, despachar, reintentar ni activar GitHub Actions. NO abrir PR contra main, fusionar, crear tags o releases ni editar secretos. Mantener workflow_dispatch como único disparador en la rama. Cada commit lleva [skip ci]. No publicar automáticamente si no se puede verificar que la rama y los cambios no disparan CI.
- Trabajar en entorno local/aislado con Node 22 y dependencias ya disponibles. No utilizar credenciales o datos de partidas reales. No incurrir en servicios de pago adicionales ni ampliar permisos. Compilar Android localmente solo si SDK/Gradle están disponibles.
- Baseline y tras cada bloque: node --test tests/*.test.mjs. Comprobar sintaxis de server.mjs, speculation.mjs, www/, tools/ y tests/ con node --check; bash -n tools/*.sh (iterar cada script). Ejecutar recorridos de navegador disponibles y pruebas específicas. Repetir suite completa al menos dos veces al final; registrar fallos reales, no relajar assertions para obtener verde.
- Cada cambio funcional requiere prueba de regresión o aceptación; commits pequeños, reversibles y documentados. Actualizar ROADMAP.md solo para el alcance probado y CHANGELOG.md. Mantener un WORKLOG.md con hipótesis, archivos, resultados exactos, comandos y siguiente paso.
- Priorizar defectos reproducibles y estabilidad antes de añadir mecánicas. Si hay un bloqueo externo, registrar evidencia y cambiar al siguiente elemento independiente. No simular éxito. Si no quedan tareas seguras, se alcanza el límite de uso o el objetivo verificable se cumple, detenerse.
- Entrega: resumen de commits, recuento real de tests, resultados de navegador/Android separados, instrucciones de prueba manual de uno/dos jugadores, riesgos conocidos y siguiente objetivo. Ninguna APK se declara lista sin compilación real; ningún rendimiento físico se declara probado sin dispositivo.

## Prompt para iniciar

/goal Ejecuta el objetivo nocturno de GOALS.md en Worldforge, siguiendo AGENTS.md y ROADMAP.md. Completa tantas iteraciones verificadas como permita el presupuesto de la sesión; prioriza estabilidad del anfitrión, persistencia, cooperativo y luego mecánicas pendientes. Revisa, reproduce, corrige, prueba y documenta cada cambio, conserva commits pequeños en una rama work/codex-* y detente al completar el objetivo, alcanzar un límite o no tener tareas seguras. No ejecutes ni actives GitHub Actions, no abras PR hacia main, no fusiones, no publiques releases ni toques datos reales. Entrega evidencias verificables y bloqueos, no promesas de duración.
