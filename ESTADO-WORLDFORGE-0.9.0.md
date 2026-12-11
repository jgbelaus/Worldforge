# Worldforge Alpha 0.9.0 — Reglas, exploración y combate sistémico

Entrega incremental sobre 0.8.0. Incluye el código web, servidor Node, proyecto Android y pruebas. No incluye APK, modelos, ni nuevas pruebas de inferencia. El usuario ha solicitado completar todas las ampliaciones no dependientes de hardware, pero **esta entrega no cubre la totalidad de ese alcance**. La matriz histórica 0.8.0 se conserva como referencia; este documento prevalece en los cambios de 0.9.0.

## Funcionalidades añadidas o ampliadas

| Área | Código funcional en el alcance de esta entrega | Límite |
|---|---|---|
| Subclases | 12 SRD existentes + 71 alternativas: 46 inspiradas en BG3, 20 Pathfinder 2e, 2 Skyrim, 1 Divinity y 2 propias. Todas seleccionables a partir de nivel 3 de la clase principal; bonificación de habilidad y rasgo mecánico según cada alternativa. | Son adaptaciones originales de D20, no reproducciones de las capacidades oficiales ni catálogo completo de todos los arquetipos PF2. Comparten cinco familias de efectos: guardia, fuerza, precisión, arcano y soporte. No todas las especializaciones tienen un kit único. |
| Clase | Una técnica por clase, consumible por descanso: furia, inspiración de aliado, curación, protección, segundo aliento, empuje, identificación de punto débil, acción astuta, potenciación y recuperación arcana. | No son todas las capacidades SRD por nivel. Las técnicas consumen la acción principal de la versión actual. |
| Multiclase | Elegir la clase del próximo nivel, requisitos de atributos, niveles por clase, PV según clase adquirida, acceso a las técnicas y conjuros secundarios. | Subclase y mejoras de atributo siguen ligadas a la clase principal. Recursos mágicos compartidos simplificados; no es la tabla oficial de multiclase. |
| Magia | 9 conjuros de prueba, 8 clases lanzadoras, curación de aliados, escarcha, llama, agua, electricidad, área, protección, miedo y marca. Concentración se rompe por daño o incapacitación. Evocador protege aliados de su explosión. | No es catálogo completo de conjuros; no hay escuelas, preparaciones, ranuras por nivel ni componentes completos. |
| Daño | Resistencias, inmunidades y vulnerabilidades de constructos, elementales y esqueletos; PV temporales; protección, furia y estados que afectan tirada o movimiento. | Tipos resumidos y sin catálogo íntegro de condiciones o salvaciones SRD. |
| Muerte | Salvaciones automáticas de PJ caídos mientras otro PJ sigue activo; 1 natural = dos fallos, 20 = 1 PV, tres éxitos estabilizan; Medicina CD10 junto al compañero. Curación elimina estado de caída. Si todo el grupo cae, la derrota se resuelve según configuración anterior. Con muerte permanente y victoria, un PJ estabilizado se recupera a 1 PV. | No es resolución íntegra SRD: los enemigos priorizan unidades activas, la derrota total no ejecuta todas las salvaciones y el final de etapa por incapacitación no estabilizada sigue siendo posible. |
| Terreno | Aceite, fuego, hielo, electricidad, humo, trampas, alturas y barricadas. Conjuros transforman casillas; obstáculos sólidos bloquean movimiento y visión, humo bloquea visión; terrenos difíciles; daños al finalizar movimiento en peligro; barricadas destruibles por Atletismo. | Sin propagación de superficies, daño en todas las casillas atravesadas, alturas reales, simulación física o efectos climáticos tácticos completos. |
| Botín | Siete probabilidades de rareza; botín físico recuperable tras victoria; procedencia, durabilidad, encantamiento limitado y unicidad por nombre en el ámbito de campaña que lo genera. | Catálogo pequeño; épico/legendario/artefacto comparten algunos efectos; unicidad entre escenas privadas no reconciliada; no hay propiedades avanzadas para todos los artefactos. |
| Personaje | Ocho trasfondos, ocho idiomas, entrenamiento pagado de competencias e idiomas durante 14 días, inspiración para la siguiente tirada de habilidad, reespecialización parcial. | Idiomas aún no bloquean diálogos; inspiración se obtiene con 20 natural en prueba narrativa, regla propia; no permite retirar beneficios permanentes de subclases Lore/Dracónica. |
| Bestiario y rivales | Registra criaturas encontradas y derrotadas; investigación revela resistencias conocidas; rival sobreviviente puede volver tras 7 días si aparece su tipo de enemigo, con PV adicionales; rival eliminado no vuelve. | Némesis inicial, no jerarquía social/ascensos autónomos ni árbol de rivales. |
| Guerra | Cuatro teatros abstractos (terrestre, asedio, naval, espacial), composición de tropas y reparto de bajas por grupos; órdenes de mantener, avanzar y reagrupar para sargento/capitán, una por ronda, consumen suministros y afectan moral/fuerza. | No hay combate naval/espacial específico, unidades controlables por separado, asedios físicos ni atributos completos de mandos. |
| Mundo y mapas | Atlas gráfico jerárquico de sistemas, mundos, regiones y lugares conocidos, control territorial informado; no revela lugares fuera del registro. Clima de tormenta/niebla modifica probabilidad de incidentes de viaje. | Atlas esquemático, no fronteras poligonales ni cartografía a escala. |
| Economía | Precios de comerciante según recursos y guerra de facción, escasez regional acumulada, reposición semanal del stock. | Catálogo pequeño y sin cadenas de producción o mercados entre ciudades. |
| Familia | Árbol familiar visual sencillo del protagonista y registros de matrimonio/adopción, filtrado por jugador. | No genealogía multigeneracional completa, descendencia biológica ni herencias personalizadas. |
| Cooperativo | Viajes por rutas conocidas y descansos largos requieren voto de ambos; escenas privadas conservan descubrimientos, lugares, notas y suelo privado al regresar; exploración posterior recupera el registro personal. Al volver se puede compartir voluntariamente lugares, rutas y conocimientos sin transmitir notas, NPC privados ni narración. | No fusión integral de consecuencias sobre NPC, facciones o economía, objetos del suelo siguen aislados por expedición de jugador, tiempo global máximo, anfitrión móvil y migración pendiente. |
| Inmersión | Nuevos iconos y colores de terreno, formularios táctiles de magia/terreno/técnicas/órdenes, mapa jerárquico y árbol familiar. | Fondos fotográficos opcionales de 0.8.0 no descargados aquí; no generación personalizada ni nuevas pistas musicales. |

