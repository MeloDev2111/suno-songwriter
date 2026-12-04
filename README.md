# 🎙️ suno-songwriter

**Song Workshop:** canciones originales escritas con Claude y cantadas por Suno. Cada canción trae la letra en todos sus idiomas, las tomas que dio Suno, el prompt exacto que se usó y el proceso que hay detrás.

[![Showcase](https://img.shields.io/badge/showcase-GitHub%20Pages-222?logo=github)](https://melodev2111.github.io/suno-songwriter/)
[![Claude Code](https://img.shields.io/badge/escrito%20con-Claude%20Code-D97757?logo=anthropic&logoColor=white)](https://claude.com/claude-code)
[![Suno](https://img.shields.io/badge/generado%20en-Suno%20v6--mini-111)](https://suno.com)
[![Python](https://img.shields.io/badge/herramientas-Python%20%2B%20uv-3776AB?logo=python&logoColor=white)](https://docs.astral.sh/uv/)
[![Código: MIT](https://img.shields.io/badge/c%C3%B3digo-MIT-green)](LICENSE)
[![Letras: CC BY-NC 4.0](https://img.shields.io/badge/letras-CC%20BY--NC%204.0-lightgrey)](https://creativecommons.org/licenses/by-nc/4.0/)

### 🎧 [Escuchar el showcase →](https://melodev2111.github.io/suno-songwriter/)

> *Original songs written with Claude (Claude Code) and generated in Suno. Each song ships with its lyrics and translations (Japanese with hiragana and romaji, Korean with romanization, Spanish, English), Suno's takes, the exact prompt and the process behind it. The site is in English; the workshop notes are in Spanish.*

---

## 📑 Contenido

- [Qué hay dentro](#-qué-hay-dentro)
- [Cómo funciona](#-cómo-funciona)
- [Empezar una canción](#-empezar-una-canción)
- [Uso local](#-uso-local)
- [Estructura del repo](#-estructura-del-repo)
- [Documentación](#-documentación)
- [Licencia](#-licencia)

## 🎵 Qué hay dentro

**45 canciones** (9 de ellas en el archivo) en **4 idiomas**: 🇪🇸 español · 🇬🇧 inglés · 🇯🇵 japonés · 🇰🇷 coreano.

Géneros explorados, de más a menos canciones:

`cumbia` `K-pop` `bolero` `emo punk` `J-rock` `shoegaze` `reggaeton` `dream pop` `electro house` `future funk` `city pop` `phonk` `trip-hop` `trance rock` `anime ballad` `indie rock` `indie pop` `indie folk` `bedroom pop` `soul` `dance-punk` `festejo` `Latin urban pop` `Latin pop rock`

Cada canción incluye:

- 📝 **Letra y traducciones:** español e inglés siempre; el japonés con hiragana y romaji, y el coreano con romanización revisada.
- 🎛️ **El input exacto de Suno:** título, prompt de estilo y letra con sus etiquetas, listos para copiar.
- 🎚️ **Las tomas:** las mejores versiones, con tempo, tonalidad, brillo y energía medidos, y la letra sincronizada en la favorita.
- 🧭 **El proceso:** referencias, decisiones, qué salió bien y qué no.

También hay **artistas ficticios** con un sonido fijo y un rango de variación para hacer varias canciones con la misma identidad (por ahora, [Borrowed Face](artistas/borrowed-face.md)).

## ⚙️ Cómo funciona

Cuatro fases y tres participantes: el usuario como oyente, Claude como compositor y Suno como intérprete.

| Fase | Qué pasa |
|---|---|
| 🔍 **Discover** | Referencias musicales, una charla sobre un tema o una canción ya hecha en Suno. |
| ✍️ **Compose** | Tema, ancla emocional, letra escrita con una guía de oficio y prompt de estilo. Termina en un paquete por canción. |
| 🎤 **Generate** | Claude envía el paquete a Suno por su **MCP oficial**, siempre con el visto bueno del usuario porque gasta créditos. También se puede pegar a mano en la web. |
| 🧪 **Learn** | Escucha, medidas técnicas de cada toma y lecciones que vuelven a las guías como reglas con su nivel de evidencia. |

**Las reglas del taller:**

- 🎼 **Composición siempre original:** ni nombres de artistas en el prompt ni versos copiados. Las letras de referencia se leen para analizarlas, pero nunca se guardan en el repo.
- 👂 **Claude no puede escuchar audio:** mide las tomas con `analizar_audio.py` y deja que el oído del usuario decida.
- 💳 **Plan gratis por defecto:** `v6-mini`, con 10 créditos por generación (dos tomas).

## 🚀 Empezar una canción

Con [Claude Code](https://claude.com/claude-code), dentro del repo:

| Comando | Para qué |
|---|---|
| `/cancion-referencias <links o nombres>` | Crea una canción a partir del estilo de unas referencias (YouTube, Spotify, nombres o audios en `referencias/`). |
| `/cancion-charla [tema]` | Crea una canción a partir de una conversación o un tema. |
| *Importar* | Documenta una canción ya hecha en Suno siguiendo [`importar-cancion.md`](docs/workflows/importar-cancion.md). |

## 💻 Uso local

Requiere [uv](https://docs.astral.sh/uv/). Las dependencias de cada herramienta se instalan solas al ejecutarla.

```powershell
uv run herramientas/build_web.py                                        # genera web/data.js y las portadas
start web/index.html                                                    # abre la web, sin servidor
uv run herramientas/analizar_audio.py --save canciones/<slug>/audio/v1a.mp3   # mide una toma
uv run herramientas/sincronizar_letra.py canciones/<slug>/audio/v1a.mp3       # sincroniza la letra (Whisper, en local)
```

🌐 **Despliegue:** [`.github/workflows/pages.yml`](.github/workflows/pages.yml) publica la web en GitHub Pages con `build_web.py --out _site` en cada push a `main`.

## 🗂️ Estructura del repo

| Ruta | Qué es |
|---|---|
| `canciones/AAAA-MM-DD-slug/` | Un paquete por canción: `suno.md`, `traducciones.md`, `inspiracion.md`, `notas.md` y `audio/`. |
| `artistas/` | Identidades musicales ficticias. |
| `plantillas/` | Plantillas del paquete y del artista. |
| `herramientas/analizar_audio.py` | Tempo, tonalidad, energía, brillo y densidad rítmica de un audio (librosa). |
| `herramientas/sincronizar_letra.py` | Sincroniza la letra por línea con la toma (stable-ts + Whisper). |
| `herramientas/build_web.py` | Genera los datos de la web a partir de los paquetes. |
| `web/` | La web estática: inicio, canción con letra y tomas, y proceso. |
| `docs/` | Workflows, guías, decisiones e ideas. |
| `referencias/` | Audios de referencia (no se versionan). |

## 📚 Documentación

- 🛠️ [**Workflows**](docs/workflows/): los modos, el paquete, el oficio de la letra y la guía de Suno.
- 🎛️ [**Guía de Suno**](docs/workflows/guia-suno.md): qué funciona en `v6-mini`, por perfil de voz y por género.
- ✍️ [**Oficio de la letra**](docs/workflows/oficio-letra.md): cómo escribir letras que se canten, no que se lean.
- 🧾 [**Decisiones**](docs/decisiones.md): el estado del proyecto y los próximos pasos.
- 🎨 [**Diseño de la web**](docs/diseno-web.md): dirección visual y reglas.
- 💡 [**Banco de ideas**](docs/ideas.md): temas para futuras canciones.

## 📄 Licencia

| Qué | Licencia |
|---|---|
| **Código** (`herramientas/`, `web/`, `.github/`) | [MIT](LICENSE) |
| **Letras, traducciones y documentación** | [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/): puedes compartirlas y adaptarlas sin fines comerciales, citando la fuente. |
| **Audio y portadas** | Generados con Suno en su plan gratuito. Según sus términos, solo pueden usarse de forma personal y no comercial. No están cubiertos por las licencias anteriores. |
| **Referencias de otros artistas** | Solo se enlazan. Sus letras se analizan, pero nunca se guardan ni se copian, y los audios de referencia no se versionan. |

Proyecto sin fines comerciales. 🎶
