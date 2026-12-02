# Te quedaste · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-12-01 | v1a.mp3 | v6-mini (gratis) | — | la instrumental, bien; la letra no ayudó nada |

**Favorita: v1a** (la única guardada)

**Al archivo (2026-12-01):** el usuario la pasa al archivo. La instrumental funciona (teclado y metales, sin guitarra: la lección de Llegaste tarde se confirma), pero la letra no ayudó.

**Estilo final que mostró Suno** (Suno lo reescribe en cada toma; copiarlo de la página de la canción):
- v1a: Peruvian cumbia, dry live-band production with the tenor voice upfront; bright melodic keyboard lead, trumpet and trombone answer riffs, timbales, congas, güiro, round electric bass; joyful major-key 104 BPM sway; powerful full-voice male tenor belt with slight nasal edge and light vibrato, group chorus answers

## Qué escuchar en la primera generación
- **¿Suena a cumbia peruana?** Lo que se prueba es el teclado al frente con trompeta y trombón, sin guitarra eléctrica. Si se va a la cumbia colombiana, a la mexicana o al pop latino, se nota en el instrumento que lleva la melodía.
- **La voz:** ¿tenor algo nasal, seco y al frente, como un cantante de orquesta? ¿O vuelve el brillo de balada o de canción evangélica de Llegaste tarde? Copiar el estilo que muestre Suno: si añade *pads*, eco o dobles de octava, es la pista.
- **El ánimo:** alegre y agradecido, no sufrido. ¿El mayor se oye?
- **Tempo y duración:** pedidos a 104 BPM y ~3:00.

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

| | v1a |
|---|---|
| Duración | 2:59 |
| Tempo | 103 BPM |
| Tonalidad | Sol menor (0.79), aunque se pidió mayor |
| Brillo | 3063 Hz |
| Densidad rítmica | 4.8 ataques/s |
| Energía | ▆ ▇ █ ▇ █ █ █ █ |

## Qué se rescata
- **La instrumental es la receta de cumbia que funciona:** teclado melódico al frente, trompeta y trombón que responden, timbales, congas, güiro y bajo. Tempo exacto (103).
- **La letra, por qué no ayudó (diagnóstico de la IA):** es una historia demasiado concreta y narrativa (la caída, la luz cortada, el pan en la mesa, verla dormir). La guía del género dice lo contrario: sentimientos generales y un estribillo que grita el sentimiento con hipérbole. La gratitud a la pareja, además, es un tema raro en la cumbia; se eligió para salir del despecho, pero quedó como una balada contada.
- **La voz:** Suno convirtió *heartfelt tenor* en *powerful full-voice belt*, aunque no se pidió potencia. *Heartfelt* hace lo mismo que *soulful* o *melodic*.
- **Salió en menor** (0.79) aunque se pidió `major key`, y con energía al máximo casi de principio a fin.

## Ajustes pendientes
- Ninguno: queda en el archivo.
