"""Build site/data/map.json: where the carved words of the first dictionary were found.

Usage: python3 build-map.py <wurda-inscriptions checkout> <coordinates.sqlite3> <folder with Natural Earth files> <words.json> <out.json> [wurda binary]

- Inscriptions and their links to words: wurda-inscriptions (Rundata, ODbL). Only accepted links are used.
- Coordinates: Rundata, read from the copy that rundata-net ships. PLACED below holds the few it lacks or
  has in the wrong parish; those are the village or parish, and are marked as approximate on the map.
- Germany and its neighbours: south.tsv, which south.py takes from the RuneS database, and notes.tsv.
  continental_ids.json gives the page of each find in the web app: RuneS number to record id in wurda-inscriptions-continental.
- Land and lakes: Natural Earth 1:10m (public domain).
Needs shapely."""
import glob, json, math, pathlib, re, sqlite3, subprocess, sys
from shapely.geometry import box, shape
from shapely import transform
from shapely.ops import unary_union

src, coords, ne, words_file, out = sys.argv[1:6]
WURDA = sys.argv[6] if len(sys.argv) > 6 else "wurda"

PLACED = {
    "N KJ91": (60.3016, 6.1691),       # Tørvikbygd, Jondal. Rundata's point lies far north of this parish.
    "N KJ78": (58.3454, 6.2946),       # Sokndal. Rundata's point lies north of this parish.
    "N KJ40": (59.7783, 5.2347),       # island of Bømlo
    "N KJ29B": (58.6655, 5.6379),      # Nærbø
    "N KJ39": (60.3920, 10.5118),      # Tingelstad
    "N KJ50": (63.6329, 8.7066),       # Dolm, Hitra
    "DR IK78": (55.8467, 12.1761),     # Slangerup
    "DR IK340": (54.9667, 11.5500),    # Femø
    "DR IK135": (56.3874, 10.0845),    # Ølst
    "DR IK166": (55.2430, 9.2630),     # Skrydstrup, 3 km west of Vojens
}
# Lambert conformal conic, as on most maps of northern Europe
P1, P2, P0, L0 = (math.radians(v) for v in (50, 62, 56, 11))
_t = lambda p: math.tan(math.pi / 4 + p / 2)
N = math.log(math.cos(P1) / math.cos(P2)) / math.log(_t(P2) / _t(P1))
F = math.cos(P1) * _t(P1) ** N / N
K = 6000  # map units per earth radius
def xy(lon, lat):
    r, a = F / _t(math.radians(lat)) ** N, N * (math.radians(lon) - L0)
    return r * math.sin(a) * K, (r * math.cos(a) - F / _t(P0) ** N) * K

# The three views of the map: centre and height. All have the same shape.
SHAPE = .78
def view(lon, top, bottom):
    x, y0, y1 = xy(lon, 60)[0], xy(11, top)[1], xy(11, bottom)[1]
    h = y1 - y0; return [round(v) for v in (x - h * SHAPE / 2, y0, h * SHAPE, h)]
VIEWS = {"all": view(11.6, 64.6, 44.9), "north": view(11.9, 64.3, 54.3), "south": view(12.35, 58.0, 44.9)}
AX, AY, AW, AH = VIEWS["all"]

def path(name, least):
    area = box(-15, 42, 40, 70)
    parts = [shape(f["geometry"]).buffer(0).intersection(area) for f in json.load(open(f"{ne}/{name}.json"))["features"]
             if shape(f["geometry"]).intersects(area)]
    flat = transform(unary_union(parts).segmentize(.2), lambda pts: [xy(a, b) for a, b in pts])
    flat = flat.buffer(0).intersection(box(AX - 60, AY, AX + AW + 60, AY + AH)).simplify(1)
    d = []
    for g in getattr(flat, "geoms", [flat]):
        if g.geom_type != "Polygon" or g.area < least: continue
        for ring in [g.exterior, *g.interiors]:
            pts = [f"{x:.1f} {y:.1f}".replace(".0", "") for x, y in ring.coords[:-1]]
            d.append("M" + "L".join(pts) + "Z")
    return "".join(d)

db = sqlite3.connect(coords)
def bare(sig):  # "DR 12 †U" -> "DR 12"
    return re.sub(r"(\s+[U$†MV~°#]+)+$", "", " ".join(sig.split()))
at = {bare(s): (float(a or 0), float(b or 0)) for s, a, b in db.execute(
    "select s.signature_text, m.latitude, m.longitude from meta_information m join signatures s on s.id = m.signature_id")}
words = {"gem-pro/" + w[0]: w for w in json.load(open(words_file))}

finds, nowhere = [], []
for f in sorted(glob.glob(f"{src}/inscriptions/*.json")):
    r = json.load(open(f))
    links = {}
    for i, t in enumerate(r["tokens"]):
        for l in t.get("links", []):
            if l["status"] == "accepted": links.setdefault(l["entry"], (i, l["kind"]))
    if not links: continue
    live = json.loads(subprocess.run([WURDA, "inscription", r["signum"], "--json"], capture_output=True, text=True, check=True).stdout)["result"]
    place, d = r["object"]["find_place"], r["dating"]
    name = (place["place"] or "?").split(",")[0].split(" (")[0]
    near = r["signum"] in PLACED
    pos = PLACED.get(r["signum"]) or at.get(bare(r["rundata_signum"]))
    carved = [[e.split("/")[1], live["tokens"][i]["normalised"], live["tokens"][i].get("runes") or "", int(kind == "compound")]
              for e, (i, kind) in links.items()]
    row = {"id": r["id"], "sig": r["signum"], "place": re.sub(r"\s\d+$", "", name), "what": r["object"]["object_type_en"],
           "of": r["object"].get("material_en") or r["object"].get("material_type_en"), "from": d.get("year_from"), "to": d.get("year_to"),
           "near": int(near), "words": carved}
    if name == "?" or not pos or not pos[0]: nowhere.append(row); continue
    row["xy"] = [round(v, 1) for v in xy(pos[1], pos[0])]
    finds.append(row)

