# Paquete de una canción

Cada canción vive en su propia carpeta:

```
canciones/AAAA-MM-DD-slug-del-titulo/
├── suno.md            ← SOLO lo que se pega en Suno: título, estilo, opciones avanzadas, letra
├── traducciones.md    ← traducción al español y al inglés (+ hiragana/romaji si es japonés)
├── inspiracion.md     ← referencias, rasgos de estilo, tema, decisiones (sin letras ajenas)
├── notas.md           ← registro del usuario: qué salió en Suno, ajustes
└── audio/             ← versiones descargadas de Suno (v1a.mp3, v1b.mp3, v2a.mp3...)
```

- Se crea copiando `plantillas/` y rellenando los `{{...}}`.
- El slug va en minúsculas y sin tildes; si el título no es latino, se usa el romaji o la traducción: `2026-11-07-yoru-no-kaze`.
- `suno.md` debe poder copiarse tal cual: nada de comentarios dentro de los bloques.
- Si se itera la letra o el estilo, `suno.md` siempre contiene **la versión vigente**; los cambios importantes se anotan en `notas.md`.
- Las traducciones cubren siempre español e inglés (salvo el idioma original). Para alfabetos no latinos, también la romanización (japonés: bloques **Hiragana** y **Romaji**; coreano: bloque **Romanization**, con la romanización revisada). En `traducciones.md`, el idioma va como `Idioma original: coreano` (o `japonés`), y la web y la sincronización lo reconocen.
- Al salir las tomas, se valoran con la lista por toma de `guia-suno.md` (*Evaluar las tomas*). El análisis de Suno, solo ante dudas de género o compás, o en experimentos, resumido en `notas.md`.
- Tras guardar audios, analizarlos con `uv run herramientas/analizar_audio.py --save audio/<archivo>` (deja el `.analysis.json` que muestra la web).
- Tras guardar audios o una canción nueva, regenerar la web: `uv run herramientas/build_web.py`.
- **Letra sincronizada (solo la favorita,** desde el 2026-12-03, a propuesta del usuario; las demás tomas se ven por secciones**):** `uv run herramientas/sincronizar_letra.py audio/<archivo>` alinea la letra de `suno.md` con la toma y deja `<archivo>.lyrics.json`. La build acota los versos que se comen un instrumental y empareja el hiragana de `suno.md` con el kanji de las traducciones. Revisar lo que imprime: varias líneas pegadas en el mismo segundo, o el aviso *failed to align*, indican una parte cantada fuera del guion; probar `--model medium` y, si sigue mal, borrar el `.lyrics.json` (la web vuelve a la vista por secciones).
- Los audios conservan la etiqueta de Suno (toma A = `v1a`, B = `v1b`). Cómo se sabe cuál es cuál, en `guia-suno.md` (*Toma A y toma B*). La toma favorita del usuario se anota en `notas.md` como `**Favorita: v1b**`, y la web la pone primero.
- **Niveles en la web:** recomendadas (`- **Recomendada:** N · toma`, máximo 3), catálogo (por defecto) y archivo (`- **Estado:** archivo` en `inspiracion.md`). El archivo es una sección plegada al final del inicio: se puede escuchar, pero *Play all* y siguiente/anterior la saltan. Lo que va al archivo lo decide el usuario. No se borran paquetes ya generados: llevan lecciones, y borrar audios no aligera el repo porque quedan en el historial. Solo se descarta lo que nunca se generó.
- Si la canción es de un artista (`artistas/`), `inspiracion.md` lleva `- **Artista:** <slug>`, el estilo parte del *Sonido fijo* del artista, y la canción se añade a su tabla de canciones.
- En `inspiracion.md`, el campo **Género** es una etiqueta corta en inglés (p. ej. `dream pop`): la web la usa para filtrar.
- Los audios generados en Suno van a `audio/` y sí se versionan. Se bajan con el MCP de Suno si hay créditos de descarga, o desde la web si no los hay (ver `guia-suno.md`, *Generar y descargar con el MCP de Suno*). Mientras esté vacía, `audio/` lleva un `.gitkeep`.
- Si en `suno.md` una palabra va en hiragana por pronunciación, en `traducciones.md` va con su kanji y una nota al principio.
- Al crear o importar una canción, se actualizan los pendientes de `docs/decisiones.md` y se hace commit.
