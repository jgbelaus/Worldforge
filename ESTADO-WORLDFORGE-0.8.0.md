# Worldforge · Estado técnico y funcional — Alpha 0.8.0

**Entrega:** código fuente Android, web y servidor PC; no APK compilada. Base: Alpha 0.7.1. Las pruebas no equivalen a una validación de campañas largas ni al cumplimiento íntegro de D&D. Este documento sustituye los estados históricos contradictorios del README.

**Leyenda:** F = funcional en el alcance indicado; P = parcial o adaptación propia; N = no implementado; V = necesita validación real. Las funciones F y P pueden coexistir con V (Android y Ollama aún no probados).

## 1. Cambios de 0.8.0

- F — Catálogo de 12 clases y de las 12 subclases del SRD 5.2.1; creación de todas las clases con plantillas de atributos y equipo. Elección de una subclase correspondiente desde nivel 3. Se conservan las especializaciones propias antiguas por compatibilidad.
- P — Implementación de capacidades seleccionadas (véase matriz SRD). No todas las capacidades de las 12 clases o subclases están programadas. Las nuevas clases que usan magia todavía no cuentan con su repertorio de hechizos.
- F — Tres dotes seleccionables: Alerta, Duro y Habilidoso; esta última con selección fija provisional de tres competencias. Mejora de +2 de atributo dentro de los niveles previstos. No se implementan todas las variantes de mejora ni todas las dotes del SRD.
- F — Percepción pasiva calculada para el contexto del DM. Emboscadas automáticas basadas en percepción pasiva pendientes.
- F — Golpe no letal cuerpo a cuerpo, conserva al enemigo inconsciente con 1 PV; no permite seguir atacándolo en ese encuentro. No hay sistema de prisioneros asociado.
- F — Aliados autónomos en combate: hasta ocho, con iniciativa, PV, posición y ataques. Se mueven y atacan enemigos por su propia lógica. Los enemigos pueden atacarlos. Los aliados no pueden ser seleccionados como objetivos de ataque directo ni controlados por jugadores. Los conjuros de área existentes pueden afectar a aliados.
- F — Batalla campal incorpora hasta tres soldados aliados adicionales, dentro del límite de ocho NPC aliados y si hay casillas libres. Máximo 20 enemigos y 2 personajes jugadores: hasta 30 unidades tácticas totales.
- F — Favor previo de NPC puede materializarse como unidad aliada autónoma; se consume al incorporarse. Si no hay espacio conserva el comportamiento de ayuda anterior.
- F — Siete rarezas válidas, preservadas durante guardado/recogida y con marcos de color en inventario. P: generación de botín de todas las rarezas pendiente; objetos únicos y artefactos aún no tienen reglas específicas de adquisición.
- P — Escenas privadas persistentes por jugador: separación hacia lugares conocidos, turno independiente, narración, tiradas, inventario local, combate independiente y consulta al DM. Una petición se procesa cada vez por sala. La escena compartida se congela hasta volver. El otro jugador y la pantalla de mesa no reciben la escena privada. Regreso explícito al punto de reunión y archivo privado del historial. El calendario global toma el máximo de los días registrados; las modificaciones del mundo privado NO se fusionan de forma completa. No se garantiza continuidad de conocimientos/objetos dejados en el mundo privado al volver. Reglas complejas de conflictos y viajes pendientes.
- F — Notas nuevas del mapa filtradas por propietario, además de marcas, relaciones y almacenes ya existentes. Filtrado de registros familiares y delitos. Los registros anteriores sin propietario se mantienen compartidos por compatibilidad. No se garantiza confidencialidad contra acceso al ordenador anfitrión o a la base JSON.
- P — Fondos fotográficos: sistema de capas JPG + SVG, fondo visible bajo las casillas, servidor compatible JPG, instalador opcional de texturas CC0 de Poly Haven (bosque, piedra y metal). Las descargas no se pudieron completar en el entorno, así que el ZIP no incluye fotografías; solo se obtendrán si la instalación remota o local tiene éxito. El respaldo SVG no requiere red. No genera mapas fotográficos personalizados por IA.
- Sin chat entre jugadores; narración y dictado por voz siguen aplazados. Sin nuevo modelo de IA en esta versión.

## 2. Clases y subclases abiertas del SRD 5.2.1

