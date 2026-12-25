---
title: wurda name
description: Build a two-part Proto-Germanic personal name from old name elements.
---

Builds a personal name from two parts, as in *Hlewagastiz*, the man who made the golden horn from Gallehus.

```sh
wurda name [OPTIONS] [FIRST] [SECOND]
```

```console wrap
$ wurda name hlewaz gastiz
Hlewagastiz  masculine, i-stem (like *gastiz)
attested  DR 12, gold horn, Gallehus, Sønderjylland, Denmark, Proto-Norse period, 375/400–460/470 (Imer 2007), carved: hlewagastiz
hlewa-   *hlewaz "fame"   attested first-part form (DR 12)
-gastiz  *gastiz "stranger, guest"   attested name ending
runes    ᚺᛚᛖᚹᚨᚷᚨᛊᛏᛁᛉ

Trace
  x l e w a g a s t i z   sounds from hlewagastiz
  eld.z                   z is written ᛉ; it never starts a word
  ᚺ ᛚ ᛖ ᚹ ᚨ ᚷ ᚨ ᛊ ᛏ ᛁ ᛉ   letters

Paradigm
               Singular      Plural
Nominative     hlewagastiz   hlewagastīz
Vocative       hlewagasti    hlewagastīz
Accusative     hlewagastį    hlewagastinz
Genitive       hlewagastīz   hlewagastijǫ̂
Dative         hlewagastī    hlewagastimaz
Instrumental   hlewagastī    hlewagastimiz

Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas
```

The second line tells you how the name is known: `attested`, `known`, `new` or `guessed`. [How names are built](/docs/guides/names/) explains these and the rules behind them.

## Women's names

Some endings are feminine by nature, such as *-hildiz*, "battle". For others, `--female` changes the ending by rule and tells you so:

```console wrap lines=5
$ wurda name ansuz wulfaz --female
Ansuwulfō  feminine, ō-stem (like *wulfō)
warning  guessed feminine ending '-wulfō' (noun.o.f) from '-wulfaz' (noun.a.m) by rule 'gem.name.female.a'; Follows strong a/o adjective gender switch (-wulfaz -> -wulfō).
guessed
ansu-    *ansuz "deity, god"   attested first-part form
-wulfō   *wulfaz "wolf"   guessed by rule gem.name.female.a
…
```

## Which parts can I use?

```console wrap lines=12
$ wurda name --elements
Name elements (gem-pro, 42 first, 25 second)

First elements
  agi-         gem-pro/agjo-1           *agjō           "edge, corner"
  albi-        gem-pro/albiz-1          *albiz          "elf"
  ala-         gem-pro/allaz-1          *allaz          "all"
  amala-       gem-pro/amala-1          *amalą          "hard work, toil, struggle"
  anu-         gem-pro/ano-1            *anô            "ancestor; forefather"
  ansu-        gem-pro/ansuz-1          *ansuz          "deity, god"
  arnu-        gem-pro/arnuz-1          *arnuz          "eagle"
  aþala-       gem-pro/athalaz-1        *aþalaz         "noble"
  auda-        gem-pro/audaz-1          *audaz          "wealth, riches"
…
```

## Options

| Option | What it does |
| --- | --- |
| `--female` | Make a woman's name |
| `--elements` | List the known first and second parts |