# Germany and its neighbours. RuneS writes (a) for an uncertain rune, (1?) for one that cannot be read, [...] for
# a lost part, 1Z for a mark that is no rune, | for a new line, a raised mark between words. Here: "..." for what cannot be read.
def plain(line):
    line = re.sub(r"\(0-\d\?\)|\(\d[ZO]( \d[?ZO])*\)|\^|\*", "", line)
    line = re.sub(r"N\b|N(?=u\))", "\u2026", line.replace("(u/V)", "(u)"))  # N: a rune, but which one is unknown
    line = re.sub(r"\[[^\]]*\]|\]|\[|\(\?\)|\.+", "\u2026", line)
    def part(m):
        t = re.sub(r"\d+(-\d*)?[?ZO]*", "\u2026", m[1]); return re.sub(r"[ ?\u02c8]+", "", t)
    line = re.sub(r"\(([^)]*)\)", part, line).replace("?", "\u2026")
    line = re.sub(r"\u2026+", "\u2026", re.sub(r"[\u02c8:]", " ", line))
    return " ".join(line.split())
def runes(line, family):
    if re.match("R-|.*Fri[sS]", family): return ""  # Frisian runes: no script for them in Wurda yet
    if re.search("[^a-z\u00fe\u00ef\u014b \u2026]", line): return ""  # Latin letters
    def one(m):
        got = json.loads(subprocess.run([WURDA, "translit", "--reverse", m[0], "--json"], capture_output=True, text=True).stdout)
        assert got["ok"], (m[0], got["error"]); return got["result"]["output"]
    return re.sub("[a-z\u00fe\u00ef\u014b]+", one, line)
def tsv(name):
    return [l.rstrip("\n").split("\t") for l in open(pathlib.Path(__file__).with_name(name)) if not l.startswith("#")]
notes = {n: (text, source) for n, text, source in tsv("notes.tsv")}
page_ids = json.load(open(pathlib.Path(__file__).with_name("continental_ids.json")))
RENAME = {"Raum Debrecen": "Near Debrecen", "Wurt Hitsum": "Hitsum"}
beyond = homeless = 0
for number, sig, title, of, start, end, lat, lon, text, says in tsv("south.tsv")[1:]:
    # Berlin is where SG-122 was bought; its find spot is unknown
    if not lat or sig == "SG-122": homeless += 1; continue
    place, what = title.split(", ")[0], title.split(", ")[-1].replace("Siebl\u00f6ffel", "strainer spoon").split("/r\u00fan")[0].split(" (Alm")[0]
    place = re.sub(r" \(I+\)", "", RENAME.get(place, place)); x, y = xy(float(lon), float(lat))
    if not (AX + 12 < x < AX + AW - 12 and AY < y < AY + AH - 12): beyond += 1; continue
    lines = [plain(l) for l in re.split(r"[|\u2016]", text)]
    lines = [l for l in lines if re.search(r"\w", l)]
    says = re.sub(r"^\?PN$", "Perhaps a name", re.sub(r"^PN ", "The name ", says)).strip().rstrip(".")
    row = {"n": int(number), "sig": sig, "place": place, "what": what, "of": of, "from": int(start or 0) or None, "to": int(end or 0) or None,
           "near": 0, "words": [], "says": says, "lines": [[l, runes(l, sig)] for l in lines],
           "xy": [round(x, 1), round(y, 1)]}
    if number in notes: row["note"] = notes.pop(number)
    row["id"] = page_ids[number]  # its page: app.wurda.net/inscription/<id>
    finds.append(row)
assert not notes, notes

# Finds closer together than a fingertip share one point
spots = []
for r in sorted(finds, key=lambda r: (r["from"] or 9999)):
    s = next((s for s in spots if math.dist(s["xy"], r["xy"]) < 12 and ("n" in s["finds"][0]) == ("n" in r)), None)
    if s: s["finds"].append(r)
    else: spots.append({"xy": r["xy"], "finds": [r]})
for s in spots:
    for r in s["finds"]: del r["xy"]
used = {w[0] for r in finds + nowhere for w in r["words"]}
names = {n: [round(v) for v in xy(*at)] for n, at in {"Norway": (3.0, 62.9), "Sweden": (15.6, 61.6), "Denmark": (6.2, 56.3), "Germany": (13.6, 51.75)}.items()}
data = {"views": VIEWS, "names": names, "land": path("ne_10m_land", 9), "lakes": path("ne_10m_lakes", 14), "spots": spots, "nowhere": nowhere, "beyond": beyond, "homeless": homeless}
json.dump(data, open(out, "w"), ensure_ascii=False, separators=(",", ":"))
assert used == {k.split("/")[1] for k, w in words.items() if w[5]}, "the carved words here and in words.json differ"
print(len(finds), "placed,", len(nowhere), "without a place,", len(spots), "points,", len(used), "words,", len(json.dumps(data)) // 1000, "kB,", beyond, "beyond the map,", homeless, "homeless")
