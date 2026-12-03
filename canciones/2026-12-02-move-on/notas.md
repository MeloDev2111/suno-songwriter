# Move On · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-12-02 | (no guardadas) | v6-mini (gratis) | estilo con *defiant*, `gang shouts on the hook` y *(Move on!)* gritado en el intro, el outro y cada estribillo | tiene parecidos con Pinch Me, pero los gritos (casi guturales, desde el inicio) la llevan a algo tipo emo metal que Pinch Me no tenía: no es la línea de la banda |
| 2026-12-02 | v2a.mp3, v2b.mp3 | v6-mini (gratis) | **v2:** *restless* (el ánimo de Pinch Me) en vez de *defiant*; `backing voices answer the hook` en vez de `gang shouts`; intro y outro de guitarra limpia, y *(move on)* sin exclamación. Letra igual | mucho mejor que la v1: sin la voz de metal y se nota menos la IA, aunque todavía en algunas partes. Pero **la voz no se parece a la de Pinch Me**, que es el origen de la banda. La A es la que menos suena a IA y la más cercana a Pinch Me |

| 2026-12-03 | (por bajar) | v6-mini (gratis) | **v3:** solo la voz, con la de Pinch Me v1a según el estilo que reescribió Suno: `strained male vocals, hushed close-mic, climbing into top notes, sitting in the mix`. Para no pasar de 300 caracteres, se quitó `psychedelic edge` (el phaser y el delay se quedan) y se acortó la frase de la voz. Letra igual. Es la última generación permitida (máximo 3) | **la voz salió mucho mejor,** mucho más cerca de la de Pinch Me, pero el ritmo y lo demás gustaron más en la v2. Se queda la v2 y la v3 no se baja |

**Favorita: v2a** (2026-12-03). Move On se queda en el catálogo con la v2; no hay v4 (tope de 3 generaciones).

**Hipótesis sobre la v3:** además de la voz, se quitó `psychedelic edge` para no pasar de 300 caracteres. Puede que parte del ritmo y del ambiente que se perdieron vinieran de ahí. Fue un error de método: cambiaron dos variables a la vez.

**Tomas v3** (por el MCP; el estilo de los metadatos es igual al prompt en las dos):
- v3a: `4af30e20-c010-4370-8d96-02a1e2ff30a7` · 159.72 s
- v3b: `708abe3f-c1e2-49fe-b922-c828dabbfa60` · 159.96 s

**Tomas v2** (por el MCP):
- v2a: `e16fcc31-8174-4398-86e0-f9f23637efa6` · 159.96 s · análisis de Suno: 134.9 BPM, La mayor, rock alternativo con etiqueta *grunge*
- v2b: `36064b3b-9202-4fd7-a1de-f1ef4138d734` · 159.96 s · análisis de Suno: 134.5 BPM, Re mayor, rock

**Cuál es cuál:** las dos duran lo mismo. La tonalidad de librosa coincide con la de Suno en las dos (La mayor la «A» de la web y Re mayor la «B»), y las secciones encajan con la letra sincronizada (el segundo estribillo entra a los 85.7 s en la «A» y a los 82.4 s en la «B»). Esta vez no venían cruzadas.

| Toma | Tempo | Tonalidad (librosa) | Brillo | Densidad | Energía (inicio → final) |
|---|---|---|---|---|---|
| v2a | 136 BPM | A mayor (0.89) | 2602 Hz | 2.5 ataques/s | ▅ ▅ ▇ ▇ ▇ █ █ █ |
| v2b | 136 BPM | D mayor (0.88) | 2682 Hz | 3.0 ataques/s | ▅ ▆ ▇ ▆ █ █ █ █ |

**Diagnóstico de la voz:** la de Pinch Me no salía de nuestro prompt, sino del estilo que Suno reescribió en la web (Variety). Su v1a, la favorita «por la voz que sube a notas altas», decía `strained male vocals hushed and close-mic, climbing through a wide range into top notes`. Por el MCP, sin `controls`, Suno usa el prompt tal cual, y `strained male vocals sitting in the mix` a secas da otra voz.

**Tomas v1** (descartadas; la A es la primera que devolvió Suno):
- v1a: `f7eec213-ce01-42f7-81c3-b7d8992bceed` · 159.80 s
- v1b: `f15e00db-3dbe-495b-bc34-5ce01796ad05` · 159.56 s

## Qué escuchar
- **¿Suena a la misma banda que Pinch Me?** Lo que se prueba con un artista: el mismo sonido con otra canción, sin que suene a copia.
- **La voz:** tensa y dentro de la mezcla; ¿se entiende el gancho *move on*?
- **El contraste:** estrofas limpias y estribillo con fuzz.
- **El tempo:** se pidieron 130 BPM para unos 140 reales (Pinch Me salió a 152 con 140 pedidos).
- **El puente:** ¿baja y cambia de textura, o sigue arriba como en Pinch Me?
