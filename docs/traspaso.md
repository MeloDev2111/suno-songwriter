# Traspaso

Nota para retomar el trabajo en otra sesión. **Se reemplaza en cada traspaso; no se acumula.** Última: 2026-12-02.

## Estado actual

- **El flujo ya usa el MCP oficial de Suno** (`guia-suno.md`, *Generar y descargar con el MCP de Suno*). Claude genera en modo custom, con el paquete exacto y siempre con permiso. Descarga: por el MCP si hay créditos de descarga y, si no, desde la web. Las tomas A y B se distinguen por orden y duración.
- **Primera generación por el MCP:** A ver si aguantas (festejo). Salió fiel al prompt y en 6/8, pero se descartó. **El festejo se deja** (límite de v6-mini).
- **Evaluación de tomas en tres fuentes:** el análisis de Suno, `analizar_audio.py` y el oído (`guia-suno.md`, *Evaluar las tomas*).
- **Cuenta de Suno:** plan gratis, solo `v6-mini`, **90 créditos** (10 por generación de 2 tomas) y 0 créditos de descarga, a 2026-12-01.
- **Pendientes:** en `decisiones.md`. Hay cuatro canciones listas y sin generar: Como que no, Tu mamá ya me quiere, Not Your Type y Se me nota.

## Catálogo en una tabla
Fecha · título · género · idioma · nivel en la web · favorita · audios. Generada a partir de los paquetes el 2026-12-02; así no hace falta abrir las carpetas.

| Fecha | Título | Género | Idioma | Nivel | Fav. | Audios |
|---|---|---|---|---|---|---|
| 11-04 | 空を砕いて | J-rock | japonés | catálogo | | 1 |
| 11-08 | Casualidad | bolero | español | catálogo | | 1 |
| 11-08 | 星の時差 | anime ballad | japonés | catálogo | | 2 |
| 11-08 | ノイズ | J-rock | japonés | catálogo | | 3 |
| 11-08 | Nunca la mano | bolero | español | catálogo | | 1 |
| 11-08 | Vuelta entera | bolero | español | catálogo | | 1 |
| 11-26 | Entre pisos | dance-punk | español | archivo | | 1 |
| 11-26 | Pink Now | shoegaze | inglés | recomendada 1 | v1a | 1 |
| 11-27 | Call It Even | soul | inglés | catálogo | | 2 |
| 11-27 | 避雷針 | trance rock | japonés | catálogo | | 1 |
| 11-27 | Lane Ropes | dream pop | inglés | catálogo | | 1 |
| 11-27 | No One's Fault | indie pop | inglés | catálogo | | 2 |
| 11-27 | 乗り遅れろ | J-rock | japonés | catálogo | | 1 |
| 11-27 | Quiet Now | dream pop | inglés | catálogo | | 2 |
| 11-27 | Ring of Its Own | bedroom pop | inglés | catálogo | | 2 |
| 11-28 | Always Good | trip-hop | inglés | catálogo | v1b | 2 |
| 11-28 | Esta noche no | Latin pop rock | español | catálogo | | 1 |
| 11-28 | Pinch Me | emo punk | inglés | recomendada 2 | v1a | 2 |
| 11-29 | Bailo por ti | festejo | español | archivo | v3a | 1 |
| 11-29 | Dime con quién | cumbia | español | archivo | | 1 |
| 11-29 | へたくそ | indie rock | japonés | catálogo | v1a | 2 |
| 11-29 | Llegaste tarde | cumbia | español | archivo | v1a | 2 |
| 11-29 | Mentira | cumbia | español | catálogo | v1a | 2 |
| 11-29 | No me sale | cumbia | español | recomendada 3 | v1b | 2 |
| 11-29 | Que no pase nada | bolero | español | catálogo | v1b | 2 |
| 11-29 | Same Pose | K-pop | coreano | catálogo | v1a | 2 |
| 11-29 | Still One | K-pop | coreano | archivo | v1a | 2 |
| 11-29 | Te quedaste | cumbia | español | archivo | v1a | 1 |
| 12-01 | Como que no | urbano latino | español | sin generar | | 0 |
| 12-01 | Not Your Type | K-pop | coreano | sin generar | | 0 |
| 12-01 | Se me nota | cumbia | español | sin generar | | 0 |
| 12-01 | Tu mamá ya me quiere | reguetón | español | sin generar | | 0 |

