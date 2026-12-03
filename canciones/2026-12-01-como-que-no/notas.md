# Como que no · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-12-02 | v1a.mp3, v1b.mp3 | v6-mini (gratis) | — (por el MCP, sin `controls`; Male, 180 s) | muy buen resultado, mucho mejor que Que se entere: se queda, quizá como recomendada 4. Todavía hay detalles que mejorar |

**Favorita: v1a** (2026-12-03: el usuario prefiere la que bajó como «B»).

**Tomas** (por el MCP; el estilo de los metadatos es igual al prompt en las dos):
- v1a: `a1bebc34-0f7c-49b7-af5e-ee018a7056bc` · 179.48 s · análisis de Suno: 99.9 BPM, La♭ menor, 4/4, reguetón
- v1b: `96fe14f1-be21-4db6-9cdb-17e03af704c4` · 179.60 s · análisis de Suno: 97.9 BPM, Si♭ menor, 4/4, reguetón con *rap delivery* y *beat loop*

**Cuál es cuál:** los archivos bajados de la web venían cruzados: la «A» es v1b y la «B» es v1a. Por la duración no se distinguían (las dos miden 179.5–179.6 s). Lo decidieron los cortes de sección del análisis de Suno: v1a cambia a los 10.24 s y v1b a los 11.08 s, y la letra sincronizada entra en 10.3 s en la «B» y en 11.1 s en la «A». El resto de las secciones también encaja.

## Qué escuchar en la primera generación
- **La voz (lo que se prueba):** con autotune, ¿suena a urbano actual o sigue sonando a IA? Copiar el estilo que muestre Suno: si añade *crooning*, *legato*, *smooth*, *silky*, *belt* o *powerful*, esa es la pista.
- **¿Suena a sesión?** Arranque casi sin base y caída fuerte en `[Beat Drop]`, con 808 y un *riff* de sintetizador. Si se va a house a cuatro o a pop latino genérico, como Que se entere, se descarta.
- **El puente:** ¿vuelve a quedarse casi sin base?
- **Tempo y duración:** pedidos a 100 BPM y ~3:00.

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

| Toma | Tempo | Tonalidad (librosa) | Brillo | Densidad | Energía (inicio → final) |
|---|---|---|---|---|---|
| v1a | 99 BPM | C# mayor (0.81) | 2056 Hz, equilibrado | 3.4 ataques/s | ▄ ▇ ▇ ▆ ▆ █ █ ▇ |
| v1b | 99 BPM | F menor (0.70) | 1961 Hz, equilibrado | 3.8 ataques/s | ▄ ▆ ▆ ▇ ▅ █ ▆ █ |

La tonalidad de librosa no coincide con la de Suno en ninguna de las dos tomas (La♭ menor y Si♭ menor según Suno). Es el segundo caso después de Always Good, y otro dato para el pendiente de revisar las lecciones de «salió en mayor».

## Ajustes pendientes
-
