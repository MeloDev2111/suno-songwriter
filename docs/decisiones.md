# Decisiones

Registro vivo. Lo más reciente, arriba.

## Pendientes (próximos pasos)

0. **Pista primero, techno:** elegir el subestilo sin gastar (por referencias o con canciones conocidas), luego una generación instrumental para comparar 2 tomas (10 créditos) y seguir con la letra y la extensión. Quedan 50 créditos este mes. Después, la letra sobre esa pista y las dos rutas para completarla (unos 20 créditos).
1. **Valorar Blinking Twelve, First Try, Let It Go By, No soy celoso, Not Even Mad, 平気みたい (Future Funk Remix) y だれのためでもない** y decir la favorita de cada una. En los dos future funk, comparar las rutas *cover* y directa. Ya valoradas, falta el audio: Can't Reach Me (v1b) y 平気みたい (v1b).
2. **Una K-pop nueva que llegue al nivel de Same Pose,** el estándar del género según el usuario; Did You Eat? no llegó (demasiado suave, el tema no ayuda); en prueba con Let It Go By (más energía, voces de grupo, último metro de la noche). Not Your Type y Still One, las dos alegres sobre *TT*, quedaron por debajo y están en el archivo. Partir de lo que funcionó en Same Pose (lo-fi, voz aireada dentro de la mezcla, coros en unísono).
3. **Fable (le quedan unos 3 USD):** guardarlo para analizar los resultados de los experimentos y del piloto, cuando haya datos nuevos.
4. **Escuchar la letra sincronizada de 空を砕いて:** el puente no se alineó (sus dos líneas caen pegadas al segundo estribillo). Si molesta, borrar su `v1a.mp3.lyrics.json`.
5. **Valorar Nunca la mano v1a de oído** (generada; lista en su `notas.md`) y compararla con Vuelta entera: ¿la letra nueva mejora lo que faltaba?
6. **Valorar 星の時差 de oído** (pronunciación, unísono, cambio de tono; lista en su `notas.md`) e iterar si hace falta.
7. **Revisar el catálogo y decir qué canciones van al archivo** (`- **Estado:** archivo`). Ya están Entre pisos, Dime con quién, Llegaste tarde, Bailo por ti, Still One y Te quedaste.
8. **Comprobar de oído el inicio de la letra sincronizada de へたくそ v1a:** la estrofa arranca en el segundo 1 (en la B, a los 15 s).
9. **Pasar el detector de Impeccable por la web:** no está instalado en este equipo y los cambios para el coreano no pasaron por él.

Al completar un pendiente, se borra de aquí y se anota en el registro de abajo.

## 2026-12-05 · Modo pista primero y primer tour de sonido (techno)

- Modo nuevo a propuesta del usuario: primero se elige la pista entre instrumentales de varios subestilos y después se escribe la letra encima y se completa la canción (método *track and hook*). La fase de exploración conserva el nombre que le dio el usuario, **tour de sonido**. Workflow en `docs/workflows/modo-pista-primero.md`, skill `/cancion-pista-primero`.
- Para completar se prueban dos rutas sobre la misma toma, extensión con letra y cover con letra, y la que gane queda por defecto.
- Límite asumido: asegura el sonido, no la melodía del estribillo; rinde más en géneros donde el gancho es la pista.
- Primer tour: techno melódico, oscuro con línea ácida y minimal, 30 créditos (quedan 70).
- **Corrección del usuario, el mismo día:** tres generaciones fue un mal reparto. Las dos tomas de cada una repetían estilo y cada pista era el mismo bucle durante 2 minutos. Desde ahora el tour es **una sola generación** con los tres estilos seguidos, separados por una palabra hablada y al mismo tempo (10 créditos; cada toma es otro intento de los tres). 
- **Resultado de las rondas 2 y 3:** ni con un estilo por sección ni con el recorrido descrito en el campo de estilo cambió el sonido dentro de una pista (oído del usuario). En v6-mini, una generación da un solo sonido. El tour pasa a ser una generación del subestilo elegido sin gastar, para comparar sus 2 tomas.

## 2026-12-04 · Web: una dirección y una imagen para redes por canción

- Las canciones pasan de `#/song/2026-11-27-lane-ropes` a `songs/lane-ropes/` en el sitio publicado. Los buscadores y las redes no leen lo que va tras `#` ni ejecutan JavaScript, así que la única forma de tener una vista previa por canción en GitHub Pages es escribir una página estática por ruta en el build.
- La imagen de cada canción se dibuja con Pillow en el build, no con capturas del navegador: no añade Playwright al despliegue y tarda segundos. Las fuentes van en el repo (`herramientas/fuentes/`, OFL, unos 3,8 MB) para que el resultado no dependa de descargas.
- Abierta desde el disco sigue con `#`. Los enlaces viejos redirigen. Detalle en `docs/diseno-web.md`, *Rutas*.

## 2026-12-04 · Future funk: remix de 平気みたい y だれのためでもない
- **El usuario quiere un city pop más movido, «tipo remix»,** a partir de los remixes famosos del género. Investigado: la mezcla se llama **future funk** (city pop recortado sobre house francés de filtros; el remix de Night Tempo de *Plastic Love* es el ejemplo de referencia). Se descarta city pop con phonk: oscuro y menor, choca con el género.
- **Dos rutas, comparables:** *cover* en future funk de 平気みたい v1b (la favorita del usuario) y una canción nueva escrita como future funk desde el principio, a propuesta de la IA (más barata que city pop + *cover*). Mismo estilo en las dos.
- **El *cover* por el MCP cuesta 10 créditos,** como una generación, y no hereda la letra: hay que pasarla. Quedan 40.
- Not Even Mad: «un poco mejor» (valoración general, sin favorita).

## 2026-12-04 · Can't Reach Me, valorada; Not Even Mad (phonk)
- **Can't Reach Me:** ligeramente mejor que Louder Than My Head; la voz del modelo sigue delatando la IA en partes. Favorita v1b. La forma investigada del electro house no empeoró el resultado; queda como hipótesis con un caso a favor, débil.
- **Not Even Mad** (10 créditos; quedan 60): drift phonk, género nuevo, a pedido del usuario, que delegó el subgénero y el tema. La voz va cantada, grave y recortada, como textura, para que la IA se note menos (nada de rap ni voz hablada). Tema: la rabia fría tras una traición.

## 2026-12-04 · Forma del electro house; Can't Reach Me y No soy celoso
- **Did You Eat?, al archivo** (decisión del usuario).
- **Forma del electro house investigada** a pedido del usuario (Osborn, *Formal Functions and Rotations in Top-40 EDM*; EDMProd; guías de Suno): estrofa → subida con el gancho cantado → drop instrumental con la voz cortada, sin estribillo cantado aparte. Explica por qué el drop de Louder Than My Head tardaba. Va a `guia-suno.md` (*Sueltos*) y a `oficio-letra.md` como hipótesis.
- **Generadas (30 créditos; quedan 70):** *Can't Reach Me* (electro house con esa forma, el alivio de dejar morir el móvil en la fiesta), *No soy celoso* (cumbia con la instrumental y la voz de No me sale, a 100 BPM) y *平気みたい* (city pop japonés, género nuevo: el alivio de ya no echar de menos a alguien, con culpa). El usuario aceptó la recomendación de city pop; el tema lo eligió la IA.

## 2026-12-03 · Revisión de «salió en mayor»; tres canciones nuevas

- **La tonalidad de librosa confunde la relativa mayor con la menor.** Con el análisis de Suno: ノイズ v1a es Fa menor (librosa: Sol♯ mayor, su relativa), Llegaste tarde v1a es Re menor (librosa: Fa mayor) y Sleep It Off v1a es Mi menor (librosa: Sol mayor). Solo 乗り遅れろ salió de verdad en mayor (Si♭ mayor en los dos). **La lección «v6-mini ignora el modo menor» queda desmentida en general:** ante un «mayor» de librosa, se confirma con `audio-analysis` antes de sacar conclusiones. El tempo sí corre (ノイズ v1a: 182 BPM según Suno, pedido 160).
- **Pink Now:** la toma guardada es `3773c72e-…` (la que tiene «me gusta»), y su estilo final queda en su `notas.md`.
- **Generadas, una toma doble cada una (30 créditos):** *Did You Eat?* (K-pop con el estilo de Same Pose v1a sin el *staccato*), *Blinking Twelve* (shoegaze con el estilo de Pink Now tal cual, misma mecánica de letra: objeto doméstico que guarda una pérdida) e *First Try* (indie folk, propuesta libre de la IA: estacionar perfecto a la primera sin que nadie lo vea). Pendientes de escuchar.
- **Did You Eat? no convence** (valoración del usuario): demasiado suave, no se siente K-pop y el tema familiar no ayuda al género. **Let It Go By** (10 créditos más): otro tema (dejar pasar el último metro para no despedirse), el ADN de Same Pose con más energía (Jersey club a 136, voces de grupo, producción de idol-pop) y sin *wistful nostalgic*.

## 2026-12-03 · Sleep It Off, guardada; sonido fijo de Borrowed Face

- **Aceptable; favorita, la v1b** (la «B» de la web): el coro pega más y tiene más la vibra de la banda. La voz está casi al mismo nivel en las dos (la A, algo más limpia). Solo la v1b lleva letra sincronizada.
- **El estilo de Pinch Me v1a, tal cual por el MCP, pasa a ser el *Sonido fijo* de Borrowed Face:** la voz salió cerca de Pinch Me en las dos tomas, y el ritmo no se perdió como en Move On v3.

