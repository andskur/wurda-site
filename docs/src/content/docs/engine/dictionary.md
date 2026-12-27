---
title: Dictionary entries
description: What a Wurda dictionary entry holds, how entry IDs work, and where each fact comes from.
---

The Proto-Germanic dictionary has 5,764 entries. They come from English Wiktionary, and a small layer of corrections by the project sits on top. The other four languages are packs of their own, described in [The five languages](/docs/start/languages/). This page uses Proto-Germanic for its examples.

```console wrap
$ wurda entry gastiz
*gastiz (gem-pro/gastiz-1)  noun, masculine, i-stem  reconstructed (checked 2026.12.20-1)
Runes: ᚷᚨᛊᛏᛁᛉ (gastiz)  reconstructed
1. stranger, guest
Etymology: Possibly attested as -gasti- (in Harigasti-, 450–350 BCE, Negau), from earlier *gostīz, from Proto-Indo-European *gʰóstis (“stranger, guest”). Cognate with Proto-Balto-Slavic *gastís, Latin hostis.
Links: ine-pro: *gʰóstis, ine-bsl-pro: *gastís, la: hostis
Linked entries: got: gasts (got/gasts-1, "guest"), non: gestr (non/gestr-1, "guest"), ofs: jest (ofs/jest-1, "Proto-West Germanic *gasti “guest”")
Descendants: gmw-pro: *gasti, gmq-pro: *ᚷᚨᛊᛏᛁᛉ (*gastiʀ), got: 𐌲𐌰𐍃𐍄𐍃 (gasts)
Sources: Wiktionary: Reconstruction:Proto-Germanic/gastiz (https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/gastiz, dump 2026-10-01) (imported)
```

## What an entry holds

| Part | Content |
| --- | --- |
| ID | A name that never changes, such as `gem-pro/gastiz-1` |
| Headword | In Wiktionary's spelling. The asterisk is added when it is shown |
| Part of speech | Noun, name, verb, adjective and so on, or a prefix or suffix |
| Gender and class | They decide the [forms](/docs/engine/forms/) |
| Stems | For verbs whose vowel changes |
| Meanings | In order, in English, some with notes such as "figurative" |
| Etymology | A text, and links to related words in other languages |
| Descendants | The words that grew out of it, as a tree |
| Forms | Every inflected form, each with its rune key |
| Name parts | How the word looks inside names, if it is known there |
| Sources | The Wiktionary page and the date of the copy, or a book with its page |
| Review | Whether somebody has checked the fact |

## Entry IDs

`gem-pro/gastiz-1` has three parts: the language, the headword in plain letters, and a number. The number is there because different words can look alike: there are two entries for *\*waldaz*.

In plain letters, accents fall away, *þ* becomes `th` and *æ* becomes `ae`. So *\*þurisaz* is `gem-pro/thurisaz-1`.

IDs are made to last:

- An ID is never given to another word.
- If two entries are merged, the old ID leads to the new one.
- If an entry is dropped, its ID stays reserved.

So you can store IDs in your own files. Don't store the number of a search result or a score.

## When a headword is not enough

Several entries can share one headword. Then you get a list, and you ask again with one of the IDs:

```console wrap
$ wurda entry waldaz
Multiple entries match (2):
*waldaz   gem-pro/waldaz-1   adjective, a-stem         powerful, mighty   reconstructed
*waldaz   gem-pro/waldaz-2   noun, masculine, a-stem   wielder            reconstructed
```

## Where a word comes from, and where it went

Each etymology link says how two words are related:

| Relation | Meaning |
| --- | --- |
| `inherited` | Passed down from an older stage of the language |
| `derived` | Formed from another word |
| `borrowed` | Taken from another language |
| `cognate` | A relative with the same origin |
| `uncertain` | Possible, but not sure |

Descendants are a tree: a Proto-Norse word leads to Old Norse, and that to Icelandic, Danish and Swedish. The tree can be deep, so you choose how many levels you want.

```console wrap lines=24
$ wurda entry gastiz --tree
*gastiz (gem-pro/gastiz-1)  noun, masculine, i-stem  reconstructed (checked 2026.12.20-1)
Runes: ᚷᚨᛊᛏᛁᛉ (gastiz)  reconstructed
1. stranger, guest
Etymology: Possibly attested as -gasti- (in Harigasti-, 450–350 BCE, Negau), from earlier *gostīz, from Proto-Indo-European *gʰóstis (“stranger, guest”). Cognate with Proto-Balto-Slavic *gastís, Latin hostis.
Links: ine-pro: *gʰóstis, ine-bsl-pro: *gastís, la: hostis
Linked entries: got: gasts (got/gasts-1, "guest"), non: gestr (non/gestr-1, "guest"), ofs: jest (ofs/jest-1, "Proto-West Germanic *gasti “guest”")
Descendants
├─ gmw-pro  Proto-West Germanic  *gasti
│  ├─ ang  Old English  ġiest, ġast, ġæst, ġest, ġist, ġyst
│  │  └─ enm  Middle English  yest
│  ├─ ofs  Old Frisian  jest
│  ├─ osx  Old Saxon  gast
│  │  └─ gml  Middle Low German  gast
│  │     ├─ pdt  Plautdietsch  Gaust
│  │     ├─ stq  Saterland Frisian  Gast
│  │     └─ fy  West Frisian  gast
│  ├─ odt  Old Dutch  *gast
│  │  └─ dum  Middle Dutch  gast
│  │     └─ nl  Dutch  gast
│  │        └─ af  Afrikaans  gas
│  └─ goh  Old High German  gast
│     └─ gmh  Middle High German  gast
│        ├─ bar  Bavarian  Gåst
│        ├─ de  German  Gast
…
```

Links between Wurda's own entries can be followed step by step with [`etymology`](/docs/reference/etymology/), which stops at 256 words and notices circles.

## How sure is it

| `review` | Meaning |
| --- | --- |
| `imported` | As it stands in the source |
| `reviewed` | Checked by the project |
| `verified` | Checked by an expert |

This is about the facts in an entry. Whether a word is found on an object is a different question, and [the labels](/docs/start/labels/) answer it.

## Proto-Germanic in short

`gem-pro` is the language code. Wurda uses the codes of Wiktionary, for example `non` for Old Norse, `got` for Gothic, `ang` for Old English and `ofs` for Old Frisian. [`language_names`](/docs/reference/language-names/) turns codes into names.
