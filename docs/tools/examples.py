#!/usr/bin/env python3
"""Fill the command line examples in the docs with real output.

A block that starts with ```console holds one command, "$ wurda ...", and its
output. This script runs the command and writes the output into the page. The
fence can carry lines=N, which keeps the first N lines and marks the cut.

  python3 tools/examples.py --wurda PATH --data DIR           rewrite the pages
  python3 tools/examples.py --wurda PATH --data DIR --check   report differences
"""
import argparse, os, pathlib, re, shlex, subprocess, sys

ap = argparse.ArgumentParser()
ap.add_argument("--wurda", default="wurda")
ap.add_argument("--data", required=True, help="directory with the signed packs")
ap.add_argument("--check", action="store_true")
args = ap.parse_args()

root = pathlib.Path(__file__).resolve().parent.parent / "src/content/docs"
fence = re.compile(r"^```console([^\n]*)\n(\$ [^\n]*)\n(.*?)^```$", re.M | re.S)
env = {**os.environ, "WURDA_DATA": args.data, "NO_COLOR": "1", "COLUMNS": "100"}
changed = count = 0


def run(m):
    global count
    count += 1
    meta, line, _ = m.groups()
    argv = shlex.split(line[2:])
    if argv[0] != "wurda":
        sys.exit(f"not a wurda command: {line}")
    r = subprocess.run([args.wurda, *argv[1:]], capture_output=True, text=True, env=env)
    out = [l.rstrip() for l in (r.stdout + r.stderr).rstrip("\n").split("\n")]
    keep = re.search(r"lines=(\d+)", meta)
    if keep and len(out) > int(keep[1]):
        out = out[: int(keep[1])]
        while not out[-1]:
            out.pop()
        out.append("…")
    if (r.returncode != 0) != ("fails" in meta):
        sys.exit(f"exit code {r.returncode}: {line}\n" + "\n".join(out))
    return f"```console{meta}\n{line}\n" + "\n".join(out) + "\n```"


for page in sorted(root.rglob("*.md*")):
    old = page.read_text()
    new = fence.sub(run, old)
    if new != old:
        changed += 1
        print("differs:" if args.check else "updated:", page.relative_to(root))
        if not args.check:
            page.write_text(new)
print(f"{count} examples, {changed} pages changed")
sys.exit(1 if args.check and changed else 0)
