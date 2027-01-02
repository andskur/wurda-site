---
title: How metre is checked
description: The rules of all six metres in Wurda, with stress, syllable weight, line breaks, verdicts and scholarly sources.
---

[The six metres](/docs/guides/metre/) introduces them. This page gives the rules that the engine follows, and where they come from.

## The steps

1. **Prepare the text.** Other spellings are brought to one form, for example *ʀ* to *r* in Old Norse.
2. **Split it into words and syllables.** Every vowel or diphthong makes a syllable.
3. **Find the stressed words.**
4. **Split it into lines,** if you gave no line breaks.
5. **Test each line** against each metre: length, stresses, alliteration, rhyme and line end.
6. **Give a verdict** for each metre, with a reason for every miss.

## Which words are stressed

The first of these that applies decides:

1. A stress mark that you set yourself. This is possible in a program.
2. The part of speech. Nouns, adjectives and most verbs are stressed. For Proto-Germanic it comes from the dictionary.
3. The list of small words below. They are normally unstressed.
4. Otherwise the word counts as stressed, and the answer notes this as an assumption.

If a line has too few staves, a small word may be stressed after all, as poets sometimes did. The answer notes that too.

Small words in Proto-Germanic and in early inscriptions:

<!-- data:weak-words-gem-pro -->

| Group | Words | Source |
| --- | --- | --- |
| pronouns | ek, ik, me, mik, mez, þu, þū, þik, þez, sa, sō, þat, þai, þaim, þanz, iz, it, si, hiz, minino, mīnō, sīna | Sievers 1893, §27, pp. 45-46 |
| prepositions | an, ana, at, bi, in, af, uz, und, ubar, after, miþ, fur, furi | Sievers 1893, §28, p. 46 |
| conjunctions and particles | uh, jah, ak, ef, ni, nis, ne, en, þan, þau, swā, ok, uk | Sievers 1893, §28, p. 46; Marold 2011, p. 92 |

<!-- /data -->

And in Old Norse:

<!-- data:weak-words-non -->

| Group | Words | Source |
| --- | --- | --- |
| pronouns and determiners | ek, mik, mér, mín, þú, þik, þér, þín, hann, hon, hánum, honum, henni, hans, hennar, þat, þess, því, þeir, þær, þau, þeim, þeirra, sá, sú, sás, sús, hinns, hinn, hin, hit, it, en, in, inn, er, es, sér, sik, sín, sínn, sínum, þeimsi, þessum, þessi, þessa, vér, oss, ér, yðr, okkr, ykkr | Sievers 1893, §27, pp. 45-46 |
| prepositions | á, af, at, eða, eptir, frá, fyr, fyrir, í, með, ór, til, um, und, undir, við, yfir | Sievers 1893, §28, p. 46 |
| pronominal adverbs | þar, hér, þá, nú, svá | Sievers 1893, §26.3, p. 45 |
| conjunctions and particles | ok, en, enn, ef, né, at, þó, nema, sem, er, es, þvít, svát, þótt, heldr, of, um, ub | Sievers 1893, §28, p. 46 |
| auxiliaries | er, es, em, est, ert, váru, var, vas, vara, mun, munat, muntu, skal, skulu, kann, má, hefir, hefi, hafði, sé, vildi | Sievers 1893, §25, pp. 44-45 |

<!-- /data -->

## Heavy and light syllables

A stressed syllable is heavy if it has a long vowel or a diphthong, or if at least two consonants follow the vowel. Otherwise it is light.

A light stressed syllable and the unstressed one after it can fill one place in the line. This is called resolution. The answer always gives both counts: the syllables, and the positions after resolution.

In Old Norse, some pairs of words melt into one:

<!-- data:merged-non -->

