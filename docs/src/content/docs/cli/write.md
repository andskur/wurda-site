---
title: wurda write
description: Write a Proto-Germanic word in Elder Futhark runes and see every rule that was used.
---

Writes a word in runes and shows each rule on the way.

```sh
wurda write [OPTIONS] <TEXT_OR_ID>
```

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

Read it from the top: the runes, their Latin transliteration, and the label. The trace starts with the sounds and ends with the letters. Here one rule leaves out the *n* before *d*, a habit of the early carvers, and the alternative shows the word with the *n* written.

You can type a word, several words, or an entry ID. Typed text needs no data pack.

## Several words

Words run together by default. You can ask for a divider:

```console wrap
$ wurda write "ek erilaz" --separator double --no-trace
ᛖᚲ᛬ᛖᚱᛁᛚᚨᛉ   ek:erilaz   reconstructed (checked 2026.12.20-1)

Basis: Proto-Germanic in Elder Futhark, a convention based on inscriptions of the 2nd to 5th century. Pairing gem-pro.elder-futhark, profiles 1.0.0.
```

## Options

| Option | Standard | What it does |
| --- | --- | --- |
| `--separator S` | `none` | Between words: `none`, `space`, `dot`, `double` or `cross` |
| `--direction D` | `ltr` | `ltr`, `rtl` or `boustrophedon`, which turns at each line like an ox at the plough |
| `--alternatives N` | 4 | How many other spellings to show, from 0 to 16 |
| `--bindrunes` | off | Join eligible neighbouring rune pairs with U+200D (Elder Futhark, Younger Futhark long-branch and short-twig, medieval runes) |
| `--no-trace` | off | Leave out the rules |

Use `wurda bindrunes <SCRIPT>` to list the combinations from Rundata for a script (Uppsala University, ODbL, own counts). Joined written text remains `reconstructed`, never `attested`.

You can write up to 256 characters or 32 words at once.

## What it does not do

It does not turn modern English into runes. The input is a Proto-Germanic word in the spelling that Wiktionary uses. A letter that does not belong to that spelling is an error:

```console wrap fails
$ wurda write xq5
error: unmapped_input: character 'x' at 0..1
```
