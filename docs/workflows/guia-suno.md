# Guía para escribir el input de Suno

Reglas prácticas para `suno.md`. Los límites de Suno cambian entre versiones y planes: **verifícalos en la web** y actualiza esta guía si difieren.

## Receta vigente (revisar antes de entregar el paquete)
Lo que han dejado las 16 canciones hasta el 2026-11-28, resumido. El detalle y el porqué, en *Lecciones de las generaciones*.
- [ ] **Género poco gastado** por la música hecha con IA (no dance-punk de voz hablada).
- [ ] **El ánimo y `minor key` (si va en menor) al principio del estilo**, nunca en medio. Sin *bright*.
- [ ] **Género enérgico: pedir unos 10 BPM menos** de lo que se quiere (v6-mini acelera) y una sola palabra de intensidad.
- [ ] **La voz dentro de la mezcla y en registro medio**, no expuesta al frente ni subiendo a notas altas.
- [ ] **La voz se describe por el timbre y el registro, nunca por una emoción o una cualidad** (*melodic, sweet, soulful, heartfelt, raw, powerful*): Suno las convierte en *crooning*, *legato*, *belt* o *silky*, y ahí se nota la IA. En el urbano, con autotune (hipótesis, 2026-12-01).
- [ ] **Instrumentos cálidos** si se quiere menos brillo (pads, guitarra limpia, fuzz suave, piano eléctrico): los adjetivos de mezcla no bastan.
- [ ] **Idioma:** inglés o japonés por defecto. En español la IA se nota más; si va en español, voz media, producción cálida y **la voz es lo que decide la toma**. Los coros son una lotería: a veces delatan la IA (Mentira) y a veces funcionan (No me sale). No se piden en la letra, y la toma se elige de oído.
- [ ] **Estructura corta:** estribillo antes de 0:40, dos estrofas como máximo, 2:30–3:00 (2:30–2:45 si es enérgica).
- [ ] **Estilo de 300 caracteres como máximo**, sin nada en negativo; letra de 3000 como máximo.
- [ ] **Opciones del plan gratis por defecto** (Variety y Personalize sin tocar).
- [ ] **Al elegir la toma:** descartar la voz medio hablada (*half-spoken*, *talk-sing*) y preferir la que crece hacia el estribillo.

## Título
Corto (1–5 palabras) y en el idioma de la letra, salvo que se decida otra cosa.

## Estilo
- Describe, no nombres: **nunca nombres de artistas, bandas ni canciones**. Suno los bloquea, y además es lo correcto.
- Orden sugerido: `género + subgénero, ánimo, instrumentos clave, tempo, voz, producción/época`.
  - Ejemplo: `melancholic city pop, 80s Japanese, warm electric piano, slap bass, 105 BPM, soft female vocals, glossy analog production`.
- En inglés: Suno lo interpreta mejor, aunque la letra sea en otro idioma.
- **Máximo 300 caracteres.** Según fuentes no oficiales, v6 admite 1000 en el estilo y 5000 en la letra (HookGenius, 2026-11); el límite exacto de v6-mini no está verificado, pero con 300 y 3000 hay margen de sobra (las 16 canciones hasta el 2026-11-28: estilos de 190–289, letras por debajo de 1700). Un estilo corto y concreto sale menos «promedio».
- **Describe la grabación, en positivo:** cómo y dónde se grabó (`close-mic'd vocal`, `small room`, `tape-saturated`, `one-take performance`) en vez de pedir que «suene real». **Nada en negativo dentro del estilo**: con `no autotune`, Suno se queda con *autotune* y pierde el *no*. Lo negativo va en Exclude Styles, solo si el plan lo muestra.
- 1–2 géneros como mucho, con un instrumento o textura concreta.
- Si importa el idioma del canto, inclúyelo: `Japanese vocals`, `Spanish lyrics`, `Brazilian Portuguese vocals`.

