---
title: wurda metre
description: Check a text, a file or an inscription against six old Germanic verse metres.
---

Checks whether a text is verse, line by line, against six old metres.

```sh
wurda metre [OPTIONS] [TEXT]
```

```console wrap lines=14
$ wurda metre "ek hlewagastiz holtijaz / horna tawido" --metre germanic_long_line
Source  composition
Language  gem-pro
Not found in lexicon: hlewagastiz, holtijaz, horna
Germanic long line (germanic_long_line): Fits
  Note (rhythm_not_judged): For early runic and Proto-Germanic texts, only alliteration is judged; rhythm and syllable weight were not judged (Marold 2011, p. 86). Alliteration alone does not prove verse, because short texts can alliterate by chance.
  Note (assumed_stressed): No part of speech given; assumed stressed: hlewagastiz, holtijaz, horna
  L1 on-verse: ek hlewagastiz holtijaz [8 raw / 7 res | staves: hlewagastiz(h), holtijaz(h)]
    - alliteration [pass] (staves_match): 2 stave(s) match head stave 'h'.
    - positions [unknown] (rhythm_not_judged): Rhythm and syllable weight are not judged for early runic and Proto-Germanic texts.
  L2 off-verse: horna tawido [5 raw / 4 res | staves: horna(h head)]
    - alliteration [pass] (head_stave_matched): Head stave 'h' on 'horna' matches the preceding line.
    - positions [unknown] (rhythm_not_judged): Rhythm and syllable weight are not judged for early runic and Proto-Germanic texts.
```

This is the text of the golden horn from Gallehus. Put ` / ` between lines, or use real line breaks. [The six metres](/docs/guides/metre/) explains the answers.

## Old Norse verse

Add `--lang non` for Old Norse. These lines are from *Hávamál*:

```console wrap lines=10
$ wurda --lang non metre --metre ljodahattr "Deyr fé / deyja frændr / deyr sjálfr it sama / ek veit einn / at aldri deyr / dómr um dauðan hvern"
Source  composition
Language  non
Ljóðaháttr (ljodahattr): Fits
  Note (assumed_stressed): No part of speech given; assumed stressed: Deyr, fé, deyja, frændr, deyr, sjálfr, sama, veit, einn, aldri, dómr, dauðan, hvern
  L1 on-verse: Deyr fé [2 syll | staves: Deyr(d)]
    - alliteration [pass] (staves_match): 1 stave(s) match head stave 'd'.
    - positions [pass] (positions_in_range): 2 syllables, expected 2-7.
  L2 off-verse: deyja frændr [3 syll | staves: deyja(d head)]
    - alliteration [pass] (head_stave_matched): Head stave 'd' on 'deyja' matches the preceding line.
    - positions [pass] (positions_in_range): 3 syllables, expected 2-7.
…
```

## A file or an inscription

```sh
wurda metre --file verse.txt
wurda metre --inscription "N KJ69" --metre germanic_long_line
```

Some inscriptions have several readings. Then you choose one with `--section`:

```console wrap fails
$ wurda metre --inscription "DR 261" --metre germanic_long_line
error: inscription 'DR 261' has multiple alternative readings (§AP, §AQ, §B); pass --section to choose one instead of joining them
```

## Options

| Option | What it does |
| --- | --- |
| `--file PATH` | Read the text from a UTF-8 file |
| `--inscription ID` | Check the published reading of an inscription |
| `--section LABEL` | Choose one reading, such as `AP` |
| `--metre NAME` | Check only this metre |
| `--list` | List the metres and stop |

A text can have up to 8,192 characters, 512 words and 64 lines.
