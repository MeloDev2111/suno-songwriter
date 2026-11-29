# Llegaste tarde · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-11-29 | v1a.mp3 | v6-mini (gratis) | — | la que más se rescata; algo más aceptable que Dime con quién, aunque el usuario duda entre las dos |
| 2026-11-29 | v1b.mp3 | v6-mini (gratis) | — | pierde mucho la identidad de cumbia peruana |

**Favorita: v1a**

**Al archivo (2026-11-29), con Dime con quién:** al escuchar las tomas, al usuario le pareció que a las dos cumbias les falta cumbia peruana: sobra guitarra eléctrica y hay instrumentos poco comunes en el género. Lo más mejorable es la voz: suena muy procesada, casi a canción evangélica (su exageración). Pidió investigar el género y dejar lista una cumbia nueva: *Te quedaste*. Puede cambiar de opinión al revisarlas con más calma.

**Valoración del usuario (2026-11-29):** le gustó la instrumental, y su dirección (guitarra y sintetizador del norte, 100 BPM) se mantiene para la siguiente cumbia, *Dime con quién*. El cambio de letra de la segunda versión no hacía falta: la imagen del engaño era una indicación para el sentimiento de la voz, no para la letra. Las tomas, el usuario las pasa más adelante.

**Estilo final que mostró Suno** (Suno lo reescribe en cada toma; copiarlo de la página de la canción):
- v1a: Peruvian cumbia, 100 BPM steady dance sway, live-band arrangement with a warm natural mix, raw tearful mid-register male vocals in Spanish with crooning legato phrasing, a touch of slapback echo, and a belted hook; clean electric lead guitar answers the voice alongside warm synth melodies, timbales, congas, güiro, and round electric bass
- v1b: Peruvian cumbia, raw tearful mid-register male vocals with a crying ache, call-and-response backing voices and belted hook; live-band performance with a warm natural mix; minor-key 100 BPM dance groove; clean electric lead guitar answering the voice, warm synth melodies and soft chorus harmony pads over timbales, congas, güiro and round electric bass

## Qué escuchar en la primera generación
- **El sonido (lo que se prueba):** sin metales, con guitarra y sintetizador respondiendo a la voz. ¿Suena a cumbia peruana del norte, o se fue a cumbia colombiana, a cumbia andina o a norteño mexicano con acordeón?
- **La voz (lo que pidió el usuario):** ¿canta con dolor de verdad, a pleno en el gancho? ¿El *crying ache* suena a llanto cantado o a artefacto? Si es apagada o medio hablada, se descarta la toma.
- **El arco:** ¿crece hacia el estribillo o va arriba todo el tiempo?
- **Modo, tempo y duración:** pedidos en menor, 100 BPM y ~3:00.

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

| | v1a | v1b |
|---|---|---|
| Duración | 2:59 | 2:59 |
| Tempo | 99 BPM | 99 BPM |
| Tonalidad | Fa mayor (0.70) | Sol menor (0.80) |
| Brillo | 3111 Hz | 3042 Hz |
| Densidad rítmica | 5.4 ataques/s | 5.2 ataques/s |
| Energía | ▇ ▇ ▇ ▇ █ █ ▇ █ | ▆ ▇ ▇ ▇ ▇ █ █ █ |

## Qué se rescata
- **Las medidas no explican la diferencia:** tempo, duración y brillo casi iguales en las dos tomas (y en Dime con quién). Lo que el usuario oyó (la guitarra, la voz) está en el arreglo y el timbre, no en las cifras.
- **El estilo que reescribe Suno delata el problema:** pedimos la guitarra eléctrica al frente y Suno la mantuvo como protagonista (*clean electric lead guitar answers the voice*). Para la voz añadió por su cuenta *crooning legato*, *slapback echo* y, en v1b, *soft chorus harmony pads*: el brillo de balada que al usuario le sonó a canción evangélica.
- **v1a salió en mayor** (confianza 0.70) aunque se pidió menor; v1b, en menor. Quizá por eso v1a se oye menos sufrida.
- **Lección para la siguiente cumbia (Te quedaste):** teclado y metales al frente en vez de guitarra, voz seca y al frente, y nada de palabras de balada (*crooning*, *belting*).

## Ajustes pendientes
- Ninguno: queda en el archivo.
