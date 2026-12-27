---
title: The five languages
description: "Which languages Wurda knows, how to choose one, and what each of them can and can't do yet."
---

Wurda knows five old Germanic languages. Each one is a set of rules inside the program and a dictionary pack that you [download](/docs/start/data/).

| Language | Code | Entries | Forms | Scripts | Verse | Names |
| --- | --- | --- | --- | --- | --- | --- |
| Proto-Germanic | `gem-pro` | 5,764 | 178,431 | Elder Futhark | yes | yes |
| Old Norse | `non` | 30,737 | 90,309 | Younger Futhark (long-branch, short-twig, staveless), medieval runes | yes | no |
| Old Gutnish | `gmq-ogt` | 1,512 | 4,207 | as Old Norse | no | no |
| Old English | `ang` | 34,523 | 314,987 | Anglo-Saxon runes | yes | no |
| Old Frisian | `ofs` | 9,033 | 2,981 | Anglo-Frisian runes | no | no |
| Gothic | `got` | 3,675 | 97,675 | Gothic alphabet, Elder Futhark | no | no |

Verse means [alliteration](/docs/cli/alliterate/), [rhyme](/docs/cli/rhyme/) and [metre](/docs/cli/metre/). Names means the [name builder](/docs/cli/name/). Where a part is missing, Wurda says so and does not guess:

```console fails
$ wurda --lang got alliterate wulfs
error: alliteration, rhyme and metre are not available for Gothic (got)
```

Old Gutnish, the old language of Gotland, has no switch of its own. Its pack loads beside Old Norse, and its words appear in Old Norse answers with their own entry numbers, such as `gmq-ogt/stain-1`.

## Choose a language

Add `--lang` and the code. Without it, Wurda uses Proto-Germanic.

```console lines=4
$ wurda --lang non search wolf --limit 3
vargr    non/vargr-1    noun, masculine, a-stem    wolf (trollkona sat á vargi)   attested
ulfr     non/ulfr-1     noun, masculine, a-stem    wolf                           attested
vitnir   non/vitnir-1   noun, masculine, ja-stem   wolf                           attested
3 results (truncated). Data: English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022), CC BY-SA 4.0; J. R. Clark Hall, A Concise Anglo-Saxon Dictionary (2nd ed., 1916), public domain text; Wurda contributors; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contributors, CC BY-SA 4.0; Hugo Pipping, Guta lag och Guta saga jämte ordbok (Copenhagen, 1905-1907), public domain; English meanings translated from Pipping's Swedish by Wurda contributors, CC BY-SA 4.0; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022), CC BY-SA 4.0; Geir T. Zoëga, A Concise Dictionary of Old Icelandic (Oxford: Clarendon Press, 1910, public domain; scans by Sean Crist for the Germanic Lexicon Project; digital text via Northvegr, Tim Stridmann, and old-icelandic-zoega 1.2.5; no licence stated for the digital text); Wurda contributors; Karl von Richthofen, Altfriesisches Wörterbuch (1840), Public Domain; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contributors, CC BY-SA 4.0; Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas; Based on RunesDB.de find data, Göttingen Academy of Sciences and Humanities in Lower Saxony (RuneS), CC BY-SA 4.0, https://zenodo.org/records/17531311; Wurda rune-lore contributors (CC BY-SA 4.0); swedish (en) translation: Nordic Animism (Rune Hjarnø Rasmussen) (© Nordic Animism. Used with permission. Not covered by this repository's licence.).
```

```console
$ wurda --lang got forms wulfs
wulfs, noun, masculine, a-stem (got/wulfs-1)

             Singular   Plural
Nominative   wulfs      wulfōs
Vocative     wulf       wulfōs
Accusative   wulf       wulfans
Genitive     wulfis     wulfē
Dative       wulfa      wulfam
```

An entry number already names its language, so it needs no `--lang`:

