#!/usr/bin/env python3
"""Fill the rule tables in the engine pages from the engines' own data files.

A region <!-- data:NAME --> ... <!-- /data --> holds a table that this script
writes. The tables come from the published crates and the word list of the web
app, so nothing is typed by hand.

  python3 tools/engine-data.py --crates ~/.cargo/registry/src/INDEX --words word-index.json
  add --check to report differences only
"""
import argparse, collections, json, pathlib, re, sys, tomllib

ap = argparse.ArgumentParser()
ap.add_argument("--crates", required=True, type=pathlib.Path)
ap.add_argument("--words", required=True, type=pathlib.Path)
ap.add_argument("--check", action="store_true")
args = ap.parse_args()

ALPHA = args.crates / "wurda-alphabet-0.1.0/data"
MORPH = args.crates / "wurda-morphology-0.2.0/data/gem-pro"
VERSE = args.crates / "wurda-prosody-0.2.0/data"
load = lambda p: tomllib.loads(p.read_text())
words = [dict(zip(("id", "lemma", "pos", "cls", "gloss", "attested"), e)) for e in json.loads(args.words.read_text())["entries"]]
by_class = collections.defaultdict(list)
for w in words:
    if w["cls"]:
        by_class[w["cls"]].append(w)

listed = lambda x: x if isinstance(x, list) else [x]
esc = lambda s: s.replace("|", "\\|").replace("*", "\\*")


def table(head, rows):
    out = ["| " + " | ".join(head) + " |", "|" + " --- |" * len(head)]
    return "\n".join(out + ["| " + " | ".join(r) + " |" for r in rows])


def details(title, body):
    return f"<details>\n<summary>{title}</summary>\n\n{body}\n\n</details>"


# words whose first dictionary gloss is misleading on its own
SKIP = {"gem-pro/harjaz-1"}


def sample(cls):
    ws = [w for w in by_class[cls] if "-" not in w["lemma"] and w["id"] not in SKIP and w["lemma"] == w["lemma"].lower()] or by_class[cls]
    if not ws:
        return ""
    w = min(ws, key=lambda w: (not w["attested"], len(w["gloss"]), len(w["lemma"]), w["id"]))
    gloss = re.split(r"[;(,]", w["gloss"])[0].strip()
    return f"*{w['lemma']}* “{gloss}”"


R = {}

# ---- Alphabet
script = load(ALPHA / "scripts/elder-futhark.toml")
letters = {l["id"]: l for l in script["letter"]}
standard = [letters[i] for i in script["row_orders"]["standard"]]


def rune_row(l):
    names = " or ".join(esc(n["name"]) + ("?" if n.get("uncertain") else "") for n in l["names"])
    notes = []
    if l.get("disputed"):
        notes.append("sound value disputed")
    if l.get("first_attested"):
        notes.append(f"known from about {l['first_attested']}")
    for v in l.get("variants", []):
        notes.append("also " + (v.get("char") or v.get("description", v["id"])))
    return [l["char"], f"U+{ord(l['char']):04X}", l["translit"], ", ".join(f"/{s}/" for s in l["sounds"]) or "–", names, f"`{l['id']}`", "; ".join(notes)]


for a in (1, 2, 3):
    R[f"runes-{a}"] = table(["Rune", "Code", "Latin", "Sound", "Name", "ID", "Notes"], [rune_row(l) for l in standard if l["aett"] == a])
R["rune-rows"] = table(["Name", "Order"], [[f"`{k}`", " ".join(letters[i]["char"] for i in v)] for k, v in script["row_orders"].items()])

phon = load(ALPHA / "phonology/gem-pro.wiktionary.toml")


def segments(keep):
    rows = []
    for s in phon["segment"]:
        f = s.get("features", {})
        if bool(f) != keep or s["sound"] in "#+":
            continue
        row = [s["notation"], f"/{s['sound']}/"]
        if keep:
            row += [f["length"], "nasal" if f["nasal"] == "yes" else "oral"]
        rows.append(row)
    return rows