| Clase | Subclase (nombre traducido orientativo) | Estado mecánico |
|---|---|---|
| Bárbaro | Senda del berserker | Catálogo/elección; furia, frenesí y represalias pendientes |
| Bardo | Colegio del saber | Tres competencias fijas; palabras cortantes e inspiración pendientes |
| Clérigo | Dominio de la vida | +3 a la curación de prueba; conjuros, canalizar divinidad y resto pendientes |
| Druida | Círculo de la tierra | Catálogo/elección; forma salvaje, recuperación natural y conjuros pendientes |
| Guerrero | Campeón | Crítico con 19–20, 18–20 desde nivel 15, ventaja en Atletismo e iniciativa; restantes rasgos pendientes |
| Monje | Guerrero de la mano abierta | Catálogo/elección; foco, artes marciales y técnica de mano abierta pendientes |
| Paladín | Juramento de devoción | Catálogo/elección; juramento, arma sagrada, imposición de manos, auras y conjuros pendientes |
| Explorador | Cazador | Variante inicial de Matador de colosos contra enemigo herido; otras opciones y rasgos pendientes |
| Pícaro | Ladrón | Catálogo/elección; manos rápidas, trepar y reflejos de ladrón pendientes |
| Hechicero | Hechicería dracónica | PV extra por nivel y CA alternativa; metamagia, conjuros y otros rasgos pendientes |
| Brujo | Patrón infernal | PV temporales al abatir enemigo; casos por aliados y resto del pacto pendientes |
| Mago | Evocador | Catálogo/elección; características propias del evocador y repertorio completo pendientes |

**Fuente:** System Reference Document 5.2.1, Wizards of the Coast LLC, CC BY 4.0, https://www.dndbeyond.com/srd — licencia https://creativecommons.org/licenses/by/4.0/. Las plantillas, traducciones resumidas y adaptaciones propias no son una reproducción íntegra del SRD. No se incluyen las subclases comerciales del Manual del Jugador no cubiertas por este SRD.

## 3. Inventario acumulado de funcionalidades y pendientes

