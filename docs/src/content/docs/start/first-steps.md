---
title: First steps
description: The main wurda commands in five minutes, following one word from its meaning to the objects that carry it.
---

This page follows one word, *harjaz*, through the main commands. The dictionary gives it two meanings: "army", and "army leader, commander, warrior". You need [the program](/docs/start/install/) and [the data](/docs/start/data/).

## Find a word

Search by English meaning, or by the old word itself. You do not have to type the special letters or get the spelling quite right.

```console lines=3
$ wurda search army --limit 3
harjaz     gem-pro/harjaz-1    noun, masculine, ja-stem   army                                                    attested
*fulką     gem-pro/fulka-1     noun, neuter, a-stem       troop, army                                             reconstructed
*harjōną   gem-pro/harjona-1   verb, weak class 2         to overrun with an army; lay waste; ravage; devastate   reconstructed
…
```

```console lines=1
$ wurda search haryaz --limit 1
harjaz   gem-pro/harjaz-1   noun, masculine, ja-stem   army   attested
…
```

The second column is the entry ID. It stays the same from release to release, so use it in notes and in programs.

## See its forms

Old Germanic words change their endings with their role in the sentence.

```console lines=11
$ wurda forms harjaz
harjaz, noun, masculine, ja-stem (gem-pro/harjaz-1)
Carved: harja (DR 207), in swabaharjaz (Bo KJ73)

               Singular        Plural
Nominative     harjaz          harjōz, harjōs
Vocative       hari            harjōz, harjōs
Accusative     harją           harjanz
Genitive       harjas, haris   harjǫ̂
Dative         harjai          harjamaz
Instrumental   harjō           harjamiz
…
```

It works backwards too. Give it a form and it finds the word:

```console
$ wurda analyse harjamaz
harjaz   gem-pro/harjaz-1   dative plural (Case=Dat|Number=Plur)   from the pack
```

## Write it in runes

```console wrap
$ wurda write harjaz
ᚺᚨᚱᛃᚨᛉ   harjaz   reconstructed (checked 2026.12.20-1)

Trace
  x a r j a z   sounds from harjaz
  eld.z         z is written ᛉ; it never starts a word
  ᚺ ᚨ ᚱ ᛃ ᚨ ᛉ   letters

Basis: Proto-Germanic in Elder Futhark, a convention based on inscriptions of the 2nd to 5th century. Pairing gem-pro.elder-futhark, profiles 1.0.0.
```

The trace shows each rule that Wurda used on the way from sounds to runes.

## See where it is carved

```console wrap lines=5
$ wurda attests harjaz
harjaz  noun, "army; army leader; commander; warrior"  attested
  DR 207   comb, Vimose, Fyn, Denmark   Proto-Norse period, ca 160 (Imer 2007)   harja
    Runes: [[ᚺᚨᚱᛃᚨ]]
    Transliteration: [[harja]]
    Translation: Harja.
…
```

A comb from Vimose in Denmark carries this word. It was made around the year 160. Look at the whole inscription:

```console wrap lines=8
$ wurda inscription "DR 207"
DR 207 (DR 207 U)  [KJ 26, DK Fyn 19]
Object: comb, bone
Find place: Vimose, Næsbyhoved Broby sn, Odense hd, Fyn, Denmark
Location: Nationalmuseet (22657)
Dating: Proto-Norse period, ca 160 (Imer 2007)
Transliteration: harja
Runes: ᚺᚨᚱᛃᚨ
Normalisation (National Old Nordic): "Harja.
…
```

## Make a name of it

Many Germanic names join two words.

```console wrap lines=6
$ wurda name harjaz gastiz
Harjagastiz  masculine, i-stem (like *gastiz)
known     gem-pro/harjagastiz-1
harja-   *harjaz "army"   attested first-part form
-gastiz  *gastiz "stranger, guest"   attested name ending
runes    ᚺᚨᚱᛃᚨᚷᚨᛊᛏᛁᛉ
…
```

## Go on

- [All commands](/docs/cli/), each with its options
- [Attested and reconstructed](/docs/start/labels/), the two words you see beside every answer
- [JSON output](/docs/cli/json/), if a program will read the answers
