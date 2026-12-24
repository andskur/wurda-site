"""Build site/data/map.json: where the carved words of the first dictionary were found.

Usage: python3 build-map.py <wurda-inscriptions checkout> <coordinates.sqlite3> <folder with Natural Earth files> <words.json> <out.json> [wurda binary]

- Inscriptions and their links to words: wurda-inscriptions (Rundata, ODbL). Only accepted links are used.
- Coordinates: Rundata, read from the copy that rundata-net ships. PLACED below holds the few it lacks or
  has in the wrong parish; those are the village or parish, and are marked as approximate on the map.
- Land and lakes: Natural Earth 1:10m (public domain).
Needs shapely."""
import glob, json, math, re, sqlite3, subprocess, sys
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
WEST, EAST, SOUTH, NORTH = 4.2, 19.4, 54.35, 64.15
WIDTH = 1000

# Lambert conformal conic, as on most maps of the region
P1, P2, P0, L0 = (math.radians(v) for v in (56, 62, 59, 11.5))
_t = lambda p: math.tan(math.pi / 4 + p / 2)
N = math.log(math.cos(P1) / math.cos(P2)) / math.log(_t(P2) / _t(P1))
F = math.cos(P1) * _t(P1) ** N / N
def raw(lon, lat):
    r, a = F / _t(math.radians(lat)) ** N, N * (math.radians(lon) - L0)
    return r * math.sin(a), r * math.cos(a) - F / _t(P0) ** N
edge = [raw(lon, lat) for lon in (WEST, L0 * 180 / math.pi, EAST) for lat in (SOUTH, NORTH)]
X0, X1 = raw(WEST + .3, 59)[0], raw(EAST - .6, 57.5)[0]
Y0, Y1 = raw(11.5, NORTH)[1], raw(11.5, SOUTH)[1]
K = WIDTH / (X1 - X0); HEIGHT = round((Y1 - Y0) * K)
def xy(lon, lat):
    x, y = raw(lon, lat); return (x - X0) * K, (y - Y0) * K

def path(name, least):
    area = box(WEST - 6, SOUTH - 2, EAST + 8, NORTH + 2)
    parts = [shape(f["geometry"]).buffer(0).intersection(area) for f in json.load(open(f"{ne}/{name}.json"))["features"]
             if shape(f["geometry"]).intersects(area)]
    flat = transform(unary_union(parts).segmentize(.2), lambda pts: [xy(a, b) for a, b in pts])
    flat = flat.buffer(0).intersection(box(0, 0, WIDTH, HEIGHT)).simplify(.7)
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

# Finds closer together than a fingertip share one point
spots = []
for r in sorted(finds, key=lambda r: (r["from"] or 9999)):
    s = next((s for s in spots if math.dist(s["xy"], r["xy"]) < 15), None)
    if s: s["finds"].append(r)
    else: spots.append({"xy": r["xy"], "finds": [r]})
for s in spots:
    for r in s["finds"]: del r["xy"]
used = {w[0] for r in finds + nowhere for w in r["words"]}
data = {"w": WIDTH, "h": HEIGHT, "land": path("ne_10m_land", 5), "lakes": path("ne_10m_lakes", 12), "spots": spots, "nowhere": nowhere}
json.dump(data, open(out, "w"), ensure_ascii=False, separators=(",", ":"))
assert used == {k.split("/")[1] for k, w in words.items() if w[5]}, "the carved words here and in words.json differ"
print(len(finds), "placed,", len(nowhere), "without a place,", len(spots), "points,", len(used), "words,", HEIGHT, "high,", len(json.dumps(data)) // 1000, "kB")
