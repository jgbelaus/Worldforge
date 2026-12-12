# Roadmap — Worldforge

Base funcional: Alpha 0.13.5 (commit 757d8b615047fa23ab34eb161268346bc35dc784). Reorganización autorizada por el propietario el 11/12/2026. Se conservan los 72 bloques pendientes/parciales del roadmap anterior y se añaden las 10 propuestas autorizadas. Son 82 entradas de alcance, no 82 desarrollos independientes ni una estimación de esfuerzo. Un ítem no está terminado solo por tener UI, y varios comparten implementación.

## Resumen de planificación

| Cola | Entradas | Cuándo |
|---|---:|---|
| A — Próxima vuelta | 10 | Desarrollar antes de la próxima candidata; pruebas locales. |
| B — Espera de validación | 10 | Necesita APK/POCO, jugadores, Qwen real, firma o autorización externa. |
| C — Ampliaciones independientes | 57 | Tras estabilizar A, desarrollar en paralelo lógico a la espera de B sin fingir validación física. No son requisitos para la primera partida. |
| D — Condicionadas por pruebas | 5 | No implementar a ciegas hasta disponer de resultados de B. |
| Total | 82 | 72 anteriores + 10 nuevas. |

### Estado funcional de partida (de 0.13.5)
| Área | Funcional en el alcance actual |
|---|---|
| Campañas | Individual y cooperativo, 19 campañas rápidas, muerte configurable, recuperación 30 días |
| RPG | 12 clases, 83 especializaciones, nivel 20, multiclase, dotes iniciales, trasfondos, entrenamiento |
| Magia | 31 conjuros, ranuras 0–9 (trucos sin ranura), pacto, preparación opcional, concentración |
| Táctico | Cuadrícula, alcance, cobertura, aliados, 20 enemigos, iniciativa, superficies, refuerzos, jefes iniciales, mascotas, salvaciones iniciales |
| Guerra | Balance, moral, suministros, resultados local/estratégico independientes, cuatro tipos abstractos, órdenes |
| Mundo | Calendario, clima, mapas jerárquicos, polígonos territoriales, facciones, economía regional, viajes, expediciones, acertijos |
| Objetos | Rarezas, procedencia, durabilidad, mochila, almacenes, munición, botín contextual, encantamientos, fabricación y alquimia iniciales |
| Tecnología | Descubrimientos aleatorios ocultos, árbol táctil, investigación, inventores, difusión, espionaje y pérdida iniciales |
| NPC | Afinidad, favores, romance inicial, némesis, seguidores, rangos, mercenarios, ayuda autónoma |
| Legado | Sucesores, adopción, testamento, propiedades, genealogía inicial |
| Cooperativo | Anfitrión Termux, lanzador nativo APK, dos clientes, escenas privadas, conciliación inicial, backups validados y recuperación de fichero principal |
| Inmersión | UI, animaciones, historial, códice, diario, temas, música inicial |
| IA móvil | Qwen vía llama.cpp, precálculo, streaming, caché, perfiles, diagnóstico |
| Estabilidad | Regresión automatizada, guardado, recuperación de backups, protección contra repeticiones y carreras |

## Prioridad operativa vigente — 12/12/2026

El propietario decide realizar las próximas partidas con el servidor del ordenador y Ollama porque la inferencia en POCO resulta demasiado lenta. No se ha medido un nuevo tiempo exacto. Se conserva el modo Termux y H1, pero OPS-01, OPS-02, OPS-03 e IA-05 pasan a espera de pruebas/decisión móvil; no bloquearán el desarrollo de las mecánicas. El resto de A conserva su prioridad, especialmente OPS-04, COO-01/02/04, IA-04 y NUE-02/03/04/06/09. Continuar C por lotes. Las 82 entradas conservan sus IDs; esta nota prevalece sobre el orden de ejecución original de las colas. No se amplía la arquitectura de IA del PC: se verifica el backend Ollama existente y se corrigen regresiones compartidas.

