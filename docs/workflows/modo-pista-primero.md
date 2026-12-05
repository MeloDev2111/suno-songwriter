# Modo pista primero: del sonido a la canción

Primero se elige la pista (beat, sonido y drop) entre varias instrumentales, y después se escribe encima la letra y se completa la canción. Es el método *track and hook* del pop: el productor hace la pista y otra persona escribe el *topline* (melodía y letra) encima. Así, la parte que más pesa en el género ya gustó antes de escribir.

**Cuándo:** el usuario quiere partir de un género y asegurar el sonido, más que de un tema o de referencias. Rinde en géneros donde el gancho es la pista: techno, house, phonk, electro… En los géneros de estribillo cantado (pop, K-pop, balada) ayuda menos, porque la melodía del estribillo la pone Suno al cantar la letra y no se elige en el tour.

**Coste:** unos 20 créditos por ronda: 10 del tour y 10 para completar. Cada generación, con permiso del usuario (reglas del MCP en `AGENTS.md`).

## Fases

### 1. Tour de sonido

**Lo que se aprendió con techno (2026-12-05, 50 créditos en tres rondas; detalle en `tours/2026-12-05-techno/tour.md`):**

| Ronda | Formato | Créditos | Resultado |
|---|---|---|---|
| 1 | una generación por subestilo (3), instrumental, 2 min | 30 | cada pista es el mismo bucle 2 minutos y las dos tomas repiten estilo: 6 tomas para 3 sonidos. Poco eficiente |
| 2 | una pista con 3 partes, el estilo de cada una en su etiqueta de sección y marcas habladas | 10 | las partes suenan igual: v6-mini sigue el estilo global e ignora el de cada sección |
| 3 | una pista instrumental de 3 min con 6 colores descritos en el campo de estilo (formato de un *timbre tour* público que aportó el usuario) | 10 | apenas se distinguen los colores |

**Conclusión `[A · n=3 rondas, oído del usuario]`:** en el plan gratis (v6-mini), **una sola generación no recorre sonidos distintos**, ni con estilos por sección ni con el recorrido en el estilo. Solo cambia el sonido de una generación a otra. Sin probar con v6 (Pro), que sigue mejor el prompt.

**Formato vigente:**
1. **El subestilo se elige sin gastar:** por referencias (`modo-referencias.md`) o por la charla. Claude propone 2–3 subestilos con una línea de qué los distingue y el usuario elige de oído con canciones conocidas.
2. **El tour es una generación de ese subestilo** (10 créditos): `audio-create` custom, `instrumental: true`, `lyrics` `[Instrumental]` o solo etiquetas de sección, unos 120 s, sin `controls`. Las dos tomas son las dos opciones que se comparan.
3. **Comparar subestilos solo si el usuario duda entre dos:** una generación por cada uno, nunca tres de golpe.
4. Se registra todo en `tours/AAAA-MM-DD-<género>/tour.md` (plantilla en `plantillas/tour.md`): prompt, ids, estilo de los metadatos y medidas.

No se repite: estilos dentro de las etiquetas de sección, marcas habladas entre partes (*three* salió troceado hasta el final) ni recorridos de muchos colores en una pista.

### 2. Elección
- El usuario escucha y elige una toma, o ninguna. Claude no puede escuchar: aporta las medidas de `audio-analysis` (gratis: tempo, tonalidad, secciones) de las tomas que el usuario quiera comparar.
- Lista corta para el oído: ¿suena al subestilo pedido?, ¿el drop pega?, ¿se oye a IA (artefactos, bucles, final cortado)?, ¿dejaría sitio a una voz?
- Si ninguna gusta, se cambia una variable audible y se repite el tour (10 créditos).

### 3. Topline
- La letra se escribe **sobre la pista elegida**: su tempo, su tonalidad y sus secciones, según `oficio-letra.md` (con la pasada de oficio) y `guia-suno.md`.
- En electrónica, poca letra: un gancho corto que se repite (la forma de electro house de la guía es el punto de partida) y estrofas breves si las hay.
- El usuario aprueba el borrador con el resumen en español de cada sección, como en los otros modos.

### 4. Completar
Una generación (10 créditos) sobre la toma elegida. Ninguna ruta está probada todavía; la primera vez se usa la extensión, que es la que más conserva.

| Ruta | Llamada | Qué conserva | Riesgo |
|---|---|---|---|
| **Extensión** (primera opción) | `audio-extensions-create` con `continue_at` al final del tramo que gustó (antes del outro), `instrumental: false`, `lyrics` y el estilo de la toma; después `audio-full-song` (gratis) | el tramo elegido, tal cual, como arranque | la voz entra tarde y la unión puede notarse |
| **Cover con letra** | `audio-covers-create` con `lyrics` y el mismo estilo | el sonido y la forma, reinterpretados | puede cambiar el beat |
| **Generación directa** | `audio-create` normal con el estilo de la toma y la letra | el estilo, no la toma | el sonido puede variar |

La ruta que funcione se anota aquí con su evidencia.

### 5. Paquete
- La canción ganadora se crea como siempre (`paquete-cancion.md`). En `inspiracion.md`: `- **Modo:** pista primero`, el enlace al tour y el subestilo elegido. En `notas.md`: los ids de la toma del tour, la ruta que ganó y la que no.
- La toma del tour que no gana no se descarga: queda en `tour.md` con su id y una línea.
- Las lecciones sobre el género pasan a la ficha de familia de `guia-suno.md` con su nivel de evidencia.

## Estado del método
- **Fase 1 (tour):** tres rondas de techno el 2026-12-05 (tabla de arriba). El formato vigente salió de ellas: subestilo elegido sin gastar y una generación para comparar 2 tomas.
- **Fases 3–4 (letra y completar):** sin probar. Tampoco está comprobado cuánto cuesta una extensión.
- **Abierto:** si con v6 (Pro) una sola pista sí recorre sonidos distintos.
