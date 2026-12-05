# Guía para el input de Suno

Cómo escribir `suno.md`, generar, evaluar y aprender. Reorganizada el 2026-12-02 a partir de la revisión de Fable: **reglas comunes → perfil de voz → ficha de la familia → artista** (si la canción es de un artista). Lee las comunes, el perfil y la ficha que tocan; no hace falta más.

**Etiquetas:** `[R]` regla (se sostiene en varios casos sin contraejemplo) · `[H]` hipótesis (pocos casos o con variables mezcladas) · `[A]` anécdota (1 caso) · `n` = canciones que la apoyan. **Un contraejemplo baja la regla de nivel.** Casi todo sale de 1 a 3 canciones y del oído del usuario: lo honesto es tratarlo como hipótesis.

**Ojo con las lecciones anteriores al 2026-12-01:** en la web, Variety Normal reescribía el estilo de cada toma. Por el MCP, sin `controls`, no se reescribe. Lo que se aprendió leyendo «qué añadió Suno al estilo» va marcado con *(Variety)*: puede no valer igual ahora.

La historia canción a canción está en el `notas.md` de cada una, y lo de las canciones borradas y la guía anterior, en `historial-generaciones.md` (no se lee por defecto). Los límites de Suno cambian: si algo difiere, verificar y corregir aquí.

## 1. Reglas comunes

### Formato
- **Estilo:** en inglés, sin nombres de artistas, bandas ni canciones; 1 o 2 géneros; 300 caracteres como máximo en la web (por el MCP se aceptan 1000: no recortar algo que funcionó solo para cumplir los 300, como pasó en Move On v3); orden orientativo `ánimo + género, instrumentos clave, tempo, voz, producción`. `[R]`
- **Describir la grabación en positivo** (`close-mic'd vocal`, `small room`, `tape-saturated`), no pedir que «suene real». `[H · n=varias]`
- **Nada en negativo dentro del estilo** (con `no autotune`, Suno se queda con *autotune*). Lo negativo va en `negative_style` (MCP) o Exclude Styles. `[H · 0 casos propios]`
- **Letra:** etiquetas entre corchetes (`[Verse 1]`, `[Chorus]`, `[Bridge]`, `[End]`), indicaciones breves en la etiqueta con moderación, paréntesis para ecos o coros, versos de largo parecido, nada que no se cante, 3000 caracteres como máximo. `[R]`
- **Idioma del canto en el estilo** si importa (`Spanish lyrics`, `Japanese vocals`). `[R]`
- **Japonés:** kanji + kana; en hiragana los kanji de lectura dudosa y los números; sin 「」; anotar en `notas.md` lo que Suno lea mal. La versión con kanji va a `traducciones.md`. `[R]`

### Estructura y duración
- **2:30–3:00** (2:30–2:45 si es enérgica; baladas y dream pop hasta 3:15), **estribillo antes de 0:40**, dos estrofas como máximo y un puente corto. La letra tiene que llenar la duración: si es corta, Suno rellena con instrumental. `[R · preferencia del usuario, muchas canciones]`
- Estructura base: `[Intro]` corto → `[Verse 1]` → `[Chorus]` → `[Verse 2]` → `[Chorus]` → `[Bridge]` → `[Chorus]` → `[End]`. Abrir con el gancho si el género lo permite.

### Cómo se comporta v6-mini
- **El brillo sale de los instrumentos, no de los adjetivos de mezcla.** Para menos brillo: pads, guitarra limpia o con fuzz suave, piano eléctrico. La regla de evitar *bright* vale para la mezcla y la voz, no para un instrumento líder (Te quedaste: `bright melodic keyboard lead` funcionó). `[R · n=3, medido]`
- **No escribir `powerful` en la voz:** sube la voz y la distorsiona. `[R · n=3; en 1 lo añadió Suno (Variety)]`
- **Una sola palabra de intensidad y pocas capas;** con muchas capas o intensidad, v6-mini acelera y suena más a IA. Sin margen fijo de BPM: medir y corregir en la siguiente. `[H · 4 a favor, 3 en contra]`
- **Ánimo y modo al principio del estilo;** `major key` explícito si la referencia es alegre. `[H · 1 a favor, 2 en contra, medidos con una tonalidad no fiable]`
- **Nombrar el compás cuando el género lo define** (6/8): con A ver si aguantas salió ternario, pero el género tampoco salió. `[H · n=1]`
- **Lo rápido, denso y brillante suena más a IA;** lo lento, corto y con pocas capas, más natural. `[H · n≈5]`
- **Un mismo estilo se reproduce fiable, pero repetirlo no da otra canción buena:** hay que cambiar algo audible (tempo, instrumento líder, voz o arco) o la letra. `[A · Dime con quién]` (base de la capa de artistas, sección 4).
- **Un estilo dentro de una etiqueta de sección no cambia el sonido:** v6-mini sigue el estilo global en toda la pista (tour de techno, tres subgéneros en `[Part N - …]`: sonaron igual). Tampoco funcionó con el contraste descrito en el campo de estilo (6 colores en 3 minutos): apenas se distinguían. **Una generación da un solo sonido;** para comparar sonidos, una generación por cada uno. `[A · 2 rondas, 4 tomas, 2026-12-05]`
- **v6-mini no imita bien la percusión poco común** (la quijada sonó a resortes). `[A]`
- **El brillo metálico de la voz** es del modelo; en el plan gratis, regenerar. `[A · comunidad]`

