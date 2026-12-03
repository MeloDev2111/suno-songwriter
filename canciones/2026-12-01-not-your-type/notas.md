# Not Your Type · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-12-02 | v1a.mp3, v1b.mp3 | v6-mini (gratis) | voz: *sweet clear* → *clear airy* (la voz por timbre, no por cualidad), por el MCP, sin `controls`; Female, 170 s | aceptable y se queda: el cambio de instrumental la acerca a *TT*, aunque todavía le falta algo; la letra, aceptable y mejorable. Gustó más la A |

**Favorita: v1b** (2026-12-03). El usuario prefiere la que bajó de la web como «A», que es la v1b del MCP; la «A» de la valoración del 2026-12-02 también era esta.

**Tomas** (por el MCP; el estilo de los metadatos es igual al prompt en las dos):
- v1a: `df932f4b-c890-4666-86e2-e4af1a842a39` · 169.96 s · análisis de Suno: 129 BPM, Fa mayor, 4/4, pop electrónico
- v1b: `a325145b-313d-4c0e-a0e9-d0435e30cd36` · 169.96 s · análisis de Suno: 129.4 BPM, Fa menor, 4/4, pop con etiqueta *k_pop*

**Cuál es cuál:** las dos duran lo mismo, al centésimo. Lo decidieron las secciones de Suno: el estribillo de v1a entra a los 38.9 s y 93.1 s, y en la «B» de la web el gancho suena a los 39.6 s y 93.6 s. La tonalidad de librosa de la «B» (Fa mayor) también coincide con la de v1a.

**Dato para la ficha del K-pop:** la favorita salió en menor según Suno, aunque se pedía que fuera luminosa, y es la única de las dos que Suno etiqueta como K-pop. «En menor perdió el ánimo» no se cumplió aquí.

## Qué escuchar en la primera generación
- **¿Se parece más a *TT* que Still One?** Lo que se prueba: alegre y luminosa, no oscura. Mirar si el estilo que muestra Suno dice *dark*, *low* o *minor*: si lo dice, esa toma perdió el ánimo.
- **La voz:** clara y en registro medio, con las líneas repartidas entre voces. ¿Metálica en los agudos? ¿Repite el final de las palabras o hace efectos de boca, como Same Pose v1a? Si el estilo que muestra Suno dice *clipped* o *staccato*, es probable.
- **El gancho:** *Not your type? Okay, okay* ¿se queda en la cabeza sin cansar?
- **El giro final:** *Now I'm your type?* ¿se oye distinto del gancho anterior?
- **Pronunciación:** el coreano no lo puede juzgar el usuario de oído. Mirar si la letra sincronizada encaja.
- **Tempo y duración:** pedidos a 126 BPM (Still One salió a 129) y ~2:50.

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

| Toma | Tempo | Tonalidad (librosa) | Brillo | Densidad | Energía (inicio → final) |
|---|---|---|---|---|---|
| v1a | 129 BPM | F mayor (0.93) | 3053 Hz, brillante | 4.4 ataques/s | ▆ ▇ █ ▇ ▇ ▇ █ █ |
| v1b | 129 BPM | D# mayor (0.88) | 3096 Hz, brillante | 3.9 ataques/s | ▇ █ █ █ █ █ █ █ |

## Ajustes pendientes
-
