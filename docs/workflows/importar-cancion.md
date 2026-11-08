# Importar una canción ya hecha en Suno

Para documentar en el repo una canción generada antes de que existiera el flujo (o fuera de él).

## Qué aporta el usuario

- Las referencias que usó (links, nombres, audios).
- Lo que pegó en Suno: título, estilo, letra (aunque sea aproximado) y las opciones avanzadas (Vocal gender, Weirdness, Style influence).
- Los audios descargados de Suno y, si los hay, notas de qué cambió entre versiones.
- La fecha, el modelo de Suno y quién escribió la letra (el usuario, una IA o ambos).

## Pasos

1. Pedir lo anterior; lo que no exista se marca como *desconocido*, no se inventa.
2. Crear `canciones/AAAA-MM-DD-slug/` con la **fecha original de la canción**. Si no se sabe, la de hoy, anotado en `notas.md`; si luego aparece, renombrar la carpeta.
3. `suno.md`: exactamente lo que se usó en Suno (la versión con la que se generó el audio que más le gustó), incluidas las opciones avanzadas.
4. `traducciones.md`: según `paquete-cancion.md`.
5. `inspiracion.md`: referencias (título y canal con oEmbed, ver `modo-referencias.md`) y rasgos de estilo con palabras propias (sin letras ajenas), con *Modo: importada*.
6. `notas.md`: las versiones generadas y lo que se sepa del proceso.
   - **Modelo:** si el usuario no lo recuerda bien, contrastarlo con el modelo que tenía su plan en esa fecha (ver `guia-suno.md`) y anotarlo como *deducido*.
7. Copiar los audios a `audio/` y analizarlos con `uv run herramientas/analizar_audio.py --save <archivo>`; el resultado va en `notas.md`.
8. Actualizar `docs/decisiones.md` y hacer commit.
9. Opcional: si el usuario quiere mejorarla, proponer ajustes como una **nueva versión** anotada en `notas.md`, sin perder la original. Si la letra la escribió una IA sin revisar, ofrecer comprobar que no copia versos de las referencias.
