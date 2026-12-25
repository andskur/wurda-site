# wurda.net

The landing page for [Wurda](https://github.com/andskur/wurda), an open system for the old Germanic languages.

`site/` is the site: plain HTML, CSS and JavaScript with no build step. Serve the folder and open it, for example with `python3 -m http.server -d site`. `docs/` is the documentation at wurda.net/docs, built with Astro and Starlight. Every push to `main` builds the documentation into `site/docs` and deploys everything to GitHub Pages.

## Documentation

- Pages are Markdown files in `docs/src/content/docs`. The order of the menu is in `docs/astro.config.mjs`.
- `cd docs && npm ci && npm run dev` shows them while you write. Fonts and the logo come from `site/`, so look at the whole site for the real picture: `npm run build && rm -rf ../site/docs && cp -r dist ../site/docs`.
- Blocks that start with ` ```console ` hold real output. After a release of wurda or its data, run `python3 docs/tools/examples.py --wurda PATH --data PACKS`, which runs every command again and writes the output into the pages. With `--check` it only reports differences.
- Tables between `<!-- data:NAME -->` and `<!-- /data -->` come from the rule files of the engines. After a release of an engine, run `python3 docs/tools/engine-data.py --crates ~/.cargo/registry/src/INDEX --words word-index.json` (the crates as cargo unpacks them, and the word index that the web app builds).
- The pages in `docs/src/content/docs/reference` are written by `docs/tools/reference.py` from the schemas of wurda and real answers of the JavaScript library. The texts are in `docs/tools/reference_pages.py`. Only `index.md` is written by hand.
- `python3 docs/tools/check-links.py site` checks all links in the built documentation.

## Pages

- `film.js`: one WebGL2 canvas. Each scene is a height map lit by a torch. Runes become a distance field, so the grooves have a V profile.
- `engine/`, `web/`, `cli/`: one page each, with `pages.js` for the terminal and copy buttons. Command output on them is real output of wurda 0.7.0, shortened; run the commands again after a release.
- `proto-germanic/`, `old-norse/`, `old-english/`, `old-frisian/`, `gothic/`: one page for each language. Sources are in each footer.
- `page.js`: word lookup, the map of finds, the tree lines and the copy button.
- `data/words.json`: made by `tools/build-words.py` from the released packs (lexicon 2026.10.01-3, inscriptions 2026.12.20-1). Rebuild it after a data release and update the numbers in `index.html`.
- `data/map.json`: where the carved words were found, made by `tools/build-map.py`. Ten finds without a usable coordinate in Rundata are placed by village or parish; they are listed in the script and drawn hollow. Finds from Germany and its neighbours come from `tools/south.tsv`, which `tools/south.py` takes from the RuneS database, and `tools/notes.tsv`, with a source for each note. `tools/continental_ids.json` links each of them to its page in the web app (RuneS number to record id in wurda-inscriptions-continental).
- `fonts/WurdaCarved.woff2`: the title font, drawn for this site by `tools/build-title-font.py`. It cuts Latin letters the way runes are cut: straight strokes, no level bars. It has only basic Latin letters, so keep words with ą, ǫ or þ in the serif.
- `shots/`: screenshots of the web app.
- Keep section backgrounds on `.band`, not on `.paper`: one very large opaque block makes Chromium drop the canvas behind it.

## Sources

- Dictionary data: English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Inscriptions: based on the Scandinavian Runic-text Database, Uppsala University, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
  `data/map.json` is derived from it and is offered under the same licence.
- Finds in Germany and its neighbours: RunesDB.de find data, Göttingen Academy of Sciences and Humanities in Lower Saxony, https://zenodo.org/records/17531311, CC BY-SA 4.0. `tools/south.tsv` is a selection from it under the same licence; readings are shortened on the page. Notes: J. H. Looijenga, *Runes around the North Sea and on the Continent AD 150–700* (Groningen, 1997), and G. Köbler, *Runeninschriften*.
- Map outline: [Natural Earth](https://www.naturalearthdata.com/), public domain.
- Other fonts: SIL Open Font License 1.1, see `site/fonts/FONT-NOTICES.md`.
