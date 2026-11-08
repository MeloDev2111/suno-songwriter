# ノイズ · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-11-08 | v1a.mp3 | v6-mini (gratis) | — | la que más suena «a IA» (en Suno, «v1») |
| 2026-11-08 | v1b.mp3 | v6-mini (gratis) | — | suena menos artificial, pero se nota (en Suno, «v2») |
| 2026-11-08 | v2a.mp3 | v6 (Pro) | — | muestra de 1 minuto; también se nota un poco (en Suno, «v3 pro») |

**Valoración del usuario:** no del todo conforme. Las tres tomas tienen matices que delatan la IA, más en v1a. No se itera más: queda como aprendizaje.

## Análisis (`analizar_audio.py`)

| | v1a (v6-mini) | v1b (v6-mini) | v2a (v6, 1 min) |
|---|---|---|---|
| Duración | 3:04 | 3:17 | 1:00 |
| Tempo estimado (pedido: 160) | 185 BPM | 172 BPM | 161 BPM |
| Tonalidad estimada (pedida: menor) | Sol♯ mayor · 0.85 | Sol♯ mayor · 0.91 | Sol menor · 0.86 |
| Brillo | 3289 Hz → brillante | 3009 Hz → brillante | 3163 Hz → brillante |
| Densidad rítmica | 2.1 ataques/s | 3.2 ataques/s | 1.7 ataques/s |
| Energía (inicio → final) | ▅ ▆ ▇ ▇ █ █ █ █ | ▅ ▆ ▆ ▇ ▇ ▇ █ █ | ▇ ▇ ▇ █ █ █ █ █ |

## Por qué puede sonar «a IA» (hipótesis, no escuchado)

La IA no puede escuchar: esto cruza la impresión del usuario con las medidas.

1. **El orden de las tomas coincide con lo que más se desvía del estilo pedido.** v1a es la más rápida (185 frente a 160) y la más brillante, y es la que más se nota. v6 clava el tempo (161) y la tonalidad menor, y es la que menos.
2. **v6-mini se sale del estilo:** acelera el tempo y cambia a tonalidad mayor (las dos tomas), aunque se pidió menor. Con 星の時差 también corrió (99 frente a 90).
3. **Mezcla muy densa y brillante.** Guitarras distorsionadas, cuerdas, batería a tope y voz a pleno pulmón compiten en los agudos. El brillo medio (3000–3300 Hz) es mucho mayor que el de 星の時差 (2550–2750 Hz). En esa zona los modelos generativos suelen dejar artefactos: platillos «metálicos», voces con brillo raro, distorsión que suena a compresión.
4. **Muchas sílabas japonesas a mucha velocidad.** A 172–185 BPM la voz tiene que encajar más sílabas por segundo, y la articulación puede volverse borrosa o robótica.
5. **Todo pide intensidad máxima.** *powerful*, *explosive*, *full power* y el cambio de tono final empujan la voz a su registro más alto, donde el timbre sintético se nota más. La energía apenas baja en ninguna toma (v2a ya empieza en ▇).

## Lecciones para canciones enérgicas
- Bajar el tempo pedido (~140–150) y la densidad: menos capas (quitar `string stabs`) y una sola palabra de intensidad en el estilo.
- Probar `warm mix` o `natural vocals`, y dejar respirar las estrofas (que la energía baje de verdad antes del estribillo).
- v6 respeta mucho mejor el tempo y la tonalidad que v6-mini; para el plan gratis, asumir que v6-mini acelera y puede ignorar el modo.

## Ajustes pendientes
- Ninguno: no se itera más esta canción.