## 2026-12-03 · Louder Than My Head se queda con la v1b

- **La v2 no gustó tanto** (drop temprano y gancho acotado): se queda la v1b, que entra al catálogo sin letra sincronizada (el EDM va con voz cortada). `suno.md` vuelve a la letra de la v1.
- **Lección:** los ajustes razonados (drop antes, menos repetición) no garantizan una toma mejor. Con un género nuevo, una buena primera toma puede valer más que su iteración.

## 2026-12-03 · Sleep It Off, tercera canción de Borrowed Face

- **La envidia del mejor amigo, retirada** por el usuario: no volver a proponerla.
- **Tema elegido por la IA** (a pedido del usuario) entre *Sleep It Off*, *Leave It on Read* y *Small Talk*. Ganó *Sleep It Off*, rabia sin motivo a las tres de la mañana: es el territorio de la banda y no es otra canción de ex.
- **Estilo: el que Suno escribió para Pinch Me v1a,** tal cual por el MCP (373 caracteres), con voces que responden en vez de gritos, sin *minor-key* y a 130 BPM. **El tope de 300 caracteres no se aplica por el MCP,** que acepta 1000: recortar por él probablemente le costó el ritmo a Move On v3.
- Generada: 10 créditos, quedan 50.

## 2026-12-03 · Move On se queda con la v2; Louder Than My Head v2

- **Move On v3:** la voz salió mucho más cerca de Pinch Me, pero el ritmo y el resto gustaron más en la v2. Move On se queda en el catálogo con la v2a; no hay v4. **Error de método:** la v3 cambió dos cosas (la voz y quitar `psychedelic edge`), así que no se sabe qué movió el ritmo.
- **Louder Than My Head:** aceptable en el primer intento. Pero el drop tardaba, el gancho sonaba 7 veces, y gustó más la voz de la A y la producción de la B. La v2 (generada, 10 créditos) adelanta el primer drop a antes de la estrofa, deja el gancho una vez por estribillo y hace instrumentales los demás drops.
- **Corrección del usuario:** Pink Now y Pinch Me (las recomendadas 1 y 2) salieron muy buenas al primer intento, así que Louder Than My Head no es el mejor primer intento de un género nuevo. **Patrón:** los tres son P1 (inglés, voz dentro de la mezcla). Los primeros intentos que fallan se concentran en P2 (español, voz expuesta). Esto refuerza el perfil P1 de la guía.

## 2026-12-03 · Hoy te lo digo, guardada

- **Aceptable, con cosas que afinar;** la base y el beat funcionaron. Favorita, la v1b (la «B» de la web): suena más natural, y la A tiene detalles en la voz que delatan la IA. El reguetón romántico con autotune suma un caso más en la ficha del urbano.
- **Letra sincronizada, solo en la favorita** (propuesta del usuario, para ahorrar): pasa a ser la regla para todas las canciones (`paquete-cancion.md`). Las demás tomas se ven por secciones en la web.

## 2026-12-03 · Move On v3, Not Your Type al archivo y Louder Than My Head

- **Move On v2:** mucho mejor que la v1 (sin la voz de metal, menos IA), pero la voz no se parece a la de Pinch Me. Favorita, la v2a, guardada con su análisis y su letra. **Diagnóstico:** la voz de Pinch Me salió del estilo que reescribió Variety en la web (*hushed and close-mic, climbing … into top notes*), no del prompt. **Move On v3,** con solo ese cambio en la voz: es la última generación permitida.
- **Not Your Type, al archivo:** no pasó el último filtro del usuario. Same Pose queda como el estándar del K-pop, y una K-pop nueva a ese nivel pasa a pendientes.
- **Louder Than My Head, electro house** (propuesta de la IA, generada por el MCP): perfil P1, voz femenina aireada como gancho y *drops* instrumentales. Acotado contra «rápido, denso y brillante = IA»: 126 BPM y una sola palabra de intensidad. Tema: salir a bailar para que algo suene más fuerte que tu cabeza.
- Créditos: de 90 a 70.

## 2026-12-03 · Repítela, al archivo; Hoy te lo digo, generada

- **Repítela:** gustó más la v1b (esta vez la «B» de la web sí era la v1b; las duraciones se distinguían). La letra no ayudó: *repítela* sonaba 9 veces, demasiado incluso para un reguetón. Se guardan las tomas, con análisis y sin letra sincronizada, y va al archivo (decisión del usuario).
- **Hoy te lo digo,** la sustituta. El usuario delegó en la IA el tema y la generación. Mismo estilo, palabra por palabra, y un tema nuevo: querer a tu mejor amiga y decírselo esta noche. Con un tope de repetición: el gancho, como mucho dos veces por estribillo, y una autocorrección como en No me sale. Generada por el MCP: 10 créditos, quedan 90.
- **Regla corregida:** la «A» y la «B» de la web no van siempre cruzadas respecto al MCP; a veces sí y a veces no. Si las duraciones se separan más de medio segundo, deciden ellas; si no, las secciones de `audio-analysis`.

## 2026-12-03 · Como que no y Not Your Type, guardadas

- **Créditos renovados:** 100 (consultado en `account-usage`).
- **Como que no no entra en las recomendadas:** según el usuario, todavía no está al nivel de las tres actuales.
- **Tomas guardadas,** con análisis y letra sincronizada. Favoritas, según el usuario: **Como que no v1a** y **Not Your Type v1b**.
- **La «A» y la «B» de la web estaban cruzadas respecto al MCP en las dos canciones:** la «A» de la web era v1b. La duración no las distinguía, porque coincidía casi al centésimo. Se emparejaron con los cortes de sección de `audio-analysis` y la letra sincronizada, y los archivos se nombran según el orden del MCP. La regla está en `guia-suno.md` (*Toma A y toma B*). La «A» que el usuario prefirió en Not Your Type el 2026-12-02 era la v1b.
- **Not Your Type v1b, la favorita, salió en Fa menor según Suno,** y es la única que Suno etiqueta como K-pop. La hipótesis de que «en menor pierde el ánimo» no se cumplió aquí.
- **Tonalidad de librosa frente a la de Suno:** no coincide en ninguna toma de Como que no, y sí en Not Your Type v1a. Es un dato más para el pendiente 1.

## 2026-12-02 · Revisión del flujo con Fable y capa de artistas

- **Fable** (Claude Fable 5.2, lanzado como subagente con un encargo acotado, sin editar) analizó la guía de Suno, el inicio de este archivo y la guía de letra. Claude implementó su plan con los ajustes del usuario.
- **`guia-suno.md` reorganizada:** reglas comunes → dos perfiles de voz (P1, voz dentro de la mezcla; P2, voz expuesta en español) → fichas por familia de géneros (cuatro probadas, dos en prueba, el festejo en pausa y los sueltos). Cada regla lleva su nivel (regla, hipótesis o anécdota) y su número de casos. Las lecciones leídas en el estilo que reescribía Variety van marcadas. La historia y las canciones borradas pasan a `historial-generaciones.md`.
- **La idea del usuario de dividir por géneros, con un eje que faltaba:** la voz. La receta anterior pedía «voz dentro de la mezcla» a todos y la cumbia necesita lo contrario: ese choque era el entorpecimiento que preocupaba.
- **Contradicciones resueltas:** los créditos se leen en `account-usage` (100 al mes en la cuenta); el estándar por el MCP es sin `controls`; ya no hay idioma por defecto; *bright* se evita en la mezcla y la voz, no en un instrumento líder.
- **Experimentos de la voz en español:** una variable por generación, de una en una, con escucha a ciegas. **Como mucho 3 generaciones de la misma canción** (decisión del usuario; Fable proponía hasta 5).
- **«Si tienes Pro» se queda** (Fable proponía quitarla): el usuario considera pasarse a Pro, porque con el MCP el flujo queda automatizado de punta a punta. Pasa a ser la *Ruta Pro* de la guía, separando lo comprobado de lo que sale de la comunidad.
- **El análisis de Suno no se guarda en archivos:** solo cuatro líneas en `notas.md` ante dudas de género o compás, o en los experimentos (gasta mucho contexto).
- **`oficio-letra.md`:** la prueba de *tensión en presente* va primero (lo que separó a No me sale de Te quedaste), con dos modos de letra según el perfil (dicha en P2, de imagen en P1). La pasada de oficio baja de 20 a 8 puntos, y las técnicas y la caja de recursos pasan a ser opcionales.
- **Artistas (idea del usuario):** una capa sobre las fichas. Un artista ficticio fija un sonido que funcionó y define qué varía, para sacar varias canciones con la misma identidad sin caer en la copia (la lección de Dime con quién). Un archivo por artista en `artistas/` y `- **Artista:**` en el `inspiracion.md`; las carpetas no se mueven. **Piloto: Borrowed Face**, desde Pinch Me. El usuario lo eligió frente a *Ceiling View*. Se descartó *Almost Here*, que es el disco debut de una banda emo real.
- **Las cuatro pendientes, generadas tal cual por el MCP** (con un ajuste en Not Your Type: la voz *sweet clear* pasa a *clear airy*), en vez de los experimentos de varias versiones, para no gastar créditos. Créditos: de 90 a 50. La cuenta gratis admite como mucho 2 generaciones a la vez.
- **Valoraciones de esas cuatro:** Como que no, muy buen resultado y se queda (el autotune funcionó). Not Your Type, aceptable y se queda (favorita v1a), más cerca de *TT*. Se me nota: mejoraron la instrumental y la letra, pero la voz siguió sonando a IA, así que se descarta y se hace una v2 con la voz de Mentira y No me sale. Tu mamá ya me quiere: mejoraron la voz y la instrumental, pero la letra abusaba de «tu mamá», así que se descarta y se hace una v2 con la letra reescrita.
- **La emoción en la voz es parte del género en la cumbia** (y solo en la cumbia, según el usuario). Se prueba en Se me nota v2.
- **Move On,** segunda canción de Borrowed Face: rabia contra tu propia ciudad. El usuario eligió el tema entre tres y retiró el de «alivio culpable». Se generaron Se me nota v2, Move On y Tu mamá v2: quedan 20 créditos.
- **Ideas para otra sesión:** una K-pop nueva con Same Pose y Not Your Type como referencias propias (quizá un grupo de chicas como artista) y la envidia del mejor amigo para Borrowed Face (`docs/ideas.md`).
- **Segunda ronda de valoraciones:**
  - **Se me nota v2:** la voz *heartfelt* funcionó (casi no se nota la IA), pero los metales sonaron sintéticos.
  - **Tu mamá ya me quiere v2:** el problema era el tema, no la palabra repetida.
  - **Move On v1:** los gritos, casi guturales y desde el inicio, la llevaron al emo metal, fuera de la línea de Pinch Me.
  - Se borran Se me nota y Tu mamá ya me quiere, a pedido del usuario (lecciones en `historial-generaciones.md`).
