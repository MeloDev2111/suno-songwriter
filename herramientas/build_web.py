# /// script
# requires-python = ">=3.11"
# dependencies = ["pillow>=10"]
# ///
"""Builds the data for the workshop website (web/).

Usage:
    uv run herramientas/build_web.py               # local: writes web/data.js
    uv run herramientas/build_web.py --out _site   # self-contained site for GitHub Pages

Reads every package in canciones/*/ (suno.md, traducciones.md, inspiracion.md,
notas.md, audio/ and the *.analysis.json files written by analizar_audio.py --save)
and writes web/data.js. Covers embedded by Suno in the MP3s (ID3 APIC frame) are
extracted to web/covers/, and each song gets a palette taken from its cover (the page
is painted in the cover's colour). Then open web/index.html in a browser: no server needed.

Run it again after adding a song or a take. web/data.js and web/covers/ are build
output and are not versioned.
"""

from __future__ import annotations

import argparse
import html
import json
import math
import re
import shutil
import subprocess
import time
import unicodedata
from difflib import SequenceMatcher
from pathlib import Path
from urllib.parse import urlparse

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SONGS = ROOT / "canciones"
WEB = ROOT / "web"
DATA = WEB / "data.js"
COVERS = WEB / "covers"
AUDIO_EXT = {".mp3", ".wav", ".m4a", ".ogg", ".flac"}
NUL = b"\x00"
LANGUAGES = {"japonés": "ja", "coreano": "ko", "español": "es", "inglés": "en", "portugués": "pt"}
MODES = {"referencias": "references", "charla": "conversation", "importada": "imported", "pista": "track-first"}


# ---------- Markdown ----------

def read(path: Path) -> str:
    return path.read_text(encoding="utf-8") if path.exists() else ""


def sections(md: str) -> dict[str, str]:
    """'## Heading' -> body, in document order."""
    out = {}
    for chunk in re.split(r"^## ", md, flags=re.M)[1:]:
        heading, _, body = chunk.partition("\n")
        out[heading.strip()] = body.strip()
    return out


def code_block(md: str, heading: str) -> str:
    m = re.search(rf"^## {re.escape(heading)}\s*\n+```[^\n]*\n(.*?)\n```", md, re.S | re.M)
    return m.group(1).strip() if m else ""


def field(md: str, name: str) -> str:
    m = re.search(rf"^- \*\*{re.escape(name)}:\*\*\s*(.+)$", md, re.M)
    return m.group(1).strip() if m else ""


def inline(text: str) -> str:
    text = html.escape(text, quote=False)
    text = re.sub(r"`([^`]+)`", r"<code>\1</code>", text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", text)
    text = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)",
                  r'<a href="\2" target="_blank" rel="noopener">\1</a>', text)
    return text


def to_html(md: str) -> str:
    """Small Markdown subset: paragraphs, nested lists, tables and quotes."""
    out: list[str] = []
    depth: list[int] = []  # indentation of each open <ul>
    para: list[str] = []
    table: list[list[str]] = []

    def flush_para():
        if para:
            out.append(f"<p>{inline(' '.join(para))}</p>")
            para.clear()

    def flush_table():
        if table:
            head, *rows = table
            out.append("<table><thead><tr>" + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr></thead><tbody>"
                       + "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rows)
                       + "</tbody></table>")
            table.clear()

    def close_lists(to: int = -1):
        while depth and depth[-1] > to:
            depth.pop()
            out.append("</li></ul>")

    for line in md.splitlines():
        item = re.match(r"^(\s*)[-*] (.*)$", line)
        if line.strip().startswith("|"):
            flush_para(); close_lists()
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if not all(set(c) <= {"-", ":", " "} for c in cells):
                table.append(cells)
            continue
        flush_table()
        if item:
            flush_para()
            indent = len(item.group(1))
            if not depth or indent > depth[-1]:
                out.append("<ul><li>")
                depth.append(indent)
            else:
                close_lists(indent)
                out.append("</li><li>")
            out.append(inline(item.group(2)))
        elif not line.strip():
            flush_para()
        elif line.startswith(">"):
            flush_para(); close_lists()
            out.append(f"<blockquote>{inline(line.lstrip('> '))}</blockquote>")
        elif depth and line.startswith(" "):
            out.append(" " + inline(line.strip()))
        else:
            close_lists()
            para.append(line.strip())
    flush_para(); flush_table(); close_lists()
    return "".join(out)