```console lines=6
$ wurda entry ang/wulf-1
wulf (ang/wulf-1)  noun, masculine, a-stem  attested (English Wiktionary, Clark Hall (1916))
Runes: ᚹᚢᛚᚠ (wulf)  reconstructed
1. wolf
2. he-wolf; wolfish person, devil
Also spelled: ulf
Etymology: From Proto-West Germanic *wulf, from Proto-Germanic *wulfaz, from Proto-Indo-European *wĺ̥kʷos.
…
```

## Choose a script

Each language has a script that Wurda uses when you name none. Old Norse has four, and Gothic has two. Name another one with `--pairing`; [`wurda profiles`](/docs/cli/profiles/) lists them all.

```console lines=2
$ wurda --lang non write ulfr
ᚢᛚᚠᚱ   ulfr   reconstructed (checked 2026.12.20-1)
Warning: Normalised Old Norse final r covers both the r rune and the palatal R (yr) rune. This uses r; type ʀ where the word had R.
…
```

```console lines=2
$ wurda --lang non --pairing non.younger-futhark.short-twig write ulfr
ᚢᛚᚠᚱ   ulfr   reconstructed (checked 2026.12.20-1)
Warning: Normalised Old Norse final r covers both the r rune and the palatal R (yr) rune. This uses r; type ʀ where the word had R.
…
```

```console lines=2
$ wurda --lang got write wulfs
𐍅𐌿𐌻𐍆𐍃   wulfs   reconstructed (checked 2026.12.20-1)
Warning: Needs a font with the Unicode Gothic block, such as Noto Sans Gothic.
…
```

## One word across languages

[`compare`](/docs/cli/compare/) takes words from different languages, and an entry lists its kin in the others under `Linked entries`.

```console
$ wurda compare gem-pro/wulfaz-1 non/ulfr-1 ang/wulf-1 got/wulfs-1
                *wulfaz            ulfr               wulf               wulfs
label           reconstructed      attested           attested           attested
runes           ᚹᚢᛚᚠᚨᛉ 6           ᚢᛚᚠᛦ 4             ᚹᚢᛚᚠ 4             𐍅𐌿𐌻𐍆𐍃 5
meaning         wolf               wolf               wolf               wolf (animal)
class           masculine, a-stem  masculine, a-stem  masculine, a-stem  masculine, a-stem
alliterates on  w                  u                  w                  -
rhymes on       -ulf- (0)          -ulfr- (0)         -ulf- (5)          -
attested in     -                  -                  -                  -
nominative      wulfaz             ulfr               wulf               wulfs
accusative      wulfą              ulf                wulf               wulf
genitive        wulfas, wulfis     ulfs               wulfes             wulfis
dative          wulfai             ulfi               wulfe              wulfa

Alliterate together on w: wulfaz, wulf

Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas
Based on RunesDB.de find data, Göttingen Academy of Sciences and Humanities in Lower Saxony (RuneS), CC BY-SA 4.0, https://zenodo.org/records/17531311
Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas
Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas
Based on RunesDB.de find data, Göttingen Academy of Sciences and Humanities in Lower Saxony (RuneS), CC BY-SA 4.0, https://zenodo.org/records/17531311
Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas
```

## Where the words come from

| Language | Sources |
| --- | --- |
| Proto-Germanic | English Wiktionary |
| Old Norse | English Wiktionary; Geir T. Zoëga, *A Concise Dictionary of Old Icelandic* (1910) |
| Old Gutnish | Hugo Pipping, *Guta lag och Guta saga jämte ordbok* (1905–1907), with the page and line of each form |
| Old English | English Wiktionary; J. R. Clark Hall, *A Concise Anglo-Saxon Dictionary* (2nd ed., 1916) |
| Old Frisian | English Wiktionary; Karl von Richthofen, *Altfriesisches Wörterbuch* (1840). His meanings are in German and stay as he wrote them. |
| Gothic | English Wiktionary |

[`wurda info`](/docs/cli/info/) prints the full credit lines and licences of the packs you have loaded.