## Letra
Antes de escribirla, `oficio-letra.md` (cómo escribir). Esta sección trata de cómo dársela a Suno.

- Etiquetas de estructura entre corchetes: `[Intro]`, `[Verse 1]`, `[Pre-Chorus]`, `[Chorus]`, `[Bridge]`, `[Instrumental]`, `[Outro]`, `[End]`.
- Se pueden poner indicaciones breves en la etiqueta: `[Chorus - powerful]`, `[Verse 2 - whispered]`. Con moderación.
- Paréntesis para coros o ecos: `(oh-oh)`.
- Versos de largo parecido dentro de cada sección ayudan a que la melodía sea estable.
- **Máximo 3000 caracteres de letra** (con la duración objetivo, una letra suele quedarse en 1000–1700).
- **Japonés:** escribir normal (kanji + kana). Si Suno lee mal un kanji, poner esa palabra en hiragana en `suno.md` (la versión con kanji queda en `traducciones.md`).
- **Pronunciación (sobre todo en el plan gratis, que da menos intentos):**
  - De entrada, en hiragana los kanji con varias lecturas posibles (何, 端, 方...) y los números.
  - Sin comillas japonesas 「」 en la letra: integrar el diálogo en la frase.
  - Versos cortos y con pausas claras (un espacio entre bloques de sentido).
  - Anotar en `notas.md` las palabras que Suno lea mal, para aprender qué evitar.
- Nada de texto extra que no deba cantarse (comentarios, traducciones) dentro del bloque de letra.

## Duración y estructura
Regla del 2026-11-27, tras escuchar las tomas: los estribillos son lo mejor de las generaciones, y las canciones largas se hacen pesadas.
- **La duración según la energía:** con géneros muy enérgicos (anime rock, trance, punk), **2:30–2:45**: mantener la intensidad mucho rato cansa y multiplica los artefactos. Las baladas y el dream pop aguantan hasta 3:00–3:15.
- **La duración mitiga, no arregla:** si las estrofas no salen bien, se acorta y se recortan estrofas, pero el problema sigue estando en la letra.
- **Duración objetivo: 2:30–3:00.** La letra tiene que llenar esa duración. Con una letra corta y 3:30 (Lane Ropes), Suno rellena con instrumental.
- **El estribillo llega antes de unos 0:40:** una intro breve (o ninguna), una sola estrofa corta antes del primer estribillo y el pre-estribillo opcional.
- **Abrir con el gancho** (un adelanto del estribillo o una frase ancla) cuando el género lo permita.
- **Menos estrofas:** dos como máximo, más un puente corto. Las estrofas son lo más flojo de las letras hasta ahora; mejor pocas y buenas.
- **Estructura base:** `[Intro]` corto → `[Verse 1]` → `[Chorus]` → `[Verse 2]` → `[Chorus]` → `[Bridge]` → `[Chorus]` → `[End]`.

## Generar y descargar con el MCP de Suno
Suno tiene un MCP oficial (`https://api.suno.com/mcp`). Se conecta iniciando sesión con la cuenta de Suno (`/mcp` en Claude Code), sin clave, y funciona con todos los planes. Conexión verificada el 2026-12-01: lee la cuenta, los créditos y la biblioteca. **Ruta por defecto para generar:** Claude envía el paquete y el usuario escucha. Pegarlo a mano en la web sigue valiendo.

