---
title: wurda rhyme
description: Find words that rhyme the Old Norse way, with full or half rhyme.
---

Finds words that rhyme the way Norse court poets rhymed. This rhyme, *hending*, sits inside the line and looks at the stressed syllable, not at the end of the word.

```sh
wurda rhyme [OPTIONS] <WORD>
```

## Full rhyme

*Aðalhending*: the same vowel and the same consonants after it.

```console lines=6
$ wurda rhyme harjaz --limit 5
Rhyme -arj- (aðalhending)
*andaswarjaną   gem-pro/andaswarjana-1   verb, weak class 1                to answer                      reconstructed   anda- skipped
*arjaną         gem-pro/arjana-1         verb, strong class 7, j-present   to plough/plow                 reconstructed
*arjaz          gem-pro/arjaz-1          adjective, ja-stem                distinguished, esteemed        reconstructed
*arjōstaz       gem-pro/arjostaz-1       adjective, a-stem                 superlative degree of *arjaz   reconstructed
*arjōzô         gem-pro/arjozo-1         adjective, in-stem                comparative degree of *arjaz   reconstructed
…
```

## Half rhyme

*Skothending*: the same consonants after a different vowel.

```console lines=6
$ wurda rhyme harjaz --half --limit 5
Rhyme -rj- (skothending)
*burjaną     gem-pro/burjana-1     verb, weak class 1         to lift up; levy    reconstructed
*gaburjaną   gem-pro/gaburjana-1   verb, weak class 1         to be due; beseem   reconstructed   ga- skipped
*hurją       gem-pro/hurja-1       noun, neuter, ja-stem      burning coal        reconstructed
*hurjaz      gem-pro/hurjaz-1      noun, masculine, ja-stem   burning coal        reconstructed
*spurjaną    gem-pro/spurjana-1    verb, weak class 1         to feel, touch      reconstructed
…
```

## Options

| Option | Standard | What it does |
| --- | --- | --- |
| `--half` | off | Half rhyme instead of full rhyme |
| `--loose` | off | Ignore vowel length and compare only the first consonant after the vowel |
| `--pos POS` | all | Only these parts of speech, such as `noun,verb` |
| `--limit N` | 50 | How many results, 1,000 at most |
| `--no-prefix-skip` | off | Do not skip unstressed prefixes |
| `--same-root` | off | Show words from the same root too |
