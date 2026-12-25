---
title: pairings
description: Which languages Wurda can write in which script.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Lists the pairings: one language in one script, with the rules that join them. You name a pairing in [write](/docs/reference/write/) and [read](/docs/reference/read/). Needs no request.

| Language | Call |
| --- | --- |
| Rust | `Core::pairings()` |
| JavaScript | `wurda.pairings()` |
| Swift | `wurda.pairings()` |

## Example

```js
wurda.pairings().result
```

```json
[
  {
    "id": "gem-pro.elder-futhark",
    "phonology": {"id": "gem-pro.wiktionary", "version": "1.0.0"},
    "orthography": {"id": "elder-futhark.early", "version": "1.0.0"},
    "transliteration": {"id": "elder-futhark.standard", "version": "1.0.0"},
    "basis": {
      "kind": "convention",
      "text_id": "basis.gem-pro.elder-futhark",
      "text": "Proto-Germanic is reconstructed and was never written in runes. The oldest runic inscriptions are in…"
    },
    "default_separator": "none",
    "default_direction": "ltr",
    "default_max_alternatives": 4
  }
]
```

## Answer

A list of `PairingSummary`:

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Pairing ID. |
| `phonology` | [ProfileRef](/docs/reference/types/#profileref) | The Phonology profile. |
| `orthography` | [ProfileRef](/docs/reference/types/#profileref) | The Orthography profile. |
| `transliteration` | [ProfileRef](/docs/reference/types/#profileref) | The Transliteration profile. |
| `default_separator` | text | Default separator. |
| `default_direction` | text | Default writing direction. |
| `default_max_alternatives` | whole number | Default maximum alternatives. |
| `basis` | [BasisRef](/docs/reference/types/#basisref) | Explanatory basis metadata. |