| Sistema | Disponible en el código actual | Aún por desarrollar o completar |
|---|---|---|
| Aplicación y navegación | F: web/PC, proyecto Android, pestañas Aventura/Personaje/Inventario/Códice/Diario, menú lateral, conexión PC y demo, alerta de desconexión, modo horizontal inicial y temas por época | V: APK 0.8.0 real, adaptación a dispositivos y rendimiento; N: migración automática de campaña y anfitrión móvil |
| IA | F: proveedor demo guionizado, cliente y proxy Ollama, JSON validado, reintento sin repetir tiradas, consultas fuera de juego; P: contexto resumido | V: Ollama real, IA Android; N: gestor/benchmark de modelos, memoria avanzada, streaming, prevención robusta de incoherencias/spoilers, cambio automático de motor, generación de ilustraciones |
| Campañas | F: 19 perfiles rápidos, 38 fichas, ocho capítulos por perfil, configuración de universo/época/magia/tono/violencia, acciones libres y tres opciones, tres desenlaces, muerte permanente o recuperación de 30 días | P: historias de prueba, no 60–80 h comprobadas; perfiles no oficiales sin documentación canónica completa; equipo y clases aún no adaptados por universo; campañas propias generacionales completas pendientes |
| Personaje | F: 12 clases, 10 especies, seis atributos, 18 habilidades, competencia, XP/nivel 1–20, especializaciones, 12 subclases en catálogo, tres dotes, mejora de atributo, descansos, raciones/fatiga opcionales, heridas temporales, mascota y montura básica | P: reglas SRD incompletas; N: multiclase, rasgos por nivel completos, todos los talentos, trasfondos, idiomas, inspiración, magia/poderes completos, supervivencia avanzada (sed, enfermedad, temperatura), entrenamiento por uso, licantropía/vampirismo, prótesis, monturas y mascotas tácticas |
| Tiradas | F: D20, ventaja/desventaja, desglose, animación, críticos, bloqueo modal, estadísticas básicas; P: dados de daño | N: todos los dados animados, inspiración/puntos de héroe, grados de éxito opcionales y desafíos encadenados |
| Combate táctico | F: cuadrícula 10×8, posiciones/obstáculos, distancias, terreno difícil, alcance, selección táctil, trayectoria roja/verde/ámbar, zoom, iniciativa, movimiento, ataque, críticos, CA/cobertura, ataques de oportunidad simplificados, correr/esquivar/destrabarse, negociación/rendición/retirada, 20 enemigos, 8 NPC aliados, ataque no letal, curación y explosión arcana básicas | N/P: salvaciones contra muerte (0 PV sigue resolviéndose al finalizar combate), estabilización, concentración, resistencias/inmunidades/vulnerabilidades, acciones adicionales, reacciones completas, estados alterados, alturas, superficies elementales, daño estructural, trampas, sigilo, emboscadas, refuerzos dinámicos, jefes por fases, armas/vehículos y combate automático, captura y prisión |
| Guerra | F: dos ejércitos abstractos, fuerza/moral/suministros/bajas, desenlaces local/global independientes, rangos, soldados autónomos | P: simulación abstracta, no tipos de unidad reales; N: comandantes, órdenes militares, asedios específicos, batallas navales/espaciales y logística avanzada |
| Inventario | F: fichas, daño, usos, durabilidad, propiedades, investigar, soltar/recoger, destrozar confirmado, favoritos, filtros, comparación básica, peso configurable, ranuras, reparación, desmontaje, pociones, intercambio directo, almacenes personales, encantamiento +1 y siete etiquetas de rareza; P: fabricación mediante recetas | N: distribución de botín por rareza, atributos de artefactos, encantamientos variados, maldiciones, bolsos/cofres/vehículos anidados, equipamiento corporal completo, catálogos por época, propiedades ocultas reales, artesanos avanzados, alquimia y recolección |
| Mundo y viajes | F: calendario, ciclo día/noche, clima, lugares conocidos/rumores, rutas, notas, tiempos y distancias cuando registrados, mapa de nodos con zoom, viaje rápido individual e incidentes, jerarquía textual, registro de control de lugar | N: cartografía a escala, fronteras geográficas, mapas gráficos jerárquicos, viajes cooperativos, efectos meteorológicos tácticos, rutas de transporte variadas, conquistas y expansión de asentamientos |
| Economía y facciones | F/P: facciones, poder y recursos, acuerdos/alianzas/guerras, difusión comercial, pérdida de conocimiento, ingresos de propiedades, talleres, organizaciones, comerciantes limitados, noticias | N: economía regional dinámica, precios variables, cadenas de producción, diplomacia y negociación avanzadas, rangos de gremio, negocios gestionables, simulación autónoma de territorio |
| Conocimiento | F: conjunto aleatorio oculto por campaña, rumores/observación/identificación/comprensión, árbol táctil y selector, investigación, proyectos, especialistas, siete recetas conocidas, espionaje inicial, difusión y pérdida tecnológica de facciones; P: cambio del nivel de magia | N: invenciones originales, conocimiento por persona plenamente integrado, recetas y materiales completos, centros de investigación, regresión de conocimiento personal, magia emergente autónoma completa, análisis de artefactos con capacidades desbloqueables |
| NPC y relaciones | F/P: registro, afinidad grupal e individual, amistad/romance/rivalidad/venganza, agendas simples, favores, NPC aliados autónomos, matrimonio con consentimiento registrado, adopción, multas y registros de delitos, noticias de amigos/rivales | N: agendas ricas, envejecimiento/muerte autónoma, encuentros espontáneos y ayuda contextual sin solicitar, némesis completa, delitos con testigos/búsqueda, prisión/fugas, reputación por región, misiones personales, contratos de mercenarios, romances/familias dinámicas |
| Misiones y diario | F: diario de historial, misión activa/éxito/parcial/fracaso, plazos, recapitulación, marcadores, consultas al máster sin acción, búsqueda global, nombres interactivos | N: cadenas complejas, objetivos ocultos completos, recompensas verificadas, misiones de compañeros, mazmorras procedurales, puzles, acertijos, tesoros, trampas/cerraduras y bestiario avanzado |
| Legado | F: continuación 25 años, aprobación conjunta, registro de generaciones, herencia 50 % de oro y primer favorito, propiedades y organizaciones persistentes, adopción y elección de sucesor | P: genealogía textual; N: árbol gráfico, descendientes biológicos, envejecimiento, herencia configurable y títulos, sustitución de protagonistas sin terminar etapa, saltos configurables y continuidad completa de campañas propias |
| Cooperativo | F: dos jugadores, servidor autoritativo PC, salas con token, sincronización por sondeo, reconexión, acciones coordinadas, pausa, voto temporal, pantalla de mesa, fichas, almacenes/notas privadas; P: escenas privadas y combates separados con archivo y bloqueo del mundo común | N: anfitrión móvil, fusión de cambios y conocimientos privados, tiempos concurrentes coherentes, explorar libremente con compañero desconectado, migración, recuperación de credenciales, rendición cooperativa consensuada y más de dos jugadores |
| Inmersión | F: ilustraciones SVG de clases, personajes, lugares y objetos, animaciones de interfaz, dado, texto ajustable, vibración, ambiente sintetizado adaptativo, modo horizontal y temas | P: texturas fotográficas opcionales aún no descargadas; N: fotografías generadas por encuentro, proyectiles/daño animados, música dinámica completa y sonidos específicos, voz aplazada |
| Persistencia y QoL | F: autosave, tres copias rotativas, exportar/importar JSON, resumen sesión, recuperación servidor, historial, diagnóstico anonimizado, registro básico de errores, bloqueo de popup | V: export/import Android nativo, campañas largas, compatibilidad de APK y firmas; N: recuperación de credenciales, SQLite, firma permanente y migraciones integrales |
| Recursos | F/P: ahorro, menos animaciones/sonido, pausa de sondeo/audio en segundo plano, sondeo adaptativo, espacio de partidas/copias, limpieza, estado térmico nativo | V: consumo real, sensores Android; N: control térmico de inferencia, cuotas y descarga/eliminación de modelos/imágenes |

