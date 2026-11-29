# /// script
# requires-python = ">=3.11,<3.13"
# dependencies = ["stable-ts>=2.17"]
# ///
"""Sync the lyrics of a take, line by line, by aligning the known text with the audio.

Usage:
    uv run herramientas/sincronizar_letra.py canciones/<slug>/audio/v1a.mp3 [more takes...]
    uv run herramientas/sincronizar_letra.py --model medium canciones/<slug>/audio/v1a.mp3

Reads the lyrics from the package's suno.md (the text that was actually sung, with every
repeated chorus), aligns them with Whisper through stable-ts (no transcription: the text is
known) and writes <take>.lyrics.json next to the audio. The site highlights the line that is
playing and scrolls to it; takes without that file keep the lyrics still.

Everything runs locally. The first run downloads the Whisper model from OpenAI (checksum
verified by the whisper package) into the user cache. Timings are an estimate: check them
by ear, above all with vocals buried in the mix.
"""

import argparse
import json
import re
import sys
from pathlib import Path

LANGUAGES = {"español": "es", "inglés": "en", "japonés": "ja", "coreano": "ko"}


def sung_lines(package: Path) -> list[str]:
    """Lines inside the lyrics block of suno.md, without [tags] or blank lines."""
    suno = (package / "suno.md").read_text(encoding="utf-8")
    block = re.search(r"^## Letra\s*\n```[^\n]*\n(.*?)```", suno, re.S | re.M)
    if not block:
        sys.exit(f"No lyrics block in {package / 'suno.md'}")
    return [l.strip() for l in block.group(1).splitlines() if l.strip() and not l.strip().startswith("[")]


def language(package: Path) -> str:
    tr = package / "traducciones.md"
    m = re.search(r"^Idioma original:\s*(\S+)", tr.read_text(encoding="utf-8"), re.M) if tr.exists() else None
    return LANGUAGES.get(m.group(1).lower() if m else "", "en")


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("takes", nargs="+", type=Path)
    ap.add_argument("--model", default="small", help="Whisper model (small by default; medium is slower and usually better)")
    args = ap.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")  # Japanese lines on a Windows console
    sys.stderr.reconfigure(encoding="utf-8")

    import stable_whisper  # heavy import: only once the arguments are valid

    model = stable_whisper.load_model(args.model)
    for take in args.takes:
        package = take.parent.parent
        lines, lang = sung_lines(package), language(package)
        # parentheses are backing vocals: align their words, keep the line as written
        text = "\n".join(re.sub(r"[()]", "", l) for l in lines)
        result = model.align(str(take), text, language=lang, original_split=True)
        segments = [s for s in result.segments if s.text.strip()]
        if len(segments) != len(lines):
            print(f"  warning: {len(segments)} aligned segments for {len(lines)} lines in {take}", file=sys.stderr)
        out = [{"text": line, "start": round(seg.start, 2), "end": round(seg.end, 2)}
               for line, seg in zip(lines, segments)]
        dest = take.with_name(take.name + ".lyrics.json")
        dest.write_text(json.dumps({"model": f"whisper-{args.model}", "language": lang, "lines": out},
                                   ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"### {take.name} ({package.name})")
        for l in out:
            print(f"  {l['start']:7.2f}–{l['end']:7.2f}  {l['text']}")
        print(f"  -> {dest}")


if __name__ == "__main__":
    main()