| Two words | Counted as | Source |
| --- | --- | --- |
| sá er | sás | Finnur Jónsson 1892, p. 23; Sievers 1893, §60 Anm. 4, p. 94 |
| sá es | sás | Finnur Jónsson 1892, p. 23; Sievers 1893, §60 Anm. 4, p. 94 |
| sú er | sús | Finnur Jónsson 1892, p. 23 |
| þat er | þats | Finnur Jónsson 1892, p. 23 |
| því at | þvít | Finnur Jónsson 1892, p. 23 |
| svá at | svát | Finnur Jónsson 1892, p. 23; Sievers 1893, §60 Anm. 4, p. 94 |
| þó at | þótt | Finnur Jónsson 1892, p. 23 |

<!-- /data -->

## The metres

"Positions" are syllables after resolution. "Staves" are the words that alliterate.

### Germanic long line

Two half-lines, joined by alliteration. The first stressed word of the second half sets the sound, and one or two words in the first half answer it. For Proto-Germanic and early runic texts only this alliteration is judged, not the rhythm.

<!-- data:metre-germanic_long_line -->

| Line | Stresses | Positions | Staves | Stave stands | Rhyme | Line end |
| --- | --- | --- | --- | --- | --- | --- |
| First half-line | 1 to 3 | 2 to 8 | 1 to 2 | any stress | none | free |
| Second half-line | 1 to 3 | 2 to 8 | 1 | on the first stress | none | free |

Sources: Sievers 1893, §18.1, p. 36; Marold 2011, pp. 74-75, 86; Pettit 2023, p. 20 n. 26; Schipper 1910, §§21-23, 33-35, pp. 30-35, 46-54 (Old English).

<!-- /data -->

### Fornyrðislag

Four long lines, so eight half-lines, normally with four positions each. At least half of the half-lines must have four or fewer.

<!-- data:metre-fornyrdislag -->

| Line | Stresses | Positions | Staves | Stave stands | Rhyme | Line end |
| --- | --- | --- | --- | --- | --- | --- |
| First half-line | 2 to 3 | 3 to 5 | 1 to 2 | any stress | none | free |
| Second half-line | 2 to 3 | 3 to 5 | 1 | on the first stress | none | free |

Sources: Sievers 1893, §45.2-4, p. 68; §52, pp. 78-79; Pettit 2023, p. 3; p. 20 n. 26; Frog 2023, p. 10 n. 6; Frog 2024, p. 10.

<!-- /data -->

### Málaháttr

Built like fornyrðislag, but with five positions as the normal length. At least half of the half-lines must have five or more. When a stanza is evenly mixed, both metres fit, and the answer says so.

<!-- data:metre-malahattr -->

| Line | Stresses | Positions | Staves | Stave stands | Rhyme | Line end |
| --- | --- | --- | --- | --- | --- | --- |
| First half-line | 2 to 4 | 4 to 6 | 1 to 2 | any stress | none | free |
| Second half-line | 2 to 4 | 4 to 6 | 1 | on the first stress | none | free |

Sources: Sievers 1893, §49, pp. 71-72; §50.9, p. 78; §52, pp. 78-79; Finnur Jónsson 1892, p. 42; Pettit 2023, p. 3; p. 20 n. 26; Frog 2023, p. 10 n. 6.

<!-- /data -->

### Ljóðaháttr

Two half-stanzas. Each has one long line and then a full line that alliterates within itself. A full line does not end in a heavy syllable followed by an unstressed one. This is Bugge's rule.

<!-- data:metre-ljodahattr -->

| Line | Stresses | Positions | Staves | Stave stands | Rhyme | Line end |
| --- | --- | --- | --- | --- | --- | --- |
| First half-line | 2 to 3 | 2 to 7 | 1 to 2 | any stress | none | free |
| Second half-line | 2 to 3 | 2 to 7 | 1 | on the first stress | none | free |
| Full line | 2 to 4 | 3 to 8 | 2 to 4 | any stress | none | Bugge's rule |

Sources: Finnur Jónsson 1892, p. 10; Sievers 1893, §57, pp. 82-83; §195.1, pp. 232-233; Pettit 2023, p. 3; p. 20 n. 26; Frog 2023, p. 19; Frog 2024, p. 10.

<!-- /data -->

### Galdralag

Ljóðaháttr with at least one full line more, often an echo of the line before.