## 4. Roadmap recomendado (no marca estas tareas como realizadas)

1. Completar reglas fundamentales: economía de acciones, muerte/estabilización, estados, concentración, daños y resistencias, todas las capacidades de clase/subclase SRD por nivel y conjuros; multiclase y dotes.
2. Completar combate sistémico: elementos, superficies, alturas, destrucción, trampas, sigilo, jefes, refuerzos, aliados especializados, asedios/unidades, vehículos, prisioneros y combate no letal narrativo.
3. Completar mundo/legado: fronteras y atlas jerárquico, economía, NPC autónomos y némesis, reputación/justicia, genealogía, sucesión, mundo tecnológicamente dinámico, encuentros y misiones complejas; equipamiento/crafting, rareza y botín.
4. Completar arquitectura cooperativa: escenas concurrentes con fusión de eventos, anfitrión móvil, migración segura, partidas persistentes y continuación individual.
5. Integración IA real cuando el usuario lo indique: prueba en POCO y Redmi, Ollama en PC, rendimiento y memoria; pruebas largas y verificación en Android. No se incluyen modelos.
6. Inmersión final: recursos fotográficos auténticos, sonidos ambientales, música dinámica, imágenes generadas, optimización gráfica. Voz sigue aplazada.

## 5. Validación

- `node --test tests/*.test.mjs`: 62/62. Incluye las 55 pruebas de la versión anterior (una expectativa se actualizó porque ahora aparecen tres aliados en batallas campales) y siete pruebas nuevas de catálogo, rasgos, rareza, aliados, dotes, ataque no letal y aislamiento/persistencia de escenas privadas. 
- Cinco scripts de navegador: expansion-browser.py, expedition-browser.py, interaction-browser.py, qol-browser.py y roll-browser.py. Cuatro recorridos pasaron en la primera ronda; el de dados falló por un símbolo no importado en su arnés aislado, fue corregido y volvió a pasar. Se prueban en Chromium emulado, no WebView Android. 
- No se han compilado APK, probado dispositivos reales, Ollama real ni campañas de decenas de horas. No se han obtenido los JPG por falta de resolución de red; las imágenes SVG están incluidas como respaldo.
- El código sigue siendo Alpha, no debe confundirse con un producto acabado ni con una implementación íntegra del SRD.

## 6. Instalación y actualización

En el repositorio GitHub del usuario que contiene ZIPs, actualizar `run: unzip -o worldforge-alpha-0.8.0.zip -d proyecto`. Opcionalmente, después del paso de descompresión, añadir:

```yaml
      - name: Texturas fotográficas CC0
        working-directory: proyecto
        run: python3 tools/fetch-terrain.py
```

El script descarga hasta tres texturas 1K con un máximo de 3 MB por archivo, comprueba JPEG y checksum si el proveedor lo declara y mantiene SVG si falla. Se ejecuta en GitHub, no en el teléfono. Fuentes CC0: https://polyhaven.com/a/forest_floor, https://polyhaven.com/a/stone_floor y https://polyhaven.com/a/metal_plate. El workflow incluido en el ZIP ya contiene este paso para repositorios que alojan el código descomprimido. En PC puede ejecutarse `python3 tools/fetch-terrain.py` antes de iniciar `node server.mjs`.

Versión Android: 0.8.0, versionCode 11. Conservar copia de las partidas antes de actualizar APK debug; las firmas de distintas compilaciones pueden variar.