La prueba PC puede aportar evidencia parcial a CAM-01/02 y EST-03/04, pero no valida IA-01/02/03, EST-05 ni dependencias de D específicas de móvil. La variante Termux de Google Play instalada no muestra el permiso RUN_COMMAND; arranque manual funcional hasta el error de tirada y posterior latencia reportada. No exigir migración de Termux ni nueva APK para las pruebas PC.

## A — Actualizaciones necesarias para la próxima vuelta

Además de las entradas A, hay cuatro pasos operativos de preparación (no cuentan como nuevas mecánicas ni dentro de las 82 entradas):
- [ ] OPS-01: auditar lanzador Termux, permisos/callback, recuperación de arranque, exclusión de procesos, fallos y diagnóstico. Pruebas de supervisor; integración Android real queda en B.
- [ ] OPS-02: control térmico y ahorro conservadores, precálculo y cancelación, sin fingir telemetría. Pruebas simuladas; mediciones reales en IA-03/EST-05.
- [ ] OPS-03: actualización segura del servidor desde APK, sin ejecución de contenido remoto sin consentimiento; versión/hash, parada y rollback, rutas controladas y backup. Preparar en local; instalación real en B.
- [ ] OPS-04: regresiones y preparación de candidata: dos clientes, guardado, reintentos, migración, errores de IA, documentación y pruebas reproducibles. Compilación local si posible; no ejecutar workflows.

### Cooperativo
- [ ] **COO-01 — Cronología concurrente y conflictos globales.** Resolución autoritativa, orden de eventos, revisiones, deduplicación y conciliación de escenas separadas; tests de dos clientes.
- [ ] **COO-02 — Recuperación si se perdió toda copia de la credencial.** Diseñar recuperación autorizada por anfitrión con revocación/rotación y pruebas de no apropiación; no abrir endpoint inseguro. Si no hay identidad verificable, documentar límite.
- [ ] **COO-04 — Migración integral.** Importación/exportación y compatibilidad de versiones con fixtures; migración real separada EST-03.

### IA móvil
- [ ] **IA-04 — Memoria avanzada.** Hechos y compromisos persistentes, recuperación de contexto con límites, privacidad y no repetir consecuencias; tests de campañas largas simuladas.
- [ ] **IA-05 — Gestor y benchmark de modelos.** Gestión local con rutas permitidas y validación de GGUF, medición reproducible con mocks y sin descargar modelos sin autorización; medición real en B.

### Diez mejoras autorizadas
- [ ] **NUE-02 — Resumen de la sesión anterior.** Resumen basado en diario confirmado, hechos, misiones y decisiones; persistir punto de última sesión por jugador y no filtrar privados.
- [ ] **NUE-03 — Personalidad configurable del Dungeon Master.** Estilos oscuro, humorístico, realista, épico, descriptivo y dificultad; guardar configuración compatible y separar tono de reglas/dados.
- [ ] **NUE-04 — Cronología visual de la campaña.** Vista de eventos confirmados ordenados por tiempo, filtros y navegación al diario; privacidad y restauración tras reinicio.
- [ ] **NUE-06 — Decisiones simultáneas de los jugadores.** Auditar y extender coordinate existente, intenciones por jugador, confirmación y resolución conjunta única, cancelación, revisión y privacidad.
- [ ] **NUE-09 — Información secreta entre jugadores.** Ampliar escenas privadas: mensajes del máster, objetivos y conocimientos individuales; comprobar todos los endpoints, historial, resúmenes y precálculo.

## B — En espera de pruebas externas o autorización

Estas entradas son validaciones o dependencias, no se marcan como superadas por tests simulados. Codex prepara protocolos y fixtures, registra bloqueos y continúa con C. Si una prueba real falla, crear una regresión y reparar antes de la siguiente entrega.

