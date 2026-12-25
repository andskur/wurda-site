---
title: profiles
description: The sets of sound and spelling rules, with their versions.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Lists the pairings together with the sets of rules behind them. Needs no request.

| Language | Call |
| --- | --- |
| Rust | `Core::profiles()` |
| JavaScript | `wurda.profiles()` |
| Swift | `wurda.profiles()` |

## Example

```js
wurda.profiles().result
```

```json
{
  "rule_pack_version": "2026.12.6",
  "phonology": [
    {
      "id": "gem-pro.wiktionary",
      "version": "1.0.0",
      "target": "gem-pro",
      "sources": ["wiktionary-gem-pro"]
    }
  ],
  "orthography": [
    {
      "id": "elder-futhark.early",
      "version": "1.0.0",
      "target": "elder-futhark",
      "sources": ["jhsl-2015-0004", "rundata"]
    }
  ],
  "transliteration": [
    {
      "id": "elder-futhark.standard",
      "version": "1.0.0",
      "target": "elder-futhark",
      "sources": []
    }
  ]
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `rule_pack_version` | text | The version of the rules. |
| `phonology` | list of [ProfileSummary](#profilesummary) | Phonology profiles. |
| `orthography` | list of [ProfileSummary](#profilesummary) | Orthography profiles. |
| `transliteration` | list of [ProfileSummary](#profilesummary) | Transliteration profiles. |
| `pairings` | list of [PairingSummary](#pairingsummary) | Language-to-script pairings. |

### ProfileSummary

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Profile ID. |
| `version` | text | Semantic version string. |
| `target` | text | Target language or script ID. |
| `sources` | list of text | Cited source keys. |

### PairingSummary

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
