"""Build site/data/words.json from the released packs with the wurda CLI.
Usage: python3 -I build-words.py <packs folder> <out.json> [wurda binary]
The packs folder holds the released .wpk files and the word-index-*.json files of the web app.
The script asks the CLI about every entry of all five languages, which takes more than an hour.
It keeps the answers in words-cache.json and kin-cache.json in the packs folder; delete them after a data release.

Rows: [entry id, lemma, gloss, runes, transliteration, word attested 0/1, runic spelling attested 0/1,
       kin, today]
kin:   the same word in Old Norse, Old English, Old Frisian and Gothic, in that order:
       [entry id or "", lemma, script, transliteration], or 0 where Wurda has no such word.
       1. The word is taken from the descendants of the Proto-Germanic entry, and the spelling from the
          daughter's own entry when it exists, otherwise from `wurda write`.
       2. Where the descendants name no word, or a word that has no entry of its own, a daughter entry
          takes the place if it says that it is inherited from this Proto-Germanic entry and from no other.
          Of several, the shortest wins.
today: the word in living languages, "English hand|German Hand|...".
"""
import glob, json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

packs, out = sys.argv[1:3]
W = sys.argv[3] if len(sys.argv) > 3 else "wurda"
one = lambda pat: sorted(glob.glob(f"{packs}/{pat}"))[-1]
LEX = {l: one(f"wurda-lexicon-{l}-*.wpk") for l in ("gem-pro", "non", "ang", "ofs", "got")}
FINDS = [one("wurda-inscriptions-2*.wpk"), one("wurda-inscriptions-continental-*.wpk"), one("wurda-inscriptions-old-english-*.wpk")]
LIVING = [("en", "English"), ("de", "German"), ("nl", "Dutch"), ("fy", "West Frisian"), ("is", "Icelandic"),
          ("fo", "Faroese"), ("sv", "Swedish"), ("da", "Danish"), ("nb", "Norwegian"), ("no", "Norwegian"), ("nn", "Norwegian")]


def run(lang, *args, finds=False):
    cmd = [W, "-q", "--lang", lang, "--pack", LEX[lang]]
    for f in FINDS if finds else []:
        cmd += ["--pack", f]
    r = subprocess.run(cmd + list(args) + ["--json"], capture_output=True, text=True)
    try:
        return json.loads(r.stdout)["result"] or {}
    except Exception:
        return {}


def walk(nodes, seen):
    for n in nodes:
        if not n.get("uncertain") and n["lang"] not in seen and not n["term"].startswith("*") and n["term"] not in ("", "-"):
            seen[n["lang"]] = n["term"]
        walk(n.get("children", []), seen)


def daughter(lang, term, parent):
    """The daughter's own entry for this word, if one of its entries names the parent."""
    r = run(lang, "entry", term)
    cands = [r["found"]] if "found" in r else [run(lang, "entry", a["id"]).get("found") for a in r.get("ambiguous", [])[:5]]
    for e in filter(None, cands):
        if any(l.get("target_id") == parent for l in e["etymology"]["links"]) and e.get("runes"):
            return [e["id"], e["lemma"], e["runes"]["text"], e["runes"]["transliteration"]]
    w = run(lang, "write", term)
    return ["", term, w["text"], w["transliteration"]] if w.get("text") else None


def row(e):
    r = run("gem-pro", "entry", e[0], finds=True)["found"]
    ru = r["runes"] or {}
    gl = "; ".join(s["glosses"][0]["text"] for s in r["senses"] if s["glosses"])
    seen = {}
    walk(r["etymology"]["descendants"], seen)
    kin = {}
    for lang in ("non", "ang", "ofs", "got"):
        if lang in seen:
            d = daughter(lang, seen[lang], r["id"])
            if d:
                kin[lang] = d
    today, had = [], set()
    for code, name in LIVING:
        if code in seen and name not in had:
            had.add(name)
            today.append([name, seen[code]])
    return [r["id"].split("/")[1], r["lemma"], gl[:120], ru.get("text", ""), ru.get("transliteration", ""),
            int(r["label"]["kind"] == "attested"), int(ru.get("label", {}).get("kind") == "attested"), kin, today]


def heir(job):
    """A daughter entry with its links to Proto-Germanic entries."""
    lang, ident = job
    e = run(lang, "entry", ident).get("found")
    if not e or not e.get("runes"):
        return None
    links = [(l["relation"], l["target_id"]) for l in e["etymology"]["links"] if (l.get("target_id") or "").startswith("gem-pro/")]
    return [lang, e["id"], e["lemma"], e["runes"]["text"], e["runes"]["transliteration"], e["pos"], links] if links else None


def cached(name, make):
    path = f"{packs}/{name}"
    if os.path.exists(path):
        return json.load(open(path))
    data = make()
    json.dump(data, open(path, "w"), ensure_ascii=False)
    return data


if __name__ == "__main__":
    DAUGHTERS = ("non", "ang", "ofs", "got")
    with ThreadPoolExecutor(8) as ex:
        rows = cached("words-cache.json", lambda: list(ex.map(row, json.load(open(one("word-index-2*.json")))["entries"])))
        jobs = [(l, e[0]) for l in DAUGHTERS for e in json.load(open(one(f"word-index-{l}-*.json")))["entries"] if e[0].startswith(l + "/")]
        heirs = cached("kin-cache.json", lambda: [h for h in ex.map(heir, jobs) if h])
    # Second pass: daughter entries that name exactly one Proto-Germanic parent
    best = {}
    for lang, ident, lemma, runes, translit, pos, links in heirs:
        parents = {t for r, t in links if r == "inherited"}
        if len(parents) == 1 and not lemma.startswith("-") and not lemma.endswith("-"):
            key = (parents.pop().split("/")[1], lang)
            if key not in best or (len(lemma), ident) < (len(best[key][1]), best[key][0]):
                best[key] = [ident, lemma, runes, translit]
    filled = 0
    for x in rows:
        for lang in DAUGHTERS:
            if (lang not in x[7] or not x[7][lang][0]) and (x[0], lang) in best and not x[1].startswith("-") and not x[1].endswith("-"):
                x[7][lang] = best[(x[0], lang)]
                filled += 1
    final = [x[:7] + [[x[7].get(l, 0) for l in DAUGHTERS], "|".join(f"{n} {w}" for n, w in x[8])] for x in rows]
    open(out, "w").write("[\n" + ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in final) + "\n]\n")
    print(len(rows), "rows,", sum(x[5] for x in rows), "attested,", sum(not x[3] for x in rows), "without runes,", filled, "kin from the second pass")
    for lang in DAUGHTERS:
        print(lang, sum(lang in x[7] for x in rows), "words,", sum(bool(x[7].get(lang, [""])[0]) for x in rows), "with their own entry")
    print(sum(len(x[7]) == 4 for x in rows), "in all five languages;", sum(bool(x[8]) for x in rows), "with a living word")