## Pendientes no implementados o incompletos (sin contar pruebas de hardware)

- Reglamento completo: todas las capacidades y progresión de clases/subclases SRD, dotes y mejoras completas, ranuras y catálogo de conjuros, economía de acciones/reacciones/acción adicional, condiciones, salvaciones, multiclase oficial, clases y equipamiento de cada ambientación, habilidades ligadas a uso, puzles y desafíos encadenados.
- Adaptaciones de otros RPG: convertir las bonificaciones iniciales de cada especialización en conjuntos de capacidades distintivos; ampliar Pathfinder según edición y fuentes abiertas. No se incluyen textos comerciales ni se promete compatibilidad con sus reglamentos originales.
- Combate: propagación elemental, superficies complejas, jefes por fases, refuerzos, automatización, sigilo/emboscadas, trampas ocultas, monturas/vehículos y mascotas como unidades, captura/prisión/fuga, proyectiles, daño estructural, aliados con tácticas avanzadas.
- Guerra: unidades comandables con tipos y mandos especializados, asedios físicos, guerra naval/espacial propiamente dicha, logística, conquistas territoriales y diplomacia vinculada.
- Mundo: fronteras geográficas, mapas jerárquicos interactivos a escala, economía avanzada, asentamientos, misiones complejas, mazmorras procedurales, acertijos, tesoros, tiempo y clima con efectos tácticos; supervivencia avanzada.
- Inventario: mochilas/contenedores transportables, equipo corporal completo, botín contextual por era, fabricación y alquimia avanzadas, encantamientos variados, propiedades ocultas, maldiciones, artefactos con historia y poderes únicos.
- Tecnología: centros de investigación, invenciones originales, difusión y pérdida avanzadas, conocimiento personal completo, magia emergente, recetas y profesiones.
- NPC y legado: agendas profundas, ayuda espontánea, venganzas que evolucionan fuera del combate, reputación, delitos con testigos, justicia y prisión, descendencia biológica, genealogía de múltiples generaciones, envejecimiento, herencias configurables, reemplazo de PJ muertos, propiedades y organizaciones avanzadas.
- Cooperativo: servidor anfitrión Android sin PC, exportación/migración de salas, conciliación de eventos concurrentes, tiempo coherente, recuperación de credenciales, más opciones de continuidad con compañero desconectado.
- Inmersión: fondos fotográficos realmente incluidos y mapas personalizados, retratos, sonido por ambiente y música dinámica más rica, dados personalizados; voz continúa aplazada.
- IA: no se introduce modelo ni se valida inferencia en esta entrega. El proveedor demo y el puente Ollama existentes se conservan; memoria contextual, streaming y gestor de modelos pendientes.

