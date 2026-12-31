---
title: wurda inscription
description: Show one runic inscription with its object, find place, date, runes, transliteration and translation.
---

Shows one inscription in full. It needs an [inscription pack](/docs/start/data/).

```sh
wurda inscription [OPTIONS] <SIGNUM_OR_ID>
```

Give it the signum, which is the number scholars use for the object, or its ID in lower case, such as `dr-12`.

## An inscription from Scandinavia

```console wrap
$ wurda inscription "DR 12"
DR 12 (DR 12 †U)  [L 1892, KJ 43, DK SJy 60]
Object: horn, gold, lost
Find place: Gallehus, Møgeltønder sn, Lø hd, Sønderjylland, Denmark
Dating: Proto-Norse period, 375/400–460/470 (Imer 2007)
Transliteration: [ek hlewagastiz ÷ holtijaz ÷ horna ÷ tawido ÷]
Runes: ᛖᚲ ᚺᛚᛖᚹᚨᚷᚨᛊᛏᛁᛉ ᚺᛟᛚᛏᛁᛃᚨᛉ ᚺᛟᚱᚾᚨ ᛏᚨᚹᛁᛞᛟ
Normalisation (National Old Nordic): Ek "Hlewagastiz "Holtijaz horna tawido.
Normalisation (Old West Norse): Ek "Hlewagastiz "Holtijaz horna tawido.
Translation (English): I Hlewagastiz Holtijaz (of Holt, Holti's son) made the horn.
Linked tokens
  [ek -> gem-pro/ek-1 (direct, sources_agree)
  hlewagastiz -> gem-pro/hlewaz-1 (compound in hlewagastiz, sources_agree)
  horna -> gem-pro/hurna-1 (direct, sources_agree)
  tawido -> gem-pro/tawjana-1 (direct, sources_agree)
Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas
```

This is the golden horn from Gallehus. The two normalisations are the source's own. The linked tokens show which dictionary entries the words belong to.

Where Rundata marks a bindrune with `^` between two rune letters, the output writes U+200D (zero-width joiner) between them. Fonts with bindrune shapes draw the pair as one sign; other fonts show the runes side by side. Staveless finds omit the joiner.

## An inscription from the continent

```console wrap lines=12
$ wurda inscription SG-9
SG-9 (ID 143)  [KJ142, O14]
Title: Bad Ems, bow brooch
Region: South Germanic (SG)
Object: personal adornment, silver
Find place: Bad Ems
Coordinates: 50.3333, 7.7000
Location: Römisch-Germanisches Museum
Dating: 560–585
Transliteration: madali(1?) |
ubada |
Runes [A]: ᛗᚨᛞᚨᛚᛁ… (rendering of the reading)
Runes [A]: ᚢᛒᚨᛞᚨ (rendering of the reading)
…
```

These records come from the RuneS project. Their notes are in German. The runes are Wurda's rendering of the published reading, and the output says so.

[The map on the front page](/#finds) shows where the finds were made.