### Voz
- **La voz por timbre y registro** (`baritone`, `slightly nasal`, `dry upfront`), y la emoción en el ánimo del principio. `[H · 5 casos, todos (Variety)]` **Contraejemplo:** No me sale pidió `tearful heartfelt male vocals` y es la recomendada 3. Se prueba en los experimentos (sección 7).
- *husky* se volvió susurro; *soulful*, *raw*, *heartfelt* y *melodic* se volvieron *crooning*, *belt* o *silky*. `[A cada una · (Variety)]`

## 2. Perfiles de voz
El eje que el género no cubre. Cada ficha dice qué perfil usa.

- **P1, voz dentro de la mezcla** (inglés, japonés, coreano): registro medio, hundida o íntima, la producción manda. Es donde menos se nota la IA. `[R · n≈6; へたくそ salió con voz alta y susurrada y gustó igual]`
- **P2, voz expuesta en español** (cumbia, bolero, urbano): la voz es parte del género y **decide la toma**; las medidas casi no cambian entre tomas. Pedir `dry upfront voice` con un timbre concreto, nunca potencia. En español el usuario oye la IA mucho antes: es el perfil difícil y donde se concentran los experimentos. `[H · n≈8]`
- Ya no hay idioma «por defecto»: el inglés y el japonés funcionan mejor (P1), pero el español es parte del proyecto y se trabaja con P2.

## 3. Fichas por familia
**Criterios:** una familia tiene ficha propia con al menos 2 canciones generadas y 1 en el catálogo o mejor; está «en prueba» si tiene 2 intentos o más sin éxito (solo hipótesis); un género con un solo caso va a *Sueltos*. Una lección sube a las comunes si se vio en 2 familias o en 3 canciones sin contraejemplo; si no, se queda en su ficha. La letra por género está en `oficio-letra.md`: aquí solo se enlaza.

### Inglés atmosférico · P1 · probada
Shoegaze, dream pop, bedroom pop, trip-hop, emo punk, indie pop. Pink Now (recomendada 1), Pinch Me (recomendada 2), Always Good, Lane Ropes, Quiet Now, Ring of Its Own, No One's Fault.
- **Plantillas:** los estilos de `canciones/2026-11-26-pink-now/suno.md` y `canciones/2026-11-28-pinch-me/suno.md`.
- Voz hundida en la mezcla, instrumentos cálidos, grabación de sala pequeña. `[R · n=6]`
- Gana la toma que crece; la voz medio hablada (*half-spoken*) se descarta. `[H · n=3]`
- Pinch Me salió en mayor pidiendo menor, y gustó: en el emo, no forzar el modo. `[A]`

### Rock japonés y balada · P1 · probada
J-rock, anime rock, trance rock, indie rock, anime ballad. 空を砕いて, ノイズ, 避雷針, 乗り遅れろ, へたくそ, 星の時差.
- **Plantillas:** `canciones/2026-11-27-hiraishin/suno.md` (避雷針) y `canciones/2026-11-29-hetakuso/suno.md` (へたくそ).
- Tempo medio en baladas; en lo enérgico, pocas capas y una sola palabra de intensidad (ノイズ, a 172–185 BPM, sonó a IA). `[H · n=3]`
- Sin palabras de intensidad, el rock crudo no aceleró (へたくそ). `[A]`
- Los casos de «mayor pidiendo menor», revisados con el análisis de Suno (2026-12-03): ノイズ v1a y Llegaste tarde v1a **sí estaban en menor** (librosa dio su relativa mayor); solo 乗り遅れろ salió en mayor de verdad. v6-mini no ignora el modo menor en general. `[A · 3 de 4 casos eran error de librosa]`

