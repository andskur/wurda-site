---
title: rhyme
description: Find words that rhyme with a word.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Finds dictionary words with the same stressed vowel and the same consonants after it. This is the rhyme of the old poets, inside a line, so the endings don't have to match. [Alliteration and rhyme](/docs/engine/sound-matching/) has the rules.

| Language | Call |
| --- | --- |
| Rust | `Core::rhyme(&RhymeRequest)` |
| JavaScript | `wurda.rhyme(request)` |
| Swift | `wurda.rhyme(RhymeRequest(…))` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `word` | text | yes | The word to match. It doesn't have to be in the dictionary. |
| `language` | text | no | The language. `gem-pro` by default. |
| `pos` | list of text | no | Only these parts of speech, such as `["noun", "verb"]`. Empty means all. |
| `limit` | whole number | no | How many results you want. 50 by default, 1,000 at most. |
| `prefix_skip` | yes or no | no | Skip an unstressed prefix such as *ga-*. On by default. |
| `half` | yes or no | no | Half rhyme: the same consonants after a different vowel. Off by default. |
| `loose` | yes or no | no | Ignore vowel length and compare only the first consonant after the vowel. Off by default. |
| `same_root` | yes or no | no | Also list words from the same root. Off by default. |

## Example

```js
wurda.rhyme({word: "hurną", limit: 2}).result
```

```json
{
  "language": "gem-pro",
  "stressed": "hurną",
  "skipped_prefix": null,
  "rime": {"nucleus": "u", "coda": "rn"},
  "kind": "full",
  "loose": false,
  "hits": [
    {
      "entry_id": "gem-pro/kurna-1",
      "language": "gem-pro",
      "lemma": "kurną",
      "pos": "noun",
      "gender": "neut",
      "class": "noun.a.n",
      "skipped_prefix": null,
      "gloss_preview": "corn, grain, cereal",
      "label": {
        "kind": "attested",
        "inscriptions": [{"id": "dr-ik184", "reading_id": null}],
        "checked_against": "2026.12.20-1"
      }
    },
    {
      "entry_id": "gem-pro/kurnahusa-1",
      "language": "gem-pro",
      "lemma": "kurnahūsą",
      "pos": "noun",
      "gender": "neut",
      "class": "noun.a.n",
      "skipped_prefix": null,
      "gloss_preview": "granary, barn",
      "label": {
        "kind": "reconstructed",
        "inscriptions": [],
        "checked_against": "2026.12.20-1"
      }
    }
  ],
  "total": 12,
  "truncated": true,
  "same_root_hidden": 3
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `language` | text | The language code. |
| `stressed` | text | The part of the word that carries the stress. |
| `skipped_prefix` | text | The unstressed prefix that was skipped. Can be `null`. |
| `rime` | [RimeInfo](/docs/reference/types/#rimeinfo) | The vowel and consonants that were matched. |
| `kind` | `full` or `half` | Rhyme mode (`full` or `half`). |
| `loose` | yes or no | Whether loose matching was enabled. |
| `hits` | list of [ProsodyHit](#prosodyhit) | The words, in alphabetical order. |
| `total` | whole number | How many matches there are in all. |
| `truncated` | yes or no | There was more than you asked for. |
| `same_root_hidden` | whole number | How many matches from the same root were left out. |

### ProsodyHit

| Field | Type | Meaning |
| --- | --- | --- |
| `entry_id` | text | The entry ID. |
| `language` | text | The language code. |
| `lemma` | text | The headword, without an asterisk. |
| `pos` | text | The part of speech, such as `noun` or `verb`. |
| `gender` | text | `masc`, `fem` or `neut`. Can be `null`. |
| `class` | text | The [class](/docs/engine/forms/) that decides its endings. Can be `null`. |
| `skipped_prefix` | text | The unstressed prefix that was skipped. Can be `null`. |
| `gloss_preview` | text | The first English meaning, in short. |
| `label` | [Label](/docs/reference/types/#label) | Whether it is attested or reconstructed. |
