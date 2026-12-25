---
title: alliterate
description: Find words that alliterate with a word.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Finds dictionary words that begin with the same stave. [Alliteration and rhyme](/docs/engine/sound-matching/) has the rules.

| Language | Call |
| --- | --- |
| Rust | `Core::alliterate(&AlliterateRequest)` |
| JavaScript | `wurda.alliterate(request)` |
| Swift | `wurda.alliterate(AlliterateRequest(…))` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `word` | text | yes | The word to match. It doesn't have to be in the dictionary. |
| `language` | text | no | The language. `gem-pro` by default. |
| `pos` | list of text | no | Only these parts of speech, such as `["noun", "verb"]`. Empty means all. |
| `limit` | whole number | no | How many results you want. 50 by default, 1,000 at most. |
| `prefix_skip` | yes or no | no | Skip an unstressed prefix such as *ga-*. On by default. |
| `same_vowel` | yes or no | no | Words that begin with a vowel must begin with the same vowel. Off by default, because any vowel alliterates with any other. |
| `norse` | yes or no | no | Treat *j* before a vowel as lost, as in Old Norse. Off by default. |
| `same_root` | yes or no | no | Also list words from the same root. Off by default. |

## Example

```js
wurda.alliterate({word: "hurną", pos: ["noun"], limit: 2}).result
```

```json
{
  "language": "gem-pro",
  "stressed": "hurną",
  "skipped_prefix": null,
  "stave": {"kind": "consonant", "value": "h"},
  "hits": [
    {
      "entry_id": "gem-pro/gahaita-1",
      "language": "gem-pro",
      "lemma": "gahaitą",
      "pos": "noun",
      "gender": "neut",
      "class": "noun.a.n",
      "skipped_prefix": "ga",
      "gloss_preview": "pledge, vow, promise",
      "label": {
        "kind": "reconstructed",
        "inscriptions": [],
        "checked_against": "2026.12.20-1"
      }
    },
    {
      "entry_id": "gem-pro/haba-1",
      "language": "gem-pro",
      "lemma": "habą",
      "pos": "noun",
      "gender": "neut",
      "class": "noun.a.n",
      "skipped_prefix": null,
      "gloss_preview": "sea",
      "label": {
        "kind": "reconstructed",
        "inscriptions": [],
        "checked_against": "2026.12.20-1"
      }
    }
  ],
  "total": 278,
  "truncated": true,
  "same_root_hidden": 2
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `language` | text | The language code. |
| `stressed` | text | The part of the word that carries the stress. |
| `skipped_prefix` | text | The unstressed prefix that was skipped. Can be `null`. |
| `stave` | [StaveInfo](/docs/reference/types/#staveinfo) | The sound that was matched. |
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
