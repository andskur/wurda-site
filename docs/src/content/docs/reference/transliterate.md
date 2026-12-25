---
title: transliterate
description: Swap runes and Latin letters one for one.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Swaps runes for Latin letters, or the other way around, letter by letter. It knows nothing about sounds or words, so nothing gets lost in either direction. To spell a word, use [write](/docs/reference/write/). On the command line this is [`translit`](/docs/cli/translit/).

| Language | Call |
| --- | --- |
| Rust | `Core::transliterate(&TranslitRequest)` |
| JavaScript | `wurda.transliterate(request)` |
| Swift | `wurda.transliterate(TranslitRequest(…))` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `text` | text | yes | Runes, or Latin letters when `reverse` is true. |
| `script` | text | no | The script. `elder-futhark` by default. |
| `reverse` | yes or no | no | `false` turns runes into Latin letters, and `true` turns Latin letters into runes. |

## Examples

```js
wurda.transliterate({text: "ᚺᚨᚱᛃᚨ"}).result
```

```json
{
  "script": "elder-futhark",
  "output": "harja",
  "reverse": false,
  "rule_pack_version": "2026.12.6"
}
```

```js
wurda.transliterate({text: "harja", reverse: true}).result
```

```json
{
  "script": "elder-futhark",
  "output": "ᚺᚨᚱᛃᚨ",
  "reverse": true,
  "rule_pack_version": "2026.12.6"
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `script` | text | Target script ID. |
| `output` | text | Transliterated output text. |
| `reverse` | yes or no | Whether reverse transliteration was performed. |
| `rule_pack_version` | text | The version of the rules. |
