# Worldforge 0.13.4 — recuperación y vestíbulo
- Conserva 0.13.3, incluido CI manual.
- Clave privada de recuperación para una plaza existente, autenticada mediante GET con Bearer. No cambia el personaje ni crea una plaza. No se incluye en URL. No permite revocar una credencial ya copiada ni recuperar una perdida sin respaldo.
- Vestíbulo detecta modelo local sin modificar elecciones explícitas. Servidor normaliza el nombre del modelo local. Las consultas GET tienen timeout. Las opciones privadas fuera de rango se rechazan sin modificar revisión.
- Validación local: dos ejecuciones de 134 pruebas Node superadas; recorrido de recuperación con dos contextos Chromium y servidor Node real mediante puente HTTP (navegación directa bloqueada en el entorno); dos regresiones de interfaz con simulación de IA.
- Pendiente: compilar APK y validar WebView/Termux en POCO, rendimiento real y cooperativo físico. No se ha ejecutado GitHub Actions.