**Generar**
- `audio-create` en **modo custom**: `title`, `style` y `lyrics` copiados tal cual de `suno.md`. Nunca `description`: con ella, Suno escribe su propia letra y su propio estilo.
- **Modelo:** el que permite el plan (`account-usage` → `allowed_models`; en el gratis, solo `v6-mini`). Hay que decirle al usuario cuál se usa.
- **Cada llamada da 2 tomas y gasta créditos del plan.** Claude pide permiso al usuario antes de cada generación y manda una `idempotency_key`, para que un reintento no cobre dos veces.
- **Opciones:** las mismas reglas que en la web. Sin `controls` (Variety queda en su valor por defecto), y `vocal_gender` solo si `suno.md` lo pide. El MCP expone opciones (weirdness, style influence, estilos excluidos) que la web del plan gratis no muestra: no se usan hasta probarlas.
- Después, `audio-wait` avisa cuando las tomas se pueden escuchar y devuelve sus enlaces. El estilo que Suno usó en cada toma viene en sus metadatos y va a `notas.md`: ya no hace falta copiarlo de la web.
- **Sin `controls`, Suno no reescribe el estilo** (A ver si aguantas, la primera generación por el MCP, 2026-12-01): las dos tomas usan el prompt tal cual. En la web, Variety Normal sí lo reescribía. Así se queda: más fiel a lo pedido.
- **Coste:** 10 créditos por generación (2 tomas) en el plan gratis.
- **`audio-analysis`** (gratis, sin descargar): ver *Evaluar las tomas*, abajo.

**Evaluar las tomas: tres fuentes que se complementan** (comparadas el 2026-12-01 con Same Pose v1a y Always Good v1b, que tienen audio en el repo y están en la biblioteca de Suno)

| | Análisis de Suno (`audio-analysis`) | `analizar_audio.py` (librosa) | El oído del usuario |
|---|---|---|---|
| Cuándo | en cuanto salen las tomas, sin descargar y gratis | con el archivo en `audio/` | siempre: decide |
| Tempo | sí (130 y 86; coincide con el nuestro ±1) | sí (129 y 86) | si se siente apurada |
| Tonalidad | sí | sí, pero menos fiable: en Always Good v1b dijo Re# mayor y Suno, Si♭ menor (se pidió menor) | — |
| Compás | **solo aquí** (3 o 4) | no | — |
| Secciones | **solo aquí** (las que se repiten llevan la misma letra: el estribillo) | no | — |
| Qué suena | **solo aquí**: etiquetas de voz, instrumentos y género (detectó la chacarera que oyó el usuario) | no | sí |
| Brillo, curva de energía, densidad | no | **solo aquí** (la base de las lecciones del brillo y de la toma que crece) | — |
| Audios de referencia | no (solo canciones de la biblioteca) | **sí** | sí |
| Letra por palabra | `audio-lyrics-alignment`: gratis y por palabra; coincide con la nuestra por línea a ±1 s | `sincronizar_letra.py`: local y por línea; es lo que usa la web | — |

**Orden:**
1. Al salir las tomas, Claude trae el análisis de Suno y lo resume en `notas.md` junto a cada toma: compás, tonalidad, secciones y lo que suena frente a lo pedido (otro género, voces que no se pidieron). Sirve para saber qué escuchar, no para descartar: decide el oído.
2. Las tomas que el usuario guarda pasan por `analizar_audio.py --save` (brillo, energía y densidad para la web) y `sincronizar_letra.py`.
3. **Si las dos tonalidades no coinciden,** se anotan las dos y no se saca ninguna lección del modo (mayor o menor) hasta oírlo. Si `sincronizar_letra.py` falla en una parte, se prueba la alineación de Suno para esa parte.

**Descargar las tomas** (a `audio/` de la canción)
- **Con créditos de descarga** (los planes de pago los traen; también se pueden conseguir de otras formas): `audio-download`. Si responde `requires_credit`, Claude pide permiso antes de gastar el crédito.
- **Sin créditos de descarga:** se baja desde la web de Suno, como se pueda en ese momento, y el archivo se deja en `audio/` o se pasa por el chat.
- Luego sigue igual: `analizar_audio.py --save`, `sincronizar_letra.py` y `build_web.py` (ver `paquete-cancion.md`).

