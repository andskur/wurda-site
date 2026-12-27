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

## Old Norse order and spelling variants

For Old Norse (`--lang non`), English searches order meanings in five steps:

1. The exact meaning at the start of the entry.
2. The exact meaning in one of the next few meanings.
3. The exact meaning later in the entry, or a short meaning that contains the query.
4. Other English text outside brackets and Old Norse example sentences.
5. Matches only inside brackets or Old Norse example sentences.

Brackets, final full stops, and a leading `to`, `a`, `an`, or `the` are ignored when meanings are compared. Inside one step, Old Norse comes before Old Gutnish, words in both Wiktionary and Zoëga come before words in only one, common entries come before poetic, alternative, or reconstructed ones, and larger entries come first. Another language can turn this order on by adding its code to `RANKED_GLOSS_LANGUAGES` in `wurda-lexicon`. Proto-Germanic and Gothic results do not change.

```console lines=5
$ wurda --lang non search king --limit 5
konungr    non/konungr-1       noun, masculine, a-stem      a king                          attested
gramr      non/gramr-2         noun, masculine, i1-stem     king, warrior                   attested
dǫglingr   non/doglingr-1      noun, masculine              king, descendent of King Dag.   attested
cunungr    gmq-ogt/cunungr-1   noun, masculine              king                            attested (Old Gutnish)
dróttinn   non/drottinn-1      noun, masculine, a-nn-stem   a king, chief, heathen priest   attested
…
```

Old Norse headword and form searches also try common spelling variants without changing the data packs:

- `œ`, `ø` (including `ǿ`), and typed `oe` match each other (`ö` still matches `ǫ`).
- `ft` and `pt` match each other (for example `loft` finds `lopt`, `gift` finds `gipt`, `skrift` finds `skript`, and `kraft` finds `kraptr`).
- Initial `ó-` and `ú-` swap for the negative prefix when the typed word is at least 4 letters long and starts with accented `ó` or `ú`.

Exact matches always come first, then variant matches (`headword_variant` in JSON), then typo matches.

```console lines=1
$ wurda --lang non search ólíkr --no-typos --limit 1
úlíkr   non/ulikr-1   adjective   unlike, different   attested
…
```

```console lines=3
$ wurda --lang non search loft --no-typos --limit 3
lopt       non/lopt-1       noun, neuter             attic                 attested
lopthús    non/lopthus-1    noun, neuter, a-stem     ‘loft-chamber’.       attested
loptdyrr   non/loptdyrr-1   noun, feminine, c-stem   the door to a lopt.   attested
…
```

```console lines=3
$ wurda --lang non search dœmi --no-typos --limit 3
dǿmi     non/doemi-1     noun, neuter, ja-stem        proof, reason                  attested
dœma     non/doema-1     verb, weak class 1.long      alternative spelling of dǿma   attested
dœming   non/doeming-2   noun, feminine, o-ing-stem   judgement.                     attested
…
```

## Only words from inscriptions

With `--attested-only` you can leave the query out and get a list of every attested word.

```console lines=4
$ wurda search --attested-only --limit 4
-dōmaz       gem-pro/domaz-1        other                          Forms nouns denoting the condition or state of the suffixed word.   attested
after        gem-pro/after-2        adposition                     after, behind                                                       attested
alhs         gem-pro/alhs-1         noun, masculine, root-s stem   shelter; building                                                   attested
aljamarkiz   gem-pro/aljamarkiz-1   adjective, i-stem              foreign (literally, “other-borderland-ed”)                          attested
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
