"""Draw the title font: Latin letters cut the way runes are, with straight strokes only,
no level bars, and slanted ends. Capitals, and smaller capitals in place of lowercase.
Usage: python3 build-title-font.py <out.woff2>   (needs fonttools, brotli, shapely)"""
import sys
from fontTools.fontBuilder import FontBuilder
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.pens.ttGlyphPen import TTGlyphPen
from shapely.geometry import Polygon
from shapely.ops import unary_union

CAP, LOW, PEN, PEN_LOW, SIDE = 700, 560, 88, 80, 46
# Each letter is a list of strokes; a stroke is a chain of points (x, y), as parts of the height.
L = {
 "A": [[(0, 0), (.31, 1), (.62, 0)], [(.13, .42), (.52, .26)]],
 "B": [[(0, 0), (0, 1)], [(0, 1), (.42, .76), (0, .52), (.47, .26), (0, 0)]],
 "C": [[(.5, 1), (0, .7), (0, .3), (.5, 0)]],
 "D": [[(0, 0), (0, 1)], [(0, 1), (.53, .67), (.53, .33), (0, 0)]],
 "E": [[(0, 0), (0, 1)], [(0, 1), (.42, .84)], [(0, .6), (.36, .46)], [(0, .16), (.42, 0)]],
 "F": [[(0, 0), (0, 1)], [(0, 1), (.42, .84)], [(0, .58), (.36, .44)]],
 "G": [[(.52, 1), (0, .7), (0, .3), (.53, 0), (.53, .44), (.29, .53)]],
 "H": [[(0, 0), (0, 1)], [(.54, 0), (.54, 1)], [(0, .6), (.54, .4)]],
 "I": [[(0, 0), (0, 1)]],
 "J": [[(.32, 1), (.32, .22), (0, 0)]],
 "K": [[(0, 0), (0, 1)], [(.48, 1), (0, .44)], [(.13, .59), (.52, 0)]],
 "L": [[(0, 0), (0, 1)], [(0, .16), (.42, 0)]],
 "M": [[(0, 0), (0, 1), (.35, .5), (.7, 1), (.7, 0)]],
 "N": [[(0, 0), (0, 1), (.55, 0), (.55, 1)]],
 "O": [[(.32, 1), (0, .68), (0, .32), (.32, 0), (.64, .32), (.64, .68), (.32, 1)]],
 "P": [[(0, 0), (0, 1)], [(0, 1), (.47, .72), (0, .42)]],
 "Q": [[(.32, 1), (0, .68), (0, .32), (.32, 0), (.64, .32), (.64, .68), (.32, 1)], [(.34, .3), (.68, -.08)]],
 "R": [[(0, 0), (0, 1)], [(0, 1), (.46, .74), (0, .47), (.5, 0)]],
 "S": [[(.47, 1), (0, .7), (.47, .32), (0, 0)]],
 "T": [[(.31, 0), (.31, 1)], [(0, .83), (.31, 1), (.62, .83)]],
 "U": [[(0, 1), (0, .28), (.28, 0), (.56, .28), (.56, 1)]],
 "V": [[(0, 1), (.3, 0), (.6, 1)]],
 "W": [[(0, 1), (.22, 0), (.45, .74), (.68, 0), (.9, 1)]],
 "X": [[(0, 0), (.55, 1)], [(0, 1), (.55, 0)]],
 "Y": [[(0, 1), (.3, .46), (.6, 1)], [(.3, .46), (.3, 0)]],
 "Z": [[(0, 1), (.5, .85), (0, .15), (.5, 0)]],
 "zero": [[(.25, 1), (0, .7), (0, .3), (.25, 0), (.5, .3), (.5, .7), (.25, 1)]],
 "one": [[(.22, 0), (.22, 1), (0, .8)]],
 "two": [[(0, .8), (.24, 1), (.48, .74), (0, .14), (.5, 0)]],
 "three": [[(0, 1), (.46, .76), (.1, .53), (.48, .27), (0, 0)]],
 "four": [[(.4, 0), (.4, 1), (0, .38), (.56, .24)]],
 "five": [[(.46, .9), (0, 1), (0, .58), (.48, .32), (0, 0)]],
 "six": [[(.42, 1), (0, .5), (0, .24), (.26, 0), (.5, .27), (.26, .52), (.02, .34)]],
 "seven": [[(0, 1), (.5, .85), (.12, 0)]],
 "eight": [[(.25, .54), (.03, .77), (.25, 1), (.47, .77), (.25, .54), (0, .27), (.25, 0), (.5, .27), (.25, .54)]],
 "nine": [[(.08, 0), (.5, .5), (.5, .76), (.24, 1), (0, .73), (.24, .48), (.48, .66)]],
 "hyphen": [[(0, .38), (.28, .48)]],
}
HALF = .5
def bar(p, q, w):
    """A stroke with ends cut on a slant: near-upright ones across, flat ones downwards."""
    (x0, y0), (x1, y1) = p, q
    dx, dy = x1 - x0, y1 - y0
    n = (dx * dx + dy * dy) ** .5
    if abs(dy) >= abs(dx):
        if dy < 0: x0, y0, x1, y1, dx, dy = x1, y1, x0, y0, -dx, -dy
        h = w * n / abs(dy) * HALF; s = 0 if abs(dx) > .08 * n else w * .16
        return Polygon([(x0 - h, y0 - s), (x0 + h, y0 + s), (x1 + h, y1 + s), (x1 - h, y1 - s)])
    h = w * n / abs(dx) * HALF
    return Polygon([(x0, y0 - h), (x1, y1 - h), (x1, y1 + h), (x0, y0 + h)])
