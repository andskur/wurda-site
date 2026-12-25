---
title: wurda search
description: Search the dictionary by English meaning, by headword or by any inflected form.
---

Finds words by their English meaning, by the headword, or by any form of the word.

```sh
wurda search [OPTIONS] [QUERY]
```

```console lines=4
$ wurda search sword --limit 4
*swerdą    gem-pro/swerda-1    noun, neuter, a-stem       sword   reconstructed
mēkijaz    gem-pro/mekijaz-1   noun, masculine, ja-stem   sword   attested
*wibraz    gem-pro/wibraz-1    noun, masculine, a-stem    sword   reconstructed
*brandaz   gem-pro/brandaz-1   noun, masculine, a-stem    sword   reconstructed
…
```

The columns are the word, its entry ID, its grammar, its meaning and its [label](/docs/start/labels/).

## It forgives spelling

You can leave out length marks, type `th` for `þ`, and make small typing mistakes:

```console lines=1
$ wurda search theubaz --limit 1
þeubaz   gem-pro/theubaz-1   noun, masculine, a-stem   thief   attested
…
```

An inflected form finds its word as well:

```console lines=1
$ wurda search swerdamaz
*swerdą   gem-pro/swerda-1   noun, neuter, a-stem   sword   reconstructed
…
```

## Only words from inscriptions

With `--attested-only` you can leave the query out and get a list of every attested word.

```console lines=4
$ wurda search --attested-only --limit 4
after        gem-pro/after-2        adposition                     after, behind                                attested
alhs         gem-pro/alhs-1         noun, masculine, root-s stem   shelter; building                            attested
aljamarkiz   gem-pro/aljamarkiz-1   adjective, i-stem              foreign (literally, “other-borderland-ed”)   attested
aljaz        gem-pro/aljaz-1        determiner, ja-stem            other, another, else                         attested
…
```

## Options

| Option | Standard | What it does |
| --- | --- | --- |
| `--mode MODE` | `auto` | `headword` searches only old words, `gloss` only English meanings, `auto` both |
| `--limit N` | 20 | How many results, 100 at most |
| `--no-typos` | off | Accept no typing mistakes in the headword |
| `--attested-only` | off | Show only words found in the loaded inscriptions |

A query can have up to 64 characters. No result is not an error: the exit code is 0.
