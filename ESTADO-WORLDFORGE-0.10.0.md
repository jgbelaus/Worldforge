# Worldforge Alpha 0.10.0 — Estado verificable

Entrega incremental, no finalización del roadmap. Se conserva el código de 0.9.0 y su documentación de estado (incluida en este ZIP). Android versionCode 13, versionName 0.10.0. Los modelos se descargan aparte.

## Cambios nuevos funcionales

| Sistema | Alcance implementado |
|---|---|
| Némesis | Avance semanal con objetivos de reclutamiento, entrenamiento, recursos, búsqueda y consolidación; rangos, seguidores, organización, rumores, historial; hasta tres seguidores al reaparecer, dentro del límite de veinte enemigos. No simula todos los seguidores individualmente. |
| Botín | ID persistente, propietario derrotado, fecha, lugar, mundo, rareza, durabilidad. Una generación por combate; unicidad por nombre y universo; selección de armas según ambientación y conocimientos. |
| Reliquias | Cinco efectos mecánicos: protección, daño de fuego, ralentización, curación y daño eléctrico. No son cinco artefactos irrepetibles diseñados individualmente. |
| Encantamiento | +1 a +3 con coste creciente; exige conocimiento mágico y arma en condiciones. |
| Cartografía | Coordenadas persistentes, distancias de rutas como referencia, polígonos de Voronoi y escala aproximada. No son mapas canónicos, ni topografía real. |
| Conquistas | Simulación semanal de guerras con ventaja, rutas y cambio de control de asentamientos conocidos; modifica el color territorial. No simula asedios físicos ni fronteras administrativas completas. |
| Multiclase | Subclase por clase a nivel 3, efectos de especializaciones múltiples y mejoras de atributos por niveles de clase. La progresión oficial completa sigue pendiente. |
| Magia | Tabla de ranuras hasta nivel 20, ranuras de pacto separadas, acceso según nivel de clase, 23 conjuros tácticos adaptados (niveles 0 a 5), recuperación por descanso, nuevos estados y corrección de ventaja/desventaja simultáneas. No es el catálogo completo SRD. |
| Generaciones | Testamento configurable (0–100 % de monedas; hasta cinco objetos favoritos), procedencia preservada, registro de antepasados. |
| Escenas privadas | Conciliación idempotente de consecuencias hostiles sobre NPC públicos y transferencias territoriales conocidas. Descubrimientos compartidos voluntariamente, romances y notas privados. No resuelve todos los conflictos concurrentes ni fusiona todos los eventos. |
| Anfitrión móvil | Adaptador servidor compatible con OpenAI en loopback, script Termux/llama.cpp y guía de instalación para uno o dos teléfonos. No hay integración de inferencia dentro de la APK. |

## Pruebas

- 89/89 pruebas Node: 78 regresiones + 11 nuevas, incluido servidor real en el entorno de pruebas con dos clientes y un endpoint LLM simulado.
- Seis scripts de navegador Chromium táctil (carga en memoria): todos pasaron. No son pruebas del WebView Android.
- Sintaxis de módulos JavaScript y script de arranque comprobada. No se ha ejecutado una inferencia real ni una APK en Android.

## Pendientes (no marcados como completos)

- Reglas SRD íntegras de las doce clases, todas las capacidades por nivel, preparación, componentes, rituales, conjuros de niveles superiores y progresión oficial completa; las especializaciones de otros RPG siguen siendo adaptaciones limitadas.
- Combate: economía completa de acciones, reacciones, condiciones y concentración; propagación de superficies, jefes por fases, refuerzos generales, monturas/mascotas tácticas, captura, sigilo, animaciones y modo automático.
- Guerras: órdenes detalladas por unidad, mandos propios, asedios físicos, reglas navales/espaciales, suministros avanzados y ocupación territorial completa.
- Mundo y economía: producción, comercio regional real, rutas y geografía completa, clima, expansión de asentamientos, mazmorras, puzles, misiones complejas, supervivencia y simulación profunda. Las fronteras son estimaciones, no cartografía a escala mundial.
- Inventario: contenedores portátiles, equipamiento completo, alquimia, maldiciones, fabricación avanzada, armas por época y munición, artefactos realmente diferenciados con poderes exclusivos, centros científicos y tecnologías originales.
- NPC: agendas generales avanzadas, ayuda autónoma, reputación regional, testigos, delitos, mercenarios, envejecimiento y muerte natural, genealogía de varias generaciones, descendientes biológicos, sustitución de personajes muertos, gestión profunda de organizaciones. La némesis usa planes acotados, no IA autónoma individual.
- Cooperativo: cronología común completa, resolución de conflictos, fusionar cambios de NPC y objetos, continuar con compañero ausente, recuperación de credenciales, exportación/migración de salas entre anfitriones; integración Android nativa pendiente. El modo Termux sirve como anfitrión experimental sin PC.
- Inmersión: mapas fotorrealistas personalizados, texturas fotográficas incluidas, retratos, ambientes específicos, música avanzada, dados personalizables. Se mantienen las ilustraciones y respaldo existentes.
- IA y validación: calidad de narración, contexto largo, rendimiento móvil, gestión de modelos dentro de la app, seguridad de red y campañas completas de 60–80 h, estabilidad Android real, batería y temperatura. Voz sigue aplazada.

No se promete ausencia de errores. La guía `GUIA-IA-MOVIL.md` permite probar la conexión local experimental, no acredita que funcione ya en un teléfono concreto. Hacer copia de las partidas antes de actualizar. El modo LAN debe usarse únicamente en una red de confianza.