- **Con los 20 créditos que quedaban, la IA eligió las dos opciones más prometedoras:**
  - **Move On v2:** el arreglo era acotado (*restless* en vez de *defiant*, voces que responden en vez de gritos, intro y outro limpios). Borrowed Face fija ahora esos gritos acotados y un ánimo nada agresivo.
  - **Repítela:** reguetón con el estilo de Tu mamá, que ya funcionaba, y un tema nuevo (pedirle al DJ la misma para que ella no se vaya).
  - **La cumbia nueva queda propuesta y sin generar,** porque el problema de los metales no tiene un arreglo claro: «No soy celoso», con la instrumental de No me sale. Pink Now como solista queda para después. La web los agrupará cuando un artista tenga 2 canciones.

## 2026-12-01 · A ver si aguantas, descartada; el festejo se deja; cómo se evalúan las tomas

- **A ver si aguantas, borrada sin guardar tomas,** a pedido del usuario: muy rápida, una voz que no convenció y sonido de chacarera, no de afroperuano. No vale gastar créditos de descarga. Como con Que se entere y Ridículo, el paquete se borra y las lecciones quedan en `guia-suno.md`.
- **El festejo se deja.** En tres intentos (Bailo por ti v1 y v3, A ver si aguantas), v6-mini no lo sacó, ni con el compás nombrado, ni con la voz seca, ni con los instrumentos uno por uno. El usuario lo ve como un límite del modelo; la IA coincide. Si se retoma, que sea con otro modelo.
- **El análisis de Suno acertó:** etiquetó la toma A como chacarera, lo mismo que oyó el usuario. Es el primer caso en que una medida anticipa el veredicto sobre el género.
- **Evaluar las tomas, tres fuentes** (detalle en `guia-suno.md`, *Evaluar las tomas*): el análisis de Suno (compás, secciones, lo que suena; sin descargar), `analizar_audio.py` (brillo, energía, densidad; también para audios de referencia) y el oído, que decide. Comparadas con Same Pose v1a y Always Good v1b: el tempo coincide (±1); la tonalidad, no en Always Good (Re# mayor la nuestra, Si♭ menor la de Suno). La alineación de letra de Suno coincide con la nuestra a ±1 s y queda de reserva.
- **Orden de las tomas, segunda confirmación:** en Always Good, la biblioteca también devuelve primero la A (la de voz medio hablada, según su `notas.md`).

## 2026-12-01 · El MCP de Suno, parte del flujo

- **Conexión verificada:** el MCP oficial lee la cuenta, los créditos (100 al mes en el plan gratis) y la biblioteca. La cuenta gratis solo permite `v6-mini` y tiene 0 créditos de descarga.
- **Respuesta a lo que estaba abierto:** `audio-create` tiene un modo custom que acepta título, estilo y letra exactos. El paquete se envía tal cual.
- **Generate pasa a hacerse por el MCP** a pedido del usuario: Claude envía el paquete, siempre con permiso, porque cada llamada gasta créditos. La web de Suno sigue valiendo. Detalle en `guia-suno.md`.
- **Descarga, dos caminos:** con créditos de descarga (planes de pago, o créditos conseguidos de otra forma), por el MCP; sin ellos, desde la web de Suno, y el archivo se deja en `audio/`.
- **Estilos y tomas sin pasos a mano:** Claude trae por el MCP el estilo que Suno usó en cada toma; el usuario ya no lo copia. La A y la B se distinguen por el orden en que Suno las devuelve, y los archivos bajados de la web, por su duración. Renombrarlos ya no hace falta.
- **Primera generación por el MCP (A ver si aguantas):** título, estilo y letra llegaron exactos. Costó 10 créditos (2 tomas). **Sin `controls`, Suno no reescribió el estilo**: Variety no se aplicó, a diferencia de la web. Las tomas siguen el prompt más al pie de la letra, pero se pierde el estilo reescrito que servía de diagnóstico. Se mantiene así: es más fiel a lo pedido, y la diferencia entre tomas sigue saliendo de la propia generación. Descargar por el MCP pide un crédito de descarga (`requires_credit`).
- **`audio-analysis` del MCP, gratis y sin descargar:** da el compás, la tonalidad, las secciones y etiquetas de lo que suena (voces, instrumentos, género). Sirve para valorar las tomas antes de bajarlas, sobre todo el compás, que `analizar_audio.py` no mide.
- **Actualizados:** `guia-suno.md`, `paquete-cancion.md`, `plantillas/notas.md`, `AGENTS.md`, `README.md`, las dos skills y la fase *Generate* del diagrama del proceso en la web.

## 2026-12-01 · Se me nota, la cumbia nueva

- **A pedido del usuario,** una cumbia que aproveche lo avanzado: la instrumental de Te quedaste (teclado y metales, 104 BPM) se mantiene entera.
- **Cambian la voz y la letra:** la voz se describe solo por timbre (sin *heartfelt*, que Suno subió a *belt*), y la letra sigue la guía del género: sentimiento general, estribillo con hipérbole y estrofas sin historia contada. En menor, como la cumbia romántica y lo que v6-mini respeta.
- **Tema:** *Te quiero y se me nota*, de `docs/ideas.md`. El enamorado que ya no puede disimular, y ella tampoco.
- **Automatizar Suno, evaluado:** no hay API pública oficial (solo una beta para socios, sin fecha), y las APIs de terceros con cookies no son oficiales y arriesgan la cuenta: se descartan. **Corrección:** Suno sí tiene un MCP oficial (suno.com/mcp, servidor `https://api.suno.com/mcp`, acceso iniciando sesión en la cuenta, sin clave). Según su FAQ, funciona con todos los planes, incluido el gratis, y gasta los créditos del plan. La documentación no aclara si acepta título, estilo y letra exactos (solo habla de describir la idea en texto) ni qué modelo usa: hay que conectarlo y ver sus herramientas. La automatización local (botones de copiar, script de ingesta) se descarta: la web ya cubre parte.

## 2026-12-01 · Te quedaste, al archivo; Que se entere y Ridículo, borradas; dos urbanas nuevas

- **Te quedaste:** se guardó la toma A. La instrumental funcionó (teclado y metales, la receta de cumbia se confirma), pero la letra no ayudó: demasiado narrativa y concreta, cuando la cumbia pide sentimientos generales con hipérbole. Pasa al archivo.
- **Que se entere y Ridículo, borradas** a pedido del usuario, sin guardar tomas: en las dos, la voz sonó muy a IA. Que se entere, además, no sonó a sesión; Ridículo tenía algo del ambiente. Es una excepción a la regla de no borrar paquetes generados: las lecciones quedan aquí y en `guia-suno.md`.
- **Diagnóstico común (los estilos que mostró Suno):** en español, Suno añade adornos a la voz cuando se la describe con una emoción o una cualidad (*melodic* → *crooning legato*; *sweet melodic* → *smooth silky*; *heartfelt* → *powerful belt*). Van cinco casos: Llegaste tarde, Bailo por ti, Te quedaste, Que se entere y Ridículo.
- **Las sustitutas:** *Como que no* (sesión al estilo BZRP: arranque casi sin base, caída a dembow electrónico con 808; fingir indiferencia ante el ex en una fiesta) y *Tu mamá ya me quiere* (reguetón romántico de los 2010, con la instrumental de Ridículo; el que ya conquistó a toda la familia de ella, menos a ella). **Las dos piden la voz con autotune**, que es parte del urbano, en lugar de evitarlo. Es una hipótesis: que una voz con autotune suene al género y no a IA. El tema y lo musical los decidió la IA.

## 2026-12-01 · Same Pose, al catálogo

- **Se guardaron las dos tomas, con la letra sincronizada** (favorita v1a). Es la K-pop que se queda: mejor que Still One, y gustó el coro de *same pose, same place*. Salió como se pidió (menor, 129 BPM, 3:00, mezcla oscura).
- **Lo mejorable:** los efectos de voz de v1a (repite el final de algunas palabras y hace efectos de boca de más). Suno añadió *clipped rhythmic staccato phrasing* sin que se pidiera; lo más probable es que vengan de ahí. v1b se distorsiona más: Suno le puso *powerful full-voice belt*.
- **¿Otra propuesta de K-pop?** El usuario la planteó como opción. La IA recomienda no hacerla todavía: Not Your Type ya está lista y prueba lo que falta (alegre y en mayor, el otro lado de Same Pose). Si funciona, el K-pop queda refinado en sus dos registros.

## 2026-12-01 · Still One, al archivo

- **Se guardaron las dos tomas** (favorita v1a). El K-pop salió aceptable, con margen para mejorar. Pero no se parece a *TT*, y el gancho se repite demasiado (*still one*, 17 veces). Pasa al archivo, a pedido del usuario. De las dos K-pop se queda Same Pose, que salió mucho mejor.
- **Not Your Type, la sustituta:** el usuario pidió otra K-pop sobre *TT* que sí se le parezca. El sonido no cambia; se pide `cheerful … major key` al principio, voz clara en registro medio y un gancho corto (*Not your type? Okay, okay*) dos veces por estribillo como mucho. El tema sale de `docs/ideas.md`, con el orgullo como fachada: no admitir que alguien te gusta, el registro de *TT*. La IA decidió el tema y lo musical.
- **Diagnóstico:** Suno respetó el estilo y el tempo (129 BPM). La distancia con *TT* está en el ánimo (salió en menor, con voces graves en v1a) y en la letra, no en los instrumentos.

## 2026-12-01 · Bailo por ti, al archivo; A ver si aguantas, lista

- **Bailo por ti v3a:** se guardó la toma A. La instrumental mejoró (sin la quijada, ya no hay instrumentos raros), pero la voz empeoró y se nota mucho la IA, y no suena a festejo. La letra tampoco ayudaba. Pasa al archivo, a pedido del usuario.
- **Diagnóstico:** Suno convirtió *soulful, strong chest voice* en *crooning, legato* y *slapback echo*: la voz de balada de Llegaste tarde. Ningún estilo pidió el compás del festejo (6/8 o 12/8), y el tema (un duelo) no es lo que canta el género. Lo del compás es una hipótesis: sin audio, no se puede comprobar.
- **A ver si aguantas:** un reto de baile como excusa para coquetear, sin doble sentido. Va en 6/8 y sin BPM, con voz seca y al frente, picardía en vez de potencia, coplas, coro que contesta y una fuga final. El tema lo eligió la IA entre tres, porque el usuario pidió dejar la propuesta lista. Los otros dos van a `docs/ideas.md`.

## 2026-11-29 · Dos urbanas en español: Que se entere y Ridículo

- **Que se entere (base: el formato BZRP Music Sessions):** sesión cantada, no rapeada, como las más exitosas (Quevedo, dance-pop; Shakira, electropop oscuro). Lleva arranque mínimo y cambio a una base de house a mitad (`[Beat Switch]`), voz masculina grave, en menor a 120 BPM. El tema es el orgullo de estar bien tras una ruptura, con la grieta en el puente. Que el formato tenga un cambio de base es un supuesto de la IA: las fuentes leídas no lo describen.
- **Ridículo (base: Estar enamorado, Golpe a Golpe):** reguetón romántico de principios de los 2010, con dos voces masculinas dulces, a 94 BPM y sin autotune. El tema es el enamoramiento que te vuelve ridículo. El sonido de la referencia es un supuesto: no hay audio ni fuente que lo describa.
- **El usuario delegó** el tema y lo musical de las dos.

## 2026-11-29 · Dos K-pop en coreano y la web lista para el coreano

- **Siguiente género: K-pop,** entre tres propuestas del usuario (K-pop inspirado en Twice, una nueva BZRP Music Session y *Estar enamorado* de Golpe a Golpe). La IA recomendó empezar por el K-pop: tiene una referencia concreta y da variedad al catálogo. El rap y el reguetón en español son lo que más delata la IA. Las otras dos quedan para después.
- **En coreano, con el inglés habitual del género,** por decisión del usuario, no en japonés.
- **Still One (base: TT de Twice):** la ansiedad de esperar respuesta, con el «1» de KakaoTalk como gancho (*still one*). Dance-pop sobre *deep house*, a 126 BPM pedidos.
- **Same Pose (base: Ditto de NewJeans), elegida por la IA:** la amiga de la que te alejaste sin pelear, con la tira de fotos de cabina como imagen. Baltimore club suave, menor, voz aireada dentro de la mezcla. Se eligió *Ditto* para contrastar con *TT* (melancolía frente a alegría) y porque encaja con la receta que mejor funciona.
- **El usuario delegó el tema y lo musical** de las dos.
- **Web y herramientas:** el coreano se reconoce como idioma, con su romanización como escritura y bajo cada línea (como el romaji), fuentes Black Han Sans y Gothic A1, y sincronización con Whisper en coreano. Un título ya en inglés va con las fuentes de la casa y sin subtítulo.

## 2026-11-29 · へたくそ, al catálogo

- **Se guardaron las dos tomas** (favorita v1a), con la letra sincronizada. El usuario nota una mejora clara en japonés y en el rock indie; todavía la encuentra algo genérica, pero la A tiene partes que gustaron. La receta vigente sigue.
- **Prueba complementaria de Always Good superada:** la receta funciona también en japonés, con voz masculina y tempo medio. Las lecciones van en `guia-suno.md`.

## 2026-11-29 · Llegaste tarde, al archivo; Te quedaste, lista

- **Llegaste tarde:** se guardaron las dos tomas (favorita v1a). Va al archivo junto a Dime con quién. Al usuario le faltó cumbia peruana: sobra guitarra eléctrica y la voz sonó procesada, casi a canción evangélica. Puede cambiar de opinión entre las dos al revisarlas.
- **Diagnóstico:** el estilo pedía la guitarra eléctrica al frente, y Suno añadió por su cuenta adornos de balada a la voz (eco, *legato*, *pads* de coro). Las medidas casi no cambian entre tomas: el problema es de arreglo y timbre.
- **Investigación del género:** las orquestas del norte suenan con teclados melódicos y metales, y la canción más escuchada de Grupo 5 es de amor, no de despecho. Va en `banco-referencias.md`. El artículo académico que compara Agua Marina, Grupo 5 y Armonía 10 no se pudo leer (el servidor rechazó la conexión).
- **Te quedaste:** gratitud a la pareja que se quedó en la mala racha. Es la primera cumbia alegre: mayor, 104 BPM, teclado y metales, voz de tenor seca. Sin temas pícaros ni de doble sentido, a pedido del usuario. El tema lo eligió la IA entre tres, porque el usuario pidió dejar la propuesta lista. Los otros dos van a `docs/ideas.md`.

## 2026-11-29 · Dime con quién, al archivo

- **Se guardó solo la toma A** (pasable). Salió casi idéntica al estilo pedido (menor, 99 BPM, 2:59).
- **Pasa al archivo para no cargar la galería con cumbias:** ya están Mentira y No me sale, y Llegaste tarde merece más el lugar. Es el primer archivo elegido por el usuario y por equilibrio de géneros, no solo por calidad.
- **Sin letra sincronizada,** a pedido del usuario: en el archivo no hace falta.

## 2026-11-29 · Letra sincronizada en todas las tomas y Song Workshop en el foro

- **Publicado en el foro de proyectos de Chamba Lab** por el usuario.
- **Todas las tomas llevan letra sincronizada** (33), no solo las recomendadas: el costo es un par de minutos en local por canción y, si una toma falla, la web vuelve a la vista por secciones.
- **Japonés resuelto:** `build_web.py` empareja cada línea cantada con la línea mostrada más parecida (original o hiragana), así una palabra escrita en hiragana por pronunciación encuentra su kanji y su traducción.
- **La build acota la alineación:** corta cada línea a una duración razonable (2,5 veces la mediana, mínimo 8 s), para que un instrumental no deje un verso encendido, y descarta las líneas que una muestra de 1 minuto no alcanza.
- **Whisper *medium* no arregla un puente cantado fuera del guion** (空を砕いて): queda con *medium*, anotado para escucharlo.

## 2026-11-29 · Archivo en la web y repo listo para el foro

- **Tres niveles en la web:** recomendadas, catálogo y archivo. El archivo es una sección plegada al final, fuera de *Play all*. Lo que va al archivo lo decide el usuario tras revisar el catálogo; la IA propuso seis canciones y él prefirió no archivar ninguna todavía.
- **No se borran paquetes generados:** llevan lecciones, y borrar audios no aligera el repo (quedan en el historial). Hoy son 130 MB en 33 tomas.
- **Entre pisos vuelve, en el archivo,** como ejemplo de una canción que no pasó el corte (restaurada desde el historial).
- **Repo para el foro de Chamba Lab:** el proyecto es un escaparate que busca opiniones, ideas y valoraciones, no aportes de código. Solo los colaboradores (el usuario) pueden abrir pull requests, y el ruleset «Protect main» impide borrar `main` y el force push, sin exigir PR: las canciones siguen subiendo directo a `main`.
- **Revisión del historial (82 commits, todas las ramas):** sin tokens, llaves, `.env` ni rutas locales. Los commits publicados usan el correo *noreply* de GitHub. La rama local `backup/pre-publish` (con el correo personal) sigue sin subirse. Los MP3 llevan en sus etiquetas el usuario de Suno y el enlace a cada canción en Suno: es información pública del perfil, sin secretos.

## 2026-11-29 · Bailo por ti, primer festejo

- **Dime con quién generada:** al usuario le pareció pasable. Las tomas, más adelante.
- **Bailo por ti:** modo referencias con una sola referencia (*Ritmo, color y sabor*, Eva Ayllón), sin audio. Al usuario le gustan la voz, el ritmo y el coro; el resto lo decidió la IA.
- **Primera canción alegre del proyecto:** un festejo para despedir a la abuela, alegría con duelo por debajo. Cambia de terreno respecto a la referencia, que celebra la identidad peruana.
- **El coro, pedido a propósito** (entre paréntesis en la letra), porque es parte del género y es lo que gusta. Instrumentos del festejo nombrados uno por uno, para que Suno no lo lleve a la salsa.

## 2026-11-29 · Dime con quién; la instrumental de Llegaste tarde gustó

- **Llegaste tarde generada:** la instrumental gustó y su estilo se reutiliza tal cual. Las tomas, el usuario las pasa más adelante.
- **Lección:** el pedido de «más sentimiento», con la imagen de alguien engañado tres veces, era para la voz y el estilo, no para la letra. La IA reescribió la letra sin que hiciera falta. Desde ahora, una imagen así ajusta solo el estilo.
- **Dime con quién:** los celos sin prueba, con el mismo estilo. Es la primera cumbia del proyecto sobre algo que todavía se tiene, no sobre lo ya perdido.

## 2026-11-29 · Llegaste tarde y descarga de tomas

- **Tercera cumbia, en modo referencias (nivel A, solo nombres):** Agua Marina como base (el sonido del norte, con guitarra y sintetizador en vez de metales) y Tony Rosado como rasgo (la voz sufrida, sin sus partes habladas). El reparto lo propuso la IA y el usuario lo aceptó.
- **Yo te perdí, descartada antes de generarla:** la culpa del que perdió el amor por descuido, con la casa que se cae como metáfora. Al usuario no le gustó. Lectura de la IA, sin confirmar: era otra cumbia de lamento, y la metáfora sostenida sonaba elaborada para el género.
- **Llegaste tarde, en su lugar:** despecho con orgullo (ella vuelve y él le dice que no), lenguaje directo y coloquial y 100 BPM, algo más bailable.
- **Sin *norteña* en el estilo,** para que Suno no lo lea como norteño mexicano con acordeón.
- **Web:** botón *Download* en la página de cada canción. Descarga la toma que se muestra, como `Título (Take A).mp3`, y cambia al cambiar de toma.

## 2026-11-29 · Nuevo top 3 y cierre de la web

- **Recomendadas:** 1. Pink Now, 2. Pinch Me (sube, a pedido del usuario) y 3. No me sale v1b (elegida por el usuario frente a Mentira, que propuso la IA). Quiet Now sale del top. Se mantiene en tres porque el bloque es una fila de tres columnas.
- **Letra sincronizada también en Mentira y No me sale** (las dos tomas de cada una): primera prueba en español, con tiempos coherentes. Quiet Now y Mentira la conservan aunque no estén en el top.
- **Web:** vista propia para la letra sincronizada (como se canta, más grande y con la traducción debajo), modo *Lyrics only* centrado, sin barra de desplazamiento en la letra y botón para volver a la línea que suena.

## 2026-11-29 · Aleatorio, repetición y letra sincronizada

- **Reproductor:** aleatorio y repetición (desactivada / toda la lista / esta canción), como en cualquier reproductor. Cambio de comportamiento: antes la lista se repetía sin fin; ahora se detiene al final salvo con *repetir toda la lista*.
- **Letra sincronizada por línea con alineación automática** (`herramientas/sincronizar_letra.py`): stable-ts con Whisper *small*, en local. El texto ya se conoce, así que no se transcribe: solo se alinea. Se eligió frente al desplazamiento proporcional, que se desfasa con las intros y los instrumentales. Paquetes de PyPI de fuentes conocidas; el modelo lo descarga el paquete de OpenAI con verificación de suma.
- **Solo en las tres recomendadas** (Pink Now, Quiet Now y Pinch Me, todas sus tomas), a pedido del usuario. El resto, más adelante. Pendiente: probar japonés (la letra de `suno.md` lleva hiragana donde la web muestra kanji, y el emparejamiento cae al orden de las líneas).

## 2026-11-29 · Always Good valorada

- **Favorita: v1b,** más variada: la voz crece hasta la voz plena en el estribillo y añadió pads armónicos. Tiene partes que suenan naturales. v1a es correcta pero plana, con voz medio hablada que suena a IA todo el rato. Valoración general del usuario: buenos resultados, el proyecto va mejorando.
- **Tempo y duración exactos** (86 BPM, 2:44), mezcla oscura.
- **Dos patrones para elegir la toma**, en la receta de `guia-suno.md`: descartar la voz medio hablada y preferir la toma que crece.

## 2026-11-29 · No me sale valorada; los coros no son el problema

- **Favorita: v1b.** Suno añadió coros aunque se pidió una sola voz, y los usó bien: la voz y el coro se reparten las frases. v1a, con una sola voz, quedó correcta, pero la voz se nota algo más a IA.
- **Se corrige la regla de Mentira:** los coros no delatan la IA por sí mismos; depende de cómo salen en cada toma. En español, lo que decide la toma es la voz.
- **Tempo y menor exactos** (96 BPM, Sol menor), dos de dos en cumbia. La favorita es la que crece hacia el gancho.

## 2026-11-29 · Que no pase nada valorada; la favorita va primero en la web

- **Favorita: v1b**, con la voz suave y sedosa. Se aleja un poco de la referencia, pero el resultado es mejor. v1a: instrumental bien, pero la voz ronca no encaja y hay un bucle de instrumentos que sobran.
- **Tempo, duración y mezcla oscura respetados** (unos 72 BPM frente a 74 pedidos, 2:49, 1825 Hz).
- **La web pone primero la toma favorita:** `build_web.py` lee `**Favorita: vXX**` en `notas.md`. Los archivos conservan la etiqueta de Suno (A = v1a, B = v1b).

## 2026-11-29 · No me sale

- **Segunda cumbia peruana**, con las lecciones de Mentira: el mismo estilo y tempo (96 BPM), una sola voz sin coros (`solo lead vocal`, sin paréntesis en la letra) y una voz con emoción (*tearful heartfelt*). Tema: quiero odiarte y no me sale.

## 2026-11-29 · Mentira valorada

- **v1a sorprendió para bien** y es la favorita: la letra funcionó mejor de lo esperado, con partes mejorables. v1b perdió la identidad de cumbia peruana por una voz apagada y medio hablada.
- **v6-mini respetó el tempo (96), el menor y la duración** en las dos tomas: es la primera canción enérgica en la que no se desvía. Brillo alto (3094 Hz), por los metales.
- **Lección: en español, los coros y las voces juntas delatan la IA** más que la voz principal. En la receta de `guia-suno.md`: coro solo en una respuesta corta o ninguno.

## 2026-11-29 · Que no pase nada

- **Referencia del usuario: José y el Toro** (bolero moderno, íntimo y casero). Nivel A: solo dos entrevistas, sin canciones concretas ni audio.
- **Tema elegido por el usuario** entre tres propuestos: el amor tranquilo de un domingo sin planes. Contrasta con lo sufrido de Mentira. Guitarra de nailon y requinto, pocas capas y voz masculina en registro medio, por la receta de Vuelta entera.

## 2026-11-29 · Mentira; Tu silla y Un rato más descartadas

- **Tu silla se descartó antes de generarla:** el usuario la vio repetida (el despecho ya está en Esta noche no y en Pink Now). Se borró del repo y queda descartada en `docs/ideas.md`.
- **Gustos del usuario en español:** cumbia peruana sentimental (Grupo 5, Hermanos Yaipén), nada de cumbias pícaras ni de doble sentido. Reguetón desaconsejado por la IA: es el género más gastado por la música hecha con IA.
- **La cumbia peruana sentimental es despecho sufrido:** *Un rato más* (la videollamada del que se fue afuera) se borró antes de generarla porque no es lo que canta el género, y *La orquesta de tu boda* se descartó por demasiado específica. El usuario quiere sentimientos generales, no anécdotas. Regla del género en `oficio-letra.md`.
- **Mentira:** cumbia sufrida sobre decir que ya la olvidó sin haberla olvidado (sentimiento elegido por el usuario entre tres). El coro responde *¡mentira!*, los metales responden a la voz y esta va en registro medio, para que en español se note menos la IA.

## 2026-11-29 · へたくそ

- **Propuesta libre de la IA:** rock indie japonés sobre la envidia del que eras a los 17 (tema propuesto en Pinch Me y sin usar). Prueba la receta vigente en la otra mitad: japonés, energía media (132 BPM pedidos para unos 140 reales) y voz masculina, frente al inglés lento con voz femenina de Always Good.

## 2026-11-28 · Always Good

- **Propuesta libre de la IA**, a pedido del usuario: trip-hop en inglés sobre la persona fuerte a la que nadie le pregunta cómo está. Es un género nuevo en el proyecto, que cumple casi de serie la receta (lento, menor, cálido, voz hundida), y la primera voz femenina en inglés.
- **Receta vigente** al inicio de `guia-suno.md`: las lecciones de las generaciones, resumidas en nueve puntos para revisar antes de entregar el paquete.
- **Las semillas del usuario son ideas, no vivencias suyas:** en el repo y en la web no se presentan como sentimientos propios (`oficio-letra.md`).
- **Pink Now, revalorada:** la letra se entiende y funciona; al principio no se entendió por el inglés. Sigue siendo la mejor del proyecto, aunque la letra es mejorable.

## 2026-11-28 · La web sin notas en español; topes de largo

- **La web ya no muestra las notas de los paquetes** (tema, decisiones, lecciones, nota de la letra, lo que se tomó de cada referencia): estaban en español en una interfaz en inglés, y traducirlas no compensa. *Behind the song* queda solo con las medidas de cada toma. Los paquetes no cambian.
- **Topes de largo:** estilo de 300 caracteres como máximo y letra de 3000 como máximo. El límite real de v6-mini sigue sin verificar, pero queda muy lejos: ninguna canción pasa de 289 en el estilo ni de unos 1700 en la letra.

## 2026-11-28 · Recomendadas y valoraciones fuera de la web

- **Recomendadas en el inicio:** 1. Pink Now (elegida por el usuario), 2. Quiet Now (elegida por la IA: la letra más lograda según `oficio-letra.md`, tempo exacto y la voz menos expuesta) y 3. Pinch Me (v1a). Se marcan con un campo en `inspiracion.md`.
- **Las valoraciones del usuario ya no se muestran en la web** ni se exportan a `data.js`, y en el repo se escriben parafraseadas, sin citas literales. Se reescribieron las que había.

## 2026-11-28 · Esta noche no valorada

- **Solo se guarda v1b**: v1a se descartó porque la voz se notaba mucho a IA. v1b quedó por debajo de lo esperado: también se nota, aunque menos.
- **Hipótesis:** voz femenina al frente, en español y subiendo a notas altas, con la mezcla más brillante en mucho tiempo (3013 Hz). Lección en `guia-suno.md`.
- **Pinch Me: favorita v1a.**
- Entre pisos se queda en el historial de git; solo se retira de la web y del repo actual.

## 2026-11-28 · Pinch Me valorada; Entre pisos retirada

- **Pinch Me gustó.** Es la primera canción con el tema elegido por el usuario: la regla *el sentimiento primero* funciona. Sin toma favorita.
- **v6-mini, otra vez:** 152 BPM frente a 140 pedidos y **Re mayor** aunque se pidió menor (tercera vez en un género enérgico). Para la próxima canción enérgica: pedir unos 10 BPM menos y poner `minor key` delante de todo.
- **Entre pisos se retira del repo** a pedido del usuario: fue una prueba poco refinada. Sus lecciones siguen en `guia-suno.md` y `oficio-letra.md`. El audio sigue en el historial de git (no se reescribe).
- La imagen para redes (`web/og-card.html`) usa ahora la portada de Pinch Me en lugar de la de Entre pisos.

## 2026-11-28 · Esta noche no

- **Referencia:** Kudai, la banda en general (nivel A, sin audio). Se toma el sonido: pop rock latino de los 2000, voz femenina con armonías masculinas y estribillo de himno.
- **Tema elegido por el usuario** entre tres: orgullo contra ganas, la primera noche sin escribirle al ex. En español.
- **Riesgo asumido:** la voz va al frente y en español, lo que más delata la IA; sin eso no suena a la referencia.

## 2026-11-28 · Pinch Me

- **Estilo pedido por el usuario:** psicodélico y emo punk. **Tema elegido por él** entre tres: la rabia por no sentir nada (en una fiesta te ves la vida desde fuera). Inglés.
- **140 BPM**, por debajo del emo punk habitual, y la voz dentro de la mezcla: lo rápido, denso y con voz expuesta es lo que más ha sonado «a IA».
- Un solo momento, sin historia; el puente es la parte psicodélica (verse desde el techo).

## 2026-11-28 · Call It Even valorada; el tema lo valida el usuario

- **Call It Even:** el cambio de estilo gustó; el tema y la letra, no: el conjunto no tenía sentido. Las dos tomas respetan tempo y duración.
- **Causa:** el tema salió de un juego de palabras y no de un sentimiento reconocible. Era una anécdota (una deuda que no se paga) con la emoción enterrada debajo.
- **Reglas nuevas en `oficio-letra.md`:** *el sentimiento primero* (si el tema se resume como una situación curiosa o un juego de palabras, se descarta) y **el usuario elige el tema** entre los tres antes de escribir. Es un paso de una línea y evita escribir y generar una canción entera sobre una idea que no le dice nada.
- **Web:** volumen por defecto al 60 % (las tomas de Suno vienen muy fuertes). El orden de las canciones se comprobó: es el mismo en local y en Pages.

## 2026-11-27 · No One's Fault valorada y Call It Even

- **No One's Fault: favorita v1a**; las dos tomas son aceptables y se va en buena dirección. La letra tiene partes demasiado sofisticadas. Nueva sección en `oficio-letra.md`: *Lenguaje de canción, no de poema* (inglés de calle, una idea por verso).
- **Tempo y duración** respetados en las dos tomas (103 frente a 104 BPM; unos 2:45).
- **Call It Even:** primera canción tras dejar la receta de dream pop. Soul de los 70, voz masculina al frente con coros góspel, 90 BPM y ~2:50. El tema lo propone la IA (culpa tierna con humor: la deuda que no se paga para no perder el vínculo), con la letra escrita en inglés coloquial.

## 2026-11-27 · Quiet Now valorada

- **Favorita: v1a** (voz hundida, como pedía el prompt), frente a v1b (voz al frente y entrecortada). Resultado aceptable: la letra mejoró bastante y se nota que es una canción, con melodía y género claros. Las reglas de una sola semilla y de mostrar y decir en equilibrio funcionan.
- **La duración se respetó** (~2:50 pedidos) en las dos tomas.
- **Fatiga de estilo:** es la tercera canción seguida con la misma receta, y eso ya pesa al escuchar. La próxima canción nueva cambia de género.
- Todavía hay margen de mejora en el flujo.

## 2026-11-27 · Publicación

- **Repo público** [MeloDev2111/suno-songwriter](https://github.com/MeloDev2111/suno-songwriter) con la web en GitHub Pages (`.github/workflows/pages.yml`, que ejecuta `build_web.py --out _site` en cada push a `main`). Lleva etiquetas Open Graph y una imagen para compartir en redes (`web/og.png`).
- **Antes de publicar:** se reescribe el historial con el email noreply de GitHub; las semillas de las canciones se presentan como temas propuestos, sin atribuirlas a nadie, y se quitan las secciones vacías de las plantillas.
- **Licencias:** código MIT; letras, traducciones y documentación CC BY-NC 4.0; audio y portadas de Suno, solo uso no comercial (plan gratuito).
- **Web:** detrás de cada canción va su portada desenfocada y en movimiento lento, y el color base es más sobrio.

## 2026-11-27 · Tercera ronda de la web

- **Proceso:** arriba, un diagrama compacto con las cuatro fases, el paquete, el atajo de «Importar» y el ciclo de vuelta, que cabe en cualquier ancho; al hacer clic en una fase se va a su tarjeta de detalle.
- **Catálogo:** los títulos de las tarjetas van en Hanken Grotesk; Anybody queda solo para los titulares grandes. El buscador sale de la cabecera y va junto a los filtros. Los géneros con 2 canciones o más son botones y el resto va en «More genres», así que la lista se ajusta sola al crecer.
- **La tarjeta entera abre la canción y la reproduce.** El botón de play de la portada sigue sirviendo para escuchar sin salir del catálogo.
- **Letra en japonés en tres niveles:** el interruptor «+ Romaji» añade el romaji bajo el japonés o el hiragana, compatible con la traducción.
- ***Behind the song* sin repeticiones:** se quita «The sound we aimed for», que repetía el prompt de estilo. Pendiente: revisar qué más es genérico en las notas de cada paquete.

## 2026-11-27 · Segunda versión de la web

- **Rediseño con las reglas de Impeccable**, porque la primera versión repetía errores ya corregidos en otros proyectos: Fraunces e Instrument Sans, rótulos pequeños sobre los títulos, monoespaciado como disfraz y la estética «casi negro con un acento».
- **Idea nueva: la portada pinta la sala.** Cada canción toma su paleta de la portada (`build_web.py`, con Pillow), y al cambiar de canción los colores se funden.
- **Tipografías:** Anybody para los títulos, Hanken Grotesk para el texto, y Dela Gothic One y Zen Kaku Gothic New para el japonés. Reglas en `docs/diseno-web.md`.
- **Canción con menos texto:** letra, input de Suno (con copiar) y referencias a la vista; tema, decisiones, valoración, análisis y lecciones van plegados en *Behind the song*.
- **Letra:** dos controles claros, la escritura (日本語 · ひらがな · Romaji) y la traducción (Off · English · Spanish). Al cambiarlos solo se actualiza la letra.
- **Tomas:** un selector en la canción y un menú en la barra, que sirve con dos o con tres tomas. Un botón de micrófono (tecla L) lleva a la letra de lo que suena.
- **Logo:** un disco cuyos surcos son líneas de texto («un disco hecho de palabras»). La etiqueta toma el color de la canción y el disco gira mientras suena. Sustituye al punto de grabación.
- **Ajustes tras revisarla:** Anybody pasa a la versión estrecha (la ancha parecía de IA) y la letra va en Hanken Grotesk. Se quita el filtro por idioma, porque el idioma ya se ve en cada canción. El proceso se agrupa en cuatro fases: **Discover** (referencias, charla e importación), **Compose** (tema, ancla, letra y estilo, que terminan en el paquete), **Generate** (Suno y tomas) y **Learn** (escucha, medidas y lecciones, que vuelven a las guías y al banco de ideas). «Importar» no se trata como descubrimiento, porque va directo al paquete, y el paquete es la entrega entre fases, no una fase.

## 2026-11-27 · Web del taller

- **El reproductor pasa a ser una web estática** en `web/` (HTML, CSS y JS como archivos normales, sin compilar ni servidor). `herramientas/build_web.py` solo escribe los datos (`web/data.js`) y las portadas; sustituye a `reproductor.py`. Se descartó un servidor local en Python porque impedía alojarla en GitHub Pages, y una app con React o Vite por pesada para un solo usuario.
- **Tres vistas:** inicio con filtros por idioma y género, canción (la letra se desplaza en su propio panel, con los idiomas elegidos línea a línea; tomas con su análisis; pestañas de historia, input de Suno con botones de copiar y notas) y proceso (diagrama del flujo, quién hace cada paso y si Suno respeta el tempo pedido).
- **Barra de reproducción:** silenciar con clic o con M, volumen recordado, ←/→ para avanzar 5 s, T para cambiar de toma en el mismo segundo, N/P para la siguiente o anterior. La barra de progreso dibuja la energía de la toma.
- **Análisis como datos:** `analizar_audio.py --save` deja un `.analysis.json` junto a cada toma, en vez de que la web lea las tablas de `notas.md`.
- **Campo Género** en `inspiracion.md`: etiqueta corta en inglés para los filtros.
- **El código va en inglés** desde ahora; la documentación y los paquetes siguen en español.
- **Sin valoraciones en la web:** es un escaparate; las valoraciones se siguen dando en la conversación.
- **Derechos (términos de Suno vigentes desde el 3 de septiembre de 2026):** en el plan gratis las canciones son solo para uso personal y no comercial, y Suno no cede la propiedad (solo la cede en Pro y Premier). El proyecto no tiene fines comerciales.

## 2026-11-27 · Dos canciones para probar el flujo

- **Opciones poco claras de Suno:** se dejan por defecto (regla del usuario). Variety y Personalize se dejan sin tocar.
- **Quiet Now:** dream pop, con la semilla «ya no sobrepienso» usada sola y el ángulo del alivio. Misma receta sonora que Lane Ropes: solo cambia la letra.
- **No One's Fault:** indie pop cálido, tema de la IA (una amistad que se apagó sin culpa de nadie), con voz femenina. Es el único cambio de receta, para ver si la voz femenina suena igual de natural.

## 2026-11-27 · Ring of Its Own generada; Variety y Personalize

- **Ring of Its Own:** dos tomas aceptables. El tempo y la duración se respetaron (108 BPM, ~2:37) y es la más oscura del proyecto. El canto mejora mucho; la letra es mejor, pero sigue sin convencer.
- **Por qué falló la letra:** se mezclaron dos semillas (apego evitativo y sobrepensar) y había demasiadas microescenas, algunas crípticas. Nuevas reglas en `oficio-letra.md`: una sola semilla, y mostrar y decir en equilibrio (un verso de sentimiento directo en cada estribillo).
- **Variety y Personalize sí están en el plan gratis.** Variety reescribe el estilo de cada toma. Desde ahora se copia en `notas.md` el estilo final que muestra Suno (la plantilla ya lo incluye).

## 2026-11-27 · Ring of Its Own y opciones de Pro en todas las canciones

- **Opciones de Pro:** se había dicho que todas las canciones tenían la sección *Si tienes Pro*, y no era cierto (lo detectó el usuario). Ahora todas la tienen. Weirdness y Style influence salieron de *Opciones avanzadas* y pasaron a esa sección final. De paso se arregló un bloque de letra sin cerrar en 避雷針.
- **Duración según la energía:** 2:30–2:45 para los géneros muy enérgicos y hasta 3:15 para baladas y dream pop. Acortar mitiga las estrofas flojas, pero no las arregla.
- **Ring of Its Own:** bedroom pop en inglés, ~2:40, a partir de dos semillas (sentirse solo entre la gente o el apego evitativo, y haber dejado de sobrepensar). Es la primera canción escrita con la elección de tema nueva: tres registros distintos, la prueba de verdad y el ancla.

## 2026-11-27 · Lane Ropes y ajustes al flujo

- **Lane Ropes generada:** casi a la altura de Pink Now, con una letra algo mejor y un estribillo que gustó. Es el brillo más bajo del proyecto (1918 Hz), lo que confirma que el brillo lo ponen los instrumentos.
- **Canciones más cortas:** de 2:30 a 3:00, con el estribillo antes de los 0:40 y como mucho dos estrofas. Idea del usuario, aceptada: los estribillos son lo mejor de las generaciones, y Lane Ropes rellenó 3:30 con instrumental.
- **Opciones de Pro al final de cada `suno.md`,** como extra para quien tenga plan de pago. Idea del usuario, aceptada. Los valores no están verificados en una cuenta de pago.
- **Temas:** lo más flojo es la idea de cada canción. Todos los temas propuestos repetían la misma forma (pareja, escenario curioso, amor callado). Nueva sección en `oficio-letra.md`: tres temas de registros distintos, una prueba de verdad y semillas reales.

## 2026-11-27 · Cierre de sesión: lo aprendido

- **避雷針 generada: aceptable, algo mejor que las anteriores.** Clavó el tempo (152) y el modo menor por primera vez en una canción de anime: el ánimo y el modo iban al principio del estilo. Salió más brillante que la referencia: el brillo lo ponen los instrumentos, no las palabras de mezcla.
- **El cuello de botella es la letra** (valoración del usuario). La IA añade un diagnóstico propio: todas las letras del proyecto repiten la misma plantilla (escena, objeto que vuelve, giro en el puente, estribillo con una palabra cambiada, final circular).
- **`oficio-letra.md` ampliada** con investigación sobre el oficio: el ancla antes de escribir, elegir entre un momento y una historia, técnicas de Pattison y Tweedy, señales de letra hecha por IA con su vocabulario vetado, y notas para el shoegaze.
- **Pro frente a gratis:** v6 ayudaría con el tempo y la tonalidad, pero no resuelve que suene a IA (la muestra de ノイズ con v6 también se notó). Se sigue con el plan gratis.

## 2026-11-27 · 避雷針 y modo de una sola referencia

- **Nueva variante en `modo-referencias.md`: «Una sola referencia».** Se pide el audio (nivel B) y la referencia es la base de todo, pero se cambian el dominio de las imágenes y el gancho para no copiar. Sus medidas son el objetivo con el que se compara la toma.
- **避雷針:** rock trance de opening de anime en japonés, a partir de black bullet (fripSide). Él es el pararrayos de ella; el giro es que un pararrayos solo funciona conectado a tierra. Lleva las lecciones de 乗り遅れろ: el ánimo y el modo al principio del estilo, sin *bright*, mezcla saturada de cinta y voz en registro medio.
- **Toma de 乗り遅れろ:** «aceptable». Tempo bien (172 frente a 168), pero salió en mayor y brillante (3206 Hz).

## 2026-11-27 · 乗り遅れろ y lecciones de Entre pisos

- **Entre pisos salió muy mal:** se nota la IA, la letra en español tiene versos sin sentido y el dance-punk inexpresivo está gastado (un creador de TikTok lo popularizó). Lecciones en `guia-suno.md` y `oficio-letra.md`; la plantilla de `suno.md` ya solo trae las opciones que el plan gratis deja tocar (voz y duración).
- **Pink Now** (shoegaze en inglés) generada: gustó y es la que menos se nota «a IA». Entre pisos no gustó, aunque clavó el tempo y salió oscura: lo que falló fue el género, el idioma y la letra, no lo que se mide.
- **乗り遅れろ:** rock de opening de anime en japonés, con daze (base) y Brand-new World (rasgo). Trata de perder el último tren a propósito. Tempo pedido 168 BPM (daze va a ~198), para compensar que v6-mini acelera y lo rápido suena más «a IA». Generada: «aceptable». Respetó el tempo (172), pero salió en mayor y brillante; ideas para iterar en su `notas.md`.
- **Letras:** Uta-Net pidió una verificación de Cloudflare desde Chrome, y no se pasa. Moegirl (zh.moegirl.org.cn) se lee con curl y trae la letra original, salvo en algunas páginas que solo dan la traducción.

## 2026-11-26 · Entre pisos, una canción pensada para no sonar a IA

- **Dance-punk / post-punk lo-fi** (~118 BPM) en español, en modo charla con tema libre: dos vecinos que comparten ascensor sin hablarse, hasta que un apagón los deja atrapados.
- Es para una persona a la que le choca que se note la IA y a la que le gustan el electro y el punk. El objetivo es que suene lo más natural posible en el plan gratis: voz grave, medio hablada y de registro estrecho; tempo fijo; pocas capas; mezcla seca y lo-fi; sin cambio de tono; y una letra sin clichés de IA.
- Se descartó el electro con voz vocoder: tapa los artefactos, pero podría sentirse como una trampa.

## 2026-11-08 · Nunca la mano y orden del reproductor

- **Nunca la mano:** paquete propio para la letra nueva de Vuelta entera. Si una reescritura cambia la metáfora y la letra, es otra canción con su título; así cada audio queda con su letra.
- **Reproductor:** ordena por fecha y, dentro del mismo día, por orden de creación (primer commit de la carpeta; las que aún no tienen commit van primero). Antes, las del mismo día salían en orden alfabético inverso.

## 2026-11-08 · Vuelta entera y Casualidad generadas; oficio de la letra

- **Vuelta entera (v1a, v6-mini):** el estilo gustó bastante y el tempo se respetó (76 BPM). La letra, no: muy literal y narrativa. Se reescribió como canción aparte, **Nunca la mano**: la vuelta de un baile (suelta la cintura, nunca la mano), con el mismo estilo. Vuelta entera conserva su letra v1 y su audio como ejemplo de letra literal.
- **Casualidad (v1a, v6-mini):** música pasable (acelerada a 112 frente a 80) y letra que no convence. No se itera.
- **Nueva guía `docs/workflows/oficio-letra.md`:** qué falló, principios (mostrar en vez de contar, la metáfora se vive y no se nombra, imágenes del mundo de la música, subtexto, repetición con variación, escribir para la boca), caja de recursos y una pasada de oficio obligatoria antes de mostrar cualquier borrador.

## 2026-11-08 · Casualidad, primer dúo

- **Bolero a dúo con sonido de los 60** (~80 BPM) a partir de Tenías Que Ser Tú (base) y Mejor Ya No Regreses (rasgo). Dos personas que fingen encontrarse por casualidad y lo confiesan en el puente.
- Primera canción con dos voces: cada sección lleva `Male Vocal`, `Female Vocal` o `Duet` en la etiqueta.
- La otra propuesta («Tu silla», despecho en bolero-chachachá) queda en `docs/ideas.md`.

## 2026-11-08 · Vuelta entera, primera canción en español

- **Bolero romántico** a ~76 BPM a partir de Tengo y Yo no Necesito de Mucho (base) y Bésame Mucho (rasgo), con el tema 360° del banco de ideas. El paquete queda listo para generarlo más adelante.
- Estilo con pocas capas y `warm natural mix`, aplicando la lección de ノイズ.
- **Referencias de Spotify:** el oEmbed solo da el título; el artista sale de las etiquetas og de la página. Las letras se buscaron en Shazam (allí estaba la de Tengo).
- **Banco de referencias:** grupos nuevos de bolero, vals peruano y «sin clasificar» (Dani Labbé, sin información pública).

## 2026-11-08 · ノイズ generada y portadas en el reproductor

- **ノイズ en Suno:** tres tomas guardadas (v1a y v1b con v6-mini, v2a con la muestra de v6). El usuario no quedó del todo conforme: todas suenan algo «a IA», sobre todo v1a. No se itera; queda como aprendizaje.
- **Hipótesis** (detalle en su `notas.md`): v6-mini aceleró hasta 172–185 BPM y cambió a modo mayor; la mezcla densa y muy brillante y la voz siempre al máximo favorecen los artefactos. Lecciones generales añadidas a `guia-suno.md`.
- **Reproductor estilo plataforma de streaming:** la letra es el contenido principal, con una barra de reproducción fija abajo (anterior, play, siguiente, progreso y volumen), una cabecera con portada y tomas, y el estilo y las referencias en un panel lateral. Barras de desplazamiento y deslizadores con estilo propio.
- **Portadas:** el reproductor extrae la portada que Suno incrusta en cada MP3 (360×360) y la muestra por toma; sin portada, usa el degradado.

## 2026-11-08 · Reproductor local

- **`herramientas/reproductor.py`** genera `reproductor.html`, una web local (sin servidor ni dependencias) para escuchar las canciones: lista, selector de tomas, letra al lado por idioma (o todo intercalado) y links a las referencias. Se descartó una app de escritorio por pesada.
- Deliberadamente simple: sin análisis ni detalle de referencias en la interfaz.
- Las traducciones siguen guardándose por secciones con los idiomas intercalados; el reproductor las muestra por idioma, así que no hace falta cambiar el formato.
- `reproductor.html` no se versiona: se regenera con `uv run herramientas/reproductor.py`.
- **Interfaz en inglés**, para que la app sea más universal (los datos de los paquetes siguen en español).
- **Pensado para cientos de canciones:** buscador (título, traducciones y estilo; tecla `/`), agrupación por mes y, en el móvil, la lista plegada tras un botón *Browse*. Probado con 120 canciones de prueba.

## 2026-11-08 · ノイズ y banco de referencias

- **ノイズ**, segunda canción en modo referencias: opening de anime rock a 160 BPM a partir de 紅蓮華, crossing field y This game (las tres como base). Previsiblemente, la última de estilo japonés por ahora: el usuario quiere explorar otros géneros e idiomas.
- **Banco de referencias** en `docs/banco-referencias.md`, agrupado por estilo, con todas las referencias revisadas hasta ahora. 革命道中 se descartó por no encajar con el grupo y quedó ahí.
- **Letras sin Chrome:** UtaTen se dejó leer directamente para las tres referencias.
- **Banco de ideas:** 360° reservada para un bolero en español; la mecha (導火線) queda como idea sin usar.

## 2026-11-08 · 星の時差 generada en Suno

- **Dos audios guardados:** `v1b.mp3` (v6-mini, 3:32, la favorita de las tomas gratis) y `v2a.mp3` (v6, la muestra de 1 minuto que el plan gratis permite con el modelo Pro). Análisis comparado en su `notas.md`.
- **Lección:** v6-mini arranca con más energía de la pedida en la intro (pasó también con 空を砕いて); v6 respeta mejor el inicio suave y el tempo.
- **Convención de nombres:** cada generación es un número y cada toma una letra (`v1a`, `v1b`, `v2a`…); solo se guardan las tomas que el usuario elige.

## 2026-11-08 · Primera canción importada y plan gratis verificado

- **Importada** `canciones/2026-11-04-sora-wo-kudaite/` (空を砕いて): input, traducciones, referencias, audio v1a y su análisis. La letra la escribió una IA a partir de las referencias.
- **Plan gratis de Suno** (verificado en suno.com/pricing): modelo v6-mini, 50 créditos al día, sin descargas mensuales y sin derechos comerciales. Actualizado en `guia-suno.md`.
- **Primera canción con el flujo:** 星の時差, en modo referencias. Las letras de las referencias se leen enteras para analizarlas (con Chrome si los sitios bloquean el acceso automático), pero nunca se guardan en el repo.
- **Banco de ideas** en `docs/ideas.md` para temas que todavía no tienen canción.
- **Pronunciación en Suno:** reglas nuevas en `guia-suno.md` (hiragana para las lecturas dudosas, sin 「」).
- **Refinamiento tras la primera ejecución del modo referencias:**
  - Papeles de las referencias (base o rasgo; todas se analizan).
  - Tabla *Cómo recuperar* (oEmbed, Uta-Net con Chrome, ChordWiki) y guía *Qué mirar en una letra*.
  - Temas propuestos con metáfora central, frase ancla y giro.
  - Borradores con resumen en español.
  - Commit al cerrar cada canción.
  - Plantillas con opciones avanzadas de Suno y una lista de qué escuchar.
  - El import incluye el análisis del audio y la verificación del modelo.

## 2026-11-07 · Inicio del proyecto

- **Objetivo:** flujo repetible para crear canciones originales en Suno, con el input listo para pegar y la letra con traducciones guardada en el repo.
- **Suno:** plan gratis, uso no comercial. Sin API oficial: se genera a mano en la web y los audios se descargan a `audio/` de cada canción.
- **Dos modos:** *referencias* (nivel A: links o nombres; nivel B: + audio analizado localmente) y *charla*.
- **Sin descargador de YouTube** en el repo: el usuario consigue los audios por su cuenta, legalmente.
- **Copyright:** las letras de las referencias se pueden analizar, pero no se guardan; los audios de referencia no se versionan.
- **Paquete por canción:** `suno.md` (solo el input), `traducciones.md`, `inspiracion.md`, `notas.md`, `audio/`.
- **Traducciones:** siempre español + inglés; japonés también con hiragana + romaji; otros alfabetos, con romanización.
- **Idiomas y géneros:** libres. Los más probables: japonés, inglés, español y portugués.
- **Análisis de audio:** `herramientas/analizar_audio.py` (librosa, ejecutado con `uv run`, sin instalación previa).

## Futuro (anotado, no activo)

- Explorar licencias, distribución y el lado de las discográficas si el proyecto crece.
