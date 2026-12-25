---
title: Word forms
description: How Wurda makes every form of a noun, adjective or verb, and how it finds the word behind a form.
---

A Proto-Germanic noun has up to twelve forms, and a verb has dozens. Wurda makes them from three things: the stem of the word, the endings of its class, and a short list of sound rules for the place where they meet.

```console
$ wurda forms swerdą
*swerdą, noun, neuter, a-stem (gem-pro/swerda-1)

               Singular           Plural
Nominative     swerdą             swerdō
Vocative       swerdą             swerdō
Accusative     swerdą             swerdō
Genitive       swerdas, swirdis   swerdǫ̂
Dative         swerdai            swerdamaz
Instrumental   swerdō             swerdamiz
```

## The class comes from the dictionary

Wurda does not guess how a word is inflected from its last letters. The dictionary entry names the class, such as `noun.a.n`: a noun, *a*-stem, neuter. The tables are on their own pages:

- [Nouns](/docs/engine/nouns/)
- [Adjectives](/docs/engine/adjectives/)
- [Verbs](/docs/engine/verbs/)

Pronouns, numerals and a few irregular verbs have no pattern. Their whole table is stored in the dictionary.

## Making a form

1. **Check.** The headword must end the way its class expects. Otherwise you get an error, not a wrong table.
2. **Take the stem.** *swerdą* loses *-ą* and leaves *swerd-*. A strong verb has four stems instead, and the dictionary gives them.
3. **Add each ending,** in a fixed order of cases, numbers and persons.
4. **Apply the sound rules** of the class.
5. **Apply the exceptions** that the dictionary has for this word.

Every form keeps its history. In JSON, `origin` says whether it was made by the rules, taken from an exception, set by hand or taken from Wiktionary, and `rules` lists the sound rules that changed it.

## Where stem and ending meet

*swerdą* has two genitives, *swerdas* and *swirdis*. In the second one the *i* of the ending turned the *e* of the stem into *i*. That is a sound rule, and these are all of them:

<!-- data:junction -->

| Rule | What it does | Example forms | Sources |
| --- | --- | --- | --- |
| `gem.raise-e` | Raise stem vowel e to i when the next syllable contains i, ī, or j. | *swirdis*, *birizi*, *biridi* | Wiktionary, Appendix:Proto-Germanic; Wiktionary, *swerdą*; Wiktionary, *beraną*; Ringe 2017 |
| `gem.sievers-ij` | Contract ij+i to long i across a stem-ending junction in heavy ja-stems. | *abnīs*, *hirdī*, *hirdīs* | Wiktionary, *abniją*; Wiktionary, *hirdijaz*; Ringe 2017 |
| `gem.vocalize-ji` | Vocalize post-consonantal j+i to i across a stem-ending junction in light ja-stems. | *hari*, *haris*, *kunis* | Wiktionary, *harjaz*; Wiktionary, *kunją*; Ringe 2017 |
| `gem.raise-e-verb` | Raise stem vowel e to i in strong verbs when the next syllable contains i, ī, or j. | *birizi*, *biridi*, *birid* | Wiktionary, Appendix:Proto-Germanic; Wiktionary, *beraną*; Ringe 2017 |
| `gem.raise-eu` | Raise stem diphthong eu to iu when the next syllable contains i, ī, or j. | *biudizi*, *biudidi*, *biudid* | Wiktionary, Appendix:Proto-Germanic; Wiktionary, *beudaną*; Ringe 2017 |
| `gem.wk1-long-i-cons` | Contract heavy weak class 1 i+i to long i before s or þ. | *abnīsi*, *abnīþi*, *abnīþ* | Wiktionary, `gem-conj-wk1`; Wiktionary, *abnijaną*; Ringe 2017 |
| `gem.wk1-long-i-end` | Contract heavy weak class 1 i+i to word-final long i in “you” form imperative. | *abnī* | Wiktionary, `gem-conj-wk1`; Wiktionary, *abnijaną*; Ringe 2017 |
| `gem.wk1-short-i-past` | Shorten heavy weak class 1 i+i to short i before dental preterite d. | *abnidǭ*, *abnidaz* | Wiktionary, `gem-conj-wk1`; Wiktionary, *abnijaną*; Ringe 2017 |
| `gem.past2s-labiovelar-gw` | Reduce stem-final gw+t to ht in the “you” form of strong pasts and preterite-presents. | *sanht* | Wiktionary, *singwaną*; Ringe 2017, §3.2.3 (obstruent+t clusters) and §4.3.3 (2sg preterite \*-t) |
| `gem.past2s-labiovelar-kw` | Reduce stem-final kw+t to ht in the “you” form of strong pasts and preterite-presents. | *waiht*, *wrasht* | Wiktionary, *wīkwaną*; Wiktionary, *wreskwaną*; Ringe 2017, §3.2.3 (obstruent+t clusters) and §4.3.3 (2sg preterite \*-t) |
| `gem.past2s-labiovelar-hw` | Reduce stem-final hw+t to ht in the “you” form of strong pasts and preterite-presents. | *saht* | Wiktionary, *sehwaną*; Ringe 2017, §3.2.3 (obstruent+t clusters) and §4.3.3 (2sg preterite \*-t) |
| `gem.past2s-cluster-sk` | Simplify stem-final sk+t to st in the “you” form of strong pasts and preterite-presents. | *last* | Wiktionary, *leskaną*; Ringe 2017, §3.2.3 (obstruent+t clusters) and §4.3.3 (2sg preterite \*-t) |
| `gem.past2s-cluster-st` | Simplify stem-final st+t to st in the “you” form of strong pasts and preterite-presents. | *brast* | Wiktionary, *brestaną*; Ringe 2017, §3.2.3 (obstruent+t clusters) and §4.3.3 (2sg preterite \*-t) |
| `gem.past2s-dental-d` | Spirantize stem-final d+t to st in the “you” form of strong pasts and preterite-presents. | *baust*, *baist* | Wiktionary, *beudaną*; Wiktionary, *bītaną*; Ringe 2017, §3.2.3 (obstruent+t clusters) and §4.3.3 (2sg preterite \*-t) |
| `gem.past2s-dental-t` | Spirantize stem-final t+t to st in the “you” form of strong pasts and preterite-presents. | *waist*, *mōst* | Wiktionary, *witaną*; Wiktionary, *mōtaną*; Ringe 2017, §3.2.3 (obstruent+t clusters) and §4.3.3 (2sg preterite \*-t) |
| `gem.past2s-dental-th` | Spirantize stem-final þ+t to st in the “you” form of strong pasts and preterite-presents. | *warst* | Wiktionary, *werþaną*; Ringe 2017, §3.2.3 (obstruent+t clusters) and §4.3.3 (2sg preterite \*-t) |
| `gem.past2s-velar-g` | Spirantize stem-final g+t to ht in the “you” form of strong pasts and preterite-presents. | *balht*, *maht* | Wiktionary, *belganą*; Wiktionary, *maganą*; Ringe 2017, §3.2.3 (obstruent+t clusters) and §4.3.3 (2sg preterite \*-t) |
| `gem.past2s-velar-k` | Spirantize stem-final k+t to ht in the “you” form of strong pasts and preterite-presents. | *eauht* | Wiktionary, *aukaną*; Ringe 2017, §3.2.3 (obstruent+t clusters) and §4.3.3 (2sg preterite \*-t) |
| `gem.past2s-labial-b` | Spirantize stem-final b+t to ft in the “you” form of strong pasts and preterite-presents. | *gaft* | Wiktionary, *gebaną*; Ringe 2017, §3.2.3 (obstruent+t clusters) and §4.3.3 (2sg preterite \*-t) |
| `gem.past2s-labial-p` | Spirantize stem-final p+t to ft in the “you” form of strong pasts and preterite-presents. | *gaskōft* | Wiktionary, *gaskapjaną*; Ringe 2017, §3.2.3 (obstruent+t clusters) and §4.3.3 (2sg preterite \*-t) |