### Cumbia peruana · P2 · probada
Mentira, No me sale (recomendada 3), Llegaste tarde, Dime con quién, Te quedaste. Se me nota, pendiente.
- **Plantilla:** el estilo de `canciones/2026-11-29-no-me-sale/suno.md`; la instrumental de Te quedaste para la versión con metales.
- **La melodía la llevan el teclado y los metales,** no la guitarra eléctrica. `[R · 1 fallo, 3 aciertos]`
- **La voz con emoción es parte del género** (solo en la cumbia, según el usuario): `solo lead vocal, heartfelt male vocals in mid register` con `warm natural mix`. Confirmado en Se me nota v2: la voz mejoró mucho frente al tenor nasal, seco y al frente (Te quedaste, Se me nota v1), que sonó a IA. `[R · n=3 a favor, 2 en contra]`
- **Los metales cambian entre generaciones con el mismo prompt:** en Se me nota v2, las trompetas sonaron sintéticas, y en la v1, no. La plantilla más segura es la instrumental de No me sale (`warm trumpets and saxophones … soft keyboard`). `[A]`
- Los coros salen bien o mal según la toma: se elige de oído. `[H]`
- Letra: sentimiento general con hipérbole en el estribillo (`oficio-letra.md`). `[H · 1 a favor, 1 en contra]`

### Bolero · P2 · probada
Vuelta entera, Nunca la mano, Casualidad, Que no pase nada.
- **Plantilla:** el estilo de `canciones/2026-11-08-vuelta-entera/suno.md` (lento, pocas capas, `warm natural mix`).
- Lento y con pocos instrumentos respeta el tempo; con muchos ingredientes, Casualidad aceleró de 80 a 112. `[H · n=2]`
- Gustó la voz suave y sedosa; la ronca no encajó. `[A]`

### K-pop · P1 · probada
Same Pose (catálogo; el estándar del género según el usuario), Not Your Type y Still One (archivo).
- **Plantillas:** `canciones/2026-11-29-same-pose/suno.md` (oscura, Baltimore club) y `canciones/2026-12-01-not-your-type/suno.md` (alegre, en mayor; archivo). Not Your Type se acercó más a *TT* al cambiar la instrumental, pero no pasó el último filtro: las dos K-pop alegres sobre *TT* quedaron por debajo de Same Pose. `[H · n=2]`
- Lo-fi, voz aireada dentro de la mezcla y coros en unísono funcionaron (Same Pose). `[A]`
- Si la referencia es alegre, `major key` explícito (Still One salió en menor y oscura). `[A]`
- Gancho corto, como mucho dos veces por estribillo (`oficio-letra.md`). `[A]`
- Si el estilo trae *clipped* o *staccato*, contar con efectos de voz (repeticiones, boca). `[A · (Variety)]`

### Urbano en español · P2 · probada
Como que no (catálogo, muy buen resultado). Que se entere y Ridículo (borradas: la voz sonó a IA). Tu mamá ya me quiere (borrada: falló el tema de la letra, no el sonido). Repítela (archivo: gustó el sonido, la letra repetía de más). Hoy te lo digo (catálogo: aceptable, buena base; la B, más natural).
- **Plantillas:** `canciones/2026-12-01-como-que-no/suno.md` (sesión, dembow electrónico) y `canciones/2026-12-02-repitela/suno.md` (reguetón romántico de los 2010, el estilo de Tu mamá ya me quiere).
- **Repetición en el reguetón:** el coro se repite, pero no la misma orden en cada verso. Repítela dijo *repítela* 9 veces y al usuario le pareció excesivo. El tope del K-pop también vale aquí: el gancho, como mucho 2 veces por estribillo. `[H · n=2: Still One, Repítela]`
- **Voz con autotune,** que es parte del género: con ella, la voz dejó de sonar a IA en las tres generaciones que la llevaban (Como que no y las dos de Tu mamá). `[R · n=3, 2 en contra sin autotune]`
- **Si el sonido gustó y la letra no, se cambia el tema, no solo las palabras** (Tu mamá v2 redujo la palabra repetida y siguió sin convencer). `[A]`
- Pedir la base del género (dembow, 808), no *dance-pop*. `[H · n=2]`
- Contar escenas es parte del urbano: la regla de «letra dicha, un objeto como mucho» de la cumbia no se aplica aquí. Pero un nombre repetido de más suena mal (*tu mamá*, 6 veces en Tu mamá v1). `[A]`

