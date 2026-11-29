# Dime con quién · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-11-29 | v1a.mp3 | v6-mini (gratis) | — | pasable; se guardó solo la toma A |

**Estilo final que mostró Suno** (Suno lo reescribe en cada toma; copiarlo de la página de la canción):
- v1a: Peruvian cumbia with a warm natural live-band mix; clean electric lead guitar and warm synth melodies answer the vocal over timbales, congas, güiro, and round electric bass; minor-key 100 BPM sway; raw, tearful mid-register male vocals with call-and-response backing voices, layered octave doubles, and a belted hook

**Al archivo (2026-11-29):** el usuario la pasó al archivo porque el catálogo ya tiene varias cumbias (Mentira, No me sale y, pronto, Llegaste tarde, que merece más el lugar). No es por la toma: es para no cargar la galería con un mismo género.

## Qué escuchar en la primera generación
- **La instrumental (lo que se prueba):** es el mismo estilo de Llegaste tarde, que gustó. ¿Sale igual de bien o Suno la cambió? Compararla con aquella.
- **La voz:** ¿canta con dolor, a pleno en el gancho? Si es apagada o medio hablada, se descarta la toma.
- **El arco:** ¿crece hacia el estribillo o va arriba todo el tiempo?
- **Modo, tempo y duración:** pedidos en menor, 100 BPM y ~3:00.

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

| | v1a | Mentira v1a (comparación) |
|---|---|---|
| Duración | 2:59 | 3:00 |
| Tempo | 99 BPM | 96 BPM |
| Tonalidad | Sol menor (0.85) | Re menor (0.81) |
| Brillo | 3144 Hz | 3094 Hz |
| Densidad rítmica | 4.9 ataques/s | 4.6 ataques/s |
| Energía | ▇ █ ▇ █ █ █ █ █ | ▆ █ █ █ █ ▇ █ █ |

## Qué se rescata
- **El estilo de Llegaste tarde es reproducible:** pedido en menor, 100 BPM y ~3:00, salió en menor, 99 BPM y 2:59, y Suno lo describió casi con nuestras palabras. Sirve como receta base de cumbia sentimental en v6-mini.
- **Suno vuelve a añadir coros de respuesta y dobles de octava** sin pedirlos, como en No me sale: en la cumbia parece salir siempre. Confirma lo que dice la guía: no son el problema en sí, depende de cómo salen.
- **La energía es plana:** arranca casi al máximo y no baja, igual que Mentira. El estilo no deja hueco para un arco; en la próxima cumbia, probar una intro y un primer verso más sobrios (`[Verse 1 - restrained]`) o un *break* antes del último estribillo.
- **Mismo sonido, distinta canción no basta:** con la instrumental idéntica, la canción depende solo de la letra y la melodía, y quedó en «pasable». Para que una cumbia nueva gane su sitio, que cambie algo audible (tempo, instrumento líder o voz).

## Ajustes pendientes
- Ninguno: queda en el archivo.
