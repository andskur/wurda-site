---
title: analyse
description: From an inflected form back to its word.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Takes a form and says which word it belongs to, and which form it is. [The analyser](/docs/engine/forms/#from-a-form-back-to-its-word) explains how.

| Language | Call |
| --- | --- |
| Rust | `Core::analyse(&AnalyseRequest)` |
| JavaScript | `wurda.analyse(request)` |
| Swift | `wurda.analyse(AnalyseRequest(…))` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `form` | text | yes | The form to explain, up to 48 characters. |
| `language` | text | no | The language of the form. `gem-pro` by default. |

## Example

```js
wurda.analyse({form: "swerdamaz"}).result
```

```json
{
  "form": "swerdamaz",
  "analyses": [
    {
      "entry_id": "gem-pro/swerda-1",
      "lemma": "swerdą",
      "class": "noun.a.n",
      "slot": "Case=Dat|Number=Plur",
      "source": "pack",
      "score": 1000000,
      "undone_rules": [],
      "label": {
        "kind": "reconstructed",
        "inscriptions": [],
        "checked_against": "2026.12.20-1"
      }
    }
  ]
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `form` | text | Requested surface form. |
| `analyses` | list of [AnalysisHit](#analysishit) | Ranked candidate analyses. |

### AnalysisHit

| Field | Type | Meaning |
| --- | --- | --- |
| `entry_id` | text | The entry ID. Can be `null`. |
| `lemma` | text | The headword, without an asterisk. |
| `class` | text | The [class](/docs/engine/forms/) that decides its endings. Can be `null`. |
| `slot` | text | Which form it is, such as `Case=Dat\|Number=Plur`. |
| `source` | text | `pack` for a form in the dictionary file, `analyser` for one that was worked out for a known word, and `guess` when no such word is known. |
| `score` | whole number | A whole number for the order. Only compare it within one answer. |
| `undone_rules` | list of text | Sound rules that had to be undone to get back to the headword. |
| `label` | [Label](/docs/reference/types/#label) | Whether it is attested or reconstructed. |