### En pausa: festejo
Bailo por ti (v1 y v3) y A ver si aguantas: el 6/8 llegó a salir, pero nunca sonó a afroperuano (sonó a chacarera, a balada o demasiado rápido). Se deja como **límite de v6-mini**; se retoma solo con otro modelo.

### Sueltos (un caso)
| Género | Canción | Resultado y lección |
|---|---|---|
| dance-punk en español | Entre pisos | muy mal: estilo gastado por la IA, voz inexpresiva y medio hablada. `[A]` |
| pop rock latino | Esta noche no | por debajo de lo esperado: voz femenina expuesta y aguda. Confirma P2. `[A]` |
| soul en inglés | Call It Even | gustó como experimento; el tema no sostuvo. `[A]` |
| future funk | 平気みたい (Future Funk Remix, *cover*) · だれのためでもない (directa), pendientes de escuchar | city pop recortado sobre house francés de filtros: 120 BPM en 4/4, *sidechain*, barridos de filtro, voz recortada en bucle, Rhodes y bajo *slap*. Se comparan las rutas *cover* y directa. El *cover* por el MCP cuesta 10 créditos y no hereda la letra (hay que pasarla). `[R · n=1]` |
| drift phonk | Not Even Mad (pendiente de escuchar) | P1, 140 BPM con medio tiempo, cencerro distorsionado y 808; voz cantada grave y recortada como textura, sin rap. Sin resultado aún. |
| city pop japonés | 平気みたい (pendiente de escuchar) | P1, 104 BPM, bajo *slap*, Rhodes, guitarra funky y metales suaves; mayor explícito. Sin resultado aún. |
| electro house | Louder Than My Head · Can't Reach Me (favorita v1b: ligeramente mejor; la voz del modelo aún se nota) | Louder: aceptable al primer intento (P1, voz femenina como gancho, 126 BPM, una sola palabra de intensidad), aunque el drop tarda: llevaba un `[Chorus]` cantado entre la subida y el drop. Su v2, con el drop antes de la primera estrofa, gustó menos. `[A]` **Forma investigada (2026-12-04, Osborn y EDMProd):** estrofa → `[Pre-Chorus - build-up, rising]` con el gancho cantado al final → `[Drop - instrumental, chopped vocal]` con el gancho cortado; dos vueltas, `[Breakdown]`, `[Build-Up]` y `[Final Drop]`; sin estribillo cantado aparte; primer drop hacia los 0:45. Se prueba en Can't Reach Me. `[H · fuentes, 0 casos]` |

## 4. Artistas
Una capa sobre las fichas, a partir de lo que funcionó: **un artista fija un sonido probado y define qué varía**, para hacer varias canciones con la misma identidad sin caer en la copia (la lección de Dime con quién).

- Cada artista es un archivo en `artistas/<slug>.md`, a partir de `plantillas/artista.md`: concepto, formación, sonido fijo (el estilo base), rango de variación, voz, territorio de temas y letra, estado y canciones.
- La canción lo indica en su `inspiracion.md` con `- **Artista:** <slug>`. Las carpetas de canciones no se mueven.
- **Estado:** «en prueba» con una canción; **consolidado** con 3 canciones en el catálogo o mejor. Si dos seguidas no gustan, se revisa qué varió de más.
- Artistas **ficticios y originales:** sin imitar a nadie real ni usar nombres de artistas existentes. Sus temas no son vivencias del usuario.
- Un artista hereda las reglas de su perfil y su ficha; solo añade lo propio.
- La web los agrupará cuando un artista tenga 2 canciones o más.

## 5. Generar y descargar con el MCP de Suno
Suno tiene un MCP oficial (`https://api.suno.com/mcp`). Se conecta iniciando sesión (`/mcp` en Claude Code), sin clave, con cualquier plan. **Ruta por defecto:** Claude envía el paquete y el usuario escucha. Pegarlo a mano en la web sigue valiendo.

