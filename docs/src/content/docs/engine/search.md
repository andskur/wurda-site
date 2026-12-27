---
title: Search
description: How Wurda finds words by headword, English meaning or inflected form, how it forgives typing errors, and how it sorts.
---

One search box covers three kinds of questions: a Proto-Germanic word, an English meaning, and an inflected form.

```console wrap
$ wurda search "to carry" --limit 4
*bērō     gem-pro/bero-2     noun, feminine, o-stem     that which bears or carries; stretcher, bier   reconstructed
*burô     gem-pro/buro-1     noun, masculine, an-stem   bearer; one who carries or brings              reconstructed
*beraną   gem-pro/berana-1   verb, strong class 4       to carry, to bear                              reconstructed
*weganą   gem-pro/wegana-1   verb, strong class 5       to move, to carry                              reconstructed
4 results (truncated). Data: English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022), CC BY-SA 4.0; J. R. Clark Hall, A Concise Anglo-Saxon Dictionary (2nd ed., 1916), public domain text; Wurda contributors; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contributors, CC BY-SA 4.0; Hugo Pipping, Guta lag och Guta saga jämte ordbok (Copenhagen, 1905-1907), public domain; English meanings translated from Pipping's Swedish by Wurda contributors, CC BY-SA 4.0; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022), CC BY-SA 4.0; Geir T. Zoëga, A Concise Dictionary of Old Icelandic (Oxford: Clarendon Press, 1910, public domain; scans by Sean Crist for the Germanic Lexicon Project; digital text via Northvegr, Tim Stridmann, and old-icelandic-zoega 1.2.5; no licence stated for the digital text); Wurda contributors; Karl von Richthofen, Altfriesisches Wörterbuch (1840), Public Domain; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contributors, CC BY-SA 4.0; Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas; Based on RunesDB.de find data, Göttingen Academy of Sciences and Humanities in Lower Saxony (RuneS), CC BY-SA 4.0, https://zenodo.org/records/17531311; Wurda rune-lore contributors (CC BY-SA 4.0); swedish (en) translation: Nordic Animism (Rune Hjarnø Rasmussen) (© Nordic Animism. Used with permission. Not covered by this repository's licence.).
```

## Accents don't matter

Before anything is compared, both sides are made plain:

- Accents, macrons and hooks fall away: *ō*, *ô* and *ǭ* are all `o`.
- *þ* becomes `th`, *ƕ* becomes `hw`, *æ* becomes `ae`.
- Asterisks and hyphens are dropped, and capitals become small letters.

So `thurisaz` finds *\*þurisaz*, and `swerda` finds *\*swerdą*.

## Where it looks

| Scope | Searches |
| --- | --- |
| `auto` | Headwords, English meanings and inflected forms |
| `headword` | Headwords only |
| `gloss` | English meanings only |

If you type a letter that only Proto-Germanic has, such as *þ* or *ą*, or start with an asterisk, `auto` leaves the English meanings out.

In meanings, small words such as "a", "to", "the" and "of" are ignored, and singular and plural count as the same.

## How matches are sorted

| Match | Score | In JSON |
| --- | --- | --- |
| The headword is the same | 1000 | `headword` |
| It is the whole first meaning | 900 | `gloss` |
| It is another whole meaning | 850 | `gloss` |
| The headword begins with it | 700, less 1 for each further letter, at least 600 | `headword_prefix` |
| All words stand in one meaning | 600 | `gloss` |
| It is an inflected form | 550 | `form` |
| One typing error away | 500 | `headword_typo` |
| Two typing errors away | 400 | `headword_typo` |

With the same score, the shorter headword comes first, and then the order of the IDs. Every match tells you in `matched` why it was found, so you can show it to your readers.

## Typing errors

A missing, extra or wrong letter is forgiven once you have typed at least four letters. From eight letters on, two errors are forgiven.

```console wrap
$ wurda search wulfax
*wulfaz   gem-pro/wulfaz-1   noun, masculine, a-stem   wolf   reconstructed
1 result. Data: English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022), CC BY-SA 4.0; J. R. Clark Hall, A Concise Anglo-Saxon Dictionary (2nd ed., 1916), public domain text; Wurda contributors; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contributors, CC BY-SA 4.0; Hugo Pipping, Guta lag och Guta saga jämte ordbok (Copenhagen, 1905-1907), public domain; English meanings translated from Pipping's Swedish by Wurda contributors, CC BY-SA 4.0; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022), CC BY-SA 4.0; Geir T. Zoëga, A Concise Dictionary of Old Icelandic (Oxford: Clarendon Press, 1910, public domain; scans by Sean Crist for the Germanic Lexicon Project; digital text via Northvegr, Tim Stridmann, and old-icelandic-zoega 1.2.5; no licence stated for the digital text); Wurda contributors; Karl von Richthofen, Altfriesisches Wörterbuch (1840), Public Domain; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contributors, CC BY-SA 4.0; Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas; Based on RunesDB.de find data, Göttingen Academy of Sciences and Humanities in Lower Saxony (RuneS), CC BY-SA 4.0, https://zenodo.org/records/17531311; Wurda rune-lore contributors (CC BY-SA 4.0); swedish (en) translation: Nordic Animism (Rune Hjarnø Rasmussen) (© Nordic Animism. Used with permission. Not covered by this repository's licence.).
```

You can switch this off with `--no-typos`, or `typos: false` in a program.

## Inflected forms

The dictionary has an index of all its forms, so a word is found from any of its cases:

```console wrap
$ wurda search wulfamaz
*wulfaz   gem-pro/wulfaz-1   noun, masculine, a-stem   wolf   reconstructed
1 result. Data: English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022), CC BY-SA 4.0; J. R. Clark Hall, A Concise Anglo-Saxon Dictionary (2nd ed., 1916), public domain text; Wurda contributors; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contributors, CC BY-SA 4.0; Hugo Pipping, Guta lag och Guta saga jämte ordbok (Copenhagen, 1905-1907), public domain; English meanings translated from Pipping's Swedish by Wurda contributors, CC BY-SA 4.0; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022), CC BY-SA 4.0; Geir T. Zoëga, A Concise Dictionary of Old Icelandic (Oxford: Clarendon Press, 1910, public domain; scans by Sean Crist for the Germanic Lexicon Project; digital text via Northvegr, Tim Stridmann, and old-icelandic-zoega 1.2.5; no licence stated for the digital text); Wurda contributors; Karl von Richthofen, Altfriesisches Wörterbuch (1840), Public Domain; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contributors, CC BY-SA 4.0; Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas; Based on RunesDB.de find data, Göttingen Academy of Sciences and Humanities in Lower Saxony (RuneS), CC BY-SA 4.0, https://zenodo.org/records/17531311; Wurda rune-lore contributors (CC BY-SA 4.0); swedish (en) translation: Nordic Animism (Rune Hjarnø Rasmussen) (© Nordic Animism. Used with permission. Not covered by this repository's licence.).
```

To learn which case it is, use [`wurda analyse`](/docs/cli/analyse/).

## Only words found in inscriptions

`--attested` keeps the words that stand on an object in a loaded inscription pack. With an empty query you get the whole list.

## Limits

A query can have 64 characters. You get 20 matches, or up to 100 if you ask. A very short query can match thousands of words. Then only a fixed number of them is looked at, and `truncated` says that there may be more.

All fields are in the [`search` reference](/docs/reference/search/).