**Toma A y toma B** (`v1a`, `v1b`)
- **Generada por el MCP:** la primera de las dos tomas que devuelve `audio-create` es la A, y la segunda, la B. El id de cada toma se anota en `notas.md` junto a su estilo.
- **Generada en la web:** en la biblioteca (`library-search` por título), las dos tomas de una generación tienen la misma hora de creación, y la A sale primero (comprobado con Same Pose, cuyos estilos coinciden con los de su `notas.md`).
- **Archivos bajados de la web:** Claude los empareja con su toma por la **duración**, que el MCP da con centésimas y suele ser distinta entre la A y la B (Same Pose: 179.96 s frente a 179.28 s), y los renombra. Si las duraciones coinciden, le pregunta al usuario. Renombrarlos antes sigue valiendo, pero ya no hace falta.

## Plan gratis
**Opciones que se pueden tocar (lo que ve el usuario, 2026-11-26 y 2026-11-27):** Vocal gender, la duración, **Variety** y **Personalize**, sí. **Weirdness y Style influence, no.** Exclude Styles no le aparece.
- **Variety** (Normal por defecto; también High, Extra y Max): según la interfaz, deja que cada toma varíe ligeramente el estilo. **Suno reescribe el estilo de cada toma** (Ring of Its Own: la toma A con voz aguda y entrecortada, la B con voz media y ligada) y puede quitar palabras pedidas (quitó el ánimo *wry melancholic*). **Regla (usuario, 2026-11-27): dejarlo por defecto (Normal).**
- **Personalize:** se enciende o se apaga. Encendido, usa *My Taste*, que según Suno aprende los géneros, ánimos y referencias que te gustan a partir de lo que escuchas y marcas, y se puede ver y editar desde el menú de la cuenta (help.suno.com). El usuario lo ve también como un estilo propio que se puede escribir a mano. **Regla (usuario, 2026-11-27): dejarlo por defecto.** Sin verificar cómo se combina con el estilo escrito.
- **Regla general:** una opción que no se entiende bien se deja en su valor por defecto. En `suno.md` se anota «por defecto, sin tocar».
- **Estilo final:** copiar en `notas.md` el estilo que Suno muestra en cada toma. Es lo que de verdad se usó. En `suno.md`, la sección *Opciones avanzadas* solo lleva lo que el plan deja tocar. Si aparece una opción nueva, se confirma con el usuario antes de recomendarla y se anota aquí.

Verificado en suno.com/pricing el 2026-11-08:
- Modelo: **v6-mini**, el único modelo gratuito desde el 2026-09-09. v6 y v6-wild son de pago (Pro y Premier).
- **50 créditos al día**, que no se acumulan (unas 10 canciones). Cada generación da 2 versiones.
- Sin descargas mensuales de canciones en el plan gratis (Pro tiene 20 al mes y Premier 60). El MCP lo confirma: 0 créditos de descarga en la cuenta gratis (2026-12-01). Para bajar las tomas, ver *Generar y descargar con el MCP de Suno*. Si no se puede descargar, anotarlo en `notas.md` y guardar el link de la canción.
- Sin derechos comerciales, sin separación de stems y sin comprar créditos extra.
- **Uso no comercial.** Si algún día se publica o monetiza, hace falta un plan de pago al momento de generar. Ver `docs/decisiones.md`.

## Lecciones de las generaciones
Lo aprendido canción a canción (detalle en el `notas.md` de cada una).
- **v6-mini se sale del estilo:** acelera el tempo (星の時差: 99 BPM frente a 90; ノイズ: 172–185 frente a 160) y puede ignorar el modo (ノイズ salió en mayor aunque se pidió menor). v6 respeta mucho mejor el tempo, la tonalidad y el inicio suave.
- **Lo rápido y denso suena más «a IA».** En ノイズ (J-rock a 160 BPM, guitarras distorsionadas, cuerdas, voz a pleno pulmón) las tres tomas tenían matices artificiales, más cuanto más rápida y brillante era la toma. Para canciones enérgicas:
  - pedir un tempo algo menor (~140–150) y menos capas de instrumentos;
  - usar una sola palabra de intensidad en el estilo (no *powerful* + *explosive* + *full power* a la vez);
  - dejar que las estrofas bajen de verdad antes del estribillo;
  - probar `warm mix` o `natural vocals`.