### Campañas
- [ ] **CAM-01 — Duración 60–80 h validada.** Validación de campaña larga con jugadores reales; registrar sesiones y errores, no extrapolar de tests cortos.
- [ ] **CAM-02 — Consecuencias coherentes con IA real.** Medir éxitos, fallos y continuidad con Qwen real; las consecuencias deterministas se desarrollan en A IA-04 y NUE-07.

### IA móvil
- [ ] **IA-01 — Validar 0.13.x en POCO.** Prueba real de arranque, permisos y cooperativo desde APK/Termux en la siguiente candidata.
- [ ] **IA-02 — Calidad narrativa.** Evaluar continuidad, repetición, acciones libres y fallos con Qwen real.
- [ ] **IA-03 — Rendimiento y cancelación reales.** Medir tiempos, throughput, precálculo y cancelación en el teléfono.

### Estabilidad
- [ ] **EST-01 — APK real.** Compilar una candidata local si SDK disponible; GitHub Actions solo con autorización expresa. Instalar y probar en Android.
- [ ] **EST-02 — Firma estable configurada.** Propietario configura clave/secretos por canal seguro; comprobar actualización entre APK firmadas.
- [ ] **EST-03 — Migración de partidas físicas.** Backup privado, transferencia y acceso a las mismas plazas desde Chrome y APK.
- [ ] **EST-04 — Campañas largas.** Pruebas reales de guardado/reinicio y coherencia; se coordina con CAM-01.
- [ ] **EST-05 — Batería y temperatura reales.** Medir consumo, ahorro y protección térmica; no inventar datos del dispositivo.

## C — Mejoras funcionales independientes de las pruebas físicas

Tras cerrar o documentar los bloqueos de A, avanzar por lotes pequeños: primero NUE y dependencias IA/COO, después RPG/MAG/TAC, NPC/MUN/OBJ, TEC/GUE/LEG/INM. No hace falta esperar los resultados físicos de B para desarrollar aquí. Estas mejoras no deben retrasar indefinidamente una candidata de prueba.

### Campañas
- [ ] **CAM-03 — Misiones complejas y personales.** Arcos vinculados a personajes, estados y recompensas persistentes; probar inicio, resolución y fracaso.

### Clases y habilidades
- [ ] **RPG-01 — Capacidades por nivel completas.** Tablas, requisitos, desbloqueo y uso real por nivel; pruebas por clase.
- [ ] **RPG-02 — Adaptaciones diferenciadas.** Especializaciones con habilidades funcionales y costes, no solo nombres.
- [ ] **RPG-03 — Requisitos y recursos oficiales multiclase.** Validar requisitos y cálculo de recursos compartidos conforme al SRD aplicable.
- [ ] **RPG-04 — Dotes y talentos restantes.** Requisitos, efectos y persistencia con pruebas.
- [ ] **RPG-05 — Desafíos generales.** Resolución, progresión y consecuencias con éxito y fracaso.

### Magia
- [ ] **MAG-01 — Catálogo íntegro SRD.** Inventariar catálogo y licencia; añadir lotes verificables con efectos mecánicos.
- [ ] **MAG-02 — Componentes.** Requisitos y consumo coherentes, sin duplicar costes.
- [ ] **MAG-03 — Rituales.** Costes, tiempos y elegibilidad; pruebas de uso.
- [ ] **MAG-04 — Preparación oficial.** Preparación, límites y cambios conforme a reglas adoptadas.
- [ ] **MAG-05 — Evolución mágica.** Progresión y desbloqueo persistente.

