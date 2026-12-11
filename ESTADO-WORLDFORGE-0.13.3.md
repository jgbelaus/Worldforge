# Worldforge 0.13.3
La ejecución anterior 48866051995 de 0.13.2 terminó con 129/130 pruebas: el combate podía finalizar en derrota antes de probar rendición. Se fija la fuente de aleatoriedad únicamente dentro del proceso de prueba.
Se corrige el extra de Termux (com.termux.RUN_COMMAND_PENDING_INTENT); bloqueo compartido entre arranque manual y APK; recuperación mientras el mismo modo carga; exclusión mutua entre parada y nuevo arranque; cierre de Node si llama.cpp termina; verificación de dependencias.
Validación: 132 pruebas Node superadas tres veces en Linux, incluyendo supervisor/worker simulados. Sintaxis JavaScript y Bash verificada. Java/Gradle no compilados localmente; quedan pendientes instalación y funcionamiento de permisos/callbacks en Android, rendimiento y cooperativo físicos. No se afirma que el software esté libre de errores.
GitHub Actions no se ejecuta: rama work/** y commit [skip ci]. Workflow propuesto exclusivamente manual. main y PR anterior sin integrar.
