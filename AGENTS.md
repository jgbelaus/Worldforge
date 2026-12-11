# Worldforge — instrucciones de desarrollo
- Trabajar en ramas separadas de main. Mantener compatibilidad de partidas existentes y no tocar modelos ni datos del usuario.
- Motor determinista separado del Dungeon Master. Las tiradas y consecuencias mecánicas las decide el motor; IA propone narrativa y eventos validados. No duplicar efectos ni repetir tiradas en reintentos.
- Cooperativo autoritativo de dos jugadores; privacidad de escenas, inventarios y registros individuales. Las lecturas no alteran el estado. Toda mutación exige revisión vigente.
- Precálculo: una inferencia especulativa a la vez; no aplicar ramas descartadas ni exponerlas. Preservar límites de batería y temperatura.
- No añadir objetivos nuevos al roadmap sin petición. Las diez mejoras NUE-01..10 de ROADMAP.md están explícitamente autorizadas. Priorizar cerrar sistemas parciales y corregir errores. No modificar integración de IA del ordenador sin solicitud. Voz aplazada.
- Ejecutar `node --test tests/*.test.mjs` y pruebas de interfaz pertinentes antes de PR. Distinguir pruebas simuladas de ejecución real en Android. No afirmar que todo el SRD está implementado.
- No publicar partidas, credenciales, claves, GGUF o datos personales. Usar secretos de CI para firma, nunca subir keystores.
- Actualizar CHANGELOG y ROADMAP con alcance real. Mantener README y guía móvil. Respetar licencias de material externo y atribución SRD 5.2.1 CC BY 4.0.

## Restricción vigente de CI
No lanzar ni reintentar GitHub Actions sin autorización expresa del propietario. Trabajar en ramas work/** sin abrir PR contra main mientras el workflow automático anterior siga allí. Ejecutar pruebas locales, y hacer commits con [skip ci] como precaución. No fusionar ni etiquetar si puede activar CI. El nuevo workflow es exclusivamente manual.

## Sesiones largas
Usar GOALS.md como contrato de trabajo autónomo y ROADMAP.md como alcance y colas A/B/C/D. Continuar A y C mientras haya tareas independientes verificables; no bloquear todo el desarrollo por B, no avanzar D sin sus dependencias. No fijar una duración artificial; respetar límites reales y guardar checkpoints. Guardar progreso verificable en WORKLOG.md. No ampliar permisos ni gastar CI para conseguir un objetivo. No mezclar resultados de pruebas simuladas con Android físico.
