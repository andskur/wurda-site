---
title: Alliteration and rhyme
description: How Wurda finds the stressed syllable, its stave and its rhyme, with every prefix and sound rule.
---

Old Germanic poets matched the beginning of stressed syllables, and Norse court poets also rhymed inside the line. Both start from the same question: where is the stress?

## Find the stress

A Germanic word is stressed on its root, and that is nearly always the first syllable. The exceptions begin with an unstressed prefix:

| Word | Prefixes that are skipped |
| --- | --- |
| Verbs | *anda-*, *and-*, *ana-*, *fra-*, *ga-*, *bi-*, *uz-*, *at-* |
| All others | *ga-* |

*\*gastiz* begins with *ga* too, but there it belongs to the root. So a prefix is skipped only if

- the rest has at least three letters, and
- the rest is a word in the dictionary.

*\*gaburþiz* is skipped to *\*burþiz*, because both exist. *\*gastiz* stays whole, because there is no word *stiz*. The answer names the skipped prefix.

## Alliteration

The stave is the sound at the start of the stressed syllable.

| Start | Alliterates with |
| --- | --- |
| A consonant | The same consonant |
| *hl*, *hn*, *hr*, *hw* | Every *h* |
| *kw* | Every *k* |
| *sp*, *st*, *sk* | Only the same pair, not with a plain *s* |
| A vowel | Every other vowel |

```console wrap lines=7
$ wurda alliterate stainaz --limit 5
Stave st- (stainaz)
*andastandaną   gem-pro/andastandana-1   verb, strong class 6      to stand against, to oppose   reconstructed   anda- skipped
*atstandaną     gem-pro/atstandana-1     verb, strong class 6      to stand near, by             reconstructed   at- skipped
*bistandaną     gem-pro/bistandana-1     verb, strong class 6      to stand by or near           reconstructed   bi- skipped
*stabaz         gem-pro/stabaz-1         noun, masculine, a-stem   staff, stick                  reconstructed
*stabnijaną     gem-pro/stabnijana-1     verb, weak class 1        to make oneself be heard      reconstructed
5 results (5 of 167; 6 same-root hidden, --same-root to show). Data: English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022), CC BY-SA 4.0; J. R. Clark Hall, A Concise Anglo-Saxon Dictionary (2nd ed., 1916), public domain text; Wurda contributors; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contributors, CC BY-SA 4.0; Hugo Pipping, Guta lag och Guta saga jämte ordbok (Copenhagen, 1905-1907), public domain; English meanings translated from Pipping's Swedish by Wurda contributors, CC BY-SA 4.0; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022), CC BY-SA 4.0; Geir T. Zoëga, A Concise Dictionary of Old Icelandic (Oxford: Clarendon Press, 1910, public domain; scans by Sean Crist for the Germanic Lexicon Project; digital text via Northvegr, Tim Stridmann, and old-icelandic-zoega 1.2.5; no licence stated for the digital text); Wurda contributors; Karl von Richthofen, Altfriesisches Wörterbuch (1840), Public Domain; English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contributors, CC BY-SA 4.0; Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas; Based on RunesDB.de find data, Göttingen Academy of Sciences and Humanities in Lower Saxony (RuneS), CC BY-SA 4.0, https://zenodo.org/records/17531311; Wurda rune-lore contributors (CC BY-SA 4.0); swedish (en) translation: Nordic Animism (Rune Hjarnø Rasmussen) (© Nordic Animism. Used with permission. Not covered by this repository's licence.).
```

You can ask for the same vowel only. You can also treat *j* at the start as lost, as it was in Old Norse: Proto-Germanic *\*jērą* is Old Norse *ár*, "year".

## Rhyme

A rhyme has two parts: the stressed vowel and the consonants after it. In *\*harjaz* that is *-arj-*.

| Kind | Vowel | Consonants after it |
| --- | --- | --- |
| Full rhyme, *aðalhending* | The same, with the same length | The same |
| Half rhyme, *skothending* | Different | The same, at least one |
| Loose | Length is ignored | Only the first has to match |

*ai*, *au*, *eu* and *iu* count as one vowel. So *\*haitaną* rhymes with *\*baitaz*, but not with *\*hataz*.

## Words from the same root

Rhyming a word with its own relative is no art, so such words are left out, and the answer says how many. The test is simple: a match whose stressed part begins with the same sounds, up to the end of the rhyme, counts as the same root. Now and then this hides an unrelated word that looks alike. `--same-root` shows them all.

## What is searched

Headwords only, not their inflected forms. Prefixes and suffixes are left out. The list is in alphabetical order, because there is no better or worse alliteration. Your own word does not have to be in the dictionary.

## Sources

Eduard Sievers, *Altgermanische Metrik* (1893), for the staves. Snorri Sturluson, *Háttatal*, for the two rhymes. The list of prefixes is a choice of the Wurda project.

See also the references for [`alliterate`](/docs/reference/alliterate/) and [`rhyme`](/docs/reference/rhyme/).