<!-- /data -->

## Exceptions

An entry can change its own table in four ways: replace a form, add a second form, mark a form as missing, or give the whole table. In the text output, a missing form is a dash.

## Checked against Wiktionary

When a dictionary is built, the tables that Wurda makes are compared with the tables on Wiktionary, form by form. Differences are listed in a report, and an accepted difference needs a written reason. So the rules on these pages are tested on thousands of words.

## From a form back to its word

```console
$ wurda analyse swerdamaz
*swerdą   gem-pro/swerda-1   dative plural (Case=Dat|Number=Plur)   from the pack
```

First the dictionary's list of forms is searched. It holds every form of every entry, so for a known word the answer is exact, and `source` is `pack`.

If the form is not in the list, the endings are tried backwards:

1. Find every ending in every class that the form could have.
2. Take it off, and undo sound rules where they could have worked, two at most.
3. Build the headword that would belong to it.
4. Put longer endings first, and answers with fewer undone rules before others.

If the headword is in the dictionary, `source` is `analyser`. If not, it is `guess`. A guess tells you what the form could be, not that the word existed. This word is made up:

```console
$ wurda analyse blipamaz
*blipaną    -   1st person plural present indicative active (Mood=Ind|Number=Plur|Person=1|Tense=Pres|VerbForm=Fin|Voice=Act)   guess
*blipaz     -   dative plural (Case=Dat|Number=Plur)                                                                            guess
*blipą      -   dative plural (Case=Dat|Number=Plur)                                                                            guess
*blipamaz   -   accusative singular (Case=Acc|Number=Sing)                                                                      guess
*blipamaz   -   strong masculine nominative singular (Case=Nom|Gender=Masc|Number=Sing|Strength=Strong)                         guess
*blipamaz   -   nominative singular (Case=Nom|Number=Sing)                                                                      guess
*blipamaz   -   vocative singular (Case=Voc|Number=Sing)                                                                        guess
```

You get at most 20 answers of this kind.

## The names of the forms

A form is named by its features, in the notation of [Universal Dependencies](https://universaldependencies.org/u/feat/):

| Feature | Values |
| --- | --- |
| `Case` | `Nom`, `Voc`, `Acc`, `Gen`, `Dat`, `Ins` |
| `Number` | `Sing`, `Dual`, `Plur` |
| `Gender` | `Masc`, `Fem`, `Neut` |
| `Person` | `1`, `2`, `3` |
| `Mood` | `Ind`, `Sub`, `Imp` |
| `Tense` | `Pres`, `Past` |
| `Voice` | `Act`, `Pass` |
| `VerbForm` | `Fin`, `Inf`, `Part` |
| `Strength` | `Strong`, `Weak` |

`Case=Dat|Number=Plur` is the dative plural. `Strength` is Wurda's own addition, because Germanic adjectives have two sets of endings.