# ---------- Package parsing ----------

def parse_translations(md: str) -> dict:
    title_parts: list[str] = []
    m = re.search(r"^\*\*Título:\*\*\s*(.+)$", md, re.M)
    if m:
        title_parts = [p.strip().strip("*").strip() for p in m.group(1).split("·")]
    lang = re.search(r"^Idioma original:\s*(\S+)", md, re.M)
    intro = md.split("\n## ", 1)[0]
    note = "\n".join(l for l in intro.splitlines()[1:]
                     if l.strip() and not l.startswith(("**Título", "Idioma original", "#")))
    parts = []
    # not sections(): a repeated heading ([Chorus] twice) must keep every occurrence
    for chunk in re.split(r"^## ", md, flags=re.M)[1:]:
        heading, _, body = chunk.partition("\n")
        heading = heading.strip()
        if not heading.startswith("["):
            continue
        langs: dict[str, list[str]] = {}
        chunks = re.split(r"^\*\*([^*\n]+)\*\*[^\n]*$", body, flags=re.M)
        for name, text in zip(chunks[1::2], chunks[2::2]):
            lines = [l.strip() for l in text.strip().splitlines() if l.strip()]
            if lines and lines != ["(inglés)"]:
                langs[name.strip()] = lines
        parts.append({"label": heading.strip("[]"), "lines": langs})
    return {
        "title_parts": title_parts,
        "language": LANGUAGES.get(lang.group(1).lower() if lang else "", "xx"),
        "note": to_html(note),
        "sections": parts,
    }


def parse_references(md: str) -> list[dict]:
    refs = []
    for row in sections(md).get("Referencias", "").splitlines():
        cells = [c.strip() for c in row.strip().strip("|").split("|")]
        if len(cells) < 2 or set(cells[0]) <= {"-", " "} or cells[0].startswith("Canción"):
            continue
        link = re.search(r"\]\((https?://[^)]+)\)", cells[1])
        name = re.sub(r"\s*\(.*?\)\s*", " ", cells[0]).replace("*", "").strip()
        refs.append({
            "name": name,
            "url": link.group(1) if link else "",
        })
    return refs


def parse_options(body: str) -> list[dict]:
    return [{"label": k.strip(), "value": inline(v.strip())}
            for k, v in re.findall(r"^- \*\*([^*]+):\*\*\s*(.+)$", body, re.M)]


def takes_info(md: str) -> dict[str, dict]:
    info = {}
    for row in md.splitlines():
        cells = [c.strip() for c in row.strip().strip("|").split("|")]
        for i, c in enumerate(cells):
            if Path(c).suffix.lower() in AUDIO_EXT:
                # only the model: the last column is the listener's verdict, which stays out of the site
                info[c] = {"model": cells[i + 1] if i + 1 < len(cells) else ""}
    return info


def recommended(inspiration: str, takes: list[dict]) -> tuple[int, int]:
    """`- **Recomendada:** 2 · v1a` -> (rank, index of that take). Rank 0 means not recommended."""
    m = re.match(r"(\d+)(?:\s*·\s*(\S+))?", field(inspiration, "Recomendada"))
    if not m:
        return 0, 0
    names = [t["name"] for t in takes]
    return int(m.group(1)), names.index(m.group(2)) if m.group(2) in names else 0


# ---------- Covers (ID3v2 APIC) ----------

