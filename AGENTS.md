# suno-songwriter · guía para agentes

Taller de composición: el usuario y la IA crean **canciones originales** y la IA entrega el input listo para Suno (título, estilo, letra) más las traducciones. Para generar, Claude envía el paquete a Suno por su **MCP oficial**, siempre con permiso del usuario porque gasta créditos. Pegarlo a mano en la web sigue valiendo. Plan gratis por defecto (ver `guia-suno.md`).

## Antes de hacer nada

Lee `docs/traspaso.md` (nota de la última sesión) y `docs/decisiones.md` (empieza por **Pendientes**, que es el estado actual y los próximos pasos), y luego el workflow del modo que toque.

## Modos

| Modo | Cuándo | Workflow | Skill |
|---|---|---|---|
| Referencias | el usuario trae canciones que le gustan (links, nombres o audios) | `docs/workflows/modo-referencias.md` | `/cancion-referencias` |
| Charla | el usuario trae un tema o quiere conversar | `docs/workflows/modo-charla.md` | `/cancion-charla` |
| Pista primero | el usuario parte de un género y quiere elegir el sonido antes de escribir (fase 1: **tour de sonido**) | `docs/workflows/modo-pista-primero.md` | `/cancion-pista-primero` |
| Importar | documentar una canción ya hecha en Suno | `docs/workflows/importar-cancion.md` | — |

Toda letra se escribe con `docs/workflows/oficio-letra.md`. En `guia-suno.md` se leen las reglas comunes, el perfil de voz y la ficha de la familia que toque; si la canción es de un artista, también su archivo en `artistas/`. Todos los modos terminan en un **paquete** (`docs/workflows/paquete-cancion.md`) y siguen `docs/workflows/guia-suno.md`.

## Reglas

- **No puedes escuchar audio.** Dilo con claridad. Con audios (de referencia o generados en Suno) ejecuta `uv run herramientas/analizar_audio.py <archivo>` para obtener medidas técnicas.
- **Reporta qué referencias pudiste recuperar** (✅ / ⚠️ / ❌) y pide lo que falte.
- **Letras ajenas:** se pueden leer enteras para analizarlas (Uta-Net desde Chrome, ver `modo-referencias.md`), pero nunca se guardan ni se citan en el repo, y la letra nueva no copia versos. No fuerces el acceso a sitios que bloquean bots.
- **Copyright:** nada de nombres de artistas en el prompt de estilo. Composición siempre original.
- **El usuario no habla japonés:** al mostrar un borrador, resume en español qué dice cada sección.
- `suno.md` contiene solo lo que se pega en Suno, siempre en su versión vigente.
- Traducciones: español + inglés siempre; japonés también con hiragana + romaji; coreano con la romanización revisada (bloque **Romanization**).
- No descargar audio de YouTube ni de otras plataformas; los audios los aporta el usuario.
- Idioma: documentación y conversación en español. **El código va en inglés** (nombres, comentarios y textos de la interfaz); las rutas del repo y el contenido de los paquetes siguen en español.

## Mapa

| Ruta | Qué es |
|---|---|
| `canciones/AAAA-MM-DD-slug/` | un paquete por canción |
| `plantillas/` | plantillas del paquete (y `tour.md`, la del tour de sonido) |
| `tours/AAAA-MM-DD-género/` | tours de sonido del modo pista primero: subestilos, ids de las instrumentales y elección |
| `referencias/` | audios de referencia (ignorados por git) |
| `herramientas/analizar_audio.py` | BPM, tonalidad, energía, brillo y densidad rítmica (librosa). Con `--save` escribe `<audio>.analysis.json` junto a la toma |
| `herramientas/sincronizar_letra.py` | sincroniza la letra de una toma por línea (stable-ts + Whisper, en local) y escribe `<audio>.lyrics.json`; la web resalta la línea que suena. Solo la toma favorita la lleva |
| `herramientas/build_web.py` | genera `web/data.js` y `web/covers/` (ignorados por git) a partir de los paquetes. Con `--out` arma el sitio publicado: una página por canción (`songs/<slug>/`) con su imagen para redes (`og/<slug>.png`) |
| `herramientas/fuentes/` | fuentes OFL con las que se dibujan las imágenes para redes |
| `web/` | web estática del taller (inicio, canción con letra y tomas, proceso). Se abre con doble clic en `web/index.html`, sin servidor |
| `web/og.png` · `web/og-card.html` | imagen para compartir en redes (1200×630) y la página con la que se genera (captura a ese tamaño) |
| `.github/workflows/pages.yml` | despliegue en GitHub Pages (`build_web.py --out _site`) en cada push a `main` |
| `docs/diseno-web.md` | dirección y reglas de diseño de la web: leer antes de tocar la interfaz |
| `docs/workflows/` | modos, paquete, oficio de la letra y guía de Suno |
| `docs/decisiones.md` | decisiones del proyecto |
| `docs/traspaso.md` | nota de traspaso entre sesiones (se reemplaza, no se acumula) |
| `artistas/` | identidades musicales ficticias (sonido fijo, rango de variación, temas); plantilla en `plantillas/artista.md` |
| `docs/workflows/historial-generaciones.md` | canciones borradas y lecciones de la guía anterior; no se lee por defecto |
| `docs/ideas.md` | banco de ideas para futuras canciones |
| `docs/banco-referencias.md` | referencias ya revisadas, agrupadas por estilo |