**Generar**
- `audio-create` en **modo custom**: `title`, `style` y `lyrics` tal cual de `suno.md`. Nunca `description`: con ella, Suno escribe su propia letra y estilo.
- **Modelo:** el que permite el plan (`account-usage` → `allowed_models`; gratis: `v6-mini`). Decirle al usuario cuál se usa.
- **Cada generación da 2 tomas y gasta créditos** (10 en el plan gratis). Claude pide permiso antes de cada una y manda una `idempotency_key`. Créditos: consultar `account-usage` (2026-12-01: 100 al mes; la web decía 50 al día en noviembre: vale lo que diga la cuenta).
- **Estándar: sin `controls`.** Así Suno no reescribe el estilo `[H · n=1, se comprueba en cada generación]`. `vocal_gender` y `duration` (sin `duration_strict`), los de `suno.md`. `negative_style`, `style_influence`, `variety` y `weirdness` solo en experimentos, de uno en uno.
- **Como mucho 2 generaciones a la vez** en la cuenta gratis: una tercera devuelve `concurrency_limit_exceeded` sin cobrar. Se espera a que terminen y se reintenta con la misma `idempotency_key`. `[R · 2026-12-02]`
- Después, `audio-wait` (con los dos ids) devuelve los enlaces; el estilo de los metadatos se compara con el prompt y va a `notas.md` con el id de cada toma.

**Toma A y toma B** (`v1a`, `v1b`)
- Por el MCP: la primera toma que devuelve `audio-create` es la A. En la biblioteca (`library-search`), las dos tomas de una generación tienen la misma hora y la A sale primero. `[R · n=2: Same Pose, Always Good]`
- Archivos bajados de la web: **la «A» y la «B» de la web no siempre son las del MCP.** En Como que no y en Not Your Type venían cruzadas (la «A» de la web era v1b), y en Repítela no. `[R · n=3, 2026-12-03]` Como el usuario dice cuál prefiere con las letras de la web, se traducen antes de anotar la favorita.
- Para emparejarlos, la duración sirve si las dos se separan más de medio segundo (Repítela: 180.00 y 179.20 s). Si no, porque puede coincidir al centésimo y el mp3 añade unas décimas, lo que decide son los **cortes de sección** de `audio-analysis` (gratis), comparados con la letra sincronizada de cada archivo. El estribillo cae en el mismo segundo, ±1 s. La tonalidad de librosa sirve de apoyo cuando coincide con la de Suno. Los archivos se nombran según el orden del MCP. `[R · n=2]`

**Descargar**
- **Con créditos de descarga:** `audio-download`; si responde `requires_credit`, pedir permiso antes de gastarlo.
- **Sin ellos:** desde la web de Suno, y el archivo se deja en `audio/` o se pasa por el chat.
- **Solo se descarga la favorita**, y una segunda si es distinta y gustó. Luego, `analizar_audio.py --save`, `sincronizar_letra.py` y `build_web.py` (ver `paquete-cancion.md`).

## 6. Evaluar las tomas

**Tres fuentes** (comparadas el 2026-12-01 con Same Pose v1a y Always Good v1b):

| | Análisis de Suno (`audio-analysis`) | `analizar_audio.py` | Oído del usuario |
|---|---|---|---|
| Cuándo | sin descargar, gratis, pero gasta mucho contexto (miles de pulsos) | con el archivo | siempre: decide |
| Tempo | sí (coincide ±1) | sí | si se siente apurada |
| Tonalidad | sí | menos fiable: confunde la relativa (mayor ↔ menor) en 3 de 4 casos revisados | — |
| Compás, secciones, qué suena | **solo aquí** (detectó la chacarera) | no | sí |
| Brillo, energía, densidad | no | **solo aquí** | — |
| Audios de referencia | no | **sí** | sí |
| Letra sincronizada | por palabra, ±1 s de la nuestra: de reserva | por línea: la que usa la web | — |

- **El análisis de Suno se pide solo ante dudas de género o compás, o en los experimentos**, y se resume en 4 líneas en `notas.md` (compás, tonalidad, tempo, etiquetas de voz y género). No se guarda en archivos ni va a la web. Se reconsidera si anticipa el veredicto del oído en 3 casos o más (va 1).
- **Si las dos tonalidades no coinciden,** se anotan las dos y no se saca lección del modo. Un «mayor» de librosa en una canción pedida en menor se confirma siempre con `audio-analysis` (es gratis).

