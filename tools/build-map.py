"""Build the map of finds: site/data/map.json and site/data/dots.json, and with --finds one site/data/finds-<age>.json for each age.

Usage: python3 build-map.py <wurda-inscriptions checkout> <wurda-inscriptions-continental checkout>
           <coordinates.sqlite3> <folder with Natural Earth files> <packs folder> <photos.json> <site/data> [wurda binary]

- Inscriptions of the north: wurda-inscriptions (Rundata, ODbL). Their coordinates are Rundata's, read from the
  copy that rundata-net ships. PLACED below holds the few it lacks or has in the wrong parish.
- Finds from Germany, Frisia and England: wurda-inscriptions-continental (RuneS, CC BY-SA 4.0), which carries
  coordinates.
- Runes of each inscription: the wurda command line with the released packs in the packs folder. The answers are
  kept in <packs folder>/inscription-cache.json, because asking for 6,690 inscriptions takes a while.
- Photos: the index of the released photo collection, {inscription id: {photos: [...]}}.
- Land and lakes: Natural Earth 1:10m (public domain).
Needs shapely.

An age is a step of the slider on the page. A find belongs to the age of its earliest year. Where Rundata gives
only "Viking Age" or "Middle Ages", the find belongs to that age as a whole."""
import glob, json, math, os, re, sqlite3, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from shapely.geometry import box, shape
from shapely import transform
from shapely.ops import unary_union

north, south, coords, ne, packs, photo_file, out = sys.argv[1:8]
WURDA = sys.argv[8] if len(sys.argv) > 8 else "wurda"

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
AGES = [
    {"key": "first", "years": "160 to 400", "name": "The oldest runes", "script": "Elder Futhark", "row": "ᚠᚢᚦᚨᚱᚲ",
     "text": "Short lines on combs, spearheads, brooches and gold, from Denmark outwards."},
    {"key": "sea", "years": "400 to 800", "name": "Runes cross the sea", "script": "Elder Futhark, then Anglo-Saxon and Frisian runes", "row": "ᚠᚢᚦᚩᚱᚳ",
     "text": "Runes reach Germany, Frisia and England. In the west new runes are added for new sounds."},
    {"key": "viking", "years": "800 to 1100", "name": "The Viking Age", "script": "Younger Futhark", "row": "ᚠᚢᚦᚬᚱᚴ",
     "text": "Sixteen runes are left, and thousands of stones are raised, most of them in Sweden."},
    {"key": "medieval", "years": "1100 to 1500", "name": "The Middle Ages", "script": "Medieval runes", "row": "ᚠᚢᚦᚮᚱᚴ",
     "text": "Runes move into churches and towns, onto wood, bone and lead, beside the Latin alphabet."},
]
COUNTRY = {"SE": "Sweden", "NO": "Norway", "DK": "Denmark", "DE": "Germany", "GB": "Britain", "IE": "Ireland", "IS": "Iceland", "GL": "Greenland",
           "FO": "the Faroe Islands", "NL": "the Netherlands", "TR": "Turkey", "UA": "Ukraine", "RU": "Russia", "LV": "Latvia", "FI": "Finland",
           "FR": "France", "IT": "Italy", "PL": "Poland", "IM": "the Isle of Man"}

# Lambert conformal conic, as on most maps of northern Europe
P1, P2, P0, L0 = (math.radians(v) for v in (50, 62, 56, 4))
_t = lambda p: math.tan(math.pi / 4 + p / 2)
N = math.log(math.cos(P1) / math.cos(P2)) / math.log(_t(P2) / _t(P1))
F = math.cos(P1) * _t(P1) ** N / N
K = 6000  # map units per earth radius
def xy(lon, lat):
    r, a = F / _t(math.radians(lat)) ** N, N * (math.radians(lon) - L0)
    return r * math.sin(a) * K, (r * math.cos(a) - F / _t(P0) ** N) * K

# The views of the map: centre and height. All are square.
def view(lon, top, bottom):
    x, y0, y1 = xy(lon, (top + bottom) / 2)[0], xy(L0_DEG, top)[1], xy(L0_DEG, bottom)[1]
    h = y1 - y0; return [round(v) for v in (x - h / 2, y0, h, h)]
L0_DEG = 4
VIEWS = {"all": view(3.5, 67.6, 45.4), "north": view(13.2, 66.2, 54.2), "west": view(-4.5, 61.6, 49.4), "south": view(9.5, 56.2, 45.0)}
# The whole map reaches east and south as far as the runes went: Ladoga, the Black Sea, Constantinople and Piraeus.
VIEWS["all"] = [VIEWS["all"][0], VIEWS["all"][1], 3220, 3220]
VIEWS["east"] = [790, -810, 1520, 1520]
AX, AY, AW, AH = VIEWS["all"]

