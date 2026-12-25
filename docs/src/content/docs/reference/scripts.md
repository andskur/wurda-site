---
title: scripts
description: The scripts that Wurda knows, letter by letter.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Lists the scripts with all their letters. Needs no request. [The runes](/docs/engine/runes/) shows the same as a table.

| Language | Call |
| --- | --- |
| Rust | `Core::scripts()` |
| JavaScript | `wurda.scripts()` |
| Swift | `wurda.scripts()` |

## Example

```js
wurda.scripts().result
```

```json
[
  {
    "id": "elder-futhark",
    "name": "Elder Futhark",
    "letters": [
      {
        "id": "elder.fehu",
        "char": "ᚠ",
        "translit": "f",
        "sounds": ["f"],
        "aett": 1,
        "disputed": false
      },
      {
        "id": "elder.uruz",
        "char": "ᚢ",
        "translit": "u",
        "sounds": ["u"],
        "aett": 1,
        "disputed": false
      }
      // … 22 more
    ],
    "row_orders": {
      "kylver": [
        "elder.fehu",
        "elder.uruz",
        "elder.thurisaz",
        "elder.ansuz",
        "elder.raido",
        "elder.kaunan"
        // … 18 more
      ],
      "standard": [
        "elder.fehu",
        "elder.uruz",
        "elder.thurisaz",
        "elder.ansuz",
        "elder.raido",
        "elder.kaunan"
        // … 18 more
      ]
    },
    "rule_pack_version": "2026.12.6"
  }
]
```

## Answer

A list of `ScriptSummary`:

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Script ID. |
| `name` | text | Display name. |
| `rule_pack_version` | text | The version of the rules. |
| `letters` | list of [ScriptLetter](#scriptletter) | Letters defined for the script. |
| `row_orders` | map | Named historical row orders. |

### ScriptLetter

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Stable letter ID. |
| `char` | text | Primary Unicode character. Can be `null`. |
| `translit` | text | Standard Latin transliteration. |
| `aett` | whole number | Which group of eight the rune belongs to, 1 to 3. Can be `null`. |
| `sounds` | list of text | The sounds the letter stands for. |
| `disputed` | yes or no | Whether the historical sound value is disputed. |
