## v41.81 — ARCADE WORLD 404 · 27 de diciembre de 2026

- Nueva ficha de salón recreativo virtual 3D con entrada a videojuegos, catálogo y distintas salas. Enlaces al juego publicado y al repositorio.
- Portada horizontal cinematográfica 1280 × 720 y carátula vertical 1024 × 1536 originales en SVG autónomo. Arte conceptual, no captura del juego.
- Se preservan las 176 carátulas e imágenes previas. Versionado de PWA y aplicación sincronizado. El proyecto sigue en fase de desarrollo, no GOLD.

## v41.80 — THE LAST SIGNAL 404 · 27 de diciembre de 2026

- Nueva ficha Alpha 0.5 y dos ilustraciones vectoriales provisionales; se conservan las imágenes anteriores.

## v41.79 — LA GARRIGA VICE 404 · 18 de diciembre de 2026

- Nueva ficha del mundo abierto urbano RC4.0 con callejero OpenStreetMap, conducción, garaje, tráfico y actividades en progreso.
- Nueva portada 1280 × 720 y carátula 1024 × 1536 en SVG de arte conceptual original, sin utilizar capturas del juego como si fuesen arte terminado.
- Preservadas todas las portadas, carátulas y fichas anteriores (se comprueban hashes de Git antes de fusionar). Caché PWA y versiones sincronizadas. No se afirma GOLD ni equivalencia visual con el juego.

## v41.78 — NIGHT PATROL 404 · 15 de diciembre de 2026

- Nueva ficha de la edición web de terror rural y cósmico, Blackwood County, 1987. Dos ilustraciones vectoriales originales para el portal: panorámica 1280 × 720 y carátula 1024 × 1536, no capturas del juego.
- 164 aplicaciones previstas; fichas y recursos gráficos anteriores intactos, caché bajo demanda y versiones sincronizadas. La aceptación física y GOLD del juego no se certifican.

## v41.77 — THE LAST ECLIPSE 404 · 12 de diciembre de 2026

- Nueva ficha de aventura gótica en primera persona. Portada panorámica 1600 × 900 y carátula vertical 1024 × 1536, copias locales del arte original del juego (`art/portada.jpg` y `art/cover.webp`), sin recortes ni pérdida de calidad.
- Se preservan todas las fichas y carátulas anteriores. Versión y caché sincronizadas; 163 aplicaciones previstas. Enlace al repositorio mientras Pages no esté verificado.

## v41.76 — THE DROWNED LIGHT 404 · 11 de diciembre de 2026

- Nueva ficha de terror cósmico 2D ambientada en Blacktide (1936), con portada panorámica y carátula vertical autónomas basadas en el arte original del juego (`assets/cover-wide.jpg` y `assets/cover-portrait.jpg`).
- Se conservan las fichas y recursos gráficos anteriores; caché bajo demanda y versiones sincronizadas. GitHub Pages cuenta con un despliegue previo correcto; la última ejecución puede estar pendiente.

## v41.75 — HOLLOW KINGDOM 404 · 10 de diciembre de 2026

- Nueva ficha de The Gods Beneath the Stone; portada panorámica 1280 × 720 y carátula vertical 1024 × 1536, composiciones editoriales a partir del arte del propio juego (`art/cover.png`, blob `896cd653ded863aab6948d67a4bf7883f5d83d81`). SVG autónomos, sin peticiones externas, con tipografía y encuadres específicos.
- 161 aplicaciones previstas (133 fichas base y 28 extensiones). Se conservan las fichas y recursos anteriores; caché bajo demanda, fecha y release sincronizadas.
- GitHub Pages del juego desplegado; no se certifica una partida completa ni pruebas de hardware.

## v41.74 — EVENT HORIZON 404 + ABYSSAL SIGNAL 404 · 8 de diciembre de 2026

- Dos fichas de juegos de terror espacial, con portada panorámica 1280 × 720 y carátula vertical 1024 × 1536 propias en SVG.
- EVENT HORIZON enlaza a GitHub Pages; ABYSSAL SIGNAL se cataloga como proyecto experimental y enlaza al repositorio mientras su publicación permanece bloqueada por la documentación de derechos.
- Se preservan las fichas y recursos previos. Release, fecha y caché PWA sincronizadas; portadas bajo demanda.

## v41.70 — SWARM-404 ENGINE · 6 de diciembre de 2026

- Nueva ficha de Complete Web Edition, portada panorámica 1280 × 720 y carátula vertical 1024 × 1536 originales en SVG. Ambas accesibles desde el catálogo.
- Se preservan las fichas y carátulas anteriores. Versión y caché PWA sincronizadas.
- Web heurística local-first; Desktop RC18 y localización parcial documentados. No se afirma GOLD global.

## v41.68 — 2026-12-05

- GAME-STUDIO-404 PRO: ficha de aplicación de escritorio, portada vectorial, enlaces a la web y repositorio.
- Actualización coordinada de la release y caché PWA. No se modifican las carátulas existentes.