- **Las baladas a tempo medio** (星の時差) salieron más naturales.
- **Lo lento, corto y con pocas capas funciona.** Vuelta entera (bolero, 76 BPM, 6 instrumentos, `warm natural mix`): v6-mini respetó el tempo y el estilo gustó mucho. Casualidad, con más ingredientes (época, dúo, órgano, trémolo, reverberación), salió acelerada (112 frente a 80) y su música quedó solo en pasable.
- **Entre pisos (dance-punk / post-punk con voz inexpresiva y medio hablada, en español) salió muy mal** (2026-11-26; se retiró el 2026-11-28 y volvió el 2026-11-29 al archivo de la web, como ejemplo):
  - **Ese estilo está gastado.** Un creador de TikTok lo popularizó con canciones hechas con IA y todas suenan igual. Evitarlo.
  - **En español el usuario nota mucho más la IA**, tanto en la voz como en la letra: ahí ve enseguida los versos sin sentido. Si lo que importa es que no se note la IA, mejor japonés o inglés. Según la comunidad, el inglés es el idioma que Suno canta con más naturalidad.
  - Se recomendaron opciones (Weirdness, Style influence) que el plan gratis no deja tocar. De ahí la sección *Opciones que se pueden tocar*.
- **Pink Now (shoegaze en inglés, voz suave hundida en la mezcla, 100 BPM) es la que menos se nota «a IA»** hasta ahora (usuario, 2026-11-27). Entre pisos, en cambio, respetó el tempo (117 frente a 118) y salió la más oscura (2525 Hz), y aun así no gustó. **Las medidas no bastan:** lo que más pesa en que se note la IA es el género (gastado o fresco), el idioma, la letra y que la voz no esté expuesta al frente.
- **乗り遅れろ (anime rock, 168 BPM) salió aceptable:** tempo bien (172), pero otra vez **en mayor aunque se pidió menor** (2 de 2 en anime rock con v6-mini), brillante (3206 Hz) y con energía casi plana. Con v6-mini, `minor key` en medio del estilo no basta: ponerlo al principio, junto al ánimo (`dark melancholic`), y evitar *bright*.
- **避雷針 (rock trance, ánimo y `minor key` al principio del estilo) salió en menor y a tempo exacto** (152, Sol menor), por primera vez en una canción de anime con v6-mini (2026-11-27). **Regla:** el ánimo y el modo van al principio del estilo, no en medio.
- **El brillo viene de los instrumentos, no de las palabras de mezcla.** Confirmado en Lane Ropes: con solo instrumentos cálidos (fuzz cálido, guitarra limpia con chorus, pads) salió a 1918 Hz, lo más oscuro del proyecto. Con supersaw y guitarras distorsionadas, *tape-saturated* no bajó el brillo (3218 Hz frente a 2854 de la referencia). Si se quiere menos brillo, elegir instrumentos más cálidos (pads, guitarras limpias o con fuzz suave, piano eléctrico) en vez de añadir adjetivos.
- **Esta noche no (pop rock latino en español, voz femenina al frente) quedó por debajo de lo esperado** (2026-11-28): en las dos tomas se nota la IA en la voz. Es la toma más brillante en mucho tiempo (3013 Hz) y Suno añadió *climbing into high notes*. Confirma la lección de Entre pisos: **en español, voz expuesta y aguda = se nota la IA**. Para pedir pop rock en español: voz en registro medio y una producción oscura al principio del estilo.
- **Pinch Me (emo punk psicodélico en inglés, voz dentro de la mezcla) gustó** (2026-11-28), aunque salió a 152 BPM y en mayor.
- **Mentira (cumbia peruana sufrida en español, voz masculina en registro medio) sorprendió para bien** (2026-11-29, v1a). v6-mini respetó a la vez el tempo (96), el menor y la duración (3:00). Lo que más delató a la IA fueron los coros y las voces juntas. **Corrección de No me sale (2026-11-29):** con una sola voz pedida y sin paréntesis en la letra, Suno añadió coros igual en una de las tomas, bien usados (reparten las frases con la voz principal), y esa fue la favorita. Los coros no son el problema en sí, sino cómo salen en cada toma. La toma favorita, además, fue la que crece hacia el gancho; la otra se queda arriba de principio a fin. La toma con voz nasal y medio hablada (v1b) perdió el género: en estilos sentimentales, la emoción de la voz es parte del género.
- **Dime con quién (2026-11-29) reprodujo el estilo de Llegaste tarde casi exacto** (menor, 99 BPM, 2:59), pero quedó en «pasable» y pasó al archivo. **Lección:** un mismo estilo sale de forma fiable en v6-mini, pero repetirlo no da otra canción buena: con la instrumental idéntica, todo depende de la letra y la melodía. Una cumbia nueva debe cambiar algo audible (tempo, instrumento líder, voz o un arco con un verso sobrio y un *break*), porque la energía de esta receta va al máximo de principio a fin.
- **Llegaste tarde (2026-11-29) también pasó al archivo:** al usuario le faltó cumbia peruana, por un exceso de guitarra eléctrica, y la voz le sonó procesada, casi a canción evangélica. **Lecciones:**
  - En la cumbia peruana, la melodía la llevan el teclado y los metales. Pedir la guitarra eléctrica al frente la saca del género.
  - Palabras como *raw*, *tearful* o *belted hook* hacen que Suno añada por su cuenta *crooning legato*, *slapback echo*, dobles de octava y *chorus harmony pads*: un brillo de balada. Para una voz de orquesta, pedir *dry upfront voice* y el timbre concreto (*tenor, slightly nasal, light vibrato*).
  - El estilo que reescribe Suno sirve de diagnóstico: ahí se ve qué añadió que no pedimos.
