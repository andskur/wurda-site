"""Write tools/south.tsv: runic finds south of Denmark, from the RuneS database.

Usage: python3 south.py <merged_lido.xml>

merged_lido.xml is "RunesDB.de find data", https://zenodo.org/records/17531311, CC BY-SA 4.0,
Goettingen Academy of Sciences and Humanities in Lower Saxony.
Taken: every South Germanic number (SG), and every other find on the mainland south of Denmark whose
dating starts by 750. Left out: English and Viking Age finds, manuscripts, and finds that Rundata already has."""
import csv, pathlib, re, sys
import xml.etree.ElementTree as ET

L, S, G = "{http://www.lido-schema.org}", "{http://www.w3.org/2004/02/skos/core#}", "{http://www.opengis.net/gml}"
LANG = "{http://www.w3.org/XML/1998/namespace}lang"
flat = lambda s: " ".join((s or "").split())
OTHER = {"OE", "PreOE", "DE", "UA", "By", "DR"}  # English, and later finds
SOUTH = {"SG", "KJ", "IK", "PreOFris", "EROFris", "R", "Krause", "NOR", "Bosman", "D"}

rows = []
for _, r in ET.iterparse(sys.argv[1]):
    if r.tag != L + "lido": continue
    sigla = [flat(w.text) for w in r.iter(L + "workID")]
    title = next((flat(a.text) for a in r.iterfind(f".//{L}titleSet/{L}appellationValue") if a.get(LANG) == "en"), "")
    made = found = None
    for e in r.iter(L + "event"):
        kind = next(flat(p.text) for p in e.find(L + "eventType").iter(S + "prefLabel") if p.get(LANG) == "en")
        if kind == "Production": made = e
        if kind.startswith("Finding"): found = e
    date = [int((re.findall(r"\d+", flat(made.findtext(f".//{L}{t}"))) or [0])[0]) for t in ("earliestDate", "latestDate")]
    pos = found.find(f"{L}eventPlace//{G}pos") if found is not None else None
    pos = [float(v) for v in pos.text.split()] if pos is not None and len((pos.text or "").split()) == 2 else None
    family = re.match("[A-Za-z]*", sigla[0])[0] if sigla else ""
    take = family == "SG" or (family in SOUTH and pos and 42 < pos[0] < 54.6 and 2.4 < pos[1] < 40 and date[0] <= 750
                              and not re.search(r"\bfol\b|\d[rv]\b", sigla[0]))
    if take and not any(re.match(r"DR ?\S|DRBr", s) for s in sigla):
        text = next(((t.text or "").strip() for t in r.iter(L + "inscriptionTranscription")), "")
        says = next((flat(v.text) for i in r.iter(L + "inscriptionDescription") for v in i.iter(L + "descriptiveNoteValue") if v.get(LANG) == "en"), "")
        of = [flat(p.text) for t in r.iter(L + "termMaterialsTech") if (t.get(L + "type") or "").endswith("132") for p in t.iter(S + "prefLabel") if p.get(LANG) == "en"]
        rows.append([flat(r.findtext(L + "lidoRecID")).split("/")[-1], sigla[0], title, ", ".join(m for m in of if m != "-"),
                     *(d or "" for d in date), *([round(v, 3) for v in pos] if pos else ["", ""]),
                     re.sub(r"\s*\n\s*", " ", text), "" if says == "-" else says])
    r.clear()
rows.sort(key=lambda r: ([0, 1][not r[1].startswith("SG")], [int(n) for n in re.findall(r"\d+", r[1])[:1]], r[1], int(r[0])))
with open(pathlib.Path(__file__).with_name("south.tsv"), "w", newline="") as f:
    f.write("# RunesDB.de find data, CC BY-SA 4.0, https://zenodo.org/records/17531311. Written by south.py; do not edit.\n")
    w = csv.writer(f, delimiter="\t", lineterminator="\n", quoting=csv.QUOTE_NONE, escapechar="\\")
    w.writerow("runes_id siglum title material from to lat lon transcription translation".split()); w.writerows(rows)
print(len(rows), "finds")