# Changelog

## v41.54 · ECHO-404 — 22 de noviembre de 2026

- Incorporado ECHO-404, Command Center para reuniones, notas, decisiones y tareas.
- Nueva portada cinematográfica PNG propia, manteniendo intactas las demás.
- Catálogo de 146 aplicaciones; release y PWA sincronizadas.
- Test de integridad de portada y ficha, con dependencia de servidor local documentada.

## v41.53 · ELDRITCH-404 — 15 de noviembre de 2026

- Incorporación del roguelite de acción y horror cósmico ELDRITCH-404.
- Portada cinematográfica JPG original optimizada para el catálogo.
- 145 aplicaciones, release y caché PWA sincronizadas.
- Prueba de registro único e integridad del JPEG.

## v41.52 · Limpieza selectiva y caché bajo demanda — 14 de noviembre de 2026

- Eliminados 14 SVG sustituidos y cinco scripts históricos no utilizados.
- Instalación PWA ligera: las carátulas se guardan al visitarlas, no durante la instalación.
- Auditoría de portadas huérfanas, scripts inactivos y tamaño del shell (umbral de advertencia: 5 MiB).
- Documentado el catálogo actual de 144 aplicaciones (116 base y 28 extensiones).
- Pruebas adaptadas para comprobar la caché bajo demanda y preservar las carátulas vigentes.

## v41.52 · Release Sync — 11 de noviembre de 2026

- Unificado el recuento del catálogo en 140; el ticker obtiene el número directamente de `assets/data.js`.
- Sincronizadas la release visible, las URL versionadas y el registro del Service Worker en v41.52.
- Renovada la caché PWA a `v41-52-release-sync` y actualizada la fecha de novedades.
- Corregida la prueba del catálogo y añadidas comprobaciones para evitar divergencias futuras.


## v41.24 · Catalog Controls Hotfix

- Corregido el salto al inicio al cambiar tecnología, orden o vista.
- Los filtros y el selector de vista actualizan solo `#catalog-content` en lugar de reconstruir todo `#app`.
- Se conserva explícitamente la posición de scroll durante la actualización parcial.
- Sincronizados estados `aria-pressed`, selectores y botón de limpiar filtros.
- Cache busting y Service Worker renovados a v41.24.

## v41.23 · Night Shift 404

- Añadido Night Shift 404 al catálogo, con portada local 640×360, metadatos y enlace al juego narrativo.
- Renovada la caché PWA para incluir la nueva portada.

## v41.22 · QUINQUI 404

- Añadido QUINQUI 404 al catálogo, con enlace, metadatos y portada editorial local.
- Renovadas las rutas versionadas y la caché PWA para entregar la nueva ficha.

## v41.21 Stable Catalog Restore — restauración validada

- Restaurada la base v41.11, confirmada como estable en PC e iPhone.
- Renovadas las rutas versionadas y la caché PWA para evitar servir artefactos de releases posteriores.

## v41.11 Clean Catalog — revisión preparada

- Retirada la barra de búsqueda del catálogo para eliminar una interacción redundante y frágil.
- Se conservan los filtros, la ordenación y el buscador universal del portal.

## v41.10.1 Release Audit — revisión preparada

- Sincronizada la versión del paquete y la versión visible del portal con la release v41.10.
- Permitido el envío nativo del buscador mediante `form-action 'self'` sin relajar el resto de la CSP.
- Endurecido el service worker para que solo la navegación del shell pueda refrescar `index.html` en caché y para ignorar recursos fuera de su scope.
- Añadidas regresiones automáticas para CSP, versionado y protección del shell offline.

## v41.10 Native Fallback — revisión preparada

- La X de cada ficha tiene destino HTML nativo sin el parámetro app, además del cierre instantáneo por JavaScript.
- El buscador es un formulario nativo con campo buscar, compatible con el teclado virtual y con envío estándar.

## v41.9 Interaction Reset — revisión preparada

- Renovada la ruta del service worker y la caché PWA para reemplazar de forma inequívoca la versión anterior.
- El cierre de ficha se resuelve desde eventos persistentes de puntero y clic.
- El buscador principal escucha entrada, cambio y búsqueda desde un único controlador persistente.

## v41.8 Cache Bust — revisión preparada

- Versionadas las rutas de JavaScript y CSS para evitar que Safari conserve el comportamiento anterior.

## v41.7 Interaction Fix — revisión preparada

- Cierre inmediato de fichas, con historial sincronizado después.
- Buscador reforzado para teclado de escritorio y teclado virtual de iPhone.

## v41.6 Close Control Polish — revisión preparada

- Ajustado el centrado óptico del glifo “×” dentro del botón de cierre.

## v41.5 Cover Polish — revisión preparada

- Corregido el recorte y desplazamiento aparente de portadas reales dentro de las fichas.
- Separado el encaje de miniaturas (`cover`) del encaje del modal (`contain`).
- Estabilizada la columna visual y reservada la zona de los controles superiores.

