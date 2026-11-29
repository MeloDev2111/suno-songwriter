# Bailo por ti · notas de generación

Registro de lo que pasó en Suno. Los audios descargados van en `audio/`.

| Fecha | Archivo en audio/ | Modelo de Suno | Cambios respecto a suno.md | ¿Qué tal? |
|---|---|---|---|---|
| 2026-11-29 | (no guardadas) | v6-mini (gratis) | estilo v1: 112 BPM, *powerful earthy female … low-mid register* | demasiado rápida para el festejo de la referencia; voz muy aguda, nada que ver con el registro grave de la referencia |

**Valoración del usuario (2026-11-29), v1:** el tempo es muy rápido para algo parecido a la referencia, y la voz sale muy aguda. Error de la IA: subió el tempo a un supuesto de 112 sin medida, y *powerful* empuja la voz hacia arriba aunque se pida *low-mid*.

**v2, valoración del usuario (2026-11-29):** el tempo, algo mejor. Hay instrumentos que suenan «como resortes» y deforman la canción; lo más probable es la quijada (un sonajero de vibración que v6-mini no sabe imitar). La voz de la segunda toma se acercó más, pero sigue sin ser la adecuada. Suno leyó *deep husky* como una voz susurrada e íntima. Estilo que mostró Suno: *Afro-Peruvian festejo, hushed, close-mic female lead with whispered ad-libs between lines, deep husky, mature and earthy low register vocals in Spanish; call-and-response group chorus lifts from her intimate delivery; warm live mix preserves breath and percussion; cajón, quijada jawbone rattle, plucked nylon criollo guitar and acoustic bass; bittersweet joyful major key, relaxed mid-tempo sway at 96 BPM*.

**v3 (estilo vigente en `suno.md`):** sin quijada; el cajón lleva el ritmo, con palmas. La voz se pide como *rich full-bodied alto … strong chest voice, soulful and earthy*: grave pero cantada a pecho, sin *husky* (que Suno convierte en susurro) y sin *powerful* (que la sube).

**v2 (estilo anterior):** 96 BPM con *relaxed mid-tempo sway*; la voz se pide como *deep husky contralto … in low register, mature and earthy*, sin *powerful*; se quitan la cajita y el cencerro para dejar sitio, y el último estribillo ya no lleva `full voice`. La letra no cambia.

**Estilo final que mostró Suno** (Suno lo reescribe en cada toma; copiarlo de la página de la canción):
- v1a:
- v1b:

## Qué escuchar en la primera generación
- **El género (lo que más se prueba):** ¿suena a festejo afroperuano (cajón, quijada, guitarra criolla) o se fue a salsa, rumba cubana o música tropical genérica?
- **La voz:** ¿potente y terrosa, en registro medio-grave, o aguda y expuesta? ¿Se nota la IA?
- **El coro:** ¿responde bien a la voz o suena artificial cuando cantan juntos?
- **El tempo (v2):** pedido a 96 BPM, con vaivén relajado. ¿Ya se parece al de la referencia o sigue apurado?
- **La voz (v2):** ¿salió grave, de contralto? Si sigue aguda, la próxima vez se pone la voz al principio del estilo.
- **Duración:** ~2:45.

## Análisis de audio
Salida de `uv run herramientas/analizar_audio.py --save audio/<archivo>` para cada versión que guste.

## Ajustes pendientes
-
