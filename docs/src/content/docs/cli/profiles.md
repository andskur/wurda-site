---
title: wurda profiles
description: List the sound, spelling and transliteration rules in Wurda.
---

Lists the sets of rules behind [`write`](/docs/cli/write/), [`read`](/docs/cli/read/) and [`translit`](/docs/cli/translit/). Works without data.

```console wrap
$ wurda profiles
Rule pack: 2026.12.13

Pairings
  gem-pro.elder-futhark             phon=gem-pro.wiktionary, orth=elder-futhark.early, translit=elder-futhark.standard                     dir=ltr, sep=none   basis=convention (basis.gem-pro.elder-futhark)
  got.elder-futhark                 phon=got.wiktionary, orth=elder-futhark.gothic, translit=elder-futhark.standard                        dir=ltr, sep=none   basis=convention (basis.got.elder-futhark)
  got.gothic                        phon=got.wiktionary, orth=gothic, translit=gothic.standard                                             dir=ltr, sep=none   basis=inscriptions (basis.got.gothic)
  non.medieval-runes                phon=non.wiktionary, orth=medieval-runes, translit=medieval-runes.standard                             dir=ltr, sep=none   basis=inscriptions (basis.non.medieval-runes)
  non.younger-futhark.long-branch   phon=non.wiktionary, orth=younger-futhark.long-branch, translit=younger-futhark.long-branch.standard   dir=ltr, sep=none   basis=inscriptions (basis.non.younger-futhark.long-branch)
  non.younger-futhark.short-twig    phon=non.wiktionary, orth=younger-futhark.short-twig, translit=younger-futhark.short-twig.standard     dir=ltr, sep=none   basis=inscriptions (basis.non.younger-futhark.short-twig)
  non.younger-futhark.staveless     phon=non.wiktionary, orth=younger-futhark.staveless, translit=younger-futhark.staveless.standard       dir=ltr, sep=none   basis=inscriptions (basis.non.younger-futhark.staveless)
  ang.futhorc                       phon=ang.wiktionary, orth=futhorc.old-english, translit=anglo-frisian-futhorc.standard                 dir=ltr, sep=none   basis=inscriptions (basis.ang.futhorc)
  ofs.anglo-frisian-futhorc         phon=ofs.wiktionary, orth=futhorc.old-frisian, translit=anglo-frisian-futhorc.standard                 dir=ltr, sep=none   basis=convention (basis.ofs.anglo-frisian-futhorc)

Phonology profiles
  ang.wiktionary       1.0.0   ang       wiktionary-ang, runes-find-data
  gem-pro.wiktionary   1.0.0   gem-pro   wiktionary-gem-pro
  got.wiktionary       1.0.0   got       wiktionary-got, braune-1883
  non.wiktionary       1.0.0   non       wiktionary-non, rundata
  ofs.wiktionary       1.0.0   ofs       wiktionary-ofs, richthofen-1840, runes-find-data

Orthography profiles
  elder-futhark.early           1.0.0   elder-futhark                 jhsl-2015-0004, rundata
  elder-futhark.gothic          1.0.0   elder-futhark                 runes-lido-2025
  futhorc.old-english           1.0.0   anglo-frisian-futhorc         runes-find-data, page-1984
  futhorc.old-frisian           1.0.0   anglo-frisian-futhorc         runes-find-data
  gothic                        1.0.0   gothic                        braune-1883, wikipedia-gothic-alphabet
  medieval-runes                1.0.0   medieval-runes                rundata, unicode-runic
  younger-futhark.long-branch   1.0.0   younger-futhark.long-branch   rundata, unicode-runic, unicode-l2-24-129
  younger-futhark.short-twig    1.0.0   younger-futhark.short-twig    rundata, unicode-runic, unicode-l2-24-129
  younger-futhark.staveless     1.0.0   younger-futhark.staveless     rundata, babelstone-staveless, unicode-l2-24-129

Transliteration profiles
  anglo-frisian-futhorc.standard         1.0.0   anglo-frisian-futhorc         -
  elder-futhark.standard                 1.0.0   elder-futhark                 -
  gothic.standard                        1.0.0   gothic                        -
  medieval-runes.standard                1.0.0   medieval-runes                -
  younger-futhark.long-branch.standard   1.0.0   younger-futhark.long-branch   -
  younger-futhark.short-twig.standard    1.0.0   younger-futhark.short-twig    -
  younger-futhark.staveless.standard     1.0.0   younger-futhark.staveless     -
```

A pairing joins a language and a script. It says which sounds the language has, how they are spelled in that script, and which Latin letters stand for the runes. You name a pairing with the global option `--pairing`.
