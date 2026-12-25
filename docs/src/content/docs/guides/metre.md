---
title: The six metres
description: The old Germanic verse metres that Wurda checks, what its verdicts mean, and where its limits are.
---

Old Germanic verse is built on stress and alliteration. Wurda checks a text against six metres, and explains its verdict line by line. It never gives a single score.

## The metres

| Name | Metre | What it is |
| --- | --- | --- |
| `germanic_long_line` | Germanic long line | Two half-lines joined by alliteration |
| `fornyrdislag` | Fornyrðislag | The metre of the Eddic stories, eight short half-lines |
| `malahattr` | Málaháttr | Like fornyrðislag, with longer half-lines |
| `ljodahattr` | Ljóðaháttr | The metre of wisdom and dialogue, such as *Hávamál* |
| `galdralag` | Galdralag | Ljóðaháttr with at least one full line more |
| `drottkvaett` | Dróttkvætt | The strict metre of the court poets, with rhyme inside the lines |

## The verdicts

| In text | In JSON | Meaning |
| --- | --- | --- |
| Fits | `fits` | Every rule that was checked is met |
| Close | `close` | Small misses |
| Does not fit | `does_not_fit` | A main rule is broken |
| Cannot tell | `cannot_tell` | There is not enough to decide |

A text shorter than a stanza can get "Fits so far". Below the verdict, each line shows its syllables, its staves and its rhymes, with `pass`, `miss` or `unknown` for each rule.

## Proto-Germanic texts

Only the long line belongs to this period, so it comes first. For such early texts Wurda judges the alliteration alone and leaves the rhythm open. Short texts can alliterate by chance, so alliteration does not prove that a text is verse.

The five Norse metres are later. Wurda checks them too, and marks the result as modern use.

## Stress and parts of speech

Alliteration depends on which words are stressed. With the dictionary loaded, Wurda looks up each word. It lists words that it does not find, and treats them as stressed. Small words such as pronouns stay unstressed.

## Line breaks matter

If you leave them out, Wurda looks for a division that could work. Even when it finds one, the verdict is "Cannot tell", because it made the division itself.

Published readings of inscriptions have no verse lines, so the same holds for `--inscription`.

## Suggestions

When a stave or a rhyme is missing in a Proto-Germanic text, the answer ends with a command that finds words that would fit, such as `wurda alliterate`.

## In a program

`metre` in the [libraries](/docs/code/overview/) also takes a list of words. Each word can have an entry ID, a stress mark and a line break after it.
