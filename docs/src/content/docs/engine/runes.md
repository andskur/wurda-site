---
title: The runes
description: All 24 runes of the Elder Futhark with names, sounds, code points, row orders, dividers and variants.
---

The Elder Futhark has 24 runes in three groups of eight. A group is called an *ætt*. This page shows the whole script as the engine knows it.

A rune name with a question mark is uncertain. All names are reconstructed, from the names in later rune poems and lists.

## First group

<!-- data:runes-1 -->

| Rune | Code | Latin | Sound | Name | ID | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| ᚠ | U+16A0 | f | /f/ | \*fehu | `elder.fehu` |  |
| ᚢ | U+16A2 | u | /u/ | \*ūruz? | `elder.uruz` |  |
| ᚦ | U+16A6 | þ | /θ/ | \*þurisaz? | `elder.thurisaz` |  |
| ᚨ | U+16A8 | a | /a/ | \*ansuz | `elder.ansuz` |  |
| ᚱ | U+16B1 | r | /r/ | \*raidō | `elder.raido` |  |
| ᚲ | U+16B2 | k | /k/ | \*kauną? | `elder.kaunan` |  |
| ᚷ | U+16B7 | g | /g/ | \*gebō | `elder.gebo` |  |
| ᚹ | U+16B9 | w | /w/ | \*wunjō | `elder.wunjo` |  |

<!-- /data -->

## Second group

<!-- data:runes-2 -->

| Rune | Code | Latin | Sound | Name | ID | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| ᚺ | U+16BA | h | /x/ | \*hagalaz | `elder.hagalaz` | also ᚻ |
| ᚾ | U+16BE | n | /n/ | \*naudiz | `elder.naudiz` |  |
| ᛁ | U+16C1 | i | /i/ | \*īsaz | `elder.isaz` |  |
| ᛃ | U+16C3 | j | /j/ | \*jēra- | `elder.jera` |  |
| ᛇ | U+16C7 | ï | – | \*ī(h)waz? or \*ē₂haz? | `elder.eihwaz` | sound value disputed; known from about 400 |
| ᛈ | U+16C8 | p | /p/ | \*perþō? | `elder.pertho` | known from about 400 |
| ᛉ | U+16C9 | z | /z/ | \*algiz? | `elder.algiz` |  |
| ᛊ | U+16CA | s | /s/ | \*sōwilō | `elder.sowilo` |  |

<!-- /data -->

## Third group

<!-- data:runes-3 -->

| Rune | Code | Latin | Sound | Name | ID | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| ᛏ | U+16CF | t | /t/ | \*tīwaz | `elder.tiwaz` |  |
| ᛒ | U+16D2 | b | /b/ | \*berkanan | `elder.berkanan` |  |
| ᛖ | U+16D6 | e | /e/, /ɛ/ | \*ehwaz | `elder.ehwaz` | also Pi-shaped e usual before the 5th century (no Unicode code point) |
| ᛗ | U+16D7 | m | /m/ | \*mannaz | `elder.mannaz` |  |
| ᛚ | U+16DA | l | /l/ | \*laguz? | `elder.laguz` |  |
| ᛜ | U+16DC | ŋ | /ŋ/ | \*ingwaz | `elder.ingwaz` | known from about 400 |
| ᛟ | U+16DF | o | /o/ | \*ōþala- | `elder.othala` |  |
| ᛞ | U+16DE | d | /d/ | \*dagaz | `elder.dagaz` |  |

<!-- /data -->

## The order

Not every carver put the runes in the same order. Wurda knows two rows:

<!-- data:rune-rows -->

| Name | Order |
| --- | --- |
| `standard` | ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᚷ ᚹ ᚺ ᚾ ᛁ ᛃ ᛇ ᛈ ᛉ ᛊ ᛏ ᛒ ᛖ ᛗ ᛚ ᛜ ᛟ ᛞ |
| `kylver` | ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᚷ ᚹ ᚺ ᚾ ᛁ ᛃ ᛈ ᛇ ᛉ ᛊ ᛏ ᛒ ᛖ ᛗ ᛚ ᛜ ᛞ ᛟ |

<!-- /data -->

The second is the row on the stone from Kylver on Gotland. There ᛈ stands before ᛇ, and ᛞ before ᛟ. The web app uses it for its rune keyboard.

## Transliteration

Each rune has exactly one Latin letter, so you can go from runes to letters and back without losing anything:

```console
$ wurda translit ᚺᚨᚷᚢᛊᛏᚨᛚᛞᚨᛉ
hagustaldaz
```

```console
$ wurda translit --reverse hagustaldaz
ᚺᚨᚷᚢᛊᛏᚨᛚᛞᚨᛉ
```

For input, `ng` is accepted for ᛜ, and `R` for ᛉ, because some editions write them that way.

## Dividers

| Sign | Name in Wurda | Latin sign |
| --- | --- | --- |
| ᛫ | `dot` | `·` |
| ᛬ | `double` | `:` |
| ᛭ | `cross` | `+` |

## Variant shapes

Some runes were cut in more than one way. ᚺ has one crossbar in Scandinavia, while the double bar ᚻ is common on the continent. When you read runes, a variant counts as the same rune.

## In a program

[`scripts`](/docs/reference/scripts/) returns all of this: runes, names, sounds, groups, rows and variants. On the command line it is [`wurda scripts`](/docs/cli/scripts/).

The site also shows the runes of [Old Norse](/old-norse/), [Old English](/old-english/) and [Old Frisian](/old-frisian/).
