# wurda.net

The landing page for [Wurda](https://github.com/wurdanet/wurda), an open system for the old Germanic languages.

`site/` is the site: plain HTML, CSS and JavaScript with no build step. Serve the folder and open it, for example with `python3 -m http.server -d site`. `docs/` is the documentation at wurda.net/docs, built with Astro and Starlight. Every push to `main` builds the documentation into `site/docs` and deploys everything to GitHub Pages.

## Documentation

- Pages are Markdown files in `docs/src/content/docs`. The order of the menu is in `docs/astro.config.mjs`.
- `cd docs && npm ci && npm run dev` shows them while you write. Fonts and the logo come from `site/`, so look at the whole site for the real picture: `npm run build && rm -rf ../site/docs && cp -r dist ../site/docs`.
- Blocks that start with ` ```console ` hold real output. After a release of wurda or its data, run `python3 docs/tools/examples.py --wurda PATH --data PACKS`, which runs every command again and writes the output into the pages. With `--check` it only reports differences.
- Tables between `<!-- data:NAME -->` and `<!-- /data -->` come from the rule files of the engines. After a release of an engine, set the three crate versions at the top of `docs/tools/engine-data.py` and run `python3 docs/tools/engine-data.py --crates ~/.cargo/registry/src/INDEX --words word-index.json` (the crates as cargo unpacks them, and the Proto-Germanic word index that the web app builds).
- The pages in `docs/src/content/docs/reference` are written by `docs/tools/reference.py` from the schemas of wurda and real answers of the JavaScript library. The texts are in `docs/tools/reference_pages.py`. Only `index.md` is written by hand.
- `python3 docs/tools/check-links.py site` checks all links in the built documentation.

## Pages

- `film.js`: one WebGL2 canvas. Each scene is a height map lit by a torch. Runes become a distance field, so the grooves have a V profile. The scenes and their materials (granite, bone, schist, gold, parchment, iron, whalebone, silver, wood) are in the `scenes` table.
- `index.html`: the front page. The film runs through nine real carvings in order of time, each with its year, its inscription number and, where a free one exists, a real photo from `real/`. Nothing on this page carries an "attested" or "reconstructed" tag; rebuilt words keep their star and every claim keeps its source. The other pages keep the tags.
- `page.js`: the word lookup in five scripts, the map of finds with its four ages, the real photos, the tree lines and the copy button.
- `engine/`, `web/`, `cli/`: one page each, with `pages.js` for the terminal and copy buttons. Command output on them is real output of wurda 0.13.0, shortened; run the commands again after a release.
- `apps/proto-germanic-dictionary/`, `apps/old-norse-dictionary/`, `apps/runatal/`: one page for each Apple app. `iphone/` only forwards to the first. Numbers, device lists and screenshots describe the version that is live in the App Store, not the newest code: the screenshots in `shots/` (`pg-`, `on-`, `rt-`) are the store screenshots of the app repositories at the commit of the live version, made smaller. After an app update goes live, copy the new screenshots and update the numbers on its page and in the Apps block of the front page. `data/apps.js` holds the real data for the parts a visitor can try (the descendants of *hurną*, twelve Old Norse words in three rune rows, the Icelandic Rune Poem); `tools/build-apps.py` writes it. Each page has its own share picture, `og-<app>.jpg`.
- `proto-germanic/`, `old-norse/`, `old-english/`, `old-frisian/`, `gothic/`: one page for each language. The numbers in "in Wurda" are from `wurda info`, and the rune names and verses are from `wurda rune`. Sources are in each footer. Each has its own share picture, `og-<language>.jpg`, a screenshot of its first scene at 1200 by 630.
- `data/words.json`: made by `tools/build-words.py` from the released packs. Each Proto-Germanic word carries its Old Norse, Old English, Old Frisian and Gothic form and the words still said today. Rebuild it after a data release, then run `tools/rune-paths.py`, and update the numbers in the pages.
- `data/map.json` and `data/dots.json`: the map and the places shown on it, made by `tools/build-map.py` from the `points-2026.12.30-1` pre-release of `wurda-inscriptions` (`points.json`). Coordinates of the northern finds are official Rundata points (`origin: 0`), ten hand-placed parish points (`origin: 2`), or Wikidata town, village, parish, church, or site points (`origin: 3`). Points with `origin` 2 or 3 are drawn hollow when every find at that spot is approximate. The continental and English finds carry their own coordinates. `data/finds-<age>.json` is written only when `--finds` is passed.
- `real/`: photos and drawings of the carvings in the film, copied from the photo collection of wurda-inscriptions. The maker and licence of each are in `page.js` and in the language pages, beside the picture.
- `fonts/WurdaCarved.woff2`: the title font, drawn for this site by `tools/build-title-font.py`. It cuts Latin letters the way runes are cut: straight strokes, no level bars. It has only basic Latin letters, so keep words with ą, ǫ or þ in the serif.
- `shots/`: screenshots of the web app at app.wurda.net (1200 by 750 at 1.5 times, phones 360 by 701 at 2 times).
- The Swedish Rune Poem's English translation is not under an open licence. Keep it off this site.
- Keep section backgrounds on `.band`, not on `.paper`: one very large opaque block makes Chromium drop the canvas behind it.

## Sources

- Dictionary data: English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); Zoëga (1910), Clark Hall (1916), Richthofen (1840) and Pipping (1905–1907), public domain.
- Inscriptions of the north: based on the Scandinavian Runic-text Database, Uppsala University, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) (database) and DbCL 1.0 (contents). Find-place points come from `wurda-inscriptions` release `points-2026.12.30-1` (`points.json`): points derived from Rundata are ODbL 1.0 with DbCL 1.0 contents, and town, village, parish, church, or site points from [Wikidata](https://www.wikidata.org/) are CC0 1.0.
- Finds from the continent and England: RunesDB.de find data, Göttingen Academy of Sciences and Humanities in Lower Saxony, https://zenodo.org/records/17531311, CC BY-SA 4.0. Readings are shortened on the page.
- Rune names and poems: wurda-rune-lore, CC BY-SA 4.0.
- Photos and drawings in `real/`: CC BY-SA 4.0, CC BY-SA 3.0 or public domain, each named where it is shown.
- Map outline: [Natural Earth](https://www.naturalearthdata.com/), public domain.
- Other fonts: SIL Open Font License 1.1, see `site/fonts/FONT-NOTICES.md`.