Borradas sin guardar tomas: Que se entere, Ridículo y A ver si aguantas (lecciones en `guia-suno.md`).

## Siguiente sesión: revisión del flujo con Fable (presupuesto ajustado)

Objetivo: **refinar el flujo, no hacer canciones.** Lo que más importa es que deje de notarse la IA, sobre todo en la voz en español, y que la letra mejore. Los puntos, por prioridad (si se acaba el presupuesto, se corta por abajo):

1. **Consolidar `guia-suno.md`.** Ha crecido como un registro: la receta vigente está mezclada con la historia de cada canción. Separar las reglas, cada una con su nivel de evidencia (cuántos casos la sostienen), de la historia, y resolver las contradicciones. Ya se conocen tres:
   - créditos: «50 al día» (verificado en la web el 2026-11-08) frente a «100 al mes» (MCP, 2026-12-01);
   - «lo negativo solo en Exclude Styles, si el plan lo muestra»: por el MCP, la cuenta gratis tiene `controls.advanced`, así que quizá admita `negative_style`, weirdness y style influence (sin probar);
   - las lecciones de «salió en mayor aunque se pidió menor» salen de la tonalidad de `analizar_audio.py`, que en Always Good no coincidió con la de Suno.
2. **Diseñar los experimentos del MCP para el problema central** (la voz suena a IA en español), con los **90 créditos**: unas 9 generaciones. Que cada experimento sea a la vez una de las cuatro canciones pendientes, para no gastar créditos solo en pruebas. Por cada generación: canción, parámetros (`negative_style`, `style_influence`, `variety`…), hipótesis y qué escuchar o medir.
3. **Regla de decisión por toma:** convertir la tabla de *Evaluar las tomas* en una lista corta de comprobación (qué va a `notas.md` y qué decide quedarse con la toma o descartarla). Decidir si conviene guardar el análisis de Suno sin los pulsos (p. ej. `<audio>.suno.json`) y mostrarlo en la web, o si basta con `notas.md`.
4. **La letra, si queda presupuesto:** el usuario la nota floja o narrativa en español. Revisar `oficio-letra.md` comparando una letra que funcionó (`canciones/2026-11-29-no-me-sale/suno.md`) con una que no (`canciones/2026-11-29-te-quedaste/suno.md`), y proponer cambios concretos a la guía.

Fuera de alcance: el diseño de la web, canciones nuevas y el festejo.

### Prompt para lanzar la sesión

```text
Sesión de revisión del flujo de suno-songwriter. Presupuesto muy ajustado: sé costo-eficiente en cada paso.

Lee solo esto, en este orden, y nada más salvo que sea imprescindible:
1. docs/traspaso.md (estado, catálogo y los 4 puntos a trabajar)
2. docs/workflows/guia-suno.md (completo)
3. docs/decisiones.md, solo las primeras 80 líneas
4. docs/workflows/oficio-letra.md y los dos suno.md que cita el punto 4, solo si llegas al punto 4

Reglas de coste:
- No abras otras carpetas de canciones, web/, herramientas/ ni el resto de decisiones.md. El catálogo de traspaso.md ya resume las canciones.
- No llames a audio-analysis ni a audio-lyrics-alignment del MCP de Suno: devuelven miles de pulsos y gastan mucho contexto. Si un punto lo necesita, déjalo como tarea para una sesión con un modelo más barato.
- No generes en Suno ni gastes créditos. Diseña los experimentos; se ejecutan después, con mi permiso.
- Sin subagentes. No vuelvas a leer un archivo después de editarlo. Respuestas cortas.

Trabaja los puntos 1 a 4 de traspaso.md por prioridad. Si el presupuesto no alcanza, corta por abajo.
- Punto 1: reescribe guia-suno.md directamente con Edit/Write, más corta. Reglas con su nivel de evidencia, historia aparte y las contradicciones resueltas o marcadas como «por probar».
- Puntos 2 y 3: escríbelos en guia-suno.md (o en una sección nueva) y deja los experimentos como pendientes en decisiones.md.
- Punto 4: cambios concretos en oficio-letra.md.

Critica el flujo: si algo no sirve o sobra, dilo y propón quitarlo. Cierra con un resumen de 15 líneas como mucho: qué cambiaste, qué decisiones necesitas de mí y qué quedó sin hacer. Haz commit, pero no push hasta que yo lo confirme.
```
