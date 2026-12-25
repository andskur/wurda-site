---
title: wurda profiles
description: List the sound, spelling and transliteration rules in Wurda.
---

Lists the sets of rules behind [`write`](/docs/cli/write/), [`read`](/docs/cli/read/) and [`translit`](/docs/cli/translit/). Works without data.

```console wrap
$ wurda profiles
Rule pack: 2026.12.6

Pairings
  gem-pro.elder-futhark   phon=gem-pro.wiktionary, orth=elder-futhark.early, translit=elder-futhark.standard   dir=ltr, sep=none   basis=convention (basis.gem-pro.elder-futhark)

Phonology profiles
  gem-pro.wiktionary   1.0.0   gem-pro   wiktionary-gem-pro

Orthography profiles
  elder-futhark.early   1.0.0   elder-futhark   jhsl-2015-0004, rundata

Transliteration profiles
  elder-futhark.standard   1.0.0   elder-futhark   -
```

A pairing joins a language and a script. It says which sounds the language has, how they are spelled in that script, and which Latin letters stand for the runes. You name a pairing with the global option `--pairing`.
