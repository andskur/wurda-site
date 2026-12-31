---
title: From a word to runes
description: The steps from a Proto-Germanic word to Elder Futhark runes, with the rules, alternatives and warnings on the way.
---

Runes stand for sounds, so Wurda never swaps letter for letter. It works out the sounds of a word first, and then spells those sounds the way early carvers did.

```console wrap
$ wurda write hundaz
ᚺᚢᛞᚨᛉ   hudaz   reconstructed (checked 2026.12.20-1)

Trace
  x u n d a z      sounds from hundaz
  eld.nasal-stop   n before d is not written
  eld.z            z is written ᛉ; it never starts a word
  ᚺ ᚢ ᛞ ᚨ ᛉ        letters

Alternative
  ᚺᚢᚾᛞᚨᛉ   hundaz   with the nasal written (eld.nasal-stop-written)

Basis: Proto-Germanic in Elder Futhark, a convention based on inscriptions of the 2nd to 5th century. Pairing gem-pro.elder-futhark, profiles 1.0.0.
```

## The five steps

1. **Clean the input.** The word is put in lower case, the asterisk is taken off, and typing aids such as `th` for *þ* are replaced. The [typing table](/docs/engine/spelling-rules/#what-you-may-type) lists them.
2. **Find the sounds.** The letters are cut into sounds, longest match first, so *hw* is one sound and not two. Each sound knows its features: long or short, nasal or not, voiced or not.
3. **Apply the sound rules.** Two equal consonants become one long consonant. An *n* before *k* or *g* becomes the sound *ng*.
4. **Apply the spelling rules.** They run in four groups: features such as length, then groups of sounds, then single letters, then dividers.
5. **Write the runes.** Each letter gets its Unicode rune and its Latin transliteration.

*hundaz* has six sounds: `x u n d a z`. The spelling rule `eld.nasal-stop` leaves out the *n* before *d*, and five runes remain.

Here is a word that meets more rules:

```console wrap
$ wurda write kuningaz
ᚲᚢᚾᛁᛜᚨᛉ   kuniŋaz   reconstructed (checked 2026.12.20-1)
Warning: Letter 'elder.ingwaz' (first attested ~400) is not attested across the full 'elder-futhark.early' period (150..=500).

Trace
  k u n i n g a z   sounds from kuningaz
  gem.velar-nasal   n before k, g, kʷ or gʷ becomes ŋ
  eld.ng            ŋ g -> ᛜ (ŋ, with or without a following g, is written ᛜ)
  eld.z             z is written ᛉ; it never starts a word
  ᚲ ᚢ ᚾ ᛁ ᛜ ᚨ ᛉ     letters

Alternative
  ᚲᚢᚾᛁᚾᚷᚨᛉ   kuningaz   with ng split (eld.ng-split)

Basis: Proto-Germanic in Elder Futhark, a convention based on inscriptions of the 2nd to 5th century. Pairing gem-pro.elder-futhark, profiles 1.0.0.
```

## Three kinds of rules

| Kind | What it does |
| --- | --- |
| Always | Runs every time |
| Default | Runs in the main spelling, but can be switched off for an alternative |
| Variant | Is off in the main spelling, and can be switched on for an alternative |

A rule also says what it rests on. `attested` means that carvers did this on real objects. `convention` means that the inscriptions give no clear answer, so a choice had to be made.

## Alternatives

Carvers did not all spell alike. Wurda therefore tries the optional rules one at a time, then in pairs, and drops results that come out the same. You get up to 4 alternatives, or up to 16 if you ask. Each one names the rule that makes it different.

```console wrap
$ wurda write hundaz --alternatives 0 --no-trace
ᚺᚢᛞᚨᛉ   hudaz   reconstructed (checked 2026.12.20-1)

Basis: Proto-Germanic in Elder Futhark, a convention based on inscriptions of the 2nd to 5th century. Pairing gem-pro.elder-futhark, profiles 1.0.0.
```

## Which runes belong to which letters

In a program, `write` also returns the runes one by one. Each has the place of its letters in your input, in bytes of UTF-8. This lets you draw lines from letters to runes, as the web app does. A rule that removes a sound keeps its place too, so you can show what was left out. The fields are in the [`write` reference](/docs/reference/write/).

## Dividers and direction

Between words you can have nothing, a space, one dot `᛫`, two dots `᛬` or a cross `᛭`. Nothing is the standard for Proto-Germanic, because early texts often run on without a break.

You can also ask for right to left, or for lines that turn. The runes in the answer always stay in reading order, because Unicode has no mirrored runes. The direction only tells your program how to draw them.

## Bindrunes

Pass `bindrunes` (off by default) to join eligible neighbouring pairs with U+200D (zero-width joiner). Wurda scans each word from left to right and joins a pair only when it belongs to the automatic set of pairs found in inscriptions of that period. Each rune joins at most once, and pairs are never joined across word dividers.

Bindrunes are offered for Elder Futhark, Younger Futhark long-branch and short-twig, and medieval runes. Staveless, Anglo-Saxon and Frisian runes and Gothic have no bindrune data and do not support the option. Joined written text is always a spelling choice and stays labelled `reconstructed`, never `attested`.

## Warnings

A warning never stops the answer. There are three:

| Code | Meaning |
| --- | --- |
| `input_substitution` | Something you typed was replaced, such as `th` by *þ* |
| `unattested_in_period` | The spelling uses a rune that is not found in the chosen period |
| `disputed_sound_value` | The spelling uses a rune whose sound is not agreed on |

## Errors

Letters that don't belong to the spelling are an error, with their place in the input. Wurda does not guess.

```console wrap fails
$ wurda write xq5
error: unmapped_input: character 'x' at 0..1
```

## The label

A rendering by rule is `reconstructed`. It shows how the word would look by the habits of early carvers. It does not claim that somebody carved it. The spelling on a real object can differ, because the language on the stones is a little younger than Proto-Germanic: the horn from Gallehus has *horna*, while the dictionary form is *\*hurną*.

[What the labels mean](/docs/start/labels/) explains when a spelling is called attested.