### Combate táctico
- [ ] **TAC-01 — Condiciones restantes.** Duración, acumulación, inmunidades y retirada; tests de cada estado.
- [ ] **TAC-02 — Economía de acciones y reacciones completa.** Presupuesto por turno, reacciones y ataques de oportunidad sin doble ejecución.
- [ ] **TAC-03 — Monturas y vehículos.** Movimiento, control y combate con reglas y costes.
- [ ] **TAC-04 — Sigilo y emboscadas.** Detección, sorpresa y transición coherente al combate.
- [ ] **TAC-06 — Combate automático.** Decisiones deterministas, límites y parada; no decidir por un jugador sin autorización.
- [ ] **TAC-07 — Captura conjunta.** Coordinar cautiverio y liberación de dos jugadores, con pruebas de privacidad y estado.

### Guerra
- [ ] **GUE-01 — Mandos.** Cadena de mando, órdenes y resolución persistente.
- [ ] **GUE-02 — Control de unidades.** Órdenes válidas, composición y bajas coherentes.
- [ ] **GUE-03 — Logística.** Consumo, rutas y suministros limitados.
- [ ] **GUE-04 — Asedios/naval/espacial con reglas específicas.** Reglas diferenciadas por escenario, con tests; preservar escala agregada.

### Mundo y exploración
- [ ] **MUN-01 — Cartografía geográfica y fronteras detalladas.** Datos y geometría coherentes, navegación y fog of war.
- [ ] **MUN-02 — Expansión de asentamientos.** Construcción, costes, capacidad y evolución temporal.
- [ ] **MUN-03 — Cadenas de producción profundas.** Insumos, transformación, inventario y economía sin recursos duplicados.
- [ ] **MUN-04 — Mazmorras físicas.** Salas, trampas, rutas y estado explorado persistente.
- [ ] **MUN-05 — Mapas del tesoro.** Pistas y ubicaciones ocultas hasta descubrimiento.
- [ ] **MUN-06 — Supervivencia avanzada.** Hambre, sed, descanso y desgaste según NUE-08.

### Objetos y fabricación
- [ ] **OBJ-01 — Equipamiento corporal completo.** Ranuras, compatibilidad, efectos y peso.
- [ ] **OBJ-02 — Contenedores adicionales.** Capacidad, anidación y transferencias sin duplicación.
- [ ] **OBJ-03 — Artefactos exclusivos.** Identidad, procedencia y unicidad persistentes.
- [ ] **OBJ-04 — Maldiciones.** Efectos, identificación y retirada con reglas.
- [ ] **OBJ-05 — Recetas y alquimia avanzada.** Ingredientes, costes, elaboración y resultados.
- [ ] **OBJ-06 — Armas por era.** Disponibilidad y efectos coherentes con tecnología.

### Tecnología
- [ ] **TEC-01 — Centros de investigación.** Costes, recursos y avance asociado a asentamientos.
- [ ] **TEC-02 — Invenciones originales.** Requisitos, descubrimiento y persistencia sin revelar árbol oculto.
- [ ] **TEC-03 — Difusión y magia avanzada.** Transferencia de conocimientos con límites, investigación y consecuencias.

### NPC y relaciones
- [ ] **NPC-01 — Agendas profundas.** Objetivos y cambios por tiempo del mundo, con simulación acotada.
- [ ] **NPC-02 — Ayuda espontánea más rica.** Ayuda contextual condicionada por relaciones y recursos.
- [ ] **NPC-03 — Reputación regional.** Reputación por territorio, propagación controlada y efectos.
- [ ] **NPC-04 — Testigos.** Conocimiento local y transmisión sin omnisciencia.
- [ ] **NPC-05 — Arrestos y delitos.** Delitos, evidencias, sanciones y recuperación.
- [ ] **NPC-06 — Envejecimiento.** Paso del tiempo coherente con calendario y NPC.
- [ ] **NPC-07 — Objetivos autónomos complejos.** Planificación limitada y registro de acciones con consecuencias.

### Legado
- [ ] **LEG-01 — Descendientes biológicos.** Modelar parentesco y sucesión de forma abstracta, coherente con calendario.
- [ ] **LEG-02 — Genealogía profunda.** Relaciones consistentes, sin ciclos imposibles.
- [ ] **LEG-03 — Sustitución tras muerte.** Transferencia de control y legado sin perder campaña.
- [ ] **LEG-04 — Gestión de organizaciones.** Rangos, recursos y cambios de mando persistentes.

