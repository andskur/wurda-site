---
title: read
description: Read runes and find the words they may stand for.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Turns runes into Latin letters and lists the words they can stand for, best first. [How reading works](/docs/engine/reading/) explains the order.

| Language | Call |
| --- | --- |
| Rust | `Core::read(&ReadRequest)` |
| JavaScript | `wurda.read(request)` |
| Swift | `wurda.read(ReadRequest(…))` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `runes` | text | yes | The runes, up to 16 words of 64 runes. |
| `pairing` | text | no | Which language to read. `gem-pro.elder-futhark` by default. |
| `max_candidates` | whole number | no | How many readings you want for each word. `0` or nothing means 20, and 50 is the most. |

## Example

```js
wurda.read({runes: "ᚺᚢᛞᚨᛉ", max_candidates: 2}).result
```

```json
{
  "transliteration": "hudaz",
  "words": [],
  "warnings": [],
  "pairing": null,
  "rule_pack_version": "2026.12.6",
  "label": {"kind": "reconstructed", "inscriptions": [], "checked_against": "2026.12.20-1"}
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `transliteration` | text | Full Latin transliteration. |
| `words` | list of [ReadWord](#readword) | Per-word ranked readings. |
| `warnings` | list of [WarningInfo](/docs/reference/types/#warninginfo) | Things to know that are not errors. |
| `pairing` | [PairingRef](/docs/reference/types/#pairingref) | The pairing that was used. Can be `null`. |
| `rule_pack_version` | text | The version of the rules. |
| `label` | [Label](/docs/reference/types/#label) | Whether it is attested or reconstructed. |

### ReadWord

| Field | Type | Meaning |
| --- | --- | --- |
| `runes` | text | Original runic slice. |
| `transliteration` | text | Standard Latin transliteration. |
| `rune_key` | text | Canonical rune key. |
| `candidates` | list of [ReadCandidate](#readcandidate) | Ranked candidate readings. |
| `truncated` | yes or no | There was more than you asked for. |

### ReadCandidate

| Field | Type | Meaning |
| --- | --- | --- |
| `text` | text | Candidate spelling in canonical notation. |
| `entry_id` | text | The entry ID. Can be `null`. |
| `detail` | text | Gloss or morphological slot detail. Can be `null`. |
| `source` | text | Where the reading comes from, best first: `rune_key_inscription`, `rune_key_lemma`, `rune_key_form`, `known`, `unknown`. |
| `score` | whole number | A whole number for the order. Only compare it within one answer. |
| `assumptions` | list of text | Spelling rules that had to be undone to get this reading. |
| `label` | [Label](/docs/reference/types/#label) | Whether it is attested or reconstructed. |
