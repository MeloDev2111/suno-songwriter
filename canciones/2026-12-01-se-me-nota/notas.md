# Se me nota · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-12-02 | (no guardadas) | v6-mini (gratis) | — (por el MCP, sin `controls`; Male, 180 s) | la instrumental y la letra mejoraron mucho, pero la voz sigue sonando a IA en las dos tomas: se descarta y se prepara la v2, con otra voz |

| 2026-12-02 | (por bajar) | v6-mini (gratis) | **v2:** la voz de las cumbias que funcionaron (Mentira, No me sale): `solo lead vocal, heartfelt male vocals in mid register` y `warm natural mix`, en vez de `male tenor vocals, slightly nasal, light vibrato, dry upfront voice`. Letra e instrumental, iguales | |

**Tomas v1** (descartadas): `e32ffb4b-35ac-4f82-afef-81aa886fd1d6`, `c3bb6628-219c-4beb-8216-9dcb31c89a80`.

**Tomas v2** (por el MCP; el estilo de los metadatos es igual al prompt):
- v2a: `42457657-f927-498e-b800-65b3de577009` · 179.48 s
- v2b: `ce3c8870-4fe5-4858-92bc-d52fc55bb976` · 179.56 s

**Hipótesis de la v2:** la voz sonaba a IA por estar expuesta (*dry upfront*) y descrita como la de Te quedaste, que ya había fallado, no por la falta de emoción. En la cumbia, la emoción en la voz es parte del género. El usuario lo ve así solo para la cumbia.

## Qué escuchar en la primera generación
- **La instrumental:** debería sonar como la de Te quedaste (teclado y metales). Si cambia, comparar.
- **La voz (lo que se prueba):** tenor seco y al frente, sin *heartfelt*. Si el estilo que muestra Suno añade *powerful*, *belt* o *crooning*, esa toma probablemente suene a IA.
- **La letra:** ¿esta vez ayuda? Estribillo que dice el sentimiento y estrofas sin historia contada.
- **El coro:** solo dos respuestas cortas (*¡se le nota!*). ¿Suenan bien o delatan la IA?
- **Tempo y duración:** pedidos a 104 BPM y ~3:00.

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

## Ajustes pendientes
-