- **Que no pase nada (bolero íntimo en español) gustó en la toma con voz suave y sedosa** (2026-11-29, v1b), aunque se alejó un poco de la referencia. Salió con el tempo y la duración pedidos y con una mezcla oscura (1825 Hz). La toma con voz ronca y ahumada no encajó y tenía un bucle de instrumentos que sobraban. **En los tres últimos estilos en español, la voz es lo que decide la toma:** las medidas casi no cambian entre tomas.
- **Bailo por ti v1 (festejo afroperuano, 2026-11-29) salió demasiado rápida y con la voz aguda.** Se pidió 112 BPM, un supuesto sin medir la referencia, y una voz *powerful earthy … low-mid register*. **Lecciones:**
  - sin medida de la referencia, pedir un tempo moderado y describir el vaivén (*relaxed mid-tempo sway*) en vez de subirlo por intuición;
  - *powerful* lleva la voz hacia arriba aunque se pida un registro medio. Para una voz grave, nombrar el tipo y no pedir potencia.
  - **v2:** *husky* se volvió susurro (*hushed, close-mic, whispered ad-libs*): una voz ronca no es una voz baja de volumen, pero Suno las confunde. Para una voz grave que canta fuerte, probar *full-bodied alto, strong chest voice* (v3, sin verificar).
  - **La quijada sonó «como resortes»:** v6-mini no imita bien la percusión poco común. Mejor nombrar solo los instrumentos que sabe hacer y dejar que el género ponga el resto.
  - **v3 (2026-12-01, al archivo):** sin la quijada, la instrumental ya no sonó rara. Pero la voz empeoró y no sonó a festejo. Suno convirtió *soulful, strong chest voice* en *crooning, legato* y *slapback echo*, los adornos de Llegaste tarde. **Lecciones:** *soulful* (como *raw* o *belted*) lleva la voz a la balada; para una voz de género popular, pedir *dry upfront voice*, el registro y una actitud (*teasing*, *playful*), no una potencia. Y **nombrar el compás cuando el género lo define** (el festejo es 6/8): *mid-tempo sway* no basta, y el nombre del género tampoco (hipótesis, sin verificar). Se probó en A ver si aguantas.
  - **A ver si aguantas (2026-12-01, descartada sin guardar tomas):** el 6/8 sí salió (el análisis de Suno midió compás ternario en las dos tomas), pero la canción quedó muy rápida, la voz no convenció y sonó a chacarera, no a afroperuano. El etiquetador de Suno dijo lo mismo que el oído (*chacarera*, charango). **Se deja el festejo:** con v6-mini no sale el género, ni con el compás, ni con la voz seca, ni con los instrumentos nombrados. Si se retoma, que sea con otro modelo.
