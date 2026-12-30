"""Write site/data/runes.js: the outlines of the runes and Gothic letters
used in the film, from Wurda Runes (with Noto Sans Runic fallback) and Noto Sans Gothic.

The film cuts these outlines into the stone. Canvas text is not used for that,
because some WebKit builds give runes no width in a canvas.
Run: python3 tools/rune-paths.py   (needs fonttools and brotli)
"""
import json
from pathlib import Path
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parent.parent / 'site'
runic = TTFont(root / 'fonts/WurdaRunes-Regular.woff2')
runic_fallback = TTFont(root / 'fonts/NotoSansRunic-Regular.woff2')
gothic = TTFont(root / 'fonts/NotoSansGothic-Regular.woff2')
em = runic['head'].unitsPerEm
assert runic_fallback['head'].unitsPerEm == em and gothic['head'].unitsPerEm == em
text = (root / 'data/words.json').read_text() + (root / 'film.js').read_text()
out = {}
used_fallback = []
for ch in sorted({c for c in text if '\u16a0' <= c <= '\u16ff' or '\U00010330' <= c <= '\U0001034a'} | {' '}):
    if ch >= '\U00010330':
        font = gothic
    elif ord(ch) in runic.getBestCmap():
        font = runic
    else:
        font = runic_fallback
        used_fallback.append(ch)
    glyphs, pen = font.getGlyphSet(), SVGPathPen(None, ntos=lambda v: str(round(v)))
    name = font.getBestCmap()[ord(ch)]
    glyphs[name].draw(pen)
    out[ch] = [glyphs[name].width, pen.getCommands()]
data = json.dumps({'em': em, 'glyphs': out}, ensure_ascii=False, separators=(',', ':'))
(root / 'data/runes.js').write_text('// Outlines from Wurda Runes (MIT), Noto Sans Runic fallback, and Noto Sans Gothic (OFL, see fonts/). Made by tools/rune-paths.py.\nwindow.runeOutlines = ' + data + ';\n')
print(len(out), 'glyphs:', ''.join(out))
if used_fallback:
    print('Fallback (Noto Sans Runic):', ''.join(used_fallback))
