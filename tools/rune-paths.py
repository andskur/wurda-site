"""Write site/data/runes.js: the outlines of the runes and Gothic letters
used in the film, from Noto Sans Runic and Noto Sans Gothic.

The film cuts these outlines into the stone. Canvas text is not used for that,
because some WebKit builds give runes no width in a canvas.
Run: python3 tools/rune-paths.py   (needs fonttools and brotli)
"""
import json
from pathlib import Path
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parent.parent / 'site'
fonts = [TTFont(root / f'fonts/NotoSans{name}-Regular.woff2') for name in ('Runic', 'Gothic')]
em = fonts[0]['head'].unitsPerEm
assert all(f['head'].unitsPerEm == em for f in fonts)
text = (root / 'data/words.json').read_text() + (root / 'film.js').read_text()
out = {}
for ch in sorted({c for c in text if '\u16a0' <= c <= '\u16ff' or '\U00010330' <= c <= '\U0001034a'} | {' '}):
    font = fonts[ch >= '\U00010330']
    glyphs, pen = font.getGlyphSet(), SVGPathPen(None, ntos=lambda v: str(round(v)))
    name = font.getBestCmap()[ord(ch)]
    glyphs[name].draw(pen)
    out[ch] = [glyphs[name].width, pen.getCommands()]
data = json.dumps({'em': em, 'glyphs': out}, ensure_ascii=False, separators=(',', ':'))
(root / 'data/runes.js').write_text('// Outlines from Noto Sans Runic and Noto Sans Gothic (OFL, see fonts/). Made by tools/rune-paths.py.\nwindow.runeOutlines = ' + data + ';\n')
print(len(out), 'glyphs:', ''.join(out))
