# /// script
# requires-python = ">=3.11"
# dependencies = ["librosa>=0.10", "numpy", "soundfile"]
# ///
"""Análisis técnico de un audio (referencia o toma generada en Suno).

Uso:
    uv run herramientas/analizar_audio.py <archivo> [más archivos...]
    uv run herramientas/analizar_audio.py --save canciones/<slug>/audio/v1a.mp3

Imprime en Markdown: duración, tempo (BPM), tonalidad estimada, energía por tramos,
brillo y densidad rítmica. Con --save también escribe <archivo>.analysis.json junto
al audio, que la web del taller (herramientas/build_web.py) muestra en cada toma.
Es una estimación automática: sirve para precisar el prompt de estilo, no reemplaza al oído.
"""

import json
import sys
from pathlib import Path

import librosa
import numpy as np

NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
# Krumhansl-Schmuckler key profiles
MAJOR = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
MINOR = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])
ENERGY_SEGMENTS = 24
BARS = "▁▂▃▄▅▆▇█"


def estimate_key(y, sr) -> tuple[str, str, float]:
    chroma = librosa.feature.chroma_cqt(y=y, sr=sr).mean(axis=1)
    best = ("?", "major", -2.0)
    for i in range(12):
        for profile, mode in ((MAJOR, "major"), (MINOR, "minor")):
            r = np.corrcoef(chroma, np.roll(profile, i))[0, 1]
            if r > best[2]:
                best = (NOTES[i], mode, r)
    return best


def describe(value: float, low: float, high: float, words: tuple[str, str, str]) -> str:
    return words[0] if value < low else words[2] if value > high else words[1]


def analyze(path: Path) -> dict:
    y, sr = librosa.load(path, sr=22050, mono=True)
    duration = len(y) / sr
    tempo, _ = librosa.beat.beat_track(y=y, sr=sr)
    note, mode, confidence = estimate_key(y, sr)
    rms = librosa.feature.rms(y=y)[0]
    onsets = librosa.onset.onset_detect(y=y, sr=sr)

    def energy(segments: int) -> list[float]:
        levels = np.array([s.mean() for s in np.array_split(rms, segments)])
        return [round(float(v), 3) for v in levels / (levels.max() or 1)]

    return {
        "duration": round(duration, 1),
        "bpm": round(float(np.atleast_1d(tempo)[0])),
        "key": {"note": note, "mode": mode, "confidence": round(float(confidence), 2)},
        "brightness_hz": round(float(librosa.feature.spectral_centroid(y=y, sr=sr).mean())),
        "onsets_per_s": round(len(onsets) / duration, 1),
        "energy": energy(ENERGY_SEGMENTS),
        "energy_8": energy(8),
    }


def to_markdown(path: Path, a: dict) -> str:
    m, s = divmod(int(a["duration"]), 60)
    mode = "mayor" if a["key"]["mode"] == "major" else "menor"
    bars = " ".join(BARS[min(7, int(n * 7.99))] for n in a["energy_8"])
    return "\n".join([
        f"### {path.name}",
        f"- Duración: {m}:{s:02d}",
        f"- Tempo estimado: **{a['bpm']} BPM** (puede ser el doble o la mitad del real)",
        f"- Tonalidad estimada: **{a['key']['note']} {mode}** (confianza {a['key']['confidence']:.2f}; por debajo de 0.6, poco fiable)",
        f"- Brillo (centroide espectral): {a['brightness_hz']} Hz → {describe(a['brightness_hz'], 1500, 3000, ('oscuro/cálido', 'equilibrado', 'brillante'))}",
        f"- Densidad rítmica: {a['onsets_per_s']} ataques/s → {describe(a['onsets_per_s'], 2, 4, ('pausada', 'moderada', 'muy activa'))}",
        f"- Energía por tramos (inicio → final): {bars}",
    ])


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")  # the Windows console is not always UTF-8
    args = sys.argv[1:]
    save = "--save" in args
    files = [Path(a) for a in args if a != "--save"]
    if not files:
        sys.exit(__doc__)
    for path in files:
        result = analyze(path)
        if save:
            path.with_name(path.name + ".analysis.json").write_text(json.dumps(result, indent=2), encoding="utf-8")
        print(to_markdown(path, result))
        print()


if __name__ == "__main__":
    main()
