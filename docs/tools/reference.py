#!/usr/bin/env python3
"""Write the call reference (src/content/docs/reference/) from the wurda source.

Field names and types come from schemas/cli, the explanations from the comments
in the Rust source, and the answers from a real run of the JavaScript library.

  python3 tools/reference.py --wurda ../../wurda --library .../nodejs/wurda_wasm.js --data PACKS
  add --check to report differences only
"""
import argparse, glob, json, pathlib, re, subprocess, sys

ap = argparse.ArgumentParser()
ap.add_argument("--wurda", required=True, type=pathlib.Path, help="checkout of wurdanet/wurda at the released tag")
ap.add_argument("--library", required=True, help="wurda_wasm.js built for Node.js")
ap.add_argument("--data", required=True, help="directory with the signed packs")
ap.add_argument("--check", action="store_true")
args = ap.parse_args()
here = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(here))
from reference_pages import CALLS, FIELDS, PLAIN, SHARED, TYPES  # noqa: E402

schema = lambda n: json.loads((args.wurda / f"schemas/cli/{n}.schema.json").read_text())["$defs"]
types = {**schema("envelope"), **schema("requests")}

# ---- explanations from the Rust source
structs, enums = {}, {}
join = lambda c: " ".join(l.strip()[3:].strip() for l in c.strip().split("\n") if l.strip())
snake = lambda s: re.sub(r"(?<!^)(?=[A-Z])", "_", s).lower()
for f in glob.glob(str(args.wurda / "src/**/*.rs"), recursive=True):
    src = open(f).read()
    for m in re.finditer(r"pub struct (\w+)(?:<[^>]*>)? \{\n(.*?)\n\}", src, re.S):
        structs[m[1]] = {x[2]: join(x[1]) for x in re.finditer(r"((?:[ \t]*///[^\n]*\n)*)(?:[ \t]*#\[[^\n]*\n)*[ \t]*pub (\w+): [^\n]+,", m[2])}
    for m in re.finditer(r"pub enum (\w+) \{\n(.*?)\n\}", src, re.S):
        enums[m[1]] = {snake(x[2]): join(x[1]) for x in re.finditer(r"((?:^    ///[^\n]*\n)+)(?:    #\[[^\n]*\n)*    (\w+)[,({ ]", m[2], re.M)}


def rust_name(name):
    if name in structs:
        return name
    want = set(types[name].get("properties", {}))
    return max(structs, key=lambda k: (len(want & set(structs[k])) - 0.1 * len(set(structs[k]) - want), k[:4] == name[:4]))


def explain(name, field):
    text = FIELDS.get(f"{name}.{field}") or FIELDS.get(field) or structs[rust_name(name)].get(field, "")
    if not text:
        sys.exit(f"no explanation for {name}.{field}")
    text = re.sub(r"\[`crate::Core::(\w+)`\]", r"`\1`", text)
    for a, b in PLAIN.items():
        text = re.sub(a, b, text)
    text = re.sub(r"^Optional (\w)", lambda m: m[1].upper(), text)
    return text.replace("|", "\\|")


# ---- types
linked = {n: "/docs/reference/types/#" + n.lower() for n in SHARED}


def choice(values):
    v = [f"`{x}`" for x in values]
    return ", ".join(v[:-1]) + " or " + v[-1] if len(v) > 1 else v[0]


def kind(s, local):
    if "$ref" in s:
        n = s["$ref"].rsplit("/", 1)[1]
        d = types[n]
        if "enum" in d:
            return choice(d["enum"]) if len(d["enum"]) <= 5 else "text"
        if n in local:
            return f"[{n}](#{n.lower()})"
        return f"[{n}]({linked[n]})" if n in linked else n
    if "oneOf" in s or "anyOf" in s:
        parts = [kind(x, local) for x in s.get("oneOf") or s["anyOf"] if x.get("type") != "null"]
        return " or ".join(dict.fromkeys(parts))
    if "enum" in s:
        v = [x for x in s["enum"] if x is not None]
        return choice(v) if len(v) <= 5 else "text"
    t = s.get("type")
    if isinstance(t, list):
        t = [x for x in t if x != "null"][0]
    if t == "array":
        return "list of " + kind(s.get("items", {}), local) if s.get("items") else "list"
    if t == "object" and isinstance(s.get("additionalProperties"), dict):
        return "map"
    return {"string": "text", "integer": "whole number", "number": "number", "boolean": "yes or no", "object": "object"}.get(t, "value")


def can_be_null(s):
    return "null" in s.get("type", []) if isinstance(s.get("type"), list) else any(x.get("type") == "null" for x in s.get("oneOf") or s.get("anyOf") or [])


def refs(s):
    if isinstance(s, dict):
        if "$ref" in s:
            yield s["$ref"].rsplit("/", 1)[1]
        for v in s.values():
            yield from refs(v)
    elif isinstance(s, list):
        for v in s:
            yield from refs(v)


def nested(name, seen):
    for n in refs(types[name]):
        if n not in seen and n not in SHARED and "enum" not in types[n]:
            seen.append(n)
            nested(n, seen)
    return seen


def fields(name, local, request=False):
    d = types[name]
    if name in TYPES:
        return TYPES[name]
    need = set(d.get("required", []))
    rows = []
    for f, s in d["properties"].items():
        text = explain(name, f)
        if request:
            rows.append(f"| `{f}` | {kind(s, local)} | {'yes' if f in need else 'no'} | {text} |")
        else:
            empty = " Left out when there is none." if f not in need else " Can be `null`." if can_be_null(s) else ""
            rows.append(f"| `{f}` | {kind(s, local)} | {text}{empty} |")
    head = "| Field | Type | Required | Meaning |\n| --- | --- | --- | --- |" if request else "| Field | Type | Meaning |\n| --- | --- | --- |"
    return head + "\n" + "\n".join(rows)


