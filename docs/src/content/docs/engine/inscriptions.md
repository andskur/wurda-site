---
title: Inscriptions and evidence
description: What Wurda stores about each inscription, and how a word on a stone is linked to a word in the dictionary.
---

A dictionary of reconstructed words needs proof. The inscription packs hold the real objects: what is written on them, where they were found, how old they are, and which dictionary words they carry.

```console wrap
$ wurda inscription "DR 207"
DR 207 (DR 207 U)  [KJ 26, DK Fyn 19]
Object: comb, bone
Find place: Vimose, Næsbyhoved Broby sn, Odense hd, Fyn, Denmark
Location: Nationalmuseet (22657)
Dating: Proto-Norse period, ca 160 (Imer 2007)
Transliteration: harja
Runes: ᚺᚨᚱᛃᚨ
Normalisation (National Old Nordic): "Harja.
Normalisation (Old West Norse): "Harja.
Translation (English): Harja.
Linked tokens
  harja -> gem-pro/harjaz-1 (direct, sources_agree)
Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas
```

## Six collections

| Collection | Source | Finds | Licence |
| --- | --- | --- | --- |
| `scandinavia` | Scandinavian Runic-text Database, Uppsala University | 278, the early runes | ODbL 1.0 |
| `viking-age` | Scandinavian Runic-text Database | 3,400 | ODbL 1.0 |
| `medieval` | Scandinavian Runic-text Database | 2,462 | ODbL 1.0 |
| `gotland-medieval` | Scandinavian Runic-text Database | 302, from Gotland | ODbL 1.0 |
| `continental` | RunesDB.de, Göttingen Academy | 155, from Germany, Frisia and their neighbours | CC BY-SA 4.0 |
| `old-english` | RunesDB.de, Göttingen Academy | 93, from England | CC BY-SA 4.0 |

They are separate files, because the two licences can't be combined in one, and so that you load only the ages you need. Each answer says which collection it comes from, and with which credit line.

## What is stored

| Part | Content |
| --- | --- |
| Number | The usual number, such as `DR 207`, with other numbers for the same object |
| Object | The kind of object and its material |
| Place | Where it was found, with coordinates if they are known, and where it is kept |
| Date | The text of the source, and the years as numbers where possible |
| Reading | The text in Latin letters as the source has it, and in runes |
| Sides and lines | Longer texts are divided, and damaged places are marked |
| Translation | If the source has one |
| Words | Each word, with links to the dictionary |

Some editors read an object differently. When a source gives several readings, you get them all.

## How a word gets its link

A link says: this word on this object is that word in the dictionary. It makes the entry *attested*, so it has to be right. There are two ways to earn it:

| `basis` | Meaning |
| --- | --- |
| `sources_agree` | Two independent sources say the same: the inscription database has the word, and Wiktionary names it as a form of the entry |
| `reviewed` | A person checked the link and accepted it |

All other candidates stay out of the packs.

A link is also `direct` or `compound`. *harja* on the comb from Vimose is a direct link to *\*harjaz*. In a longer name, a word is only one part, so it counts as compound. The answer always shows the whole word that was carved.

## Bindrunes

In the Scandinavian Runic-text Database, a bindrune (two or three runes sharing one stave) is marked with `^`, such as `h^arabana^z` on Vr 1. Unicode has no separate signs for bindrunes, so Wurda writes U+200D (zero-width joiner) between neighbouring rune letters. A font with bindrune shapes such as Wurda Runes draws them on one stave; other fonts show the individual runes with no letters lost.

The joiner is emitted for undrawn combinations too, because it is invisible. It is omitted beside spaces, dividers, brackets, gaps or Latin letters, and in staveless finds (which use another font). Search, reading and span highlighting ignore U+200D and never cut a bindrune in half. The list of attested combinations comes from the Scandinavian Runic-text Database (Uppsala University, ODbL, own counts).

## What a missing link means

It does not mean that nobody carved the word. Many words on the objects can't be linked, because the reading is unsure, the text is damaged, or the dictionary has no such word yet. So Wurda never says "not attested". It says `reconstructed`, and which version of the inscriptions was checked.

## In a program

- [`attestations`](/docs/reference/attestations/): the inscriptions that carry a word
- [`inscription`](/docs/reference/inscription/): one inscription with everything
- [`inscriptions`](/docs/reference/inscriptions/): the list