## Validación

- `node --test tests/*.test.mjs`: **78/78** (62 pruebas anteriores y 16 nuevas; se amplió además la prueba de escenas privadas para verificar recuperación y publicación voluntaria tras reunión).
- Chromium emulado con pantalla táctil: **6/6 scripts**. Los 5 recorridos anteriores y `rpg-090-browser.py` (selección de subclase, trasfondo, conjuro sobre terreno y nueva renderización).
- No se ha compilado una APK ni ejecutado pruebas en PC del usuario, POCO, Redmi, Ollama ni modelo móvil. Tampoco se ha verificado la duración de las campañas. Las pruebas automatizadas no garantizan ausencia de defectos.
- Decisiones propias: catálogo original de arquetipos D20, nueve conjuros simplificados, técnica única por descanso, reglas de multiclase simplificadas, probabilidades de botín y voto de viajes/descansos. Estas reglas deben revisarse con partidas reales.

## Fuentes y atribución

- System Reference Document 5.2.1, Wizards of the Coast LLC, CC BY 4.0: https://www.dndbeyond.com/srd ; https://creativecommons.org/licenses/by/4.0/ . Nombres traducidos orientativamente; no se reproduce íntegramente el SRD.
- BG3, Larian Studios: actualización de subclases de Patch 8: https://baldursgate3.game/news/the-final-patch-new-subclasses-photo-mode-and-cross-play_138/ ; catálogo de referencia https://bg3.wiki/wiki/Class .
- Pathfinder 2e: referencia de clases y arquetipos https://pf2e.fyi/class y https://pf2orc.d20pfsrd.com/archetype/ . Algunas opciones se trasladan a otras clases de Worldforge, no equivalen a la estructura de PF2.
- Skyrim, Divinity y los RPG mencionados: inspiración temática, sin código, imágenes ni textos comerciales copiados. Worldforge no es un producto oficial ni afiliado a dichos juegos.
- Se conserva el instalador de texturas CC0 de Poly Haven de 0.8.0.

## Instalación

Actualizar la línea del workflow externo a `run: unzip -o worldforge-alpha-0.9.0.zip -d proyecto`. Android `versionName 0.9.0`, `versionCode 12`. Exportar partidas antes de instalar una APK debug con firma distinta. No se han incluido modelos de IA, dependencias Node ni imágenes pesadas. La documentación histórica 0.8.0 describe el resto de las funcionalidades previas no modificadas.
