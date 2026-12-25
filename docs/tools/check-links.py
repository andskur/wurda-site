#!/usr/bin/env python3
"""Check every link inside the built site: files and #anchors.

  python3 tools/check-links.py SITE_DIR     SITE_DIR holds the whole site with docs/ inside
"""
import pathlib, re, sys
from urllib.parse import unquote, urljoin, urlsplit

root = pathlib.Path(sys.argv[1])
ids, bad, n = {}, 0, 0


def page(path):
    f = root / path.lstrip("/")
    return f / "index.html" if path.endswith("/") else f


for html in sorted((root / "docs").rglob("*.html")):
    base = "/" + str(html.relative_to(root)).replace("index.html", "")
    for href in re.findall(r'(?:href|src)="([^"]+)"', html.read_text()):
        u = urlsplit(urljoin("https://wurda.net" + base, href.replace("&amp;", "&")))
        if u.netloc != "wurda.net" or u.scheme != "https":
            continue
        n += 1
        f = page(unquote(u.path))
        if not f.is_file():
            bad += 1
            print("missing:", base, "->", href)
        elif u.fragment and f.suffix == ".html":
            if f not in ids:
                ids[f] = set(re.findall(r'\bid="([^"]+)"', f.read_text()))
            if unquote(u.fragment) not in ids[f]:
                bad += 1
                print("no such anchor:", base, "->", href)
print(f"{n} links, {bad} broken")
sys.exit(bad > 0)
