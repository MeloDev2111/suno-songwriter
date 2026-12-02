# Bailo por ti · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-11-29 | (no guardadas) | v6-mini (gratis) | estilo v1: 112 BPM, *powerful earthy female … low-mid register* | demasiado rápida para el festejo de la referencia; voz muy aguda, nada que ver con el registro grave de la referencia |
| 2026-12-01 | v3a.mp3 | v6-mini (gratis) | estilo v3 (el de `suno.md`) | la instrumental mejoró (ya no hay instrumentos raros), pero la voz empeoró: se nota mucho la IA. No suena a festejo, y la letra tampoco ayuda |

**Favorita: v3a** (la única guardada)

**Al archivo (2026-12-01):** el usuario la pasa al archivo y pide una propuesta nueva de festejo: *A ver si aguantas*. Se generó por el MCP y se descartó sin guardar tomas: muy rápida, voz que no convenció y sonido de chacarera. El festejo se deja (ver `guia-suno.md`).

**Valoración del usuario (2026-11-29), v1:** el tempo es muy rápido para algo parecido a la referencia, y la voz sale muy aguda. Error de la IA: subió el tempo a un supuesto de 112 sin medida, y *powerful* empuja la voz hacia arriba aunque se pida *low-mid*.

**v2, valoración del usuario (2026-11-29):** el tempo, algo mejor. Hay instrumentos que suenan «como resortes» y deforman la canción; lo más probable es la quijada (un sonajero de vibración que v6-mini no sabe imitar). La voz de la segunda toma se acercó más, pero sigue sin ser la adecuada. Suno leyó *deep husky* como una voz susurrada e íntima. Estilo que mostró Suno: *Afro-Peruvian festejo, hushed, close-mic female lead with whispered ad-libs between lines, deep husky, mature and earthy low register vocals in Spanish; call-and-response group chorus lifts from her intimate delivery; warm live mix preserves breath and percussion; cajón, quijada jawbone rattle, plucked nylon criollo guitar and acoustic bass; bittersweet joyful major key, relaxed mid-tempo sway at 96 BPM*.

**v3 (estilo vigente en `suno.md`):** sin quijada; el cajón lleva el ritmo, con palmas. La voz se pide como *rich full-bodied alto … strong chest voice, soulful and earthy*: grave pero cantada a pecho, sin *husky* (que Suno convierte en susurro) y sin *powerful* (que la sube).

**v2 (estilo anterior):** 96 BPM con *relaxed mid-tempo sway*; la voz se pide como *deep husky contralto … in low register, mature and earthy*, sin *powerful*; se quitan la cajita y el cencerro para dejar sitio, y el último estribillo ya no lleva `full voice`. La letra no cambia.

**Estilo final que mostró Suno** (Suno lo reescribe en cada toma; copiarlo de la página de la canción):
- v3a: Afro-Peruvian festejo, rich full-bodied female alto with strong chest voice, soulful earthy crooning and legato phrasing, call-and-response group chorus, warm live mix with a touch of vocal slapback echo, cajón groove, handclaps, nylon criollo guitar and acoustic bass, relaxed 96 BPM mid-tempo sway in a major key

## Qué escuchar en la primera generación
- **El género (lo que más se prueba):** ¿suena a festejo afroperuano (cajón, quijada, guitarra criolla) o se fue a salsa, rumba cubana o música tropical genérica?
- **La voz:** ¿potente y terrosa, en registro medio-grave, o aguda y expuesta? ¿Se nota la IA?
- **El coro:** ¿responde bien a la voz o suena artificial cuando cantan juntos?
- **El tempo (v2):** pedido a 96 BPM, con vaivén relajado. ¿Ya se parece al de la referencia o sigue apurado?
- **La voz (v2):** ¿salió grave, de contralto? Si sigue aguda, la próxima vez se pone la voz al principio del estilo.
- **Duración:** ~2:45.

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

| | v3a |
|---|---|
| Duración | 2:44 |
| Tempo | 129 BPM (pedido: 96; puede ser una lectura en otra subdivisión) |
| Tonalidad | Do mayor (0.90) |
| Brillo | 2477 Hz |
| Densidad rítmica | 4.9 ataques/s |
| Energía | ▅ ▆ ▇ ▆ ▇ ▇ █ ▇ |

## Qué se rescata
- **La voz:** Suno convirtió *soulful* y *strong chest voice* en *crooning*, *legato* y *slapback echo*, los mismos adornos de balada que hicieron sonar procesada la voz de Llegaste tarde. *Soulful* lleva la voz al soul y al gospel, no al canto criollo.
- **El género:** ni el estilo pedido ni el que mostró Suno nombran el compás. El festejo va en 6/8 o 12/8 (las fuentes lo describen como un pulso ternario rápido y sincopado), y *relaxed mid-tempo sway* deja a Suno libre para tocar un compás binario cualquiera. Es la hipótesis más probable de por qué «no parece festejo»: sin audio no se puede comprobar.
- **La letra:** un duelo, aunque se baile, va contra el género. El festejo canta la fiesta, el humor, el coqueteo y el barrio, con coplas cortas y respuestas del coro. *Bailo por ti* era una balada triste disfrazada de fiesta.
- **Lo que sí funcionó:** sin quijada, la instrumental ya no suena rara. Cajón, palmas, guitarra criolla y bajo acústico se mantienen.

## Ajustes pendientes
- Ninguno: queda en el archivo.
