# Modo pista primero: del sonido a la canción

Primero se elige la pista (beat, sonido y drop) entre varias instrumentales, y después se escribe encima la letra y se completa la canción. Es el método *track and hook* del pop: el productor hace la pista y otra persona escribe el *topline* (melodía y letra) encima. Así, la parte que más pesa en el género ya gustó antes de escribir.

**Cuándo:** el usuario quiere partir de un género y asegurar el sonido, más que de un tema o de referencias. Rinde en géneros donde el gancho es la pista: techno, house, phonk, electro… En los géneros de estribillo cantado (pop, K-pop, balada) ayuda menos, porque la melodía del estribillo la pone Suno al cantar la letra y no se elige en el tour.

**Coste:** unos 20 créditos por ronda: 10 del tour y 10 para completar (o 20 si se prueban las dos rutas). Cada generación, con permiso del usuario.

## Fases

### 1. Tour de sonido: una sola generación con tres estilos
Propuesta del usuario (2026-12-05), tras un primer tour de tres generaciones que costó 30 créditos por solo 3 sonidos: las dos tomas de cada generación repetían el mismo estilo.

- **Tres subestilos distintos del género en una misma pista**, que elige Claude con fundamento (`guia-suno.md`: reglas comunes y ficha de la familia, si existe). Se varía algo audible: instrumento líder, densidad o ánimo. **El mismo tempo en las tres partes:** cambiar de tempo a mitad de canción es lo que peor hace Suno, y en el tour se elige el sonido.
- `audio-create` en modo custom, **sin `instrumental`** (para que se oigan las marcas habladas), `duration` de unos 165 s (unos 50 s por parte) y sin `controls`.
- `style`: el género, el tempo y que son tres partes que contrastan (`techno in three contrasting parts, 128 BPM, …`), sin describir ninguna en concreto.
- `lyrics`: cada parte abre con una **palabra hablada** que marca el cambio y lleva su estilo en la etiqueta de sección:
  ```
  [Intro]
  [Spoken]
  One
  [Part 1 - melodic techno: rolling bassline, analog arpeggio, wide pads]
  [Drop]
  [Break]
  [Spoken]
  Two
  [Part 2 - acid techno: rumbling sub bass, squelchy acid line, metallic hats]
  [Drop]
  [Break]
  [Spoken]
  Three
  [Part 3 - minimal techno: dubby chord stabs with echo, sparse percussion]
  [Drop]
  [Outro]
  ```
- Las dos tomas son dos intentos de los tres estilos: cada sonido se oye dos veces por 10 créditos.
- Título de trabajo: `Tour <género>`. Es interno, de la biblioteca de Suno.
- **Sin probar** `[H · 0 casos]`: v6-mini tiende a sostener un solo estilo, así que las partes pueden parecerse más de lo pedido, y sin `instrumental` puede colar voz donde no toca. Si las partes no se distinguen, se vuelve a una generación por subestilo, pero de una en una y solo con los que hagan falta.
- Se registra todo en `tours/AAAA-MM-DD-<género>/tour.md` (plantilla en `plantillas/tour.md`): prompt, ids, estilo de los metadatos y medidas.

### 2. Elección
- El usuario escucha y elige una parte de una toma (p. ej., «la dos de la toma B»), o ninguna. Claude no puede escuchar: aporta las medidas de `audio-analysis` (gratis: tempo, tonalidad, secciones) de las tomas que el usuario quiera comparar.
- Lista corta para el oído: ¿suena al subestilo pedido?, ¿el drop pega?, ¿se oye a IA (artefactos, bucles, final cortado)?, ¿dejaría sitio a una voz?
- Si ninguna gusta, se cambia una variable audible y se repite el tour (10 créditos).

### 3. Topline
- La letra se escribe **sobre la pista elegida**: su tempo, su tonalidad y sus secciones, según `oficio-letra.md` (con la pasada de oficio) y `guia-suno.md`.
- En electrónica, poca letra: un gancho corto que se repite (la forma de electro house de la guía es el punto de partida) y estrofas breves si las hay.
- El usuario aprueba el borrador con el resumen en español de cada sección, como en los otros modos.

### 4. Completar
Depende de qué parte ganó. Una generación (10 créditos); dos solo si se quiere comparar rutas.

| Ruta | Cuándo | Llamada | Qué conserva | Riesgo |
|---|---|---|---|---|
| **Extensión unida** | ganó la parte 1 (o una toma de un solo estilo) | `audio-extensions-create` con `continue_at` al final de esa parte, `lyrics` y el estilo de la parte; después `audio-full-song` (gratis) | la parte elegida, tal cual, como arranque | la unión puede notarse |
| **Extensión sola** | ganó la parte 2 o 3 | la misma extensión, desde el final de esa parte, pero **sin unir**: la extensión es una pista propia que sigue en ese sonido | el sonido, continuado | sin probar: puede arrancar de golpe |
| **Generación directa** | cualquier parte, o si la extensión sola no sirve | `audio-create` normal con el estilo de la parte ganadora y la letra | el estilo, no la toma exacta | el sonido puede variar |
| **Cover con letra** | tomas de un solo estilo | `audio-covers-create` con `lyrics` y el mismo estilo | el sonido y la forma, reinterpretados | puede cambiar el beat |

La ruta que funcione se anota aquí con su evidencia.

### 5. Paquete
- La canción ganadora se crea como siempre (`paquete-cancion.md`). En `inspiracion.md`: `- **Modo:** pista primero`, el enlace al tour y el subestilo elegido. En `notas.md`: los ids de la toma del tour, la ruta que ganó y la que no.
- Las tomas del tour que no ganan no se descargan: quedan en `tour.md` con su id y una línea.
- Las lecciones sobre el género pasan a la ficha de familia de `guia-suno.md` con su nivel de evidencia.

## Estado del método
- **2026-12-05:** primera ronda, techno (`tours/2026-12-05-techno/`), todavía con el formato de una generación por subestilo (3 generaciones, 30 créditos). El usuario lo juzgó poco eficiente: 6 tomas para 3 sonidos, cada una con el mismo bucle durante 2 minutos. De ahí sale el tour en una sola generación. **Ronda 2 (10 créditos), tres partes con su estilo en la etiqueta de sección y marcas habladas: falló.** Según el usuario, las tres partes suenan a lo mismo, porque v6-mini sigue el estilo global e ignora el de cada sección. Próxima prueba: el formato de un *timbre tour* público que aportó el usuario, con todo el recorrido descrito en el campo de estilo, instrumental y con pasajes despojados entre partes. Ni las rutas de completar ni el coste de una extensión están comprobados.
