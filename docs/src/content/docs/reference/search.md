---
title: search
description: Find words by headword, English meaning or inflected form.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Finds words by headword, by English meaning, or by any inflected form. [How search works](/docs/engine/search/) explains the order of the results.

| Language | Call |
| --- | --- |
| Rust | `Core::search(&SearchRequest)` |
| JavaScript | `wurda.search(request)` |
| Swift | `wurda.search(SearchRequest(…))` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `query` | text | yes | What to look for, up to 64 characters. It may be empty when `attested_only` is true: then you get every attested word. |
| `language` | text | no | Only look in this language, such as `gem-pro`. Without it, all loaded dictionaries are used. |
| `mode` | `auto`, `headword` or `gloss` | no | Where to look. `headword` searches the words themselves, `gloss` the English meanings, and `auto` (the default) both, plus inflected forms. |
| `limit` | whole number | no | How many results you want. `0` or nothing means 20, and 100 is the most. |
| `typos` | yes or no | no | Accept small typing mistakes. On by default. One wrong letter in a word of 4 to 7 letters, two in a longer one. |
| `attested_only` | yes or no | no | Only words that a loaded inscription carries. Off by default. |

## Examples

```js
wurda.search({query: "sword", limit: 2}).result
```

```json
{
  "hits": [
    {
      "entry_id": "gem-pro/swerda-1",
      "language": "gem-pro",
      "lemma": "swerdą",
      "pos": "noun",
      "gender": "neut",
      "class": "noun.a.n",
      "matched": {"kind": "gloss", "sense": "s1"},
      "score": 900,
      "gloss_preview": "sword",
      "label": {
        "kind": "reconstructed",
        "inscriptions": [],
        "checked_against": "2026.12.20-1"
      }
    },
    {
      "entry_id": "gem-pro/mekijaz-1",
      "language": "gem-pro",
      "lemma": "mēkijaz",
      "pos": "noun",
      "gender": "masc",
      "class": "noun.ja.m",
      "matched": {"kind": "gloss", "sense": "s1"},
      "score": 900,
      "gloss_preview": "sword",
      "label": {
        "kind": "attested",
        "inscriptions": [{"id": "dr-205", "reading_id": null}],
        "checked_against": "2026.12.20-1"
      }
    }
  ],
  "truncated": true
}
```

A form leads to its word. `matched` says which form it was:

```js
wurda.search({query: "wulfamaz", limit: 1}).result
```

```json
{
  "hits": [
    {
      "entry_id": "gem-pro/wulfaz-1",
      "language": "gem-pro",
      "lemma": "wulfaz",
      "pos": "noun",
      "gender": "masc",
      "class": "noun.a.m",
      "matched": {"kind": "form", "slot": "Case=Dat|Number=Plur"},
      "score": 550,
      "gloss_preview": "wolf",
      "label": {
        "kind": "reconstructed",
        "inscriptions": [],
        "checked_against": "2026.12.20-1"
      }
    }
  ],
  "truncated": false
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `hits` | list of [SearchHit](#searchhit) | The words, best match first. |
| `truncated` | yes or no | There were more results than you asked for. |

### SearchHit

| Field | Type | Meaning |
| --- | --- | --- |
| `entry_id` | text | The entry ID. |
| `language` | text | The language code. |
| `lemma` | text | The headword, without an asterisk. |
| `pos` | text | The part of speech, such as `noun` or `verb`. |
| `gender` | text | `masc`, `fem` or `neut`. Can be `null`. |
| `class` | text | The [class](/docs/engine/forms/) that decides its endings. Can be `null`. |
| `gloss_preview` | text | The first English meaning, in short. |
| `matched` | [SearchMatchKind](#searchmatchkind) | How the query matched. |
| `score` | whole number | A whole number for the order. Only compare it within one answer. |
| `label` | [Label](/docs/reference/types/#label) | Whether it is attested or reconstructed. |

### SearchMatchKind

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | text | `headword`, `headword_prefix`, `headword_typo`, `gloss` or `form`. |
| `edits` | whole number | For `headword_typo`: how many letters differ. Left out when there is none. |
| `sense` | text | For `gloss`: the ID of the meaning that matched. Left out when there is none. |
| `slot` | text | For `form`: which form it is, such as `Case=Dat\|Number=Plur`. Left out when there is none. |
