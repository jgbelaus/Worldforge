# Worldforge 0.13.1 — revisión y migración

Base: ZIP 0.13.0 con blob Git dd3fac25de2c413587388dd4c8f1aa0aa9deb9ba. Se conserva la arquitectura Termux/llama.cpp y las partidas anteriores. No se da por cerrado el roadmap.

Correcciones: lectura completa del cuerpo HTTP antes de resolver estado de sala y revisión, límite por bytes y JSON objeto, consulta serializada con acciones, rechazo de índice de acción incorrecto y combate inexistente, ficha pública de compañero con campos mínimos, protección de sondeo frente a revisión obsoleta. Nueva prueba de carrera de dos clientes. No es una auditoría de seguridad exhaustiva.

Validación física pendiente: APK, dos teléfonos, Qwen real, rendimiento, cancelación y temperatura. Usar red privada. No compartir modelo, backups o claves.

## Resultados reproducidos
- 128/128 pruebas Node locales.
- El wake lock se solicita durante la carga del modelo, no solo después. No evita por sí solo toda suspensión de HyperOS.
- CI debe verificarse antes de fusionar. Firma persistente opcional, no configurada todavía.
