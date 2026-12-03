# Louder Than My Head · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-12-03 | v1b.mp3 | v6-mini (gratis) | — (por el MCP, sin `controls`; Female, 175 s) | aceptable: se nota la IA, pero mucho menos que en otros géneros nuevos. **El drop tarda demasiado** (el electro house suelta lo explosivo pronto), y *louder than my head* se repite de más (7 veces). Gustó más la voz de la A y la producción de la B (efectos, *drop*). **Se queda la v1b** |
| 2026-12-03 | — | v6-mini (gratis) | **v2:** el primer *drop* entra tras un intro y un *build-up* cortos, antes de la primera estrofa (hacia los 0:25). El gancho suena una vez por estribillo (3 en total) y los demás *drops* son instrumentales, sin outro cantado. Estilo y tema iguales | no gustó tanto: se descarta y `suno.md` vuelve a la letra de la v1 |

**Tomas** (por el MCP; la A es la primera que devolvió Suno; el estilo de los metadatos es igual al prompt en las dos):
- v1a: `e8045bd5-8ba3-4732-8894-949d8c6b167e` · 174.80 s
- v1b: `6776d815-8567-4715-af6b-92d5b4e053e8` · 174.72 s · análisis de Suno: 130 BPM, Si♭ menor (se pidió `major key`), electrónica con etiqueta *techno*

**Favorita: v1b** (2026-12-03). Sin letra sincronizada, por decisión del usuario: en el EDM, la voz va cortada y entre *drops*, y la alineación sería poco fiable. La web la muestra por secciones.

**Cuál es cuál:** el archivo mide 174.77 s, entre los 174.80 s de v1a y los 174.72 s de v1b. Como el mp3 solo añade tiempo, es la v1b, y así la nombró el usuario.

| Toma | Tempo | Tonalidad (librosa) | Brillo | Densidad | Energía (inicio → final) |
|---|---|---|---|---|---|
| v1b | 129 BPM | D# mayor (0.69) | 3068 Hz, brillante | 4.8 ataques/s | ▄ ▅ █ █ ▇ ▇ █ ▇ |

**Tomas v2** (por el MCP; mismo estilo):
- v2a: `783632e5-a233-4f48-bee3-9b22d440312b`
- v2b: `7ab2f40f-6fbf-4bbb-b284-c840a021bd21`

## Qué escuchar
- **¿Suena a IA?** Es lo que se prueba: el electro house es rápido, denso y brillante, justo lo que peor le sale a v6-mini. Si suena a IA, ¿es la voz o el *drop*?
- **Los *drops*:** ¿son instrumentales, con el sintetizador líder, o Suno los llena de voz?
- **La voz:** aireada y dentro de la mezcla; ¿se entiende el gancho *louder than my head*?
- **Tempo:** pedidos 126 BPM; anotar si acelera.

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

## Ajustes pendientes
-
