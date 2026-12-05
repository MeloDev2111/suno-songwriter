---
name: cancion-pista-primero
description: Crea una canción original para Suno eligiendo primero el sonido. Se elige un subestilo del género, un tour de sonido genera su instrumental (dos tomas), el usuario elige la pista y luego se escribe la letra encima y se completa la canción. Usar cuando el usuario quiera partir de un género, hacer un «tour de sonido» o asegurar el beat antes de escribir.
---

# Canción con la pista primero

Sigue `docs/workflows/modo-pista-primero.md`, `docs/workflows/guia-suno.md`, `docs/workflows/oficio-letra.md` y `docs/workflows/paquete-cancion.md`.

1. **Subestilo, sin gastar:** propone 2–3 subestilos del género con una línea de qué los distingue (y canciones conocidas para oírlos), o parte de las referencias del usuario. El usuario elige.
2. **Tour (10 créditos):** con permiso, **una** generación instrumental de ese subestilo (unos 120 s, sin `controls`). En v6-mini una pista no recorre varios sonidos: no metas varios estilos en una generación (ver la tabla del workflow). Registra todo en `tours/AAAA-MM-DD-<género>/tour.md` desde `plantillas/tour.md`.
3. **Elección:** presenta las 2 tomas con sus enlaces. No puedes escuchar: ofrece las medidas de `audio-analysis` y deja que el usuario elija. Solo si duda entre dos subestilos, una generación más para el segundo.
4. **Topline:** escribe la letra sobre la pista elegida (tempo, tonalidad, secciones) con la pasada de oficio, y muéstrala con el resumen en español de cada sección.
5. **Completar:** con permiso (10 créditos), extiende la toma elegida con la letra y únela con `audio-full-song` (gratis). Las otras rutas, en la tabla del workflow.
6. **Paquete:** crea la canción ganadora en `canciones/` (`- **Modo:** pista primero` en `inspiracion.md`), anota la ruta ganadora en `tour.md` y en el *Estado del método* del workflow, actualiza `docs/decisiones.md` y haz commit.
