# WORKLOG — Worldforge

## 2026-12-11 — Replanificación autorizada
Base: 757d8b615047fa23ab34eb161268346bc35dc784 (Alpha 0.13.5, 139 pruebas Node informadas en la entrega anterior). Se reorganizan 72 bloques existentes y 10 nuevas propuestas, sin marcar desarrollos nuevos como hechos.
Colas: A=10, B=10, C=57, D=5. OPS-01..04 son preparación operativa adicional.
Este commit es exclusivamente documental; no se afirma nueva ejecución de tests ni compilación. GitHub Actions no se debe activar.
Siguiente acción: iniciar Codex en work/roadmap-next, rama work/codex-*, verificar baseline, comenzar OPS-01 y las tareas A.

## 2026-12-12 — H1: Tirada inválida al crear sala con IA
Incidencia reportada en POCO, con Qwen reconocido por /api/health. El código admite null en skill/dc para kind check; el motor lo rechaza. Se refuerza esquema móvil y normalización conservadora con diagnóstico específico. Cuatro tests nuevos pasan; suite local ZIP 0.13.1 con módulos base idénticos por SHA: 132/132. No se ha ejecutado Qwen real ni la suite completa 0.13.5 en este entorno. Mantener versión 0.13.5 por compatibilidad APK. Probar misma premisa y configuración. Termux Google Play no expone RUN_COMMAND, seguir arranque manual. Sin CI.

## 2026-12-12 — Prioridad PC
El propietario informa de latencia excesiva en móvil y decide probar con el servidor del ordenador. No se dispone de tiempos nuevos. Se aplazan mejoras específicas de Termux y benchmark móvil sin descartar código ni alterar arquitectura PC. Se mantienen roadmap completo, objetivo de Codex, regresiones compartidas y prohibición de CI. Candidata de pruebas: 7a4884dd746786637488d7fdb2b14d82b4228638 (0.13.5 H1). Cambio documental; no se ejecutaron pruebas nuevas ni se inició una sesión de Codex desde el chat.