R["vowels"] = table(["You write", "Sound", "Length", ""], segments(True))
R["consonants"] = ", ".join(f"{n} {s}" for n, s in segments(False))
R["typing"] = table(["You type", "Wurda reads", "Why"], [[s["from"] if s["from"] != "-" else "a hyphen inside a word", s["to"] if s["to"] != "+" else "a joint between two parts", s["note"]] for s in phon["normalise"]["substitutions"]])
ortho = load(ALPHA / "orthography/elder-futhark.early.toml")
MODE = {"always": "always", "default": "normally", "variant": "as an alternative"}
STATUS = {"attested": "seen in inscriptions", "convention": "convention", "to_confirm": "to be confirmed"}


def rule_rows(rules):
    return [[f"`{r['id']}`", esc(r["note"]), MODE[r["mode"]], STATUS[r["status"]], esc(r["examples"][0].split(" (")[0].replace("->", "→")), ", ".join(f"`{s}`" for s in r["sources"])] for r in rules]


HEAD = ["Rule", "What it does", "Applies", "Standing", "Example", "Sources"]
R["sound-rules"] = table(HEAD, rule_rows(phon["rule"]))
for stage in ("feature", "cluster", "letter", "separator"):
    R[f"spelling-{stage}"] = table(HEAD, rule_rows([r for r in ortho["rule"] if r["stage"] == stage]))
used = sorted({s for r in phon["rule"] + ortho["rule"] for s in r["sources"]} | {s for n in phon["normalise"]["substitutions"] for s in n["sources"]} | {s for l in letters.values() for s in l["sources"]})
sources = {s["id"]: s for s in load(ALPHA / "sources.toml")["source"]}
R["alphabet-sources"] = table(["Key", "Source"], [[f"`{k}`", sources[k]["reference"]] for k in used])

# ---- Morphology
CASES = [("Nom", "Nominative"), ("Voc", "Vocative"), ("Acc", "Accusative"), ("Gen", "Genitive"), ("Dat", "Dative"), ("Ins", "Instrumental")]
nouns = {c["id"]: c for c in load(MORPH / "nouns.toml")["class"]}
adjs = {c["id"]: c for c in load(MORPH / "adjectives.toml")["class"]}
verbs = {c["id"]: c for c in load(MORPH / "verbs.toml")["class"]}
GENDER = {"Masc": "masculine", "Fem": "feminine", "Neut": "neuter", None: "any"}


def ends(slots, **want):
    for key, val in slots.items():
        if dict(p.split("=") for p in key.split("|")) == want:
            texts = [v if isinstance(v, str) else v["text"] for v in val]
            return ", ".join("-" + t if t else "no ending" for t in texts) or "–"
    return "–"


def class_rows(classes):
    return [[f"`{i}`", GENDER[c.get("gender")], "-" + c["lemma_ending"] if c.get("lemma_ending") else "–", f"{len(by_class[i]):,}", sample(i)] for i, c in classes.items() if by_class[i]]


R["noun-classes"] = table(["Class", "Gender", "Headword ends in", "Words", "Example"], class_rows(nouns))
for name, ids in {
    "a": ["noun.a.m", "noun.a.n", "noun.ja.m", "noun.ja.n"],
    "o": ["noun.o.f", "noun.jo.f", "noun.i-jo.f"],
    "i": ["noun.i.m", "noun.i.f", "noun.i.n"],
    "u": ["noun.u.m", "noun.u.f", "noun.u.n"],
    "n": ["noun.an.m", "noun.an.n", "noun.on.f", "noun.in.f"],
    "rest": ["noun.r", "noun.z.n", "noun.root", "noun.root.s"],
}.items():
    rows = []
    for num, label in (("Sing", "singular"), ("Plur", "plural")):
        for c, cname in CASES:
            rows.append([f"{cname} {label}"] + [ends(nouns[i]["slots"], Case=c, Number=num) for i in ids])
    R[f"nouns-{name}"] = table([""] + [f"`{i}`" for i in ids], rows)

R["adj-classes"] = table(["Class", "Headword ends in", "Words", "Example"], [[r[0], *r[2:]] for r in class_rows(adjs)])


