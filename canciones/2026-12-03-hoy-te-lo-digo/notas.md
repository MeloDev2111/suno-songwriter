# Hoy te lo digo · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-12-03 | v1a.mp3, v1b.mp3 | v6-mini (gratis) | — (por el MCP, sin `controls`; Male, 180 s) | aceptable, con cosas que afinar. Buen trabajo en la base y el beat. La B suena más natural; la A tiene detalles en la voz que delatan la IA |

**Favorita: v1b** (2026-12-03). Solo la v1b lleva letra sincronizada (decisión del usuario, para ahorrar).

| Toma | Tempo | Tonalidad (librosa) | Brillo | Densidad | Energía (inicio → final) |
|---|---|---|---|---|---|
| v1a | 185 BPM (el doble: Suno da 94) | D# mayor (0.70) | 2089 Hz | 4.1 ataques/s | ▄ ▆ ▆ ▇ ▆ █ ▆ ▇ |
| v1b | 96 BPM | F mayor (0.85) | 2117 Hz | 3.9 ataques/s | ▃ ▅ ▇ ▇ ▇ ▇ █ ▆ |

**Cuál es cuál:** la «A» de la web mide 179.59 s y la «B», 179.21 s, frente a los 179.56 y 179.16 s del MCP. El mp3 solo añade tiempo, así que no podían ir cruzadas. Lo confirma la tonalidad: Suno da Fa mayor para la v1b, igual que librosa para la «B» (La♭ mayor para la v1a).

**Tomas** (por el MCP; la A es la primera que devolvió Suno; el estilo de los metadatos es igual al prompt en las dos):
- v1a: `a21017c9-8a16-4911-8f72-b8b0a6b6b4cd` · 179.56 s · análisis de Suno: 94 BPM, La♭ mayor, reguetón
- v1b: `438149d2-1e4e-4156-9c72-48d81e88fdf8` · 179.16 s · análisis de Suno: 95.2 BPM, Fa mayor, reguetón

## Qué escuchar
- **La letra (lo que se prueba):** ¿suena menos repetitiva que Repítela sin perder el gancho? ¿Se entiende el humor de la autocorrección (*te juro que lo aguanto… mentira*)?
- **El estilo, el mismo de Repítela:** ¿se repite lo que gustó de su v1b? La voz con autotune, ¿sigue sin sonar a IA?
- **El final:** ¿se oye el cambio de *Hoy te lo digo* a *Ya te lo dije*?

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

## Ajustes pendientes
-
