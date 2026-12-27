---
title: wurda entry
description: Show a dictionary entry with its meanings, origin, descendants, sources and inscriptions.
---

Shows everything Wurda knows about one word: meanings, runes, origin, related words, descendants, sources and inscriptions.

```sh
wurda entry [OPTIONS] <ID_OR_LEMMA>
```

```console wrap
$ wurda entry þeubaz
þeubaz (gem-pro/theubaz-1)  noun, masculine, a-stem  attested
Runes: ᚦᛖᚢᛒᚨᛉ (þeubaz)  reconstructed
1. thief
Etymology: From Pre-Proto-Germanic *tewpós, further origin is unknown. Probably related to Lithuanian tupė́ti (“to crouch, cower, squat”) (from Proto-Indo-European *tewp- (“to get down, conceal oneself”)), or perhaps Lithuanian taupýti (“to keep, save”), Latvian taũpît (“to keep, save”). Alternatively, borrowed from a non-Indo-European substrate.
Links: lt: tupė́ti, ine-pro: *tewp-, lt: taupýti, lv: taũpît, qfa-sub: -
Linked entries: ang: þēof (ang/theof-1, "thief"), got: þiufs (got/thiufs-1, "thief"), non: þjófr (non/thjofr-1, "thief"), ofs: thiāf (ofs/thiaf-1, "thief")
Descendants: gmw-pro: *þeub
Sources: Wiktionary: Reconstruction:Proto-Germanic/þeubaz (https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/%C3%BEeubaz, dump 2026-10-01) (imported)
Attested in:
  Vg IK639   bracteate (C-type), Trollhättan, Västergötland, Sweden   Proto-Norse period   in mariþeubaz
    Runes: ᛖ ᛖᚲᚱᛁᛚᚨᛉ [[ᛗᚨᚱᛁᚦᛖᚢᛒᚨᛉ]] ᚺᚨᛁᛏᛖ ᚹᚱᚨᛁᛏ ᚨᛚᚨᚦᛟ
    Transliteration: · e (e)^krilaz · [[mariþeubaz]] haite · wrait alaþo
    Translation: I the eril am called Mariþeubaz (= the sea thief / the famous
                 thief), I wrote a nourishing charm(?).
Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas
```

When a word has more than three inscriptions, the entry gives a summary and points to [`wurda attests`](/docs/cli/attests/).

## The family tree

`--tree` draws the descendants as a tree, with the English name of each language. `--depth` limits how deep it goes.

```console wrap lines=30
$ wurda entry heruz --tree --depth 2
*heruz (gem-pro/heruz-1)  noun, masculine, u-stem  reconstructed (checked 2026.12.20-1)
Runes: ᚺᛖᚱᚢᛉ (heruz)  reconstructed
1. sword, dagger
Etymology: From a Proto-Indo-European *ḱérus or *ḱérh₂us (“pointed stick, arrow, spear, sword”), possibly from the root *ḱerh₂- (“head; horn”) or from *(s)ker- (“to cut”). Cognate with Sanskrit शरु (śáru, “missile, dart, arrow”).
Links: ine-pro: *ḱérus, sa: शरु
Linked entries: ang: heoru (ang/heoru-1, "sword"), got: hairus (got/hairus-1, "sword (weapon)"), non: hjǫrr (non/hjorr-1, "sword")
Descendants
├─ gmw-pro  Proto-West Germanic  *heru
│  ├─ ang  Old English  heoru
│  └─ osx  Old Saxon  *heru
│     └─ … 1 more
├─ gmq-pro  Proto-Norse  *ᚺᛖᚱᚢᛉ (*heruʀ)
│  ├─ gmq-pro  Proto-Norse  ᚺᛡᛖᚱᚢᚹᚢᛚᚨᚠᛁᛉ (hᴀeruwulafiʀ)
│  └─ non  Old Norse  hjǫrr
│     └─ … 1 more
└─ got  Gothic  𐌷𐌰𐌹𐍂𐌿𐍃 (hairus)
Sources: Wiktionary: Reconstruction:Proto-Germanic/heruz (https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/heruz, dump 2026-10-01) (imported)
```

A `*` before a word in the tree means that it is reconstructed too.

Some things to know about the tree:

- It comes from Wiktionary, which lists borrowed words next to inherited ones. The tree does not tell them apart.
- For words in other scripts you see Wiktionary's own Latin spelling. Wiktionary writes the Proto-Norse rune ᛉ as `ʀ`, while Wurda writes it as `z`.

## Options

| Option | What it does |
| --- | --- |
| `--no-runes` | Leave out the line with runes |
| `--tree` | Draw all descendants as a tree |
| `--depth N` | Levels of the tree to show, from 1. Needs `--tree` |

The JSON output always has the full tree, with or without these options.