def path(name, least):
    area = box(-32, 33, 52, 73)
    parts = [shape(f["geometry"]).buffer(0).intersection(area) for f in json.load(open(f"{ne}/{name}.json"))["features"]
             if shape(f["geometry"]).intersects(area)]
    flat = transform(unary_union(parts).segmentize(.2), lambda pts: [xy(a, b) for a, b in pts])
    flat = flat.buffer(0).intersection(box(AX - 80, AY - 40, AX + AW + 80, AY + AH + 40)).simplify(1.3)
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
lemma = {}
for f in glob.glob(f"{packs}/word-index-*.json"):
    for e in json.load(open(f))["entries"]: lemma[e[0]] = (e[1], e[4], e[5])
photos = json.load(open(photo_file))

# What the engine says about each inscription: its runes
cache_file = f"{packs}/inscription-cache.json"
cache = json.load(open(cache_file)) if os.path.exists(cache_file) else {}
PACK = {d: sorted(glob.glob(f"{packs}/wurda-inscriptions-{p}*.wpk"))[-1] for d, p in
        {"inscriptions": "2", "inscriptions-viking": "viking-age-", "inscriptions-medieval": "medieval-", "inscriptions-gotland": "gotland-medieval-"}.items()}
def ask(job):
    folder, ident = job
    r = subprocess.run([WURDA, "-q", "--pack", PACK[folder], "inscription", ident, "--json"], capture_output=True, text=True)
    try: return ident, (json.loads(r.stdout)["result"].get("runes") or "")
    except Exception: return ident, ""
records = []
for folder in PACK:
    for f in sorted(glob.glob(f"{north}/{folder}/*.json")): records.append((folder, json.load(open(f))))
todo = [(folder, r["id"]) for folder, r in records if r["id"] not in cache]
if todo:
    with ThreadPoolExecutor(8) as ex:
        for ident, runes in ex.map(ask, todo): cache[ident] = runes
    json.dump(cache, open(cache_file, "w"), ensure_ascii=False)

def short(text, most):
    text = " ".join(text.split())
    if len(text) <= most: return text
    return text[:most].rsplit(" ", 1)[0].rstrip(",;:. ") + "\u2026"
def clean(says):  # Rundata marks sides with § and names with a quote mark in front
    says = re.sub(r"§[A-ZÅÄÖ]+\d*\s*", "", says or "").replace(" \u00b6", "")
    says = re.sub(r"(\.\.\.\s*)+", "\u2026 ", says).replace("<", "").replace(">", "")
    return " ".join(says.split()).strip("\u2026 ") if re.search(r"\w{3}", says) else ""
def when(d, period):
    a, b = d.get("year_from"), d.get("year_to")
    if a and b: return f"about {a}" if a == b else f"{a} to {b}"
    if a: return f"after {a}"
    if b: return f"before {b}"
    return {"viking": "Viking Age", "medieval": "Middle Ages", "anglo_saxon": "Anglo-Saxon England"}.get(period, "date uncertain")
def age(d, period, folder):
    a = d.get("year_from") or d.get("year_to")
    if folder in ("inscriptions-medieval", "inscriptions-gotland"): return 3
    if folder == "inscriptions-viking": return 2
    if not a: return 1 if folder != "inscriptions" else 0 if period != "viking" else 2
    return 0 if a < 400 else 1 if a < 800 else 2 if a < 1100 else 3
def photo(ident):
    for p in (photos.get(ident) or {}).get("photos", []):
        if p.get("file"):
            who = ", ".join(x for x in (p.get("creator"), p.get("institution")) if x) or p.get("source_name") or ""
            return [p["file"], {"photo": "Photo", "drawing": "Drawing", "copy": "Photo of a copy"}.get(p["kind"], "Picture") + (": " + who if who else ""), p["licence"]]
    return 0
def words(tokens):
    got = []
    for t in tokens:
        for l in t.get("links", []):
            if l.get("status", "accepted") == "accepted" and l["entry"] in lemma and l["entry"] not in [g[0] for g in got]:
                got.append([l["entry"], lemma[l["entry"]][0], int(not lemma[l["entry"]][2] or l["entry"].startswith("gem-pro/"))])
    return got[:4]

finds = []
for folder, r in records:
    place, d = r["object"]["find_place"], r["dating"]
    name = re.sub(r"\s\d+$", "", (place["place"] or "").split(",")[0].split(" (")[0]).replace("engmose", "Engmose")
    pos = PLACED.get(r["signum"]) or at.get(bare(r["rundata_signum"]))
    says = next((x["text"] for x in r["readings"] if x["kind"] == "english"), "")
    what = ", ".join(x for x in dict.fromkeys([r["object"].get("object_type_en"), r["object"].get("material_en") or r["object"].get("material_type_en")]) if x)
    finds.append({"id": r["id"], "sig": r["signum"], "place": name, "country": COUNTRY.get(place.get("country") or "", ""), "what": what,
                  "when": when(d, d.get("period")), "age": age(d, d.get("period"), folder), "runes": short(re.sub(r"[()\[\]]", "", cache.get(r["id"], "")), 46),
                  "says": short(clean(says), 190), "words": words(r["tokens"]), "photo": photo(r["id"]),
                  "pos": pos if pos and pos[0] else None, "near": r["signum"] in PLACED, "from": d.get("year_from") or 0})
