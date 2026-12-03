# Sleep It Off · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-12-03 | v1a.mp3, v1b.mp3 | v6-mini (gratis) | — (por el MCP, sin `controls`; Male, 160 s) | aceptable; las dos tienen cosas rescatables y la voz está casi al mismo nivel (la A, algo más limpia). **Gana la B:** el coro pega más, el instrumental y el ritmo tienen más la vibra de la banda; en la A el coro se queda corto |

**Tomas** (por el MCP; la A es la primera que devolvió Suno; el estilo de los metadatos es igual al prompt en las dos):
- v1a: `6279d25e-2686-4b15-b726-3c8e386f4da3` · 159.96 s
- v1b: `8e730a19-a074-45cd-b0bb-a99cb147abfe` · 159.92 s

**Favorita: v1b** (2026-12-03). Solo la v1b lleva letra sincronizada.

**Cuál es cuál:** la «A» de la web mide 160.01 s y la «B», 159.96 s. Con el desfase habitual del mp3 (unas +0.04 s), la A es la v1a y la B es la v1b. Las secciones de Suno encajan mejor así: la v1b cambia de sección a los 32.2 y 72.7 s, y el estribillo de la «B» entra unos segundos después, tras el pre-estribillo. La tonalidad no decide: librosa da Sol mayor en las dos, y Suno da Mi menor para la v1a (su relativa) y Sol mayor para la v1b.

| Toma | Tempo | Tonalidad (librosa) | Brillo | Densidad | Energía (inicio → final) | Análisis de Suno |
|---|---|---|---|---|---|---|
| v1a | 129 BPM | G mayor (0.76) | 2831 Hz | 2.5 ataques/s | ▅ ▆ ▇ ▇ ▇ █ ▇ █ | 132.5 BPM, Mi menor, rock alternativo, *grunge* |
| v1b | 136 BPM | G mayor (0.82) | 2784 Hz | 1.9 ataques/s | ▅ ▆ ▇ ▇ █ █ █ █ | 132.7 BPM, Sol mayor, rock |

## Qué escuchar
- **¿Suena a Borrowed Face, la banda de Pinch Me?** Es lo que se prueba: el estilo que Suno escribió para Pinch Me v1a, usado tal cual por el MCP. La voz, ¿como en Move On v3? El ritmo, ¿como en Move On v2?
- **El ambiente psicodélico** (phaser, delay): ¿vuelve, después de quitarlo en Move On v3?
- **El gancho:** *(sleep it off)* con voces que responden, sin gritos.
- **El último estribillo:** ¿se oye el cambio de la luna al sol?

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

## Ajustes pendientes
-
