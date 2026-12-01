# Same Pose · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-12-01 | v1a.mp3 | v6-mini (gratis) | — | la favorita. Mejor que Still One; gustó el coro de *same pose, same place*. Exagera los efectos de voz: repite el final de algunas palabras y hace efectos de boca de más |
| 2026-12-01 | v1b.mp3 | v6-mini (gratis) | — | bien también, pero se distorsiona un poco más |

**Favorita: v1a**

**Valoración del usuario (2026-12-01):** de las dos K-pop, es la que se queda: «esta está mejor». Las dos tomas están bien para el género, con la A por delante. Lo mejorable: los efectos de voz, y que todavía se puede refinar.

**Estilo final que mostró Suno** (Suno lo reescribe en cada toma; copiarlo de la página de la canción):
- v1a: K-pop, lo-fi warm production with soft tape grain and subtle saturation; wistful nostalgic minor-key pulse at 128 BPM Baltimore club beat; airy breathy female vocals in a high, light upper register, clipped rhythmic staccato phrasing, gentle unison hooks, Korean lyrics with English phrases; chopped kicks and claps, soft warm synth pads, muted electric piano; doubled vocals lift the final chorus
- v1b: K-pop, low, dark lower-register female vocals, airy breathy verses that rise to a powerful full-voice belt, gentle unison hooks and Korean lyrics with English phrases; 128 BPM Baltimore club beat in minor key, wistful nostalgic; lo-fi warm production keeps the vocal close in the mix; chopped kicks and claps, soft warm synth pads, muted electric piano

## Qué escuchar en la primera generación
- **El ritmo:** ¿se oye el Baltimore club (bombos picados y palmas, como de club), o Suno lo aplana a un pop genérico de cuatro por cuatro?
- **La voz:** aireada y dentro de la mezcla. Si sale un coro de voces amplio o con brillo de balada, se descarta: fue lo que sonó «a canción evangélica» en la cumbia.
- **El ánimo:** nostalgia contenida, no tristeza de balada.
- **El final:** ¿*보고 싶어* («te extraño») se canta suave, como una confesión?
- **Tempo, modo y duración:** pedidos a 128 BPM (se esperan unos 130), en menor y ~3:00.

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

| | v1a | v1b |
|---|---|---|
| Duración | 3:00 | 2:59 |
| Tempo | 129 BPM | 129 BPM |
| Tonalidad | La# menor (0.77) | Fa menor (0.67) |
| Brillo | 2450 Hz | 2429 Hz |
| Densidad rítmica | 4.0 ataques/s | 3.6 ataques/s |
| Energía | ▄ ▅ ▇ ▆ ▆ ▆ █ ▆ | ▄ ▅ ▇ ▆ ▇ ▇ █ ▆ |

**Letra sincronizada:** las dos tomas. En v1a encaja de principio a fin. En v1b, *너도 그래?* del segundo estribillo cae pegado a la estrofa final (Suno alargó el instrumental), y la segunda estrofa va más apretada; el resto encaja.

## Qué se rescata
- **Salió como se pidió:** menor, 129 BPM, 3:00, una mezcla más oscura que Still One (unos 2450 Hz frente a 2750) y una energía que crece hacia el final, en las dos tomas.
- **Los efectos de voz los puso Suno:** en v1a añadió *clipped rhythmic staccato phrasing*, que no pedimos. Lo más probable es que de ahí salgan las repeticiones del final de las palabras: los cortes de voz (*vocal chops*) son típicos del Baltimore club y del K-pop que lo usa. Es una hipótesis.
- **v1b, la voz que se fuerza:** Suno le puso *low, dark lower-register* y *powerful full-voice belt*. Es lo que más se distorsiona: otra vez, *powerful* y *belt* sacan la voz de la mezcla.
- **Funcionó:** el coro en unísono de *same pose, same place* (*gentle unison hooks*), la voz aireada en la mezcla y la producción *lo-fi*, cálida.

## Ajustes pendientes
- Si se hace una v2: pedir *smooth flowing phrasing* para quitar los cortes de voz, sin tocar el resto. No es urgente: está en el catálogo tal cual.
