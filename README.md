# suno-songwriter

**Song Workshop**: canciones originales escritas con Claude y cantadas por Suno. Cada canción trae la letra en todos sus idiomas, las tomas que dio Suno, el prompt exacto que se usó y el proceso que hay detrás.

**[Escuchar el showcase →](https://melodev2111.github.io/suno-songwriter/)**

> *Original songs written with Claude (Claude Code) and generated in Suno. Each song ships with its lyrics and translations (Japanese with hiragana and romaji, Spanish, English), Suno's takes, the exact prompt and the process behind it. The site is in English; the workshop notes are in Spanish.*

## Cómo funciona

Cuatro fases, con tres participantes (yo como oyente, Claude y Suno):

1. **Discover:** referencias musicales, una charla sobre un tema o una canción ya hecha en Suno.
2. **Compose:** tema, ancla, letra con una guía de oficio y prompt de estilo. Termina en un paquete por canción.
3. **Generate:** Claude envía el paquete a Suno por su MCP oficial, con el visto bueno del usuario (también se puede pegar a mano en la web), y las mejores tomas se guardan. Para descargarlas se usa el MCP si hay créditos de descarga, o la web de Suno si no los hay.
4. **Learn:** escucha, medidas técnicas de cada toma y lecciones que vuelven a las guías.

Con Claude Code:

- `/cancion-referencias <links o nombres>`: crea una canción a partir del estilo de las referencias.
- `/cancion-charla [tema]`: crea una canción a partir de una conversación.
- Documentar una canción ya hecha: se sigue `docs/workflows/importar-cancion.md`.

Workflows en [docs/workflows/](docs/workflows/) · decisiones en [docs/decisiones.md](docs/decisiones.md) · diseño de la web en [docs/diseno-web.md](docs/diseno-web.md).

## Estructura

| Ruta | Qué es |
|---|---|
| `canciones/AAAA-MM-DD-slug/` | un paquete por canción: `suno.md`, `traducciones.md`, `inspiracion.md`, `notas.md` y `audio/` |
| `herramientas/analizar_audio.py` | tempo, tonalidad, brillo y energía de un audio (librosa) |
| `herramientas/build_web.py` | genera los datos de la web a partir de los paquetes |
| `web/` | la web estática (sin compilación ni servidor) |

## Uso local

Requiere [uv](https://docs.astral.sh/uv/).

```powershell
uv run herramientas/build_web.py                      # genera web/data.js y las portadas
start web/index.html                                  # se abre directamente en el navegador
uv run herramientas/analizar_audio.py --save canciones/<slug>/audio/v1a.mp3
```

El despliegue en GitHub Pages lo hace `.github/workflows/pages.yml` con `build_web.py --out _site` en cada push a `main`.

## Licencia

- **Código** (`herramientas/`, `web/`, `.github/`): [MIT](LICENSE).
- **Letras, traducciones y documentación:** [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Puedes compartirlas y adaptarlas sin fines comerciales, citando la fuente.
- **Audio y portadas:** generados con Suno en su plan gratuito. Según sus términos, solo pueden usarse de forma personal y no comercial. No están cubiertos por las licencias anteriores.
- **Referencias de otros artistas:** solo se enlazan. Sus letras se analizan, pero nunca se guardan ni se copian, y los audios de referencia no se versionan.

Proyecto sin fines comerciales.
