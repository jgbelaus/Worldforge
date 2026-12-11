# 0.13.2 — Lanzador móvil
- Inicio explícito desde botón nativo, RUN_COMMAND de Termux con permiso del usuario y propiedad allow-external-apps.
- Supervisor de sesión con flock y parada cooperativa. No mata procesos ajenos ni modifica archivos de partida. No abre el puerto de llama.cpp a LAN.
- Salud HTTP valida versión, modo y motor. Si la APK y el servidor difieren no entra automáticamente. El cliente se abre en loopback.
- Se mantienen el backend PC, la demo y los scripts manuales.
- Pruebas del supervisor simulan el proceso hijo en Linux; no equivalen a un Android real. Pendiente comprobar permisos, proceso en segundo plano, temperatura, firma e instalación.
- El servidor no se detiene al salir de la APK para permitir continuar a otro jugador; parada explícita.
