---
name: cancion-pista-primero
description: Crea una canción original para Suno eligiendo primero el sonido. Un tour de sonido recorre en una sola generación tres subestilos de un género, el usuario elige la pista y luego se escribe la letra encima y se completa la canción. Usar cuando el usuario quiera partir de un género, hacer un «tour de sonido» o asegurar el beat antes de escribir.
---

# Canción con la pista primero

Sigue `docs/workflows/modo-pista-primero.md`, `docs/workflows/guia-suno.md`, `docs/workflows/oficio-letra.md` y `docs/workflows/paquete-cancion.md`.

1. **Tour de sonido, en una sola generación (10 créditos):** elige tres subestilos audiblemente distintos del género, al mismo tempo, con una línea de justificación cada uno. Pide permiso y genera **una** pista de unos 165 s en tres partes, cada una abierta por una palabra hablada (*One*, *Two*, *Three*) y con su estilo en la etiqueta de sección (formato exacto en el workflow). Registra todo en `tours/AAAA-MM-DD-<género>/tour.md` desde `plantillas/tour.md`.
2. **Elección:** presenta las 2 tomas con sus enlaces y dónde empieza cada parte. No puedes escuchar: ofrece las medidas de `audio-analysis` y deja que el usuario elija una parte de una toma.
3. **Topline:** escribe la letra sobre la pista elegida (tempo, tonalidad, secciones) con la pasada de oficio, y muéstrala con el resumen en español de cada sección.
4. **Completar:** con permiso (10 créditos), elige la ruta según la parte ganadora (tabla del workflow: extensión unida, extensión sola o generación directa).
5. **Paquete:** crea la canción ganadora en `canciones/` (`- **Modo:** pista primero` en `inspiracion.md`), anota la ruta ganadora en `tour.md` y en el *Estado del método* del workflow, actualiza `docs/decisiones.md` y haz commit.