## v41.4 Modal Polish — revisión publicada

- Corregido el cierre de fichas para que responda al primer toque también en iPhone.
- Añadido bloqueo contra cierres duplicados y recuperación del historial.
- Centrada ópticamente la “×” dentro de un objetivo táctil de 48 × 48 px.
- Ajustado el centrado vertical del diálogo a la zona segura del viewport.

## v41.3 Lighthouse Final — revisión publicada

- Corregido el último contraste insuficiente detectado por Lighthouse en escritorio.
- Renovación de caché PWA para entregar el ajuste.

## v41.2 Lighthouse Polish — revisión publicada

- El medidor de exploración expone ahora semántica `progressbar` completa.
- Mejorado el contraste de los estados y firmas técnicas del catálogo.
- Renovación de la caché PWA para entregar los ajustes inmediatamente.

## v41.1 Visual Polish — revisión local

- Capturas reales para Biblioteca de Sueños, Tarot, Ouija, I Ching, FotoLibro Studio, Photo Studio OS, Calma Mental y Mi Recetario PRO.
- Optimización del icono PWA de 512 px: 433 KB → 118 KB.
- Renovación de la caché PWA y pruebas de release.

Los cambios relevantes del proyecto se documentan en este archivo.

## v41 Premium Universe — revisión local

- Añadida transición visual al cambiar entre mundos.
- Incorporado un mapa interactivo de los siete mundos y sus conexiones.
- Añadido modo presentación navegable con teclado y controles táctiles.
- Integrado un generador QR local en cada ficha, sin servicios externos.
- Renovada la caché PWA e incluido el generador QR para uso sin conexión.

## v40.3 Portadas Completas — revisión local

- Detectadas 42 fichas que conservaban el patrón visual genérico original.
- Aplicadas portadas únicas a todas las fichas genéricas o con capturas compartidas.
- Resultado: 52 portadas generadas y 42 composiciones originales conservadas.

## v40.2 Cover Polish — revisión local

- Sustituidas las portadas repetidas por composiciones visuales únicas y ligeras.
- Añadido texto alternativo descriptivo a las capturas reales.
- Mejorada la lectura de las portadas en móvil y en fichas ampliadas.

## v40.1 Final polish — revisión local

- Mejorada la estabilidad visual de imágenes y tarjetas para reducir saltos de diseño.
- Añadido modo reducido de desplazamiento cuando el sistema lo solicita.
- Refinados foco, targets táctiles, tipografía y áreas seguras para móvil.
- Añadida barra de herramientas del catálogo persistente durante la exploración.
- Aplicada carga diferida de secciones para reducir trabajo inicial.

## v40 Discovery Edition — revisión local

- Añadido progreso local de exploración del catálogo.
- Añadido manifiesto visual del Universo 404.
- Mejorado el panel de novedades y la lectura de descubrimiento.
- Esta iteración queda preparada para revisión antes de publicarse.

## v39 Cosmic Edition — revisión local

- Añadida una señal destacada en la portada para acceder rápidamente a una aplicación.
- Enriquecidas las tarjetas con plataforma, tecnología y acceso visual.
- Reforzada la jerarquía visual de la sección de novedades.
- Esta iteración es local y todavía no se ha publicado en GitHub.

## [38.2.0] — 2026-09-09

### Añadido

- Esquema de catálogo v2 con estado, disponibilidad, soporte offline, plataforma y tipo de entrega explícitos.
- Utilidades puras y comprobables para normalización y búsqueda.
- Pruebas automáticas del catálogo, búsqueda, estructura de release y service worker.
- Workflow de GitHub Actions con comprobación local y auditoría externa opcional.
- `.gitignore`, guía de contribución y política de seguridad.
- Chips individuales para identificar y retirar filtros activos.

### Cambiado

- La búsqueda actualiza solo el contenido del catálogo, sin reconstruir toda la interfaz.
- El buscador universal expone semántica de combobox/listbox y selección activa.
- Metadatos y mensajes distinguen datos catalogados, declaraciones offline y enlaces no verificados.
- El service worker aísla la limpieza por prefijo y evita acumular una copia HTML por cada URL de búsqueda.
- Aumentados los objetivos táctiles y mejorado el uso de safe areas en móvil.
- Eliminado el límite artificial de menos de 100 archivos del auditor.

### Corregido

- Riesgo de eliminar cachés de otras aplicaciones alojadas en el mismo dominio.
- Etiquetas ambiguas en proyectos que solo ofrecen repositorio.
- Foco inicial del diálogo de apariencia.
- El auditor excluye `.git` y `node_modules`, por lo que funciona igual en un ZIP, un clon local y GitHub Actions.

## [38.1.0] — 2026-09-09

- Normalización a siete mundos, correcciones de accesibilidad, historial, filtros, almacenamiento y manifest.

## [38.0.0] — 2026-09-05

- Incorporación de Caminos Malditos Sangrientos como aplicación 94.
