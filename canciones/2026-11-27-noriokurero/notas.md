# 乗り遅れろ · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-11-27 | v1a.mp3 | v6-mini (gratis) | — | «más o menos»: aceptable, no tan bien como se esperaba |

**Valoración del usuario (2026-11-27):** más o menos; no tan bien como esperaba, pero aceptable.

## Qué escuchar en la primera generación
- **Pronunciación:**
  - Japonés: 改札 (かいさつ), 自販機 (じはんき), 始発 (しはつ), 乗り遅れろ (のりおくれろ), 橋 (はし). Si falla alguna, pasarla a hiragana en `suno.md`.
  - Inglés: «last train's gone», «where do we go?», «can you hear it?».
- **Voz y estructura:** ¿las estrofas bajan de verdad antes del estribillo? ¿El puente va a medio tiempo? ¿El piano abre y cierra?
- **¿Suena a IA?** Fijarse en los agudos de la voz en el estribillo y en los platillos.
- **Tempo:** pedido 168 BPM. Medir con `analizar_audio.py`. Si pasa de ~185, bajar a 160.

## Análisis de audio
| | v1a (v6-mini) |
|---|---|
| Duración | 3:21 |
| Tempo estimado (pedido: 168) | 172 BPM |
| Tonalidad estimada (pedida: menor) | La♯ mayor · 0.95 |
| Brillo | 3206 Hz → brillante |
| Densidad rítmica | 2.8 ataques/s → moderada |
| Energía (inicio → final) | ▆ ▆ █ ▆ █ █ █ █ |

**Lectura (sin escuchar):**
- El tempo se respetó bastante (172 frente a 168).
- **Pasó a mayor, como ノイズ**: es la segunda canción de anime rock en la que v6-mini ignora el modo menor.
- El brillo (3206 Hz) es casi el de ノイズ (3000–3300 Hz) y está muy por encima del de Pink Now (2846 Hz). *Bright piano riff* y *crunchy guitars* empujan los agudos.
- La energía casi no baja: solo hay un respiro en el tramo 4 (el puente), así que las estrofas no bajaron de verdad.

## Si se itera
- Quitar *bright* del estilo y pedir `dark melancholic minor key` al principio del estilo, no en medio.
- Cambiar *crunchy* por `warm overdriven guitars` y añadir `tape-saturated`, como en Pink Now.
- Para que las estrofas bajen, quizá etiquetas `[Verse 1 - quiet, piano and bass only]`.
