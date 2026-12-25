---
title: metres
description: The six metres that Wurda can check.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Lists the metres that [metre](/docs/reference/metre/) can check, with their sources. Needs no request.

| Language | Call |
| --- | --- |
| Rust | `Core::metres()` |
| JavaScript | `wurda.metres()` |
| Swift | `wurda.json("metres")` |

## Example

```js
wurda.metres().result
```

```json
{
  "rule_pack_version": "2026.12.5",
  "metres": [
    {
      "id": "drottkvaett",
      "name": "Dróttkvætt",
      "description": "Skaldic court metre of eight six-position lines with trochaic endings, two staves in odd lines, head…",
      "period": "old_norse",
      "native_languages": ["non"],
      "stanza_lines": 8,
      "sources": [
        "Finnur Jónsson 1892, pp. 28, 45",
        "Sievers 1893, §60, pp. 93-95",
        "Frog 2023, pp. 20-21, 23",
        "O'Donoghue 2023",
        "Pettit 2023, pp. 3-4"
      ]
    },
    {
      "id": "fornyrdislag",
      "name": "Fornyrðislag",
      "description": "Eddic narrative metre of four long lines (eight half-lines) per stanza, with two stresses and four m…",
      "period": "old_norse",
      "native_languages": ["non"],
      "stanza_lines": 8,
      "sources": [
        "Sievers 1893, §45.2-4, p. 68; §52, pp. 78-79",
        "Pettit 2023, p. 3; p. 20 n. 26",
        "Frog 2023, p. 10 n. 6",
        "Frog 2024, p. 10"
      ]
    }
    // … 4 more
  ]
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `rule_pack_version` | text | The version of the rules. |
| `metres` | list of [MetreListItem](#metrelistitem) | Loaded metre definitions sorted by ID. |

### MetreListItem

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Metre ID. |
| `name` | text | Display name. |
| `description` | text | Plain-English description. |
| `period` | text | Historical period string (`proto_germanic` or `old_norse`). |
| `native_languages` | list of text | Native language codes. |
| `stanza_lines` | whole number | Expected stanza line count. |
| `sources` | list of text | Rule sources. |
