---
title: wurda alliterate
description: Find old Germanic words that alliterate with a word.
---

Finds words that alliterate: their stressed syllables begin with the same sound. This is what held old Germanic verse together.

```sh
wurda alliterate [OPTIONS] <WORD>
```

```console lines=6
$ wurda alliterate hildiz --pos noun --limit 5
Stave h- (hildiz)
*gahaitą   gem-pro/gahaita-1   noun, neuter, a-stem      pledge, vow, promise                 reconstructed   ga- skipped
*habą      gem-pro/haba-1      noun, neuter, a-stem      sea                                  reconstructed
*habą      gem-pro/haba-2      noun, neuter, a-stem      lift, lifting, elevation             reconstructed
*habanō    gem-pro/habano-1    noun, feminine, o-stem    harbour, haven                       reconstructed
*habilaz   gem-pro/habilaz-1   noun, masculine, a-stem   that which raises or lifts; lifter   reconstructed
…
```

The word you give does not have to be in the dictionary.

## How it decides

- Any vowel alliterates with any other vowel. Use `--same-vowel` for the same vowel only.
- *sp*, *st* and *sk* count as staves of their own.
- Unstressed prefixes such as *ga-* are skipped, because the stress falls after them. The last column says when that happened.
- Words from the same root are hidden. The summary counts them.

## Options

| Option | Standard | What it does |
| --- | --- | --- |
| `--pos POS` | all | Only these parts of speech, such as `noun,verb` |
| `--limit N` | 50 | How many results, 1,000 at most |
| `--same-vowel` | off | Vowels must be the same |
| `--norse` | off | Treat a *j* at the start as lost, as in Old Norse |
| `--no-prefix-skip` | off | Do not skip prefixes |
| `--same-root` | off | Show words from the same root too |
