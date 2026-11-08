# 星の時差 · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-11-08 | v1b.mp3 | v6-mini (gratis) | — | la favorita de las dos tomas gratis (en Suno, «v2») |
| 2026-11-08 | v2a.mp3 | v6 (Pro) | — | solo 1 minuto de muestra con el plan gratis; la favorita de las dos tomas con v6 (en Suno, «v3 pro») |

Las tomas que no gustaron (v1a y v2b) no se guardaron.

## Análisis (`analizar_audio.py`)

| | v1b (v6-mini) | v2a (v6, 1 min) |
|---|---|---|
| Duración | 3:32 | 1:00 |
| Tempo estimado | 99 BPM | 92 BPM |
| Tonalidad estimada | A# (Si♭) mayor · 0.85 | G (Sol) mayor · 0.91 |
| Brillo | 2753 Hz → equilibrado | 2550 Hz → equilibrado |
| Densidad rítmica | 3.9 ataques/s → moderada | 3.8 ataques/s → moderada |
| Energía (inicio → final) | ▅ ▇ ▇ ▇ █ █ █ ▅ | ▃ ▅ ▆ ▆ ▅ ▇ █ █ |

- **Tempo:** las dos quedan cerca de los 90 BPM pedidos. v6 es más fiel (92); v6-mini corre un poco (99).
- **Dinámica:** v6 arranca claramente más suave (▃) y crece, que es justo lo que pide la intro a piano. v6-mini arranca ya a media energía (▅), igual que pasó con 空を砕いて, y su caída final (▅) cuadra con el outro a piano.
- **Tonalidad:** cada modelo eligió una distinta. En v1b es una estimación global de toda la canción, modulación final incluida.
- **Brillo:** v6 suena algo más cálido y menos brillante, que encaja con una balada nostálgica.
- La muestra de v6 cubre solo el primer minuto (intro, estrofa y quizá el pre-estribillo), así que no dice nada de los estribillos al unísono ni del cambio de tono.

## Qué escuchar (pendiente de la valoración del usuario)
- **Pronunciación:** ¿lee bien 遅れて (おくれて), 合図 (あいず), 光る番 (ひかるばん) y 星座 (せいざ)? Si falla alguna, pasarla a hiragana en `suno.md`.
- **Voces al unísono:** ¿los estribillos suenan a grupo o a una sola voz? Si no se nota, probar `female choir` o `group vocals` en el estilo.
- **Estructura:** ¿empieza suave con la intro y respeta el cambio de tono final?
- **Estilo:** ¿Suno recortó el estilo (unos 220 caracteres)?

## Lecciones
- v6-mini tiende a arrancar con más energía de la pedida en la intro; v6 respeta mejor el inicio suave.
- Con el plan gratis se puede probar v6, pero solo da un minuto: sirve para comparar el sonido, no para tener la canción entera.
