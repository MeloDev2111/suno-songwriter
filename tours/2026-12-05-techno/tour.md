# Tour de sonido · techno

> Fase 1 del modo pista primero (`docs/workflows/modo-pista-primero.md`).

- **Fecha:** 2026-12-05
- **Modelo:** v6-mini
- **Créditos:** 100 → 70 (ronda 1) → 60 (ronda 2) → 50 (ronda 3)

## Ronda 3 · todo el recorrido en el estilo (formato de la referencia)

Tras el fallo de la ronda 2. Sigue el *timbre tour* de electro house que aportó el usuario: el recorrido entero descrito en el campo de estilo, instrumental, con la letra en `[Instrumental]`, pasajes despojados entre partes, 6 colores de unos 30 s (16 compases a 128 BPM) y `duration: 180`. Sin `controls`.

**Estilo enviado:**
```
Techno instrumental, three-minute exploratory sound showcase with many distinct sound colors and no vocals, steady 128 BPM four-on-the-floor kick throughout. Six clear successive sections, each led by a different timbre: rolling melodic synth arpeggio with wide pads; squelchy acid line over rumbling sub bass; dubby echoing chord stabs, sparse and hypnotic; distorted industrial kick with metallic percussion; hoover-like rave stabs; deep minimal groove with bubbling effects. A brief stripped-back passage before each section so each timbre is easy to compare, then a punchy drop. Tight sidechain pumping, clean club mix, strong low-end, crisp transients, polished electronic production.
```

| Toma | Id de Suno | Duración | ¿Se distinguen los colores? Dónde empieza cada uno | Oído del usuario |
|---|---|---|---|---|
| A | `4ad34a10-043a-463d-aacc-fc872f6ed82b` | 2:59.96 | — | apenas se distinguen los colores |
| B | `7174c934-1209-472b-91fe-74a4a8f6235c` | 2:59.92 | — | ídem |

Suno no reescribió el estilo.

**Veredicto del usuario:** no encuentra mucha diferencia entre los colores. Con la ronda 2, queda establecido que en v6-mini una sola generación no recorre sonidos distintos. El workflow pasa a elegir el subestilo sin gastar y a usar una generación para comparar 2 tomas.

## Ronda 2 · una sola generación (formato vigente)

Propuesta del usuario tras la ronda 1. Referencia que aportó: un *Timbre Tour* público de electro house en v6-mini, instrumental, con la letra en `[Instrumental]` y sin marcas. No se pudo escuchar; de ella se tomó el título.

| Parte | Subestilo | Etiqueta de sección |
|---|---|---|
| 1 | techno melódico | `[Part 1 - melodic techno: rolling bassline, analog synth arpeggio, wide atmospheric pads]` |
| 2 | techno ácido | `[Part 2 - acid techno: rumbling sub bass, squelchy acid synth line, metallic hi-hats]` |
| 3 | techno minimal | `[Part 3 - minimal techno: dubby chord stabs with long echo, sparse shuffling percussion]` |

**Estilo enviado** (`duration: 165`, sin `instrumental` ni `controls`):
```
techno timbre tour in three contrasting parts, 128 BPM, steady four-on-the-floor kick, each part a different lead sound, short spoken one-word markers between parts, mostly instrumental
```
**Letra:** `[Intro]`, luego cada parte con `[Spoken]` y la palabra (*One*, *Two*, *Three*), su etiqueta, `[Drop]` y `[Break]` entre partes, y `[Outro]` al final (formato del workflow).

| Toma | Id de Suno | Duración | ¿Se distinguen las partes? Dónde empieza cada una | Oído del usuario |
|---|---|---|---|---|
| A | `8872bf15-b013-4986-9c87-ae5781f48e53` | 2:44.72 | marcas (alineación de Suno): *one* 0:14 · *two* 0:59 · *three* 1:37; la palabra *three* se reparte en trozos hasta 2:41, quizá repetida o cortada | |
| B | `0f97262d-1200-49f9-bb5f-9d294ce864b7` | 2:44.88 | *one* 0:12 · *two* 0:40 · *three* 1:25; igual, *three* en trozos hasta 2:40 | |

