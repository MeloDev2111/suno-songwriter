# Still One · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-12-01 | v1a.mp3 | v6-mini (gratis) | — | aceptable; la que más gustó |
| 2026-12-01 | v1b.mp3 | v6-mini (gratis) | — | aceptable, por debajo de v1a |

**Favorita: v1a**

**Al archivo (2026-12-01):** el género sale aceptable, con margen para mejorar, pero no se parece en nada a la referencia (*TT*), y el gancho *still one* se repite demasiado. Para el usuario, el problema es más de letra que de sonido. De las dos K-pop se queda Same Pose, que salió mucho mejor.

**Estilo final que mostró Suno** (Suno lo reescribe en cada toma; copiarlo de la página de la canción):
- v1a: K-pop dance-pop, playful lovesick sway at 126 BPM, a minimal electro beat riding a steady deep house pulse, choppy snares, funky synth stabs and warm synth strings; warm soft mix; sweet airy female vocals trade low, dark lower-register Korean lines, then stack harmonies on the cute chant-like English hook
- v1b: K-pop dance-pop, warm soft mix with crisp, separated accents; minimal electro beat on a steady deep house pulse, choppy snares, funky synth stabs and warm synth strings; sweet airy female vocals trade clipped, rhythmic staccato lines in a high, light upper register, with playful lovesick Korean lyrics and a cute chant-like English hook; 126 BPM dance groove

## Qué escuchar en la primera generación
- **¿Suena a K-pop de grupo?** Voces que se turnan, base de *deep house* entrecortada y gancho coreable. Si sale una sola voz de principio a fin, no es grave; si se va a EDM con *drop* o a rap, se descarta.
- **La voz:** dulce y aireada, pero ¿suena metálica o demasiado brillante en los agudos? Es donde más se nota la IA en el pop.
- **El gancho:** ¿*still one* se oye claro y se queda en la cabeza?
- **Pronunciación:** el coreano no lo puede juzgar el usuario de oído. Mirar si la letra sincronizada encaja; si una línea entera se desplaza, puede ser una palabra mal cantada.
- **Tempo y duración:** pedidos a 126 BPM (se esperan unos 130) y ~3:00.

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

| | v1a | v1b |
|---|---|---|
| Duración | 3:00 | 2:59 |
| Tempo | 129 BPM | 129 BPM |
| Tonalidad | Sol menor (0.84) | Sol menor (0.69) |
| Brillo | 2706 Hz | 2783 Hz |
| Densidad rítmica | 3.9 ataques/s | 3.9 ataques/s |
| Energía | ▇ ▇ ▇ ▇ █ ▇ █ ▇ | ▅ ▇ █ ▇ █ ▇ █ ▇ |

## Qué se rescata
- **El sonido salió como se pidió:** Suno copió casi palabra por palabra el estilo (*deep house*, *choppy snares*, *synth stabs*, cuerdas) y el tempo quedó en 129, cerca de los ~130 de la referencia. Que no se parezca a *TT* no viene de los instrumentos.
- **Salió en menor, y v1a con voces graves y oscuras** (*low, dark lower-register*). *TT* es juguetona y luminosa; no fijamos el modo porque no encontramos su tonalidad, y *lovesick* pudo pesar más que *playful*. Es la diferencia audible más probable con la referencia (hipótesis, sin audio de *TT*).
- **El gancho, gastado:** *still one* sale 17 veces en la letra (y *one*, 35). *TT* engancha por repetición, pero de un sonido corto dentro de frases que cambian; aquí la frase entera se repite hasta perder la gracia.
- **Gustó la toma que cambia:** v1a alterna voces graves en las estrofas con armonías en el gancho, y v1b va aguda y entrecortada de principio a fin. Coincide con el patrón de la guía: gana la toma que tiene contraste dentro de la canción.

## Ajustes pendientes
- Ninguno: queda en el archivo.
