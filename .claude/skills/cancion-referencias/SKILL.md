---
name: cancion-referencias
description: Crea una canción original para Suno a partir de canciones de referencia (links de YouTube/Spotify, nombres o audios en referencias/). Usar cuando el usuario comparta referencias musicales y quiera una canción con ese estilo.
---

# Canción desde referencias

Sigue `docs/workflows/modo-referencias.md`, `docs/workflows/guia-suno.md` y `docs/workflows/paquete-cancion.md`.

1. Para cada referencia, recupera la información según *Cómo recuperar* del workflow: oEmbed para los links de YouTube, créditos, letra (Uta-Net desde Chrome) y BPM/tonalidad de webs de acordes.
2. Reporta en una tabla: ✅ recuperado · ⚠️ parcial · ❌ no recuperado, con lo que necesitas del usuario. Si hay audios en `referencias/`, ejecuta `uv run herramientas/analizar_audio.py <archivos>` (nivel B).
3. Acuerda el papel de cada referencia (base o rasgo) y pregunta qué le gusta de cada una. Todas se analizan a fondo.
4. Analiza las letras según *Qué mirar en una letra*, presenta lo que comparten y la síntesis de estilo, y espera la validación.
5. Tema: el que dé el usuario, o propón 2–3 con metáfora central, ángulo, frase ancla y giro (mira `docs/ideas.md`). Confirma el idioma del canto.
6. Escribe el borrador (título, estilo, letra) con un resumen en español de cada sección, aplica las reglas de pronunciación y ajústalo con el usuario.
7. Al aprobarlo, crea `canciones/AAAA-MM-DD-slug/` a partir de `plantillas/`, actualiza `docs/decisiones.md` y haz commit.
8. Cierra mostrando el contenido de `suno.md`, listo para copiar, y ofrece generarlo por el MCP de Suno (`guia-suno.md`). Gasta créditos: solo con el permiso del usuario.

Las letras de las referencias se leen enteras para analizar, pero nunca se guardan en el repo ni se copian en la letra nueva. Nunca pongas nombres de artistas en el estilo.
