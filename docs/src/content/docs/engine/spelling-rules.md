---
title: Spelling rules
description: Every sound and spelling rule that takes a Proto-Germanic word to Elder Futhark runes, with sources and examples.
---

These are all the rules behind [writing](/docs/engine/writing/). When you write a word, the trace names the rules by the IDs used here.

## The spelling you type

Wurda uses the Proto-Germanic spelling of English Wiktionary. These are its vowels:

<!-- data:vowels -->

| You write | Sound | Length |  |
| --- | --- | --- | --- |
| a | /a/ | short | oral |
| ā | /a/ | long | oral |
| ą | /a/ | short | nasal |
| e | /e/ | short | oral |
| ē | /ɛ/ | long | oral |
| ê | /ɛ/ | overlong | oral |
| ē₂ | /e/ | long | oral |
| i | /i/ | short | oral |
| ī | /i/ | long | oral |
| į | /i/ | short | nasal |
| į̄ | /i/ | long | nasal |
| ō | /o/ | long | oral |
| ô | /o/ | overlong | oral |
| ǭ | /o/ | long | nasal |
| ǫ̂ | /o/ | overlong | nasal |
| u | /u/ | short | oral |
| ū | /u/ | long | oral |
| ų | /u/ | short | nasal |

<!-- /data -->

And its consonants:

<!-- data:consonants -->

þ /θ/, hw /xʷ/, kw /kʷ/, gw /gʷ/, h /x/, f /f/, p /p/, t /t/, k /k/, b /b/, d /d/, g /g/, s /s/, z /z/, m /m/, n /n/, ŋ /ŋ/, l /l/, r /r/, j /j/, w /w/

<!-- /data -->

## What you may type

Your keyboard may lack some letters, and handbooks spell a few sounds in other ways. These are replaced, and the answer tells you so:

<!-- data:typing -->

| You type | Wurda reads | Why |
| --- | --- | --- |
| th | þ | Typing substitute when input has no thorn |
| ƕ | hw | Gothic letter hwair used in some handbooks for hw |
| ō̂ | ô | Overlong o written with macron and circumflex |
| ô̄ | ô | Overlong o written with circumflex before macron |
| ē̂ | ê | Overlong e written with macron and circumflex (depends on proposed ê) |
| ê̄ | ê | Overlong e written with circumflex before macron (depends on proposed ê) |
| ǭ̂ | ǫ̂ | Overlong nasal o written with ogonek, macron, and circumflex |
| ē2 | ē₂ | Typing substitute for e2 |
| ē1 | ē | Typing substitute for e1 mapped to canonical macron e |
| ē₁ | ē | Subscript e1 mapped to canonical macron e |
| đ | d | Barred d fricative notation mapped to canonical d |
| ð | d | Eth fricative notation mapped to canonical d |
| ƀ | b | Barred b fricative notation mapped to canonical b |
| β | b | Beta fricative notation mapped to canonical b |
| ǥ | g | Barred g fricative notation mapped to canonical g |
| ɣ | g | Gamma fricative notation mapped to canonical g |
| a hyphen inside a word | a joint between two parts | Element boundary hyphen in compounds and name elements |

<!-- /data -->

## Sound rules

They run first, on the sounds of the language:

<!-- data:sound-rules -->

| Rule | What it does | Applies | Standing | Example | Sources |
| --- | --- | --- | --- | --- | --- |
| `gem.gemination` | Two identical consonants become one consonant with length long, covering both spans. | always | to be confirmed | \*mannaz → m a n:long a z | `ringe-2017`, `wiktionary-gem-pro` |
| `gem.velar-nasal` | n before k, g, kʷ or gʷ becomes ŋ. | always | to be confirmed | \*ingwaz → i ŋ gʷ a z | `ringe-2017`, `wiktionary-gem-pro` |

<!-- /data -->

## Spelling rules