def adj_table(cls, strength):
    rows = []
    for num, label in (("Sing", "singular"), ("Plur", "plural")):
        for c, cname in CASES:
            cells = [ends(adjs[cls]["slots"], Case=c, Gender=g, Number=num, Strength=strength) for g in ("Masc", "Fem", "Neut")]
            if any(x != "–" for x in cells):
                rows.append([f"{cname} {label}", *cells])
    return table(["", "Masculine", "Feminine", "Neuter"], rows) if rows else ""


def grouped(ids, body):
    """One fold-out for each different table, named after all classes that share it."""
    share = collections.defaultdict(list)
    for i in ids:
        share[body(i)].append(i)
    return "\n\n".join(details(", ".join(f"<code>{i}</code>" for i in v), k) for k, v in share.items())


both = lambda i: "\n\n".join(f"**{s}**\n\n{t}" for s in ("Strong", "Weak") if (t := adj_table(i, s)))
R["adj-a"] = both("adj.a")
twins = [i for i in adjs if i != "adj.a" and by_class[i] and both(i) == both("adj.a")]
R["adj-same"] = ("The same endings serve " + ", ".join(f"`{i}`" for i in twins) + ".") if twins else ""
R["adj-rest"] = grouped([i for i in adjs if i != "adj.a" and i not in twins and by_class[i]], both)

R["verb-classes"] = table(["Class", "Words", "Example"], [[r[0], *r[3:]] for r in class_rows(verbs)])
PERSONS = [("1", "Sing", "I"), ("2", "Sing", "you (one)"), ("3", "Sing", "he, she, it"), ("1", "Dual", "we two"), ("2", "Dual", "you two"), ("1", "Plur", "we"), ("2", "Plur", "you (many)"), ("3", "Plur", "they")]


def verb_table(cls):
    s = verbs[cls]["slots"]
    cols = [("Present", "Ind", "Pres", "Act"), ("Past", "Ind", "Past", "Act"), ("Present subjunctive", "Sub", "Pres", "Act"), ("Past subjunctive", "Sub", "Past", "Act"), ("Imperative", "Imp", "Pres", "Act"), ("Passive", "Ind", "Pres", "Pass"), ("Passive subjunctive", "Sub", "Pres", "Pass")]
    rows = [[who] + [ends(s, Mood=m, Number=n, Person=p, Tense=t, VerbForm="Fin", Voice=v) for _, m, t, v in cols] for p, n, who in PERSONS]
    keep = [k for k in range(len(cols)) if any(r[k + 1] != "–" for r in rows)]
    body = table([""] + [cols[k][0] for k in keep], [[r[0]] + [r[k + 1] for k in keep] for r in rows])
    return body + f"\n\nInfinitive {ends(s, VerbForm='Inf')}, present participle {ends(s, Tense='Pres', VerbForm='Part')}, past participle {ends(s, Tense='Past', VerbForm='Part')}."


R["verb-st-1"] = verb_table("verb.st.1")
same = [i for i in verbs if i.startswith("verb.st.") and i != "verb.st.1" and verbs[i]["slots"] == verbs["verb.st.1"]["slots"]]
R["verb-rest"] = grouped([i for i in verbs if verbs[i].get("slots") and i != "verb.st.1" and i not in same and by_class[i]], verb_table)
R["verb-same"] = "The same endings serve " + ", ".join(f"`{i}`" for i in same) + "." if same else ""

rules = load(MORPH / "rules.toml")["rule"]
users = collections.defaultdict(list)
for i, c in {**nouns, **adjs, **verbs}.items():
    for r in c.get("rules", []):
        users[r].append(i)


def cite(s):
    s = re.sub(r"wiktionary:Reconstruction:Proto-Germanic/(.+)", r"Wiktionary, *\1*", s)
    s = s.replace("wiktionary:Appendix:Proto-Germanic", "Wiktionary, Appendix:Proto-Germanic")
    return re.sub(r"wiktionary:(gem-[\w-]+)", r"Wiktionary, `\1`", s).replace("*-t", "\\*-t")