def joint(p, a, b, w):
    """Fill the outer corner where two strokes meet, with a blunt point."""
    from shapely.geometry import LineString
    def near(q):
        n = ((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2) ** .5
        return (p[0] + (q[0] - p[0]) / n * w * .6, p[1] + (q[1] - p[1]) / n * w * .6)
    return LineString([near(a), p, near(b)]).buffer(w * HALF, cap_style="flat", join_style="mitre", mitre_limit=1.5)
def shape(strokes, size, w):
    parts = []
    for s in strokes:
        pts = [(x * size, y * size) for x, y in s]
        parts += [bar(a, b, w) for a, b in zip(pts, pts[1:])]
        chain = pts + pts[1:2] if pts[0] == pts[-1] else pts
        parts += [joint(p, a, b, w) for a, p, b in zip(chain, chain[1:], chain[2:])]
    u = unary_union(parts).buffer(0)
    lo, hi = min(y for s in strokes for _, y in s) * size, max(y for s in strokes for _, y in s) * size
    # Trim points that would stick far out of the line of writing.
    return u.intersection(Polygon([(-999, lo - w * .2), (2999, lo - w * .2), (2999, hi + w * .2), (-999, hi + w * .2)]))
def dot(x, y, r): return Polygon([(x - r, y), (x, y - r), (x + r, y), (x, y + r)])
def tick(x, y): return Polygon([(x - 34, y), (x + 40, y + 24), (x + 22, y - 90), (x - 22, y - 170), (x - 40, y - 100)])

def glyph(poly):
    x0, _, x1, _ = poly.bounds
    pen, off = TTGlyphPen(None), SIDE - x0
    for g in getattr(poly, "geoms", [poly]):
        if g.is_empty or g.area < 4: continue
        g = g.simplify(.6)
        for ring, cw in [(g.exterior, True)] + [(r, False) for r in g.interiors]:
            pts = list(ring.coords)[:-1]
            if ring.is_ccw == cw: pts.reverse()
            pen.moveTo((round(pts[0][0] + off), round(pts[0][1])))
            for x, y in pts[1:]: pen.lineTo((round(x + off), round(y)))
            pen.closePath()
    return pen.glyph(), round(x1 - x0 + 2 * SIDE)

G, cmap = {}, {}
def add(name, poly, *codes):
    G[name] = glyph(poly)
    for c in codes: cmap[c] = name
digits = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]
for k, s in L.items():
    if len(k) == 1:
        add(k, shape(s, CAP, PEN), ord(k)); add(k.lower() + ".low", shape(s, LOW, PEN_LOW), ord(k.lower()))
    elif k == "hyphen": add(k, shape(s, CAP, PEN), 0x2D, 0x2011)
    else: add(k, shape(s, CAP * .92, PEN), 0x30 + digits.index(k))
D = 62
add("period", dot(0, 46, D), 0x2E)
add("colon", unary_union([dot(0, 46, D), dot(0, 380, D)]), 0x3A)
add("comma", tick(0, 80), 0x2C)
add("quoteright", tick(0, 700), 0x2019, 0x27)
add("quotedblright", unary_union([tick(0, 700), tick(130, 700)]), 0x201D)
add("quotedblleft", unary_union([tick(0, 700), tick(130, 700)]), 0x201C)
add("exclam", unary_union([bar((0, 230), (0, 700), PEN), dot(0, 46, D)]), 0x21)
add("question", unary_union([shape([[(0, .82), (.24, 1), (.48, .74), (.24, .5), (.24, .32)]], CAP, PEN), dot(.24 * CAP, 46, D)]), 0x3F)
blank = TTGlyphPen(None).glyph()
order = [".notdef", "space"] + list(G)
fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder(order); fb.setupCharacterMap({32: "space", 0xA0: "space", **cmap})
fb.setupGlyf({".notdef": blank, "space": blank, **{k: g for k, (g, _) in G.items()}})
glyf = fb.font["glyf"]
fb.setupHorizontalMetrics({".notdef": (400, 0), "space": (260, 0), **{k: (w, glyf[k].xMin) for k, (_, w) in G.items()}})
fb.setupHorizontalHeader(ascent=860, descent=-200)
fb.setupNameTable({"familyName": "Wurda Carved", "styleName": "Regular"})
fb.setupOS2(sTypoAscender=860, sTypoDescender=-200, usWinAscent=900, usWinDescent=250, sCapHeight=CAP, sxHeight=LOW)
fb.setupPost()
def both(s): return "[" + " ".join(f"{c} {c.lower()}.low" for c in s) + "]"
pairs = [("AL", "TVWY", -70), ("TVWY", "A", -70), ("T", "OCGESU", -26), ("O", "TVWYA", -26), ("A", "OCG", -20), ("L", "OCGU", -36),
         ("R", "TVWYO", -22), ("K", "OCG", -34), ("VWY", "OCGES", -32), ("F", "AO", -40), ("P", "A", -56), ("D", "AVWYT", -20), ("C", "O", -14)]
addOpenTypeFeaturesFromString(fb.font, "feature kern {\n" + "\n".join(f"enum pos {both(a)} {both(b)} {v};" if False else f"pos {both(a)} {both(b)} {v}; subtable;" for a, b, v in pairs) + "\n} kern;")
fb.font.flavor = "woff2"; fb.save(sys.argv[1])