They run in four groups, in this order. "Always", "default" and "variant" are explained under [three kinds of rules](/docs/engine/writing/#three-kinds-of-rules). "To be confirmed" means that the source has not been checked page by page yet.

### Features

<!-- data:spelling-feature -->

| Rule | What it does | Applies | Standing | Example | Sources |
| --- | --- | --- | --- | --- | --- |
| `eld.length` | Long and overlong vowels are written like short ones. | always | seen in inscriptions | \*tawidō as ᛏᚨᚹᛁᛞᛟ | `jhsl-2015-0004` |
| `eld.nasal-vowel` | Nasal vowels are written like oral ones. | always | seen in inscriptions | \*swerdą as ᛊᚹᛖᚱᛞᚨ | `kj`, `rundata` |
| `eld.geminate` | A long (double) consonant is written once, sometimes even across a word boundary. | always | seen in inscriptions | \*mannaz as ᛗᚨᚾᚨᛉ | `jhsl-2015-0004` |

<!-- /data -->

### Groups of sounds

<!-- data:spelling-cluster -->

| Rule | What it does | Applies | Standing | Example | Sources |
| --- | --- | --- | --- | --- | --- |
| `eld.labiovelar.kw` | Labiovelar kʷ is written with two runes: ᚲᚹ (k + w). | always | convention | \*kwemaną as ᚲᚹᛖᛗᚨᚾᚨ | `wikipedia-elder-futhark` |
| `eld.labiovelar.gw` | Labiovelar gʷ is written with two runes: ᚷᚹ (g + w). | always | convention | \*singwaną as ᛊᛁᛜᚹᚨᚾᚨ | `wikipedia-elder-futhark` |
| `eld.labiovelar.hw` | Labiovelar xʷ is written with two runes: ᚺᚹ (h + w). | always | convention | \*hwat as ᚺᚹᚨᛏ | `wikipedia-elder-futhark` |
| `eld.ng-split` | ŋ written ᚾ and following g written ᚷ. | as an alternative | to be confirmed | \*ingwaz as ᛁᚾᚷᚹᚨᛉ | `wikipedia-elder-futhark` |
| `eld.ng` | ŋ, with or without a following g, is written ᛜ. | normally | seen in inscriptions | \*ingwaz as ᛁᛜᚹᚨᛉ | `wikipedia-elder-futhark`, `kj` |
| `eld.nasal-stop-written` | A nasal directly before a stop is written. | as an alternative | to be confirmed | \*hundaz as ᚺᚢᚾᛞᚨᛉ | `wikipedia-elder-futhark` |
| `eld.nasal-stop` | A nasal directly before a stop is not written. | normally | seen in inscriptions | \*hundaz as ᚺᚢᛞᚨᛉ | `jhsl-2015-0004`, `rundata` |
| `eld.diphthong` | Diphthongs ai, au, eu, and iu (matched as [a, e, i] + [i, u]; PGmc has no ei or ii diphthongs) are written with two runes. | always | seen in inscriptions | \*hlaibaz as ᚺᛚᚨᛁᛒᚨᛉ | `rundata` |

<!-- /data -->

### Single letters

<!-- data:spelling-letter -->

| Rule | What it does | Applies | Standing | Example | Sources |
| --- | --- | --- | --- | --- | --- |
| `eld.e1` | Long ē (ē₁) is written ᛖ; Northwest Germanic had ā here. | always | convention | \*mēkijaz as ᛗᛖᚲᛁᛃᚨᛉ | `wikipedia-elder-futhark` |
| `eld.e2-eihwaz` | Long ē₂ is written ᛇ. | as an alternative | convention | \*hē₂r as ᚺᛇᚱ | `wikipedia-eihwaz` |
| `eld.e2` | Long ē₂ is written ᛖ. | normally | convention | \*hē₂r as ᚺᛖᚱ | `wikipedia-eihwaz` |
| `eld.z` | z is written ᛉ; it never starts a word. | always | seen in inscriptions | \*hildiz as ᚺᛁᛚᛞᛁᛉ | `kj`, `rundata` |
| `eld.letters` | Every remaining sound maps to its rune by the script letter table. | always | seen in inscriptions | \*þurisaz as ᚦᚢᚱᛁᛊᚨᛉ | `wikipedia-elder-futhark` |

<!-- /data -->

### Dividers

<!-- data:spelling-separator -->

| Rule | What it does | Applies | Standing | Example | Sources |
| --- | --- | --- | --- | --- | --- |
| `eld.separator` | Words run together by default; dividers or space are applied on request. | normally | seen in inscriptions | ek hlewagastiz as ᛖᚲᚺᛚᛖᚹᚨᚷᚨᛊᛏᛁᛉ | `kj`, `rundata` |

<!-- /data -->

## Sources

<!-- data:alphabet-sources -->

| Key | Source |
| --- | --- |
| `ipa-handbook-1999` | International Phonetic Association, Handbook of the International Phonetic Association, Cambridge University Press, 1999 |
| `jhsl-2015-0004` | Journal of Historical Sociolinguistics, De Gruyter Mouton, 2015, doi:10.1515/jhsl-2015-0004 |
| `kj` | Wolfgang Krause and Herbert Jankuhn, Die Runeninschriften im älteren Futhark, Vandenhoeck & Ruprecht, Göttingen, 1966 |
| `kroonen-2013` | Guus Kroonen, Etymological Dictionary of Proto-Germanic, Brill, 2013 |
| `ringe-2017` | Don Ringe, From Proto-Indo-European to Proto-Germanic, 2nd ed., Oxford University Press, 2017 |
| `rundata` | Rundata, the Scandinavian Runic-text Database, Uppsala University |
| `unicode-runic` | The Unicode Standard, Runic block U+16A0 to U+16FF |
| `wikipedia-eihwaz` | Wikipedia, Eihwaz (letter names and disputed value pending handbook check) |
| `wikipedia-elder-futhark` | Wikipedia, Elder Futhark (letter table pending handbook check) |
| `wiktionary-gem-pro` | Wiktionary, Appendix:Proto-Germanic, https://en.wiktionary.org/wiki/Category:Proto-Germanic_language (accessed 2026-10-01) |

<!-- /data -->

## What the rules leave out

- **Vowel length.** The Elder Futhark does not show it, so *a* and *ā* are both ᚨ.
- **Nasal vowels.** They are written like plain vowels.
- **Later sound changes.** The rules spell Proto-Germanic sounds. They don't turn a word into the Proto-Norse form that stands on a stone.