def _size(b: bytes, synchsafe: bool) -> int:
    if synchsafe:
        return sum((x & 0x7F) << (7 * (3 - i)) for i, x in enumerate(b))
    return int.from_bytes(b, "big")


def id3_cover(mp3: Path) -> tuple[bytes, str] | None:
    """Embedded image of an ID3v2.3/2.4 tag: (bytes, extension) or None."""
    with mp3.open("rb") as f:
        head = f.read(10)
        if len(head) < 10 or head[:3] != b"ID3" or head[3] not in (3, 4):
            return None
        tag = f.read(_size(head[6:10], True))
    v4, i = head[3] == 4, 0
    while i + 10 <= len(tag) and tag[i:i + 4].strip(NUL):
        frame, size = tag[i:i + 4], _size(tag[i + 4:i + 8], v4)
        data = tag[i + 10:i + 10 + size]
        i += 10 + size
        if frame != b"APIC" or not data:
            continue
        encoding, mime_end = data[0], data.index(NUL, 1)
        mime = data[1:mime_end].decode("latin-1").lower()
        j = mime_end + 2  # skip the picture type byte
        if encoding in (1, 2):  # UTF-16 description: ends in an aligned double null
            while j + 1 < len(data) and data[j:j + 2] != NUL * 2:
                j += 2
            j += 2
        else:
            j = data.index(NUL, j) + 1
        return data[j:], ("png" if "png" in mime else "jpg")
    return None


def extract_cover(mp3: Path, slug: str) -> str:
    try:
        image = id3_cover(mp3)
    except (OSError, ValueError):
        return ""
    if not image:
        return ""
    target = COVERS / f"{slug}-{mp3.stem}.{image[1]}"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(image[0])
    return target.relative_to(WEB).as_posix()


# ---------- Colour: OKLab / OKLCH ----------

def _to_linear(c: float) -> float:
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def _to_gamma(c: float) -> float:
    return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def rgb_to_oklch(rgb: tuple[int, int, int]) -> tuple[float, float, float]:
    r, g, b = (_to_linear(v / 255) for v in rgb)
    l = (0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b) ** (1 / 3)
    m = (0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b) ** (1 / 3)
    s = (0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b) ** (1 / 3)
    L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    return L, math.hypot(A, B), math.degrees(math.atan2(B, A)) % 360


