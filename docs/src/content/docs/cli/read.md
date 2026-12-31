---
title: wurda read
description: Read Elder Futhark runes into Latin letters and find the words they may stand for.
---

Turns runes into Latin letters, then looks for words that fit.

```sh
wurda read [OPTIONS] <RUNES>
```

```console
$ wurda read ᚺᛁᛚᛞᛁᛉ
hildiz
  *hildiz   gem-pro/hildiz-1   nominative singular                                     rune key
  *hildīz   gem-pro/hildiz-1   nominative plural, vocative plural, genitive singular   rune key
  (18 unverified expansions hidden; pass --all to show)
```

Runes do not show vowel length, and early carvers left some sounds out, so one spelling can stand for several forms. Wurda ranks readings from inscriptions and from the dictionary first. Guesses that nothing confirms stay hidden until you add `--all`.

## Letters only

With `--pairing none` it only converts the letters. This needs no data pack.

```console
$ wurda --pairing none read ᚺᚨᚱᛃᚨ
harja
```

## Options

| Option | Standard | What it does |
| --- | --- | --- |
| `--max N` | 20 | Most suggestions for each word, up to 50 |
| `--all` | off | Show unconfirmed guesses too |

You can read up to 16 words at once, each with up to 64 runes. Zero-width joiners (U+200D) from pasted bindrunes are ignored, so ᛆ U+200D ᚱ gives the same result as ᛆᚱ.
