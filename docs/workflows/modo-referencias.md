# Modo referencias: de canciones que me gustan a una canción nueva

El usuario trae canciones de referencia; se extrae su **estilo** (no su letra) y se compone una canción original sobre un tema.

## Niveles

| Nivel | Qué trae el usuario | Qué puede hacer la IA |
|---|---|---|
| **A** | links (YouTube, Spotify...) o solo título y artista | leer metadatos, buscar en la web información del género, la producción y la letra (solo para analizar), y usar lo que el usuario describe |
| **B** | además, el archivo de audio en `referencias/` | todo lo de A + análisis técnico con `herramientas/analizar_audio.py` (BPM, tonalidad, energía, brillo, densidad rítmica) |

La IA **no puede escuchar audio**. En el nivel B obtiene medidas técnicas, no "oído". Hay que decirlo con claridad.

## Pasos

1. **Recibir las referencias.** El conjunto puede cambiar durante la charla: el usuario puede añadir o descartar referencias. Se actualiza la tabla y se sigue. Si no encajan entre sí, recomendar un grupo coherente; las que se descarten van a `docs/banco-referencias.md`. También se puede partir de un grupo del banco.
2. **Recuperar** la información de cada una (ver *Cómo recuperar*) y **reportar** en una tabla:
   - ✅ recuperado (título, artista, créditos, letra leída, BPM/tonalidad, etc.);
   - ⚠️ parcial (p. ej., BPM de una web de acordes, sin confirmar);
   - ❌ no recuperado: pedir el nombre exacto, una descripción, la letra pegada en el chat o el audio (nivel B).
3. **Asignar un papel a cada referencia** con el usuario: **base** (se toma todo: sonido, estructura, letra) o **rasgo** (solo una cosa, p. ej. cómo transmite la emoción). Todas se analizan a fondo, también las de rasgo.
4. **Preguntar qué le gusta** de cada una (voz, ritmo, ambiente, una parte concreta). Es la mejor fuente de matices.
5. **(Nivel B)** `uv run herramientas/analizar_audio.py referencias/<archivo>` para cada audio.
6. **Analizar las letras** (ver *Qué mirar en una letra*) y buscar lo que comparten las referencias: es lo que más se aprovecha.
7. **Síntesis de estilo**: género, tempo, tonalidad/modo, instrumentación, voz, producción, estructura y recursos líricos. Se muestra al usuario para que la valide.
8. **Tema**: lo propone el usuario o la IA (2–3 opciones de registros emocionales distintos, con la prueba de `oficio-letra.md` → *Antes del ancla: el tema*; cada una con su **metáfora central**, ángulo emocional, idea de frase ancla y giro final). Mirar también `docs/ideas.md`. Las ideas del usuario que no se usen se guardan ahí.
9. **Idioma** del canto: lo elige el usuario; si no dice nada, el de las referencias.
10. **Componer** la letra original y el prompt de estilo según `oficio-letra.md` (con su *pasada de oficio*) y `guia-suno.md` (incluidas las reglas de pronunciación). Mostrar el borrador con un resumen de qué dice cada sección (el usuario puede no hablar el idioma) y ajustar.
11. **Crear el paquete** y añadir las referencias usadas a `docs/banco-referencias.md` (`paquete-cancion.md`): `suno.md`, `traducciones.md`, `inspiracion.md`, `notas.md` (con *Qué escuchar en la primera generación*), `audio/`. Actualizar los pendientes de `docs/decisiones.md` y hacer commit.

## Una sola referencia

Cuando el usuario trae una única canción para inspirarse mucho en ella (añadido el 2026-11-27, con black bullet).

- **Pedir el audio (nivel B):** con una sola fuente, las medidas propias valen más. Se contrastan con las webs: si el BPM coincide, se marca ✅; si no, se queda en ⚠️. Si el audio es la versión de TV (~1:30), la estructura completa se saca de la letra entera.
- **Es la base para todo** (sonido, estructura, recursos), y por eso el riesgo de copia es mayor:
  - **cambiar el dominio de las imágenes y el tema** (si la referencia habla de balas, la nueva no);
  - frase ancla y gancho en inglés propios, aunque cumplan la misma función;
  - no reproducir melodías: en el estilo van rasgos generales, nunca el título ni el artista.
- **Sus medidas son el objetivo:** al recibir la toma de Suno, comparar el tempo, la tonalidad, el brillo y la energía con los de la referencia, para ver cuánto se desvió v6-mini.
- **Aplicar las lecciones de `guia-suno.md`** al pasar del sonido de la referencia al estilo: el ánimo y el modo al principio, una sola palabra de intensidad, voz en registro medio si la original vive en notas extremas.

## Cómo recuperar

| Qué | Cómo | Notas |
|---|---|---|
| Título y canal de un video de YouTube | oEmbed: `curl -s "https://www.youtube.com/oembed?url=<link>&format=json"` | En Windows, leer con `PYTHONIOENCODING=utf-8`. Ojo: puede ser una resubida de otra persona y no el canal oficial. |
| Créditos (letra, música, arreglos) | Uta-Net, UtaTen, ChordWiki o búsqueda web | |
| Letra | **Uta-Net** desde **Chrome** (bloquea el acceso automatizado); UtaTen a veces se lee directamente | No forzar el acceso automático a sitios que lo bloquean (p. ej., cambiando el User-Agent). Si no hay Chrome, pedir al usuario que lo conecte o que pegue la letra. |
| BPM y tonalidad sin audio | ChordWiki (ja.chordwiki.org), RemyWiki | Los suben usuarios: marcar ⚠️. El BPM puede salir a la mitad o al doble. |

## Qué mirar en una letra

- Historia y arco emocional (cómo cambia el sentimiento de estrofa a estribillo y al final).
- Punto de vista (quién habla a quién) y tiempo verbal.
- **Metáfora central** y categorías de imágenes.
- **Frase ancla**: qué línea se repite fija en cada estribillo.
- Cómo empieza (¿con el estribillo?) y cómo termina (¿giro?, ¿final abierto?).
- Cómo se transmite la emoción: contención frente a estallido, preguntas, órdenes, densidad de sílabas, frases largas para notas altas.
- Sonido: rima en vocales, ganchos en inglés o katakana, juegos de lectura (kanji con otra lectura cantada).
- Registro (coloquial, poético, técnico).

## Reglas de las referencias

- Las letras se pueden leer **enteras** y tener a mano durante la sesión para analizarlas, pero **no se guardan en el repo** ni se citan en el paquete (tampoco se pegan completas en el chat). En `inspiracion.md` solo van descripciones con palabras propias.
- No imitar versos ni melodías reconocibles; tomar rasgos generales (género, ánimo, estructura, recursos).
- Los audios de `referencias/` no se versionan.