Suno no reescribió el estilo en ninguna de las dos.

**Veredicto del usuario:** las partes de cada toma suenan a lo mismo. El formato no funcionó: v6-mini sostuvo un solo sonido y no siguió los estilos de las etiquetas de sección.

## Ronda 1 · una generación por subestilo (descartado como formato)

Tres generaciones, 30 créditos. El usuario lo juzgó poco eficiente: las dos tomas de cada generación repetían el estilo y cada pista era el mismo bucle durante 2 minutos.

## Subestilos

| | Subestilo | Por qué | Estilo enviado |
|---|---|---|---|
| A | techno melódico, 124 BPM | el que mejor acepta una voz: arpegio y colchones dejan sitio a un gancho cantado | `melancholic melodic techno, minor key, 124 BPM, four-on-the-floor kick, rolling bassline, evolving analog synth arpeggio, wide atmospheric pads, long build-up into an emotional drop` |
| B | techno oscuro con línea ácida, 132 BPM | el más de club: el gancho es la línea ácida, la voz sería una frase hablada o cortada | `dark driving techno, 132 BPM, punchy kick, rumbling sub bass, hypnotic acid synth line, metallic hi-hats, warehouse atmosphere, tension and release` |
| C | techno minimal hipnótico, 128 BPM | el más sobrio y con más espacio; prueba si lo escaso suena menos a IA en v6-mini | `hypnotic minimal techno, 128 BPM, deep round kick, dubby chord stabs with long echo, shuffling percussion, sparse and spacious, slow evolution` |

Se varía el tempo (124 / 132 / 128), el instrumento líder (arpegio / línea ácida / acordes con eco) y la densidad.

**Etiquetas de sección enviadas en `lyrics`** (las tres iguales, `duration: 120`, sin `controls`):
```
[Intro]
[Build-Up]
[Drop]
[Breakdown]
[Build-Up]
[Drop]
[Outro]
```

## Tomas

Suno no reescribió ningún estilo: los metadatos coinciden con el prompt en las seis.

| Toma | Id de Suno | Duración | Medidas (`audio-analysis`) | Oído del usuario |
|---|---|---|---|---|
| A1 | `050119c2-cd88-4bf7-b65b-716d4b57821c` | 1:59.96 | | |
| A2 | `ea4488db-c88b-49e0-b289-062bfdf8c2d0` | 1:59.96 | | |
| B1 | `69b4bcbe-47be-4131-b7e1-72c6e6c2d778` | 1:59.88 | | |
| B2 | `f2ce368a-0b17-4817-bd15-436ef40050b3` | 1:59.96 | | |
| C1 | `1edaca3e-9f4a-4b2d-b1b6-b228e512515e` | 2:00.16 | | |
| C2 | `ac723905-7b87-45cf-8672-f081a01e8e09` | 1:59.76 | | |

Se escuchan en `https://suno.com/song/<id>`.

## Elección
- **Toma elegida:**
- **Por qué** (parafraseado):
- **Tramo para extender** (`continue_at`):

## Completar
| Ruta | Id | Créditos | Resultado |
|---|---|---|---|
| Extensión | | | |
| Cover con letra | | | |

## Lecciones
- **En v6-mini, una sola generación no recorre sonidos distintos,** tampoco con el recorrido descrito en el campo de estilo (ronda 3). `[A · n=2 tomas, oído del usuario]`
- **En v6-mini, un estilo distinto dentro de cada etiqueta de sección no cambia el sonido:** la pista sigue con el estilo global de principio a fin. `[A · n=2 tomas, oído del usuario]`
- Las marcas habladas sí suenan (alineadas en 0:12–1:37), pero *three* se repite o se trocea hasta el final. `[A · n=2]`
- Con `instrumental: true`, las etiquetas de sección en `lyrics` se aceptan y quedan en los metadatos. `[A · n=6]`