def oklch_to_hex(L: float, C: float, h: float) -> str:
    """OKLCH -> sRGB hex, lowering chroma until the colour fits the gamut."""
    for _ in range(40):
        A, B = C * math.cos(math.radians(h)), C * math.sin(math.radians(h))
        l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3
        m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3
        s = (L - 0.0894841775 * A - 1.2914855480 * B) ** 3
        rgb = (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
               -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
               -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
        if all(-0.0005 <= v <= 1.0005 for v in rgb):
            break
        C *= 0.92
    return "#" + "".join(f"{round(min(1, max(0, _to_gamma(min(1, max(0, v))))) * 255):02x}" for v in rgb)


def cover_colour(path: Path) -> tuple[float, float]:
    """(chroma, hue) of the cover's most characteristic colour, weighted by chroma."""
    img = Image.open(path).convert("RGB").resize((40, 40))
    raw = img.tobytes()
    pixels = [tuple(raw[i:i + 3]) for i in range(0, len(raw), 3)]
    bins: dict[int, list[float]] = {}  # hue bin -> [sum chroma, x, y, pixels]
    for px in pixels:
        L, C, h = rgb_to_oklch(px)
        if not 0.25 < L < 0.9:
            continue
        b = bins.setdefault(int(h // 15), [0.0, 0.0, 0.0, 0])
        b[0] += C
        b[1] += C * math.cos(math.radians(h))
        b[2] += C * math.sin(math.radians(h))
        b[3] += 1
    if not bins:
        return 0.0, 60.0
    weight, x, y, n = max(bins.values(), key=lambda v: v[0])
    coverage = n / len(pixels)
    chroma = weight / n * min(1.0, coverage / 0.15)  # a small accent should not paint the room
    return min(0.2, chroma), math.degrees(math.atan2(y, x)) % 360


def palette(chroma: float, hue: float) -> dict[str, str]:
    """Room colours for one song: the cover's hue, deep and calm, with tinted text."""
    c = chroma
    return {
        "bg": oklch_to_hex(0.2, min(c * 0.4, 0.04), hue),
        "raised": oklch_to_hex(0.255, min(c * 0.4, 0.045), hue),
        "line": oklch_to_hex(0.35, min(c * 0.5, 0.05), hue),
        "accent": oklch_to_hex(0.83, max(0.025, min(c, 0.13)), hue),
        "muted": oklch_to_hex(0.80, min(c * 0.3, 0.03), hue),
        "faint": oklch_to_hex(0.67, min(c * 0.35, 0.035), hue),
        "hue": f"{hue:.0f}",
    }


# ---------- Songs ----------

def _norm(text: str) -> str:
    return re.sub(r"\W+", "", unicodedata.normalize("NFKC", text).lower())


def match_sync(sync: list[dict], song_sections: list[dict]) -> list[dict]:
    """Point each sung line at the shown line it is. suno.md may spell a word in hiragana
    where the translations show kanji (pronunciation), so an exact match is not enough:
    fall back to the closest Original or Hiragana line."""
    shown = []
    for sec in song_sections:
        orig = sec["lines"].get("Original", [])
        hira = sec["lines"].get("Hiragana", [])
        for i, line in enumerate(orig):
            shown.append((line, [_norm(line)] + ([_norm(hira[i])] if i < len(hira) else [])))
    known = {forms[0] for _, forms in shown}
    for l in sync:
        n = _norm(l["text"])
        if n in known or not shown:
            continue
        score, line = max((max(SequenceMatcher(None, n, f).ratio() for f in forms), line) for line, forms in shown)
        if score >= 0.5:
            l["text"] = line
    return sync


def tidy_sync(sync: list[dict], duration: float | None) -> list[dict]:
    """The aligner stretches the last word of a line across an instrumental, and crams the
    lines a 1-minute sample never reaches into its last instant. Drop those and cut each
    line to a plausible length, so a break lights no line."""
    if duration:
        sync = [l for l in sync if l["start"] < duration - 1]
    if not sync:
        return sync
    longest = max(8.0, 2.5 * sorted(l["end"] - l["start"] for l in sync)[len(sync) // 2])
    for l, nxt in zip(sync, sync[1:] + [None]):
        l["end"] = round(min(l["end"], l["start"] + longest, nxt["start"] if nxt else l["end"]), 2)
    return sync


def load_song(folder: Path) -> dict:
    suno = read(folder / "suno.md")
    inspiration = read(folder / "inspiracion.md")
    notes = read(folder / "notas.md")
    tr = parse_translations(read(folder / "traducciones.md"))
    parts = [re.sub(r"\s*\(.*?\)", "", p) for p in tr["title_parts"]]
    title = code_block(suno, "Título") or (parts[0] if parts else folder.name)
    lyrics = code_block(suno, "Letra")
    if not tr["sections"]:  # no translations: fall back to the lyrics in suno.md
        for chunk in re.split(r"^\[", lyrics, flags=re.M)[1:]:
            label, _, text = chunk.partition("]")
            tr["sections"].append({"label": label, "lines": {"Original": [l for l in text.strip().splitlines() if l.strip()]}})

    info = takes_info(notes)
    takes = []
    audio = folder / "audio"
    for f in sorted(audio.iterdir()) if audio.exists() else []:
        if f.suffix.lower() not in AUDIO_EXT:
            continue
        analysis = f.with_name(f.name + ".analysis.json")
        synced = f.with_name(f.name + ".lyrics.json")  # written by sincronizar_letra.py
        measures = json.loads(analysis.read_text(encoding="utf-8")) if analysis.exists() else None
        sync = json.loads(synced.read_text(encoding="utf-8"))["lines"] if synced.exists() else None
        takes.append({
            "sync": tidy_sync(match_sync(sync, tr["sections"]), (measures or {}).get("duration")) if sync else None,
            "name": f.stem,
            "src": Path("..", f.relative_to(ROOT)).as_posix(),
            "cover": extract_cover(f, folder.name),
            "analysis": measures,
            **info.get(f.name, {"model": ""}),
        })

    suno_sections = sections(suno)
    mode_raw = field(inspiration, "Modo")
    mode = next((v for k, v in MODES.items() if mode_raw.lower().startswith(k)), "conversation")
    # subtitle: the English title, or the Spanish one when the song is already in English;
    # none when a song in another language already has an English title (K-pop: Still One)
    subtitle = parts[1] if tr["language"] == "en" and len(parts) > 1 else (parts[-1] if len(parts) > 1 else "")
    if tr["language"] in ("ja", "ko") and title.isascii():
        subtitle = ""
    # the listener's favourite (`**Favorita: v1b**` in notas.md) plays first
    fav = re.search(r"Favorita:\s*(\w+)", notes)
    takes.sort(key=lambda t: t["name"] != (fav.group(1) if fav else ""))
    rank, pick = recommended(inspiration, takes)
    return {
        "slug": folder.name[11:],  # the address: songs/<slug>/; the date stays in the folder
        "folder": folder.name,
        "recommended": rank,
        "pick": pick,
        # `- **Estado:** archivo` in inspiracion.md: kept as an example of the process, out of the main list
        "archived": field(inspiration, "Estado").lower().startswith("archiv"),
        "date": folder.name[:10],
        "title": title,
        "subtitle": subtitle,
        "title_parts": parts[1:],
        # the romanized title: after the hiragana in Japanese, right after the title in Korean
        "reading": {"ja": parts[2:3], "ko": parts[1:2]}.get(tr["language"], [""])[0] if len(parts) > 2 else "",
        "language": tr["language"],
        "genre": field(inspiration, "Género"),
        "mode": mode,
        "mode_detail": inline(mode_raw),
        "style": code_block(suno, "Estilo"),
        "options": parse_options(suno_sections.get("Opciones avanzadas", "")),
        "pro_options": parse_options(suno_sections.get("Si tienes Pro (opcional)", "")),
        "suno_lyrics": lyrics,
        "sections": tr["sections"],
        "references": parse_references(inspiration),
        "takes": takes,
        "colors": palette(*cover_colour(WEB / cover)) if (cover := next((t["cover"] for t in takes if t["cover"]), "")) else None,
    }


def created(folder: Path) -> float:
    """When the song was created: the first commit of its folder (now if uncommitted)."""
    try:
        out = subprocess.run(
            ["git", "log", "--diff-filter=A", "--format=%at", "--", str(folder)],
            cwd=ROOT, capture_output=True, text=True, check=True,
        ).stdout.split()
        return float(out[-1]) if out else time.time()
    except (OSError, subprocess.CalledProcessError):
        return time.time()


def main(out: str | None = None) -> None:
    folders = [f for f in SONGS.iterdir() if f.is_dir() and (f / "suno.md").exists()]
    # newest first: by folder date and, on the same day, by creation order
    folders.sort(key=lambda f: (f.name[:10], created(f)), reverse=True)
    songs = [load_song(f) for f in folders]
    # songs without a cover yet: a hue of their own (golden angle over creation order)
    order = sorted(s["folder"] for s in songs)
    for s in songs:
        if not s["colors"]:
            s["colors"] = palette(0.09, (order.index(s["folder"]) * 137.508 + 25) % 360)
    slugs = [s["slug"] for s in songs]
    if dupes := sorted({x for x in slugs if slugs.count(x) > 1}):
        raise SystemExit(f"two songs share an address (folder name without the date): {', '.join(dupes)}")
    takes = sum(len(s["takes"]) for s in songs)
    if out:
        site = Path(out).resolve()
        build_site(songs, site)
        print(f"{site}: {len(songs)} songs, {takes} takes")
        return
    write_data(songs, DATA)
    print(f"{DATA.relative_to(ROOT).as_posix()}: {len(songs)} songs, {takes} takes, {DATA.stat().st_size // 1024} KB")


def write_data(songs: list[dict], target: Path) -> None:
    payload = json.dumps({"built": time.strftime("%Y-%m-%d"), "songs": songs}, ensure_ascii=False)
    target.write_text("window.WORKSHOP = " + payload.replace("</", "<\\/") + ";\n", encoding="utf-8")


# ---------- Share cards (Open Graph) ----------

FONTS = ROOT / "herramientas" / "fuentes"
LANGUAGE_NAMES = {"ja": "Japanese", "ko": "Korean", "es": "Spanish", "en": "English", "pt": "Portuguese"}
CARD_W, CARD_H = 1200, 630


def _font(name: str, size: int, *axes: float) -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(str(FONTS / name), size)
    if axes:
        font.set_variation_by_axes(list(axes))
    return font


def _title_font(song: dict, size: int) -> ImageFont.FreeTypeFont:
    """The site's display faces: Dela Gothic One for Japanese, Black Han Sans for Korean, narrow Anybody otherwise."""
    if not song["title"].isascii() and song["language"] == "ja":
        return _font("DelaGothicOne.ttf", size)
    if not song["title"].isascii() and song["language"] == "ko":
        return _font("BlackHanSans.ttf", size)
    return _font("Anybody.ttf", size, 76, 820)


def _wrap(draw: ImageDraw.ImageDraw, text: str, font, width: int) -> list[str]:
    """Greedy wrap by words; text without spaces (Japanese) wraps by character."""
    spaced = " " in text
    units = text.split(" ") if spaced else list(text)
    lines, line = [], ""
    for unit in units:
        trial = f"{line} {unit}" if line and spaced else line + unit
        if line and draw.textlength(trial, font=font) > width:
            lines.append(line)
            line = unit
        else:
            line = trial
    return lines + [line]


def _hex(colour: str) -> tuple[int, int, int]:
    return tuple(int(colour[i:i + 2], 16) for i in (1, 3, 5))


def _mark(size: int, label: tuple[int, int, int], ink: tuple[int, int, int]) -> Image.Image:
    """The brand's record, drawn at 4x and scaled down for clean edges."""
    s = size * 4
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    k = s / 32
    d.ellipse([0.5 * k, 0.5 * k, 31.5 * k, 31.5 * k], fill=(20, 19, 23))
    for r in (12.2, 9):
        d.ellipse([(16 - r) * k, (16 - r) * k, (16 + r) * k, (16 + r) * k], outline=ink + (190,), width=round(1.6 * k))
    d.ellipse([10.8 * k, 10.8 * k, 21.2 * k, 21.2 * k], fill=label)
    d.ellipse([14.7 * k, 14.7 * k, 17.3 * k, 17.3 * k], fill=(20, 19, 23))
    return img.resize((size, size), Image.LANCZOS)


def share_card(song: dict, target: Path) -> None:
    """1200x630 preview for social networks: the song's room colour, its cover and its title."""
    colours = song["colors"]
    bg, accent, muted = _hex(colours["bg"]), _hex(colours["accent"]), _hex(colours["muted"])
    card = Image.new("RGB", (CARD_W, CARD_H), bg)
    # the take the site plays first (the favourite, or the recommended one), else any with a cover
    takes = sorted(song["takes"], key=lambda t: t is not song["takes"][song["pick"]]) if song["takes"] else []
    cover_path = next((WEB / t["cover"] for t in takes if t["cover"]), None)
    cover = Image.open(cover_path).convert("RGB") if cover_path else None

    if cover:  # the same blurred cover the song page sits on
        glow = cover.resize((CARD_W // 4, CARD_W // 4)).filter(ImageFilter.GaussianBlur(14))
        glow = glow.resize((CARD_W, CARD_W)).crop((0, (CARD_W - CARD_H) // 2, CARD_W, (CARD_W + CARD_H) // 2))
        card = Image.blend(card, glow, 0.38)
    veil = Image.linear_gradient("L").rotate(90).resize((CARD_W, CARD_H))  # dark behind the text, fading right
    card = Image.composite(Image.new("RGB", card.size, bg), card, veil.point(lambda v: int(v * 0.78)))

    size, x0, top = 456, 672, (CARD_H - 456) // 2
    shadow = Image.new("L", card.size, 0)
    ImageDraw.Draw(shadow).rounded_rectangle([x0 + 6, top + 22, x0 + size - 6, top + size + 18], 28, fill=170)
    card.paste((8, 8, 10), mask=shadow.filter(ImageFilter.GaussianBlur(26)))
    mask = Image.new("L", (size * 2, size * 2), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size * 2 - 1, size * 2 - 1], 36, fill=255)
    mask = mask.resize((size, size), Image.LANCZOS)
    if cover:
        card.paste(cover.resize((size, size), Image.LANCZOS), (x0, top), mask)
    else:  # no cover yet: the record in the song's own colour
        art = Image.new("RGB", (size, size), _hex(colours["raised"]))
        disc = _mark(size - 120, accent, (246, 242, 236))
        art.paste(disc, (60, 60), disc)
        card.paste(art, (x0, top), mask)

    draw = ImageDraw.Draw(card)
    left, width = 76, x0 - 76 - 64
    brand = _mark(44, (240, 177, 90), (246, 242, 236))
    card.paste(brand, (left, 72), brand)
    draw.text((left + 60, 94), "Song Workshop", font=_font("Anybody.ttf", 34, 78, 800), fill=(246, 242, 236), anchor="lm")

    for px in range(96, 40, -4):  # the largest title that fits in three lines
        font = _title_font(song, px)
        lines = _wrap(draw, song["title"], font, width)
        if len(lines) <= 3 and all(draw.textlength(l, font=font) <= width for l in lines):
            break
    lead = round(px * 1.02)
    sub = _font("HankenGrotesk.ttf", 32, 500)
    meta = _font("HankenGrotesk.ttf", 27, 600)
    block = len(lines) * lead + (52 if song["subtitle"] else 0)
    y = 92 + (CARD_H - 92 - 96 - block) // 2 + px // 2 + 16
    for line in lines:
        draw.text((left, y), line, font=font, fill=(246, 242, 236), anchor="ls")
        y += lead
    if song["subtitle"]:
        draw.text((left, y - lead + 50), song["subtitle"], font=sub, fill=muted, anchor="ls")
    detail = " · ".join(x for x in (song["genre"][:1].upper() + song["genre"][1:], LANGUAGE_NAMES.get(song["language"], "")) if x)
    while draw.textlength(detail, font=meta) > width and " " in detail:
        detail = detail.rsplit(" ", 1)[0].rstrip(" ·,")
    draw.text((left, CARD_H - 76), detail, font=meta, fill=accent, anchor="ls")
    target.parent.mkdir(parents=True, exist_ok=True)
    card.save(target, optimize=True)


# ---------- Static pages (one address per song) ----------

SITE_URL = "https://melodev2111.github.io/suno-songwriter/"


def _meta(page: str, values: dict[str, str]) -> str:
    """Sets <title> and the description/Open Graph/Twitter tags of the index.html template."""
    esc = lambda v: html.escape(v, quote=True)
    page = re.sub(r"<title>.*?</title>", f"<title>{esc(values['title'])}</title>", page)
    page = re.sub(r'<base href="[^"]*">', f'<base href="{values["base"]}">', page)
    if "url" in values:
        page = re.sub(r'(<link rel="canonical" href=")[^"]*', rf"\g<1>{values['url']}", page)
    else:
        page = re.sub(r'<link rel="canonical"[^>]*>\n', "", page)
    keys = {"description": "description", "og:title": "title", "twitter:title": "title",
            "og:description": "description", "twitter:description": "description", "og:url": "url",
            "og:image": "image", "twitter:image": "image", "og:image:alt": "alt", "og:type": "type"}
    for key, field_name in keys.items():
        if field_name in values:
            page = re.sub(rf'(<meta (?:name|property)="{re.escape(key)}" content=")[^"]*',
                          lambda m: m.group(1) + esc(values[field_name]), page)
    return page


def song_description(song: dict) -> str:
    language = LANGUAGE_NAMES.get(song["language"], "")
    genre = song["genre"][:1].upper() + song["genre"][1:]
    lead = f"{genre} sung in {language}." if genre and language else f"An original song in {language or 'several languages'}."
    takes = len(song["takes"])
    extra = {0: "Lyrics with translations and the prompt behind it.",
             1: "Lyrics with translations, Suno's take and the prompt behind it."}.get(
        takes, f"Lyrics with translations, {takes} takes from Suno and the prompt behind it.")
    name = f"{song['title']} ({song['subtitle']}). " if song["subtitle"] else ""
    return f"{name}{lead} {extra}"


def write_pages(songs: list[dict], site: Path) -> None:
    template = (site / "index.html").read_text(encoding="utf-8")
    for song in songs:
        share_card(song, site / "og" / f"{song['slug']}.png")
        url = f"{SITE_URL}songs/{song['slug']}/"
        page = _meta(template, {
            "base": "../../", "url": url, "type": "music.song",
            "title": f"{song['title']} · Song Workshop",
            "description": song_description(song),
            "image": f"{SITE_URL}og/{song['slug']}.png",
            "alt": f"{song['title']}: cover and title on Song Workshop",
        })
        (site / "songs" / song["slug"]).mkdir(parents=True, exist_ok=True)
        (site / "songs" / song["slug"] / "index.html").write_text(page, encoding="utf-8")
    process = _meta(template, {"base": "../", "url": f"{SITE_URL}process/", "title": "Process · Song Workshop"})
    (site / "process").mkdir(exist_ok=True)
    (site / "process" / "index.html").write_text(process, encoding="utf-8")
    # GitHub Pages serves 404.html at any depth: an absolute base keeps its assets in place
    missing = _meta(template, {"base": urlparse(SITE_URL).path, "title": "Not found · Song Workshop"})
    missing = missing.replace("<meta charset=\"utf-8\">", "<meta charset=\"utf-8\">\n<meta name=\"robots\" content=\"noindex\">", 1)
    (site / "404.html").write_text(missing, encoding="utf-8")
    urls = [SITE_URL, f"{SITE_URL}process/"] + [f"{SITE_URL}songs/{s['slug']}/" for s in songs]
    (site / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"  <url><loc>{u}</loc></url>\n" for u in urls) + "</urlset>\n", encoding="utf-8")


def build_site(songs: list[dict], site: Path) -> None:
    """Self-contained copy of the website, for GitHub Pages: pages, data, covers, share cards and audio."""
    if site.exists():
        shutil.rmtree(site)
    shutil.copytree(WEB, site, ignore=shutil.ignore_patterns("data.js", "*.md", "og-card.html"))
    for song in songs:
        for take in song["takes"]:
            source = (WEB / take["src"]).resolve()
            take["src"] = source.relative_to(ROOT).as_posix()  # canciones/<folder>/audio/<file>
            (site / take["src"]).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(source, site / take["src"])
    write_data(songs, site / "data.js")
    write_pages(songs, site)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build the workshop website data.")
    parser.add_argument("--out", help="write a self-contained site to this folder (for GitHub Pages)")
    main(parser.parse_args().out)
