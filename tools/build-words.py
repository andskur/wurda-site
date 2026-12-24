"""Build site/data/words.json from the released packs with the wurda CLI.
Usage: python3 -I build-words.py <word-index.json> <out.json> [wurda binary]
Rows: [entry id, lemma, gloss, runes, transliteration, word attested 0/1, runic spelling attested 0/1]"""
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
src, out = sys.argv[1:3]; W = sys.argv[3] if len(sys.argv) > 3 else "wurda"
d = json.load(open(src)); ents = d["entries"] if isinstance(d, dict) else d
def ident(e): return e[0]
def one(e):
    r = json.loads(subprocess.run([W, "entry", ident(e), "--json"], capture_output=True, text=True).stdout)["result"]["found"]
    return e, r
if __name__ == "__main__":
    with ThreadPoolExecutor(8) as ex: got = list(ex.map(one, ents))
    rows = []
    for e, r in got:
        ru = r["runes"] or {}
        gl = "; ".join(s["glosses"][0]["text"] for s in r["senses"] if s["glosses"])
        rows.append([r["id"].split("/")[1], r["lemma"], gl[:120], ru.get("text", ""), ru.get("transliteration", ""),
                     int(r["label"]["kind"] == "attested"), int(ru.get("label", {}).get("kind") == "attested")])
    open(out, "w").write("[\n" + ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in rows) + "\n]\n")
    print(len(rows), sum(x[5] for x in rows), sum(not x[3] for x in rows), rows[:3])
