---
title: wurda poem
description: "List the rune poems, or show one of them in full with its translation."
---

Lists the rune poems, or prints one. It needs the [rune pack](/docs/start/data/).

```sh
wurda poem [OPTIONS] [POEM]
```

Without a name it lists the five poems:

```console wrap
$ wurda poem
abecedarium-nordmannicum: Abecedarium Nordmannicum (Hybrid Old Norse, Old Saxon, and Old High German, 9th century, 11 stanzas, script younger-futhark.long-branch)
icelandic: Icelandic Rune Poem (Old Icelandic, late 15th century (earliest manuscript AM 687 d 4to), 16 stanzas, script medieval-runes)
norwegian: Norwegian Rune Poem (Old Norwegian, late 12th or early 13th century (per Wimmer 1887, p. 276), 16 stanzas, script medieval-runes)
old-english: Old English Rune Poem (Old English, late 10th or early 11th century (manuscript destroyed 1731; printed 1705), 29 stanzas, script anglo-frisian-futhorc)
swedish: Swedish Rune Poem (Early Modern Swedish, 1600 (Granius letter); 1685 (Stiernhielm Anticluverius), 19 stanzas, script medieval-runes)
licence: CC BY-SA 4.0 for curated poems, meanings, kennings, and notes; EXCEPT swedish (en) translation (© Nordic Animism. Used with permission. Not covered by this repository's licence.).
```

With a name it prints the whole poem:

```console wrap lines=9
$ wurda poem norwegian
Norwegian Rune Poem (medieval-runes)
Old Norwegian · late 12th or early 13th century (per Wimmer 1887, p. 276) · Norway (possibly western Norway, per Bugge cited in Wimmer 1887, pp. 279-280)

1. ᚠ [norwegian.1]
  printed (Wimmer 1887, p. 276 (rune stands for opening word fé)): vældr frænda róge; / føðesk ulfr í skóge.
  normalised: Fé vældr frænda rógi; føðisk ulfr í skógi.
  en [reviewed_wurda_translation]: Wealth brings conflict among kinsfolk; the wolf grows up in the forest.
  variant (A, B): frenda (A, B) for frænda
2. ᚢ [norwegian.2]
…
```

The translations of the Old English, Norwegian and Icelandic poems were made for Wurda and reviewed. A line that the translator was unsure about is marked as uncertain.
