"""Builds the PRG & Co. wordmarks (A Hinge, C Contrast) as outlined SVG paths.

Fonts (SIL Open Font License, logo use permitted): fonts/LB.ttf, fonts/LBI.ttf
(Libre Baskerville regular/italic) and fonts/Inter.ttf. Requires fontTools:
    python -m pip install fonttools
    python build_logo.py
No <text> elements are written: every letter is a path, so the files render
identically everywhere and need no fonts installed.
"""
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

HERE = Path(__file__).parent
FONTS = HERE / "fonts"
NAVY, GOLD, WHITE, BLACK = "#10243D", "#B49A65", "#FFFFFF", "#000000"


def instance(file, **axes):
    return instantiateVariableFont(TTFont(FONTS / file), axes)


LB = instance("LB.ttf", wght=400)
LBI = instance("LBI.ttf", wght=400)
INTER_BOLD = instance("Inter.ttf", wght=700, opsz=32)
INTER_LIGHT = instance("Inter.ttf", wght=300, opsz=32)


class Run:
    """A piece of text in one font: size in px, extra spacing after each letter (em), and a role for colouring."""

    def __init__(self, font, text, size, tracking=0.0, role="main", kern=None):
        self.font, self.text, self.size, self.tracking, self.role = font, text, size, tracking, role
        self.kern = kern or {}  # optical pair adjustments in em, e.g. {"RG": -0.02}


def layout(runs, gap_em):
    """Places runs on one baseline (y=0). gap_em maps run index -> space before it, in em of that run."""
    shapes, x = [], 0.0
    for i, run in enumerate(runs):
        font = run.font
        upm = font["head"].unitsPerEm
        scale = run.size / upm
        cmap, glyphs, hmtx = font.getBestCmap(), font.getGlyphSet(), font["hmtx"]
        x += gap_em.get(i, 0) * run.size
        for j, ch in enumerate(run.text):
            name = cmap[ord(ch)]
            pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
            glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, x, 0)))
            bounds = BoundsPen(glyphs)
            glyphs[name].draw(TransformPen(bounds, (scale, 0, 0, -scale, x, 0)))
            if bounds.bounds:
                shapes.append((run.role, pen.getCommands(), bounds.bounds))
            x += hmtx[name][0] * scale + run.tracking * run.size
            pair = run.text[j : j + 2]
            x += run.kern.get(pair, 0) * run.size
    return shapes


def svg(shapes, colours, title, pad=0.08, square=False, background=None):
    xs0 = min(b[0] for _, _, b in shapes); ys0 = min(b[1] for _, _, b in shapes)
    xs1 = max(b[2] for _, _, b in shapes); ys1 = max(b[3] for _, _, b in shapes)
    w, h = xs1 - xs0, ys1 - ys0
    p = pad * h
    if square:
        side = max(w, h) + 2 * p
        vx, vy, vw, vh = xs0 - (side - w) / 2, ys0 - (side - h) / 2, side, side
    else:
        vx, vy, vw, vh = xs0 - p, ys0 - p, w + 2 * p, h + 2 * p
    paths = "\n".join(f'  <path fill="{colours[role]}" d="{d}"/>' for role, d, _ in shapes)
    bg = f'  <rect x="{vx:.1f}" y="{vy:.1f}" width="{vw:.1f}" height="{vh:.1f}" fill="{background}"/>\n' if background else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx:.1f} {vy:.1f} {vw:.1f} {vh:.1f}" '
        f'width="{vw:.0f}" height="{vh:.0f}" role="img" aria-labelledby="title">\n'
        f'  <title id="title">{title}</title>\n{bg}{paths}\n</svg>\n'
    )


def write(folder, name, content):
    out = HERE / folder
    out.mkdir(exist_ok=True)
    (out / name).write_text(content, encoding="utf-8")


SIZE = 200

# A · Hinge — Libre Baskerville, italic gold ampersand.
hinge = layout(
    [
        Run(LB, "PRG", SIZE, tracking=0.01, kern={"RG": -0.01}),
        Run(LBI, "&", SIZE * 1.06, role="accent"),
        Run(LB, "Co.", SIZE, tracking=0.0, kern={"Co": -0.03}),
    ],
    gap_em={1: 0.14, 2: 0.14},
)
hinge_mark = layout([Run(LB, "PRG", SIZE, tracking=0.01, kern={"RG": -0.01})], {})

# C · Contrast — Inter Bold PRG, Inter Light "& Co.".
contrast = layout(
    [
        Run(INTER_BOLD, "PRG", SIZE, tracking=-0.025),
        Run(INTER_LIGHT, "& Co.", SIZE, tracking=-0.01, role="light", kern={"Co": -0.02}),
    ],
    gap_em={1: 0.2},
)
contrast_mark = layout([Run(INTER_BOLD, "PRG", SIZE, tracking=-0.025)], {})

T_A, T_C = "PRG &amp; Co. logo (Hinge)", "PRG &amp; Co. logo (Contrast)"
variants = {
    # name: (colours for main/accent/light roles, background)
    "navy": ({"main": NAVY, "accent": GOLD, "light": NAVY}, None),
    "mono-navy": ({"main": NAVY, "accent": NAVY, "light": NAVY}, None),
    "black": ({"main": BLACK, "accent": BLACK, "light": BLACK}, None),
    "white": ({"main": WHITE, "accent": WHITE, "light": WHITE}, None),
    "reversed": ({"main": WHITE, "accent": GOLD, "light": WHITE}, NAVY),
}
for vname, (colours, bg) in variants.items():
    write("hinge", f"prgco-hinge-wordmark-{vname}.svg", svg(hinge, colours, T_A, pad=0.3 if bg else 0.08, background=bg))
    write("contrast", f"prgco-contrast-wordmark-{vname}.svg", svg(contrast, colours, T_C, pad=0.3 if bg else 0.08, background=bg))

# Small-size cut: initials only (for favicon, social avatar, tight spaces).
for vname in ("navy", "black", "white"):
    c = variants[vname][0]
    write("hinge", f"prgco-hinge-initials-{vname}.svg", svg(hinge_mark, c, T_A + " initials", square=True))
    write("contrast", f"prgco-contrast-initials-{vname}.svg", svg(contrast_mark, c, T_C + " initials", square=True))

print("written:", sorted(p.name for p in (HERE / "hinge").glob("*.svg")) + sorted(p.name for p in (HERE / "contrast").glob("*.svg")))

# Favicon cut: a single P (three letters blur below 32 px).
for folder, font, title in (("hinge", LB, T_A), ("contrast", INTER_BOLD, T_C)):
    p = layout([Run(font, "P", SIZE)], {})
    write(folder, f"prgco-{folder}-favicon-p-navy.svg", svg(p, variants["navy"][0], title + " favicon", pad=0.12, square=True))
