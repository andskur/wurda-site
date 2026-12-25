---
title: paradigm
description: The full table of forms of a word.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Returns every form of a word: cases, persons, tenses. [Forms](/docs/engine/forms/) explains how they are made. The command line calls this [`forms`](/docs/cli/forms/).

| Language | Call |
| --- | --- |
| Rust | `Core::paradigm(id)` |
| JavaScript | `wurda.paradigm(id)` |
| Swift | `wurda.paradigm(id)` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | text | yes | The entry ID. |

## Example

```js
wurda.paradigm({id: "gem-pro/swerda-1"}).result
```

```json
{
  "entry_id": "gem-pro/swerda-1",
  "language": "gem-pro",
  "lemma": "swerdą",
  "pos": "noun",
  "gender": "neut",
  "class": "noun.a.n",
  "rows": [
    {
      "slot": "Case=Nom|Number=Sing",
      "forms": [
        {
          "form": "swerdą",
          "origin": "generated",
          "rune_keys": ["elder-futhark.early@1:swerda"],
          "label": {
            "kind": "reconstructed",
            "inscriptions": [],
            "checked_against": "2026.12.20-1"
          }
        }
      ]
    },
    {
      "slot": "Case=Nom|Number=Plur",
      "forms": [
        {
          "form": "swerdō",
          "origin": "generated",
          "rune_keys": ["elder-futhark.early@1:swerdo"],
          "label": {
            "kind": "reconstructed",
            "inscriptions": [],
            "checked_against": "2026.12.20-1"
          }
        }
      ]
    }
    // … 10 more
  ],
  "label": {"kind": "reconstructed", "inscriptions": [], "checked_against": "2026.12.20-1"}
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `entry_id` | text | The entry ID. |
| `language` | text | The language code. |
| `lemma` | text | The headword, without an asterisk. |
| `pos` | text | The part of speech, such as `noun` or `verb`. |
| `gender` | text | `masc`, `fem` or `neut`. Can be `null`. |
| `class` | text | The [class](/docs/engine/forms/) that decides its endings. Can be `null`. |
| `rows` | list of [ParadigmRow](/docs/reference/types/#paradigmrow) | Paradigm rows in canonical slot order. |
| `label` | [Label](/docs/reference/types/#label) | Whether it is attested or reconstructed. |

A row with an empty list has no form: the word lacks it.