for f in sorted(glob.glob(f"{south}/inscriptions/*.json") + glob.glob(f"{south}/old-english/inscriptions/*.json")):
    r = json.load(open(f)); place, d = r["object"]["find_place"], r["dating"]
    c = place.get("coordinates") or {}
    lines = [l.get("runes") for s in r["inscription"]["sections"] for l in s["lines"] if l.get("runes")]
    says = next((x["text"] for x in r["readings"] if x["kind"] == "translation_en"), "")
    says = re.sub(r"^\?PN$", "Perhaps a name", re.sub(r"^PN ", "The name ", says.strip()))
    kind = (r.get("title_en") or "").split(", ")[-1].split("/r\u00fan")[0] if ", " in (r.get("title_en") or "") else r["object"].get("object_type_en") or ""
    what = ", ".join(x for x in dict.fromkeys([kind, r["object"].get("material_en")]) if x and x != "-")
    name = (place.get("place") or (r.get("title_en") or "").split(", ")[0] or "").split(" (")[0]
    finds.append({"id": r["id"], "sig": r["signum"], "place": name, "country": "", "what": what, "when": when(d, d.get("period")),
                  "age": age(d, d.get("period"), "south"), "runes": short(re.sub(r"[()\[\]]", "", " ".join(lines)), 46), "says": short(says.rstrip("."), 190),
                  "words": words(r.get("tokens", [])), "photo": photo(r["id"]),
                  "pos": (c["lat"], c["lon"]) if c.get("lat") and not place.get("unknown_provenance") else None, "near": False, "from": d.get("year_from") or 0})

row = lambda r: [r["id"], r["sig"], r["place"], r["what"], r["when"], r["runes"], r["says"], r["words"], r["photo"]]
# One find to name in each age: id, name and a line about it
STORY = {"first": ("dr-12", "The Gallehus horn", "Gold horn from Denmark, about 400"), "sea": ("sg-97", "The Pforzen buckle", "Silver buckle from Germany, 585 to 610"),
         "viking": ("dr-42", "The Jelling stone", "King Harald's runestone, Denmark"), "medieval": ("n-b149", "A stick from Bergen", "A message cut in wood, Norway")}
FULL = "--finds" in sys.argv  # also write finds-<age>.json with every find, for a map that opens them
counts, summary, dots = [], [], []
for i, a in enumerate(AGES):
    mine = sorted((r for r in finds if r["age"] == i), key=lambda r: (r["from"] or 9999, r["sig"]))
    spots, far = {}, {}
    for r in mine:
        if r["pos"]:
            x, y = xy(r["pos"][1], r["pos"][0])
            if AX + 8 < x < AX + AW - 8 and AY + 8 < y < AY + AH - 8:
                spots.setdefault((round(x / 3) * 3, round(y / 3) * 3), []).append(r); continue
        where = r["country"] or r["place"] or ""
        far.setdefault("Place unknown" if where in ("", "?") or "unknown" in where.lower() else where, []).append(r)
    data = {"spots": [[x, y, [row(r) for r in rs], int(all(r["near"] for r in rs))] for (x, y), rs in spots.items()],
            "far": [[k, [row(r) for r in rs]] for k, rs in sorted(far.items(), key=lambda kv: -len(kv[1]))]}
    # The front page needs only the points and one find to name; the web app has the finds themselves
    want, name, line = STORY[a["key"]]
    dots.append({"spots": [[x, y, len(rs), near] for x, y, rs, near in data["spots"]],
                 "story": next([x, y, want, name, line] for x, y, rs, _ in data["spots"] if any(r[0] == want for r in rs))})
    if FULL: json.dump(data, open(f"{out}/finds-{a['key']}.json", "w"), ensure_ascii=False, separators=(",", ":"))
    a["count"] = len(mine); a["points"] = len(spots)
    summary.append(f"{a['key']}: {len(mine)} finds, {len(spots)} points, {sum(len(v) for v in far.values())} off the map, "
                   f"{sum(bool(r['photo']) for r in mine)} with a photo, {os.path.getsize(out + '/finds-' + a['key'] + '.json') // 1000} kB")
names = {n: [round(v) for v in xy(*p)] for n, p in {"Norway": (8.6, 61.3), "Sweden": (15.6, 62.6), "Denmark": (9.3, 56.2), "Germany": (10.3, 51.2),
         "England": (-1.4, 52.6), "Ireland": (-8.0, 53.3), "Iceland": (-18.6, 64.9), "Scotland": (-4.2, 56.9), "Frisia": (5.9, 53.15),
         "Russia": (34.5, 57.2), "Ukraine": (31.5, 49.3)}.items()}
data = {"views": VIEWS, "names": names, "land": path("ne_10m_land", 12), "lakes": path("ne_10m_lakes", 22), "ages": AGES, "total": len(finds)}
json.dump(data, open(f"{out}/map.json", "w"), ensure_ascii=False, separators=(",", ":"))
json.dump(dots, open(f"{out}/dots.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(len(finds), "finds;", os.path.getsize(out + "/map.json") // 1000, "kB map")
print("\n".join(summary))
