# へたくそ · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-11-29 | v1a.mp3 | v6-mini (gratis) | — | la favorita; tiene partes que gustaron |
| 2026-11-29 | v1b.mp3 | v6-mini (gratis) | — | gustó menos que la A |

**Favorita: v1a**

**Valoración del usuario (2026-11-29):** nota una mejora clara en las canciones en japonés y en este género; la receta va por buen camino. Todavía le suena algo genérica, pero al escucharla hay partes que funcionan, sobre todo en la A.

**Estilo final que mostró Suno** (Suno lo reescribe en cada toma; copiarlo de la página de la canción):
- v1a: Japanese indie rock, high, light, hushed male upper-register vocals, hoarse and close-mic; small-room live recording with tape saturation; clean jangly guitars swelling into warm chorus fuzz, loose live drums, melodic bass; restless minor-key 132 BPM drive
- v1b: Japanese indie rock, warm mid-range hoarse male vocals with crooning legato phrasing, restless 132 BPM minor-key pulse; small-room live recording with tape saturation; clean jangly guitars blooming into warm chorus fuzz, loose live drums, melodic bass

## Qué escuchar en la primera generación
- **El género:** ¿suena a banda indie de sala, cruda, o se va al anime rock brillante y denso?
- **El contraste:** ¿las estrofas suenan limpias y el estribillo con fuzz? ¿El puente baja de verdad?
- **La voz:** pedida ronca y dentro de la mezcla. ¿Se nota la IA?
- **Pronunciación:** 叫んでる (さけんでる), 錆びてる (さびてる), 押さえた (おさえた), 体育館 (たいいくかん), 会議 (かいぎ). Si falla alguna, pasarla a hiragana en `suno.md`.
- **Modo, tempo y duración:** pedidos en menor, 132 BPM (se esperan unos 140) y ~2:35.

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

| | v1a (favorita) | v1b |
|---|---|---|
| Duración | 2:35 | 2:34 |
| Tempo | 136 BPM | 129 BPM |
| Tonalidad | Sol# mayor (0.89) | Fa# menor (0.85) |
| Brillo | 2548 Hz | 2740 Hz |
| Densidad rítmica | 2.9 ataques/s | 2.4 ataques/s |
| Energía | ▆ ▇ ▇ ▇ ▇ █ █ █ | ▆ ▇ ▇ █ █ ▇ █ █ |

## Qué se rescata
- **La receta funcionó en japonés con voz masculina:** junto con Always Good (inglés, voz femenina), confirma la receta vigente en las dos mitades de la prueba.
- **El tempo casi no se aceleró:** se pidieron 132 BPM (esperando unos 140) y salieron 136 y 129. Con pocas capas y sin palabras de intensidad, v6-mini no empujó el tempo. El margen de 10 BPM quizá sobre en el rock de sala.
- **La favorita contradice dos reglas:** según Suno, la voz va en registro alto, susurrada y muy cerca del micrófono (no en registro medio), y el análisis la da en mayor (con confianza 0.89) aunque se pidió menor. Que la voz suene íntima y ronca parece pesar más que el registro.
- **La B volvió a tener *crooning legato*** (canto ligado de balada), lo mismo que Suno añadió en Llegaste tarde. Gustó menos, pero no basta para culpar a esa marca: en Llegaste tarde la favorita también la llevaba.
- **Letra sincronizada:** en la A, la primera estrofa empieza al segundo 1 y el primer estribillo a los 15 s; en la B, la estrofa empieza a los 15 s. Puede que la A arranque cantando sin intro, pero no está comprobado de oído.

## Ajustes pendientes
- Ninguno por ahora. Si se itera, partir de la A y buscar lo genérico en la melodía del estribillo.
