# 避雷針 · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-11-27 | v1a.mp3 | v6-mini (gratis) | — | «ok, aceptable»: algo mejor que las anteriores; el margen está sobre todo en la letra |

**Valoración del usuario (2026-11-27):** ok, aceptable; se mejoró un poco. El mayor margen está en la letra, que pesa en cómo se percibe la canción.

## Qué escuchar en la primera generación
- **Pronunciación:**
  - Japonés: 屋上 (おくじょう), 錆びた (さびた), 救急箱 (きゅうきゅうばこ), 避雷針 (ひらいしん), 耳鳴り (みみなり), 裂いて (さいて). Si falla alguna, pasarla a hiragana en `suno.md`.
  - Inglés: «strike me, not you», «you've got me».
- **Voz:** ¿se queda en registro medio o se va a las notas agudas largas? Ahí es donde más se nota la IA.
- **Estructura:** ¿bajan las estrofas y el puente? ¿El arpegio de sintetizador abre y cierra?
- **Comparar con la referencia** (objetivo de una sola referencia):

| | Referencia (black bullet, versión de TV) | Toma |
|---|---|---|
| Tempo | 152 BPM | 152 BPM ✅ |
| Tonalidad | La♯ mayor / Sol menor (ambigua) | Sol menor · 0.81 ✅ |
| Brillo | 2854 Hz | 3218 Hz ❌ más brillante |
| Energía | ▇ ▆ ▇ █ █ █ █ ▅ | ▆ ▆ ▇ ▇ ▇ ▇ █ █ (duración 3:59, densidad 4.0 ataques/s) |

## Análisis de audio
**Lectura (sin escuchar):**
- **Por primera vez, v6-mini respetó el modo menor** en una canción de anime: el modo y el ánimo iban al principio del estilo. El tempo también salió exacto.
- **El brillo siguió alto** (3218 Hz frente a 2854 de la referencia). *Tape-saturated* no lo compensa cuando hay supersaw y guitarras distorsionadas: en Suno, el brillo parece venir más de los instrumentos que de la palabra de mezcla.
- La energía sube de forma gradual. Las estrofas no bajan mucho, pero tampoco empieza ya arriba.