- **Always Good (trip-hop en inglés, voz femenina grave dentro de la mezcla) dio buenos resultados** (2026-11-29, v1b). Tempo y duración exactos (86 BPM, 2:44) y una mezcla oscura (1722–2051 Hz). Con tres casos (Mentira v1b, Always Good v1a y la contraria, No me sale v1b), **dos patrones de las tomas**:
  - **La voz medio hablada (*half-spoken talk-sing*) delata la IA.** Suno la elige solo, aunque no se pida. La toma que sale así se descarta.
  - **Gana la toma que cambia dentro de la canción:** la voz que crece hacia el estribillo, un arco de energía. Pierde la correcta pero plana.
- **へたくそ (rock indie japonés, voz masculina ronca, 2026-11-29) completa la prueba de Always Good:** el usuario nota una mejora clara en japonés y en este género, aunque todavía la encuentra algo genérica. La favorita (v1a) tiene partes que gustaron. **Lo que deja:**
  - **La receta vigente vale en las dos mitades:** inglés con voz femenina lenta y japonés con voz masculina a tempo medio.
  - **Sin palabras de intensidad, v6-mini no aceleró el rock:** se pidieron 132 BPM y salieron 136 y 129. El margen de 10 BPM de la receta quizá sobre cuando el género es crudo y de pocas capas.
  - **La favorita salió en mayor** (pedida en menor) **y con voz alta y susurrada**, según Suno. La intimidad y la ronquera pesaron más que el registro medio que pide la receta. Es un solo caso: no cambia la regla.
- **Still One (K-pop en coreano, base *TT*, 2026-12-01) salió aceptable, pero al archivo:** Suno copió el estilo casi palabra por palabra y el tempo (129 BPM), pero salió en menor, y la favorita, con voces graves y oscuras en las estrofas. No se pareció a la referencia, que es luminosa. **Lecciones:**
  - si la referencia es alegre y no se conoce su tonalidad, pedir `major key` de todas formas: un ánimo doble (*playful lovesick*) deja a Suno elegir el lado triste;
  - un gancho que es la frase entera, repetido 17 veces, cansa. Ver `oficio-letra.md`.