<!-- data:metre-galdralag -->

| Line | Stresses | Positions | Staves | Stave stands | Rhyme | Line end |
| --- | --- | --- | --- | --- | --- | --- |
| First half-line | 2 to 3 | 2 to 7 | 1 to 2 | any stress | none | free |
| Second half-line | 2 to 3 | 2 to 7 | 1 | on the first stress | none | free |
| Full line | 2 to 4 | 3 to 8 | 2 to 4 | any stress | none | Bugge's rule |

Sources: Finnur Jónsson 1892, pp. 10, 41-42; Sievers 1893, §57, pp. 82-83; §195.1, pp. 232-233; Pettit 2023, p. 3; Frog 2023, p. 19 n. 25; Frog 2024, p. 10.

<!-- /data -->

### Dróttkvætt

Eight lines in pairs, with six positions each. Every line ends in a stressed and an unstressed syllable. An odd line carries two staves, and the even line after it opens with the third. Odd lines have half rhyme, even lines full rhyme, and the second rhyme stands on the last syllable but one.

<!-- data:metre-drottkvaett -->

| Line | Stresses | Positions | Staves | Stave stands | Rhyme | Line end |
| --- | --- | --- | --- | --- | --- | --- |
| Odd lines | 2 to 4 | 6 | 2 | any stress | half or full | long, then short |
| Even lines | 2 to 4 | 6 | 1 | on the first stress | full | long, then short |

Sources: Finnur Jónsson 1892, pp. 28, 45; Sievers 1893, §60, pp. 93-95; Frog 2023, pp. 20-21, 23; O'Donoghue 2023; Pettit 2023, pp. 3-4.

<!-- /data -->

The earliest poets often left out the half rhyme in odd lines, so its absence gives "close" and not "does not fit". They also rhymed *a* with *ǫ*. That is accepted, with a note.

## From lines to a verdict

| Verdict | When |
| --- | --- |
| `fits` | Every rule is met |
| `close` | Only small misses, of a kind that old poems show too |
| `does_not_fit` | A main rule is broken: alliteration, line end, or the full rhyme in dróttkvætt |
| `cannot_tell` | The text is too short, or Wurda had to choose the line breaks |

There is no score. A number would look more exact than the rules are.

## How often does chance fit?

A test should fail most texts that are not verse. Wurda's tests feed it random and shuffled words with line breaks and count how many "fit" by accident:

| Metre | Texts that fit by chance |
| --- | --- |
| Germanic long line, two words in each half | 17 of 100 in Proto-Germanic, 15 of 100 in Old Norse |
| Germanic long line, three words in each half | 23 of 100 in Proto-Germanic, 27 of 100 in Old Norse |
| Fornyrðislag | 1 of 100 |
| Ljóðaháttr | 3 of 100 |
| Málaháttr, galdralag, dróttkvætt | 0 of 100 |

So a long line that "fits" is weak evidence on its own, and the answer says that alliteration alone does not prove verse. For the other metres, a fit means much more.

## What is not checked

Sievers' five types of half-line, word order, kennings, and rarer metres such as kviðuháttr and hrynhenda.

## Sources

- Eduard Sievers, *Altgermanische Metrik*, Halle 1893
- Finnur Jónsson, *Stutt íslenzk bragfræði*, Copenhagen 1892
- Edith Marold, "Vers oder nicht Vers?", *Futhark* 2, 2011
- Frog, studies on rhyme in dróttkvætt and on Old Norse metres, 2023 and 2024
- Heather O'Donoghue, "The Karlevi runestone", *Manuscript and Text Cultures* 2(1), 2023
- Edward Pettit, *The Poetic Edda: A Dual-Language Edition*, 2023
- Jackie Nordström, "Rökstenen som visdomsdikt", *Arkiv för nordisk filologi* 138, 2023

The [full rules with page numbers](https://github.com/wurdanet/wurda-prosody/blob/main/docs/verse.md) are in the engine's repository. All fields of an answer are in the [`metre` reference](/docs/reference/metre/).
