# Worldforge 0.11.0 — Reglas tácticas y primera inferencia móvil

Entrega incremental sobre 0.10.0. No cierra el roadmap. No se han cambiado el proveedor de PC ni su arquitectura de integración. No se añaden objetivos nuevos al roadmap; los siguientes son avances en sus entradas existentes.

## Funcionalidades nuevas comprobadas

- Mochila personal portátil de 15 kg, que no elimina peso de carga; guardar y sacar conserva estados, procedencia, rareza y cantidad. Se exige desequipar antes y no se pueden guardar favoritos sin quitar la protección. No es todavía un sistema de contenedores anidados, transferibles o destruibles.
- Munición consumible diferenciada: flechas, cartuchos de pistola, munición pesada de bólter y células de bláster. Disponible en el comerciante si se porta el arma correspondiente (flechas siguen disponibles); sin munición no se puede atacar. No hay recarga de cargadores, modos de fuego o balística diferenciada.
- Tres armaduras corporales comprables con CA, peso, durabilidad y exclusión mutua al equiparlas. No equivale a todas las ranuras corporales ni a las reglas oficiales de armaduras.
- Competencia por práctica: 12 pruebas narrativas exitosas de una habilidad no competente (regla original Worldforge). Se muestra el progreso. Sin cambios a la lógica de las tiradas previas.
- 31 conjuros adaptados en total, incluidos niveles 6–9. Selección opcional de ranura; aumento de dados por nivel adicional en daño y curación. No es el SRD completo. El acceso sigue limitado por clase; no hay preparación, componentes ni rituales completos.
- Se puede mantener el turno después de atacar o lanzar conjuro. Ataques adicionales de clases marciales desde niveles apropiados, acción astuta de pícaro como acción adicional una vez por turno. Se evita combinar una acción de ataque parcialmente consumida con otra acción principal. Las llamadas antiguas sin holdTurn conservan su comportamiento de finalizar turno.
- Jefes opcionales de dos fases; al cruzar mitad de vida reciben bonificación de ataque. Refuerzos opcionales en rondas 2–10, dentro del máximo de veinte enemigos. Propagación elemental por casillas ortogonales a cada nueva ronda. Las batallas no se prolongan artificialmente esperando refuerzos si ya han terminado.
- Mascotas como aliados autónomos, con lesión de siete días si caen. NPC amigo conocido que esté en la ubicación del combate puede acudir de forma autónoma (afinidad global >=60, intervalo de 14 días). Es una regla inicial, no una simulación total de sus desplazamientos o motivaciones.
- Economía regional abstracta: alimentos, materiales y suministros, consumo, fabricación, comercio por rutas conocidas salvo guerra, variaciones de población y precios. El avance de bienes por salto se simula hasta 260 semanas; los saltos mayores no tienen simulación semanal íntegra.
- Herramientas Termux: `mobile-doctor.sh` comprueba binario, GGUF y, opcionalmente, ambos endpoints y una inferencia breve; `mobile-models.sh` lista, descarga y borra previa confirmación; `mobile-backup.sh` exporta y restaura una base de salas, sin sobrescribir. Los archivos de respaldo contienen credenciales privadas. No hay migración automática de sesión de Chrome entre direcciones IP.
- API de inferencia móvil restringida al loopback; el cliente de LAN utiliza los endpoints de sala. Se evita duplicar el esquema JSON en el prompt de la ruta de respuesta estructurada y se incluye en el fallback si el backend no admite response_format. No se ha probado con inferencia física Android.

## Pruebas ejecutadas

- 102/102 pruebas Node (89 anteriores, 13 nuevas).
- 7/7 scripts de interfaz Chromium con emulación táctil y carga de módulos en memoria (6 anteriores y 1 nuevo de mochila y ataque adicional).
- Copia, restauración, igualdad binaria y rechazo de sobrescritura de una base de salas de prueba mediante script.
- Sintaxis JavaScript y shell. No se ha compilado APK, ni ejecutado llama.cpp en Android ni probado rendimiento real.

## Pendientes ya existentes: no se amplía el roadmap

Consúltese el documento de estado 0.10.0 incluido. Continúan sin completar: capacidades de las doce clases y 83 especializaciones por nivel, catálogo SRD íntegro, preparación/componentes/rituales y multiclasificación oficial; economía completa de acciones/reacciones, condiciones restantes, sigilo, combate automático, captura/prisión, monturas tácticas, animaciones; mandos y órdenes individuales, asedios físicos, sistemas navales/espaciales específicos; cartografía completa, asentamientos, economía regional profunda, mazmorras, puzles, misiones complejas, supervivencia; contenedores generales, equipo corporal completo, alquimia, fabricación, maldiciones y artefactos exclusivos; agendas, delitos/testigos, reputación, mercenarios, genealogía multigeneracional, descendientes biológicos, envejecimiento, sustituciones, organizaciones; cronología común y resolución de conflictos de escenas, recuperación de credenciales y migración de sesiones, anfitrión Android nativo; fondos y retratos fotorrealistas, sonido y música; gestión nativa de modelos, benchmark, memoria contextual, streaming, cambio de motor y generación de imágenes. La integración PC con IA queda expresamente excluida de esta entrega. Voz sigue aplazada. La primera prueba de inferencia, validación de campañas largas, temperatura, consumo y compatibilidad Android siguen pendientes de dispositivos reales.

Esta versión no debe presentarse como cierre completo del roadmap. Se conserva la documentación histórica y el modelo se descarga por separado.
