---
title: From runes to words
description: How Wurda turns runes into Latin letters, finds the words they may stand for, and ranks them.
---

Reading is harder than writing. Runes leave out vowel length, and carvers left out some consonants, so one row of runes can stand for many words. Wurda finds them all within a limit, and shows the best supported first.

```console
$ wurda read ᚺᚢᛞᚨᛉ
hudaz
  hundaz   gem-pro/hundaz-1   nominative singular   rune key
  (19 unverified expansions hidden; pass --all to show)
```

The runes say *hudaz*, but the word is *\*hundaz*, "dog". The *n* was left out on purpose, by the rule `eld.nasal-stop`.

## The steps

1. **Split.** The text is cut at spaces and dividers. Each word is read on its own. Zero-width joiners (U+200D) from pasted bindrunes are ignored, so ᛆ U+200D ᚱ reads the same as ᛆᚱ.
2. **Transliterate.** Each rune becomes its Latin letter. A sign that is not a rune is an error, with its place.
3. **Look up the rune key.** The dictionary knows how each of its words and forms is spelled in runes. An exact hit is found at once.
4. **Undo the rules.** The spelling rules run backwards: each vowel rune may be short, long or nasal, each consonant single or double, and an *n* or *m* may be missing before a stop.
5. **Ask the dictionary** which of these spellings are real words or forms.
6. **Rank** what is left.

## Rune keys

A rune key is the short name of a spelling. For ᚺᛁᛚᛞᛁᛉ it is `elder-futhark.early@1:hildiz`: the spelling profile, its main version and the letters. The dictionary stores the key of every word and form, and also the keys of the alternative spellings. So both ᚺᚢᛞᚨᛉ and ᚺᚢᚾᛞᚨᛉ lead straight to *\*hundaz*.

## The ranking

| Rank | In JSON | Meaning |
| --- | --- | --- |
| 1 | `rune_key_inscription` | An inscription has this spelling |
| 2 | `rune_key_lemma` | It is the spelling of a headword |
| 3 | `rune_key_form` | It is the spelling of an inflected form |
| 4 | `known` | Undoing the rules led to a word or form in the dictionary |
| 5 | `unknown` | The sounds fit, but the dictionary has no such word |

Within one rank, the reading that needs fewer undone rules comes first. The command line hides the last group and says how many there are. `--all` shows them.

*hildiz* fits several places in one table, because the runes don't show the long *ī*:

```console
$ wurda read ᚺᛁᛚᛞᛁᛉ
hildiz
  *hildiz   gem-pro/hildiz-1   nominative singular                                     rune key
  *hildīz   gem-pro/hildiz-1   nominative plural, vocative plural, genitive singular   rune key
  (18 unverified expansions hidden; pass --all to show)
```

## Limits

Up to 16 words at once, 64 runes in each. The number of spellings that are tried for a word is limited as well. If the limit is reached, the answer says so with `truncated`.

## Only the letters

Without a dictionary you still get the transliteration. On the command line that is `--pairing none`, in the libraries [`transliterate`](/docs/reference/transliterate/). For all fields see the [`read` reference](/docs/reference/read/).