**Lista por toma**
1. **Voz, a ciegas (1–5, cuánto se nota la IA):** Claude presenta las tomas como X e Y sin decir qué cambió y lo revela tras la puntuación. En P2, si las dos tomas sacan 4 o más, la generación se descarta.
2. **Voz medio hablada sin pedirla:** se descarta la toma.
3. **Género:** ¿suena a lo pedido? Si no, se descarta.
4. **Arco:** ¿crece hacia el estribillo? Desempata.
5. **Letra cantada:** versos saltados, inventados o mal pronunciados. Se descarta si rompe el estribillo.
6. **Artefactos:** brillo metálico, finales de palabra repetidos, bucles, coros que delatan.
7. **Tempo y duración frente a lo pedido:** solo se anotan.
8. **A `notas.md`:** id, parámetros, si el estilo de los metadatos es igual al prompt, veredicto parafraseado y una lección candidata marcada `[A]`.

Si ninguna toma pasa los puntos 1 a 3, no se descarga y quedan 3 líneas en `notas.md`.

## 7. Experimentos en curso
**En pausa (2026-12-02):** el usuario prefirió no gastar créditos en varias versiones de una misma canción. Las cuatro pendientes se generaron tal cual (equivalen a los experimentos 1, 2, 4 y 5), y las comparaciones (3 y 6) quedan para cuando una canción lo merezca.

Objetivo: que la voz en español (P2) deje de sonar a IA. **Una variable por generación, de una en una:** Claude genera, el usuario escucha a ciegas y decide la siguiente. **Como mucho 3 generaciones de la misma canción** (decisión del usuario, 2026-12-02). Créditos al 2026-12-01: 90.

| # | Canción | Parámetros | Hipótesis | Qué mirar |
|---|---|---|---|---|
| 1 | Se me nota | tal cual, sin `controls` | voz por timbre + letra general sobre la instrumental probada quitan la voz de balada | voz 1–5; ¿adornos sin reescritura? |
| 2 | Como que no | tal cual (autotune) | el autotune suena al género, no a IA | voz 1–5; ¿dembow y 808? |
| 3 | Se me nota | = 1 + `negative_style` (`crooning, belting, gospel, salsa`) | lo negativo quita los adornos; la cuenta gratis lo acepta | a ciegas contra 1 |
| 4 | Tu mamá ya me quiere | tal cual | réplica de 2 | igual que 2 |
| 5 | Not Your Type | tal cual | `major key` al principio y gancho corto la acercan a la referencia | modo y oído |
| 6 | Se me nota (la última) | según 1 y 3: si 1 salió bien, `heartfelt` en la voz (prueba del contraejemplo); si salió mal, `style_influence` 0.8 | aísla la regla de la voz o la adherencia | a ciegas contra 1 |
| — | Artista piloto | ver sección 4 y `artistas/` | el sonido de Pinch Me se reproduce con otra canción | lista por toma |

- Si una llamada con `controls` o `negative_style` falla, mirar `account-usage` antes de reintentar.
- `variety` y `weirdness` quedan fuera por créditos.
- Tras cada resultado se actualiza la etiqueta de la regla afectada.

## 8. Plan gratis y ruta Pro

**Plan gratis** (2026-12-01, según el MCP): solo `v6-mini`; 10 créditos por generación; 0 créditos de descarga; uso no comercial; sin stems en la web. Por el MCP, la cuenta reporta `controls.advanced`, que está sin probar (experimento 3). En la web: Vocal gender, duración, Variety y Personalize, que se dejan por defecto.

**Ruta Pro** (el usuario la está considerando, 2026-12-02). Con el MCP, Pro deja el flujo automatizado de punta a punta:
- **Modelo v6** (`model` en `audio-create`): respeta mucho mejor el tempo, la tonalidad y el inicio suave que v6-mini `[A · muestra de ノイズ]`. v6-wild es más experimental. No es la solución mágica: la muestra con v6 también sonó a IA.
- **Créditos de descarga** (Pro: 20 al mes, Premier: 60, según la web en noviembre): Claude baja, analiza y sincroniza las tomas sin pasos a mano.
- **Voces y personajes** (`voices-list`, `characters-save`): mantener la misma voz entre canciones, clave para los artistas. Sin probar.
- **Derechos comerciales** al generar con un plan de pago.
- **Opciones de cada `suno.md`** (sección *Si tienes Pro*): weirdness 25–40 %, style influence 65–80 %, 2–3 estilos excluidos y Variety baja con un estilo detallado. Salen de guías de la comunidad (HookGenius, Jack Righteous, roo.beehiiv): **sin verificar en una cuenta de pago**.
