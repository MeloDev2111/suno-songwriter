# Diseño de la web del taller

Dirección vigente de `web/`. Leer antes de tocar la interfaz.

## Idea

**La portada pinta la sala.** Es un escaparate (modo *Experience*): manda el contenido (portadas, letras, audio) y la interfaz se aparta. Cada canción toma su paleta de la portada que genera Suno: `build_web.py` saca el color dominante y deriva fondo, superficie, línea, acento y textos secundarios en OKLCH. Detrás de la canción va su portada muy desenfocada y en deriva lenta (46 s), con un velo oscuro bajo el texto para mantener el contraste. Al cambiar de canción, los colores se funden en 0,8 s.

## Tipografía

- **Títulos:** Anybody **estrecha** (75–82 % de ancho, peso 780–850), con voz de cartel de concierto. Solo en titulares grandes: marca, H1, nombre de la canción en su página y nombres de fase. En el catálogo, los títulos van en Hanken Grotesk. La versión ancha y muy pesada se descartó porque parecía el típico *landing* generado por IA.
- **Texto:** Hanken Grotesk, también en la letra de las canciones y en los subtítulos pequeños.
- **Japonés:** Dela Gothic One solo en los títulos grandes; Zen Kaku Gothic New en la letra y en los títulos pequeños.
- **Coreano (2026-11-29):** Black Han Sans en los títulos grandes, el equivalente de Dela Gothic One, y Gothic A1 en la letra y los títulos pequeños, con `word-break: keep-all` para no cortar palabras. **Un título que ya está en inglés** (algo habitual en el K-pop: *Still One*) va con las fuentes de la casa, aunque la canción sea en coreano.
- **Romanización:** el bloque *Romaji* (japonés) o *Romanization* (coreano) de `traducciones.md` es una escritura más y también se puede mostrar bajo cada línea. No se repite en las líneas que ya están en inglés.
- **Prohibidas** (fuentes por defecto de la IA, según Impeccable): Fraunces, Playfair, Cormorant, Lora, Crimson, Newsreader, Syne, Space Grotesk, Space Mono, IBM Plex, Inter como titular, DM Sans o DM Serif, Outfit, Plus Jakarta Sans e Instrument Sans.

## Reglas

- Nada de rótulos pequeños sobre un título (*eyebrow*), números de sección decorativos ni plantillas de cifras grandes con etiquetas.
- El monoespaciado no se usa como disfraz técnico. Las cifras van con `tabular-nums` en la fuente de texto.
- Nada de *sparklines* en las tarjetas ni de desenfoque o efecto cristal decorativo.
- Los iconos son SVG propios con un mismo trazo; nada de emojis ni glifos Unicode como iconos.
- Las superficies propias del navegador (selección, cursor, barras de desplazamiento y foco) se tiñen con la paleta.
- Al cambiar idioma, toma o filtro solo se actualiza lo que cambia; la página no se vuelve a pintar entera.
- **Canción:** primero la letra, el input de Suno y las referencias. *Behind the song*, plegado, solo muestra las medidas de cada toma.
- Todo en inglés. Las notas de los paquetes (tema, decisiones, lecciones, nota de la letra) no se publican, así no hay que traducirlas.
- **Las valoraciones del usuario no salen en la web:** `build_web.py` no exporta la *Valoración del usuario* ni la columna *¿Qué tal?* de `notas.md` (2026-11-28).
- **Reproductor:** aleatorio (S) y repetición en tres estados, desactivada, toda la lista o esta canción (R). Se encienden con el acento y un punto debajo, y se guardan entre visitas. Sin repetición, la lista se detiene al terminar.
- **Letra sincronizada:** si la toma tiene tiempos (`<audio>.lyrics.json`), la letra pasa a una vista propia. Las líneas van en el orden en que se cantan, con cada estribillo donde cae y sin rótulos de sección. Son más grandes (28–38 px), con la traducción pequeña debajo, y un silencio largo abre más espacio. Al cambiar a una toma sin tiempos, vuelve la vista por secciones. La línea que suena queda encendida y el resto baja al 42 %. La letra se desplaza hasta dejarla a un 38 % de la altura. **Si el usuario desplaza a mano, la letra deja de seguir la canción y se queda donde está**, y aparece el botón *Back to the current line*, con la flecha hacia donde está la línea que suena. Una canción nueva o un clic en una línea reanudan el seguimiento.
- **Lyrics only (F):** pliega la columna de detalles y deja la letra sola, más grande y **centrada**, como un karaoke. En la vista normal sigue alineada a la izquierda, junto a los detalles.
- **La letra no muestra barra de desplazamiento:** se desplaza con la rueda, el dedo o el teclado, y el botón de vuelta cubre la orientación. Se recuerda entre visitas. En el móvil oculta todo menos el enlace de vuelta. Al hacer clic en una línea, salta a ella. En los huecos instrumentales no se resalta ninguna. Sin tiempos, la letra se queda quieta: nunca se desplaza a ciegas.
- **Archivo:** sección plegada *Archive* al final del inicio, con las canciones marcadas `- **Estado:** archivo`. Las tarjetas van algo apagadas (82 %) y recuperan la opacidad al pasar el cursor. Fuera de *Play all*, de siguiente/anterior y del contador. La búsqueda y los filtros también la recorren: se oculta si nada coincide y se abre sola si algo coincide. En la página de la canción, la meta dice *From the archive*.
- **Descarga:** en la página de la canción, junto a las tomas, un botón *Download* (contorno, sin relleno, para no competir con *Play*) baja la toma que se muestra como `Título (Take A).mp3`. Se actualiza al cambiar de toma, sin volver a pintar la página.
- **Recomendadas:** bloque *Start with these* arriba del inicio, con las canciones que llevan `- **Recomendada:** N · toma` en `inspiracion.md`, en ese orden. Cada tarjeta suena con esa toma. El bloque se aparta mientras se filtra o se busca.

## Imagen para redes

`web/og.png` (1200×630) se genera con una captura de `web/og-card.html` a ese tamaño, servida desde la raíz del repo. Regenerarla si cambian la identidad o las portadas destacadas.

## Revisión

Antes de dar algo por terminado:
1. Ejecutar el detector de Impeccable sobre `web/`.
2. Revisar capturas a 1440 px y 390 px.
3. Probar la reproducción con un servidor que acepte peticiones de rango, o abriendo el archivo directamente: `python -m http.server` no las acepta y el salto en el audio falla.
