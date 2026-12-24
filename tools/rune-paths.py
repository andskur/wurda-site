"""Write site/data/runes.js: the outlines of the Elder Futhark runes from Noto Sans Runic.

The film cuts these outlines into the stone. Canvas text is not used for that,
because some WebKit builds give runes no width in a canvas.
Run: python3 tools/rune-paths.py   (needs fonttools and brotli)
"""
import json
from pathlib import Path
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parent.parent / 'site'
font = TTFont(root / 'fonts/NotoSansRunic-Regular.woff2')
glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
text = (root / 'data/words.json').read_text() + (root / 'film.js').read_text()
out = {}
for ch in sorted({c for c in text if '\u16a0' <= c <= '\u16ff'} | {' '}):
    pen = SVGPathPen(glyphs, ntos=lambda v: str(round(v)))
    glyphs[cmap[ord(ch)]].draw(pen)
    out[ch] = [glyphs[cmap[ord(ch)]].width, pen.getCommands()]
data = json.dumps({'em': font['head'].unitsPerEm, 'glyphs': out}, ensure_ascii=False, separators=(',', ':'))
(root / 'data/runes.js').write_text('// Outlines from Noto Sans Runic (OFL, see fonts/). Made by tools/rune-paths.py.\nwindow.runeOutlines = ' + data + ';\n')
print(len(out), 'glyphs:', ''.join(out))
