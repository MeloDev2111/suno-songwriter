---
name: cancion-charla
description: Crea una canción original para Suno a partir de una conversación o un tema que trae el usuario. Usar cuando el usuario quiera convertir una idea, vivencia o charla en letra de canción.
---

# Canción desde una charla

Sigue `docs/workflows/modo-charla.md`, `docs/workflows/guia-suno.md` y `docs/workflows/paquete-cancion.md`.

1. Conversa: deja que el usuario cuente y haz pocas preguntas, que sean buenas.
2. Resume el núcleo (idea central, ángulo emocional, 3–5 imágenes concretas) y confírmalo.
3. Estilo: el que pida el usuario, o propón 2–3 con una línea de justificación. Confirma el idioma del canto.
4. Escribe el borrador (título, estilo, letra) con un resumen en español de cada sección, aplica las reglas de pronunciación de `guia-suno.md` y ajústalo con el usuario.
5. Al aprobarlo, crea `canciones/AAAA-MM-DD-slug/` a partir de `plantillas/`, con `suno.md`, `traducciones.md`, `inspiracion.md`, `notas.md` y la carpeta `audio/`. Actualiza `docs/decisiones.md` y haz commit.
6. Cierra mostrando el contenido de `suno.md`, listo para copiar, y ofrece generarlo por el MCP de Suno (`guia-suno.md`). Gasta créditos: solo con el permiso del usuario.
