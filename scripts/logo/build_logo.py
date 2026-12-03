"""Rebuild the Velsa logo assets in public/logo/ from the Fraunces outlines.

Two marks come out of the same setting: the full wordmark the Navbar and Footer
render in markup — "Velsa" in Fraunces 400 with Tailwind's tracking-tight,
followed by an amber full stop — and a "V." monogram for square and small uses.
Shaping goes through HarfBuzz so the kerning matches the browser's, and the
glyphs are written out as outlines, so the assets do not need the font.

    python -m pip install fonttools pillow uharfbuzz
    python scripts/logo/build_logo.py

The font itself is not committed: it is fetched into scripts/logo/.cache on the
first run. FRAUNCES_TTF overrides that with a local copy.
"""
from __future__ import annotations

import os
import sys
import urllib.request
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont
import uharfbuzz as hb

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "logo"
CACHE = Path(__file__).resolve().parent / ".cache"
# Fraunces Regular, static instance of the variable font, from Google Fonts.
FONT_URL = (
    "https://fonts.gstatic.com/s/fraunces/v38/6NUh8FyLNQOQZAnv9bYEvDiIdE9Ea92uemAk"
    "_WBq8U_9v0c2Wa0K7iN7hzFUPJH58nib1603gg7S2nfgRYIctxujDg.ttf"
)

TRACKING = -0.025  # Tailwind tracking-tight, as the navbar uses
PAD_RATIO = 0.10   # breathing room around the ink, as a share of the em
EM_PX = 600        # em size for the raster; puts either mark near 570px tall

INK, PARCHMENT, AMBER = "#14100a", "#f3ede2", "#d97b3f"
RGB = {INK: (20, 16, 10), PARCHMENT: (243, 237, 226), AMBER: (217, 123, 63)}

MARKS = [
    # file prefix, text to set
    ("velsa-wordmark", "Velsa."),
    ("velsa-monogram", "V."),
]

VARIANTS = [
    # name suffix, glyph colour, plate colour (None keeps the background transparent)
    ("light", PARCHMENT, None),
    ("dark", INK, None),
    ("on-ink", PARCHMENT, INK),
]


def font_path() -> Path:
    override = os.environ.get("FRAUNCES_TTF")
    if override:
        return Path(override)
    cached = CACHE / "Fraunces-400.ttf"
    if not cached.exists():
        CACHE.mkdir(parents=True, exist_ok=True)
        print(f"fetching {FONT_URL}", file=sys.stderr)
        urllib.request.urlopen(FONT_URL, timeout=30)  # fail loudly before writing
        urllib.request.urlretrieve(FONT_URL, cached)
    return cached


FONT = font_path()
_tt = TTFont(FONT)
UPEM = _tt["head"].unitsPerEm
_glyphset = _tt.getGlyphSet()
_order = _tt.getGlyphOrder()
with open(FONT, "rb") as _fh:
    _hbfont = hb.Font(hb.Face(_fh.read()))


def placed_glyphs(text):
    """(char, glyph name, pen x, pen y) in font units, kerned and tracked."""
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(_hbfont, buf, {"kern": True, "liga": True})
    out, x = [], 0.0
    for ch, info, pos in zip(text, buf.glyph_infos, buf.glyph_positions):
        out.append((ch, _order[info.codepoint], x + pos.x_offset, float(pos.y_offset)))
        x += pos.x_advance + TRACKING * UPEM
    return out


def ink_box(glyphs):
    """Tight bounds of the drawn outlines, in font units, y up."""
    xs, ys = [], []
    for _ch, name, gx, gy in glyphs:
        pen = BoundsPen(_glyphset)
        _glyphset[name].draw(pen)
        if pen.bounds is None:
            continue
        x0, y0, x1, y1 = pen.bounds
        xs += [x0 + gx, x1 + gx]
        ys += [y0 + gy, y1 + gy]
    return min(xs), min(ys), max(xs), max(ys)


def colour_of(ch: str, fg: str) -> str:
    return AMBER if ch == "." else fg


def write_svg(glyphs, box, name, fg, bg):
    x0, y0, x1, y1 = box
    pad = round(UPEM * PAD_RATIO)
    w, h = round(x1 - x0) + 2 * pad, round(y1 - y0) + 2 * pad
    # Move the ink's bottom-left to the padded origin, then flip to SVG's y-down.
    ox, oy = round(pad - x0), round(pad + y1)
    body = ""
    for ch, glyph, gx, gy in glyphs:
        pen = SVGPathPen(_glyphset)
        _glyphset[glyph].draw(pen)
        body += (
            f'\n    <path fill="{colour_of(ch, fg)}" d="{pen.getCommands()}"'
            f' transform="translate({round(gx)} {-round(gy)})"/>'
        )
    plate = f'\n  <rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}"'
        f' width="{w}" height="{h}" role="img" aria-label="Velsa">'
        f"{plate}\n  <title>Velsa</title>"
        f'\n  <g transform="translate({ox} {oy}) scale(1 -1)">{body}\n  </g>\n</svg>\n'
    )
    (OUT / f"{name}.svg").write_text(svg, encoding="utf-8")
    return w, h


def write_png(glyphs, box, name, fg, bg):
    x0, y0, x1, y1 = box
    k = EM_PX / UPEM
    pad = round(UPEM * PAD_RATIO * k)
    w, h = round((x1 - x0) * k) + 2 * pad, round((y1 - y0) * k) + 2 * pad
    ox, oy = pad - x0 * k, pad + y1 * k  # pen origin, y measured down from the top
    pil = ImageFont.truetype(str(FONT), EM_PX)
    img = Image.new("RGBA", (w, h), RGB[bg] if bg else (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    for ch, _glyph, gx, gy in glyphs:
        draw.text((ox + gx * k, oy - gy * k), ch, font=pil,
                  fill=RGB[colour_of(ch, fg)], anchor="ls")
    img.save(OUT / f"{name}.png")
    return w, h


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for prefix, text in MARKS:
        glyphs = placed_glyphs(text)
        box = ink_box(glyphs)
        for suffix, fg, bg in VARIANTS:
            name = f"{prefix}-{suffix}"
            svg = write_svg(glyphs, box, name, fg, bg)
            png = write_png(glyphs, box, name, fg, bg)
            print(f"{name}: svg {svg[0]}x{svg[1]}, png {png[0]}x{png[1]}")


if __name__ == "__main__":
    main()