# ---- JSON answers, shortened
class More(str):
    pass


def shorten(v, keep, path=""):
    if isinstance(v, dict):
        return {k: shorten(x, keep, f"{path}.{k}" if path else k) for k, x in v.items()}
    if isinstance(v, list):
        n = keep.get(path, keep.get("*", 2))
        if v and not isinstance(v[0], (dict, list)):
            n = max(n, 6)
        out = [shorten(x, keep, path) for x in v[:n]]
        return out + [More(f"{len(v) - n:,} more")] if len(v) > n else out
    if isinstance(v, str) and len(v) > 110:
        return v[:100].rstrip() + "…"
    return v


def show(v, pad=""):
    if isinstance(v, (dict, list)) and v and not has_more(v):
        flat = json.dumps(v, ensure_ascii=False)
        if len(pad) + len(flat) <= 84:
            return flat
    inner = pad + "  "
    if isinstance(v, dict) and v:
        return "{\n" + ",\n".join(f"{inner}{json.dumps(k)}: {show(x, inner)}" for k, x in v.items()) + f"\n{pad}}}"
    if isinstance(v, list) and v:
        real = [x for x in v if not isinstance(x, More)]
        rest = [x for x in v if isinstance(x, More)]
        body = ",\n".join(inner + show(x, inner) for x in real)
        for x in rest:
            body += ("\n" if real else "") + f"{inner}// … {x}"
        return "[\n" + body + f"\n{pad}]"
    return json.dumps(v, ensure_ascii=False)


def has_more(v):
    if isinstance(v, More):
        return True
    return any(has_more(x) for x in (v.values() if isinstance(v, dict) else v)) if isinstance(v, (dict, list)) else False


calls = [ex["call"] for c in CALLS.values() for ex in c["examples"]]
run = subprocess.run(["node", str(here / "ask.mjs"), args.library, args.data], input=json.dumps(calls), capture_output=True, text=True)
if run.returncode:
    sys.exit(run.stderr)
answers = iter(json.loads(run.stdout))

out = {}
NOTE = "<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->"


def js(call):
    method, *a = call
    if method == "verifyPack":
        return "verifyPack(packBytes, signatureText)"
    text = ", ".join(json.dumps(x, ensure_ascii=False) for x in a)
    text = re.sub(r'"(\w+)": ', r"\1: ", text)
    return f"wurda.{method}({text})"


for slug, c in CALLS.items():
    parts = [f"---\ntitle: {c['title']}\ndescription: {c['description']}\n---\n\n{NOTE}\n\n{c['intro'].strip()}"]
    parts.append("| Language | Call |\n| --- | --- |\n" + "\n".join(f"| {k} | {v} |" for k, v in c["calls"].items()))
    local = []
    if c.get("request"):
        local = nested(c["request"], [])
        parts.append("## Request\n\n" + fields(c["request"], local, True))
        parts += [f"### {n}\n\n{fields(n, local, True)}" for n in local]
    if c.get("request_text"):
        parts.append("## Request\n\n" + c["request_text"].strip())
    parts.append("## Example" if len(c["examples"]) == 1 else "## Examples")
    for ex in c["examples"]:
        a = next(answers)
        body = a["result"] if a["ok"] else a["error"]
        if ex.get("fails", False) == a["ok"]:
            sys.exit(f"{ex['call']}: ok={a['ok']} {a['error']}")
        if ex.get("only"):
            body = {k: body[k] for k in ex["only"]}
        if ex.get("text"):
            parts.append(ex["text"].strip())
        what = "error" if ex.get("fails") else "result"
        parts.append(f"```js\n{js(ex['call'])}.{what}\n```\n\n```json\n{show(shorten(body, ex.get('keep', {})))}\n```")
    if c.get("result"):
        name = c["result"]
        seen = [name]
        nested(name, seen)
        lead = c.get("result_text", "").strip()
        parts.append("## Answer" + (f"\n\n{lead}" if lead else ""))
        if c.get("wrapped"):
            seen.remove(name)
        else:
            parts.append(fields(name, seen).replace(f"(#{name.lower()})", "(#answer)"))
            seen = seen[1:]
        parts += [f"### {n}\n\n{fields(n, seen)}" for n in seen]
    if c.get("after"):
        parts.append(c["after"].strip())
    out[slug] = "\n\n".join(parts) + "\n"

page = ["---\ntitle: Shared types\ndescription: The small objects that many answers of Wurda have in common.\n---\n\n" + NOTE + "\n\nThese objects appear inside the answers of several calls."]
for n, lead in SHARED.items():
    page.append(f"## {n}\n\n{lead}\n\n{fields(n, list(SHARED))}")
out["types"] = "\n\n".join(page) + "\n"

used = set(re.findall(r"\[(\w+)\]\(/docs/reference/types/", "".join(out.values())))
print("shared but not linked:", ", ".join(sorted(set(SHARED) - used)) or "none")
root = here.parent / "src/content/docs/reference"
root.mkdir(exist_ok=True)
changed = 0
for slug, text in out.items():
    p = root / f"{slug}.md"
    if not p.exists() or p.read_text() != text:
        changed += 1
        print("differs:" if args.check else "updated:", p.name)
        if not args.check:
            p.write_text(text)
print(f"{len(out)} pages, {changed} changed")
sys.exit(1 if args.check and changed else 0)