### Cooperativo
- [ ] **COO-03 — Jugar sin compañero.** Opt-in de ambos, ausencia y vuelta, sin tomar decisiones irreversibles por el ausente.

### Inmersión
- [ ] **INM-01 — Fondos y retratos personalizados.** Importación local y reutilización de recursos; sin generación remota de pago.
- [ ] **INM-02 — Sonidos específicos.** Eventos y controles de volumen, sin dependencias de red.
- [ ] **INM-03 — Música dinámica.** Transiciones por contexto y controles, respetar licencias.
- [ ] **INM-04 — Dados personalizables.** Estilos y animaciones sin alterar resultados del motor.

### Diez mejoras autorizadas
- [ ] **NUE-01 — Tablero de investigación.** Relacionar pistas, personas, lugares, objetos y eventos; relaciones manuales/confirmadas, filtros y privacidad; nada oculto se revela por defecto.
- [ ] **NUE-05 — Misiones dinámicas con caducidad.** Plazos por tiempo de juego, cambios externos y resolución de terceros; transiciones deterministas e idempotentes, no reloj real mientras nadie juega.
- [ ] **NUE-07 — Simulación del efecto mariposa.** Eventos causales diferidos con condiciones, fecha de mundo y efectos idempotentes; las causas ocultas no se muestran antes de descubrirse.
- [ ] **NUE-08 — Reglas de campaña configurables.** Auditar opciones actuales; hambre, sed, heridas permanentes, peso, durabilidad, muerte definitiva; defaults compatibles y aplicación autoritativa.
- [ ] **NUE-10 — Historial de cambios del mundo.** Registrar cambios de fronteras, conquistas, desaparición de organizaciones y conflictos; vistas públicas según conocimiento, sin duplicar cronología.

## D — Mejoras a la espera de resultados previos

### Combate táctico
- [ ] **TAC-05 — Animaciones avanzadas.** Después de B EST-01 e IA-03: medir carga y fluidez en Android.

### Cooperativo
- [ ] **COO-05 — Motor nativo APK sin Termux.** Después de IA-01, IA-03 y EST-05; decidir viabilidad con mediciones y sin romper ruta Termux.

### IA móvil
- [ ] **IA-06 — Inferencia nativa.** Mismo requisito que COO-05; no duplicar arquitectura.
- [ ] **IA-07 — Cambio de motor.** Después de medir IA-02/03; mantener backend actual y compatibilidad.
- [ ] **IA-08 — Imágenes.** Después de EST-05 e IA-03; valorar coste y rendimiento, reutilizar importación local INM-01.

## Reglas de seguimiento

- Estados: pendiente, en curso, implementado con pruebas locales, espera de validación real, verificado, bloqueado. No marcar como verificado algo que requiere hardware real sin evidencia. Conservar IDs al cambiar de estado/cola.
- Cada ítem: implementación funcional + persistencia/migración cuando aplique + integración cooperativa y privacidad + interfaz cuando aplique + test de regresión + actualización de CHANGELOG y WORKLOG. Si solo se completa parte, describir qué falta.
- La nueva funcionalidad debe reutilizar las existentes: tablero/cronologías/historial comparten eventos; información privada, resumen y precálculo respetan el mismo filtro; decisiones simultáneas amplían el mecanismo existente.
- Mantener IA de ordenador existente y voz fuera de alcance. No añadir otras funcionalidades sin autorización. Sin GitHub Actions, releases, tags, fusión ni PR a main hasta autorización expresa.
- Consultar GOALS.md para el contrato de trabajo de Codex y AGENTS.md para reglas. La compilación/instalación real, compatibilidad de partida y rendimiento físico siguen pendientes.