R["junction"] = table(["Rule", "What it does", "Example forms", "Sources"], [[f"`{r['id']}`", r["description"].replace("i-long", "ī").replace("before s or th", "before s or þ").replace("stem-final th", "stem-final þ").replace("2s", "“you” form").replace("strong past “you” form and preterite-present “you” form", "the “you” form of strong pasts and preterite-presents"), ", ".join(f"*{e}*" for e in r["examples"]), "; ".join(cite(s) for s in r["sources"])] for r in rules if users[r["id"]]])

names = load(MORPH / "names.toml")
R["name-first"] = table(["Rule", "For classes", "First part ends in", "Known names that agree", "Exceptions"], [[f"`{r['id']}`", ", ".join(f"`{c}`" for c in r["classes"]), "-" + r["append"] + "-" + (f" (or -{r['variant_append']}-)" if r.get("variant_append") else ""), f"{r['supporting_count']} of {r['total_count']}" + (", weak evidence" if r["weak_evidence"] else ""), "; ".join(esc(x) for x in r["counter_examples"]) or "–"] for r in names["first_element_rule"]])
R["name-female"] = table(["Rule", "Man's name in", "Woman's name in", "Declined like"], [[f"`{r['id']}`", "-" + r["source_ending"], "-" + r["target_ending"], f"`{r['target_class']}`"] for r in names["female_rule"]])

# ---- Prosody
langs = {"gem-pro": "Proto-Germanic", "non": "Old Norse"}
for l in langs:
    d = load(VERSE / f"{l}.toml")
    R[f"weak-words-{l}"] = table(["Group", "Words", "Source"], [[g["group"].replace("_", " "), ", ".join(dict.fromkeys(g["words"])), g["source"]] for g in d["unstressed_word_groups"]])
    if d.get("merged_words"):
        R[f"merged-{l}"] = table(["Two words", "Counted as", "Source"], [[" ".join(m["forms"]), m["merged"], m["source"]] for m in d["merged_words"]])
ROLE = {"on_verse": "First half-line", "off_verse": "Second half-line", "full_line": "Full line"}
ODD = {"on_verse": "Odd lines", "off_verse": "Even lines"}
span = lambda a, b: str(a) if a == b else f"{a} to {b}"
RHYME = {"none": "none", "half_or_full": "half or full", "full": "full"}
for p in sorted((VERSE / "metres").glob("*.toml")):
    m = load(p)
    role = ODD if m["id"] == "drottkvaett" else ROLE
    rows = [[role[l["role"]], span(l["min_stresses"], l["max_stresses"]), span(l["min_positions"], l["max_positions"]), span(l["min_staves"], l["max_staves"]), "on the first stress" if l["head_stave_first_stress"] else "any stress", RHYME[l["rhyme"]], {"any": "free", "trochaic": "long, then short", "bugge_full_line": "Bugge's rule"}[l["cadence"]]] for l in m["lines"]]
    src = list(dict.fromkeys(m["sources"]))
    R[f"metre-{m['id']}"] = table(["Line", "Stresses", "Positions", "Staves", "Stave stands", "Rhyme", "Line end"], rows) + "\n\nSources: " + "; ".join(src) + "."

# ---- write
root = pathlib.Path(__file__).resolve().parent.parent / "src/content/docs"
region = re.compile(r"(<!-- data:([\w-]+) -->\n).*?(<!-- /data -->)", re.S)
changed, seen = 0, set()


def fill(m):
    seen.add(m[2])
    if m[2] not in R:
        sys.exit(f"no table called {m[2]}")
    return m[1] + "\n" + R[m[2]] + "\n\n" + m[3]


for page in sorted(root.rglob("*.md")):
    old = page.read_text()
    new = region.sub(fill, old)
    if new != old:
        changed += 1
        print("differs:" if args.check else "updated:", page.relative_to(root))
        if not args.check:
            page.write_text(new)
print(f"{len(seen)} tables, {changed} pages changed; not used: {', '.join(sorted(set(R) - seen)) or 'none'}")
sys.exit(1 if args.check and changed else 0)