- **Voces en español: describir el timbre, no la emoción** (2026-12-01, cinco casos). Suno añade adornos de balada cuando la voz se describe con una cualidad: *melodic* → *crooning legato* (Que se entere), *sweet melodic* → *smooth silky* (Ridículo), *heartfelt* → *powerful full-voice belt* (Te quedaste), *soulful* → *crooning … slapback echo* (Bailo por ti), *raw tearful* → *crooning legato* (Llegaste tarde). En las cinco, el usuario oyó la IA en la voz. **Regla:** la voz se pide con el registro, el timbre y la producción (*baritone*, *slightly nasal*, *dry upfront*), y la emoción va en el ánimo del principio del estilo, no pegada a la voz.
- **Urbano en español (Que se entere y Ridículo, borradas el 2026-12-01):** las dos sonaron muy a IA en la voz. Ridículo evitaba el autotune a propósito; en el urbano es parte del género, y sin él la voz no se siente del género. **Hipótesis por probar** en Como que no y Tu mamá ya me quiere: pedir *auto-tuned … vocals*. Que se entere, además, salió como *Latin dance-pop* de house a cuatro y no sonó a sesión: en el urbano, pedir la base del género (dembow, 808), no *dance-pop*.
- **Same Pose (K-pop en coreano, Baltimore club, base *Ditto*, 2026-12-01) gustó y va al catálogo:** menor, 129 BPM, 3:00 y mezcla oscura, como se pidió. Funcionaron el coro en unísono (*gentle unison hooks*), la voz aireada dentro de la mezcla y la producción *lo-fi*. **Lo que falló:** Suno añadió por su cuenta *clipped rhythmic staccato phrasing*, y la voz salió con repeticiones del final de las palabras y efectos de boca de más (hipótesis: son los cortes de voz del género). La toma con *powerful full-voice belt* se distorsionó más: tercera vez que *powerful* estropea una voz. Si una toma trae *clipped* o *staccato* en el estilo de Suno, contar con esos efectos.
- **Ranking del usuario hasta ahora (2026-11-27):** Pink Now (bien) > 避雷針 (ok, algo mejor) ≥ 乗り遅れろ (aceptable) > ノイズ > Entre pisos (lamentable). Lo que mejor ha funcionado: un género poco gastado, la voz hundida en la mezcla, tempo medio, inglés o japonés.
- **El plan Pro no es la solución mágica.** v6 respeta mejor el tempo y la tonalidad, pero la muestra de ノイズ con v6 también sonó «a IA». Lo que más mejoró los resultados en el plan gratis fue elegir bien el género y la voz.
- **Ring of Its Own (bedroom pop, ~2:40, estructura corta) respetó a la vez el tempo (108) y la duración (2:39 / 2:34)** y salió la más oscura del proyecto (1353–1607 Hz). El canto gustó: «mejora mucho». Lo flojo sigue siendo la letra, por el tema (2026-11-27).
- **El brillo metálico de la voz** es un artefacto del propio modelo, por encima de unos 3 kHz, y no se corrige desde el prompt. En el plan gratis, lo práctico es regenerar. Pedir una producción oscura o saturada como de cinta reduce los agudos donde aparece (opinión de la comunidad, sin verificar).
- **La letra pesa tanto como el estilo.** Un buen sonido no salva una letra literal: ver `oficio-letra.md`.

## Si tienes Pro (opcional)
La mayoría usa el plan gratis, así que esto va aparte. Cada `suno.md` lo trae al final, en *Si tienes Pro* (añadido a todas las canciones el 2026-11-27). **Sin verificar en una cuenta de pago:** sale de guías de la comunidad (HookGenius, Jack Righteous, roo.beehiiv) y de las pruebas de ノイズ con v6.
- **Modelo v6:** respeta mucho mejor el tempo, la tonalidad y el inicio suave que v6-mini (ノイズ, muestra v2a). v6-wild es más experimental.
- **Weirdness:** 25–40 % para un resultado estable y fiel al género; más alto, más sorpresas y más riesgo de artefactos.
- **Style influence:** 65–80 % para que siga el estilo pedido; más bajo, más libertad.
- **Exclude styles:** 2–3 términos como máximo (`autotune, pop`). Es el único lugar para lo negativo: dentro del estilo no funciona.
- **Variety** (slider de v6): con un estilo detallado, bajo o desactivado, porque reescribe el prompt. Las fuentes se contradicen: hay quien dice que en 0 la voz sale más plana.
- **Personas:** solo en planes de pago. Sirve para mantener la misma voz entre canciones.
