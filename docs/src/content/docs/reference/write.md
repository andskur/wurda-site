---
title: write
description: Write a word or a text in runes.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Turns a word, a text or a dictionary entry into runes. [How writing works](/docs/engine/writing/) follows one word through all the steps, and [Spelling rules](/docs/engine/spelling-rules/) lists every rule.

| Language | Call |
| --- | --- |
| Rust | `Core::write(&WriteRequest)` |
| JavaScript | `wurda.write(request)` |
| Swift | `wurda.write(WriteRequest(…))` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `text_or_id` | text | yes | A text of up to 256 characters and 32 words, or an entry ID. |
| `pairing` | text | no | Which language in which script. `gem-pro.elder-futhark` by default. |
| `separator` | `none`, `space`, `single-dot`, `double-dot` or `cross` | no | What stands between words. The pairing decides when you leave it out, and for Proto-Germanic that is `none`. |
| `direction` | `ltr`, `rtl` or `boustrophedon` | no | The writing direction. The runes stay in reading order. This only tells your program how to draw them. |
| `max_alternatives` | whole number | no | How many other possible spellings you want, 0 to 16. 4 by default. |
| `trace` | yes or no | no | Add every step from the Latin letters to the runes. |

## Examples

```js
wurda.write({text_or_id: "hundaz", trace: true}).result
```

```json
{
  "text": "ᚺᚢᛞᚨᛉ",
  "transliteration": "hudaz",
  "entry_id": null,
  "glyphs": [
    {
      "letter": "elder.hagalaz",
      "char": "ᚺ",
      "variant": null,
      "input_span": {"start": 0, "end": 1}
    }
    // … 4 more
  ],
  "alternatives": [
    {
      "text": "ᚺᚢᚾᛞᚨᛉ",
      "transliteration": "hundaz",
      "toggled": [{"rule": "eld.nasal-stop-written", "active": true}]
    }
  ],
  "trace": [
    {
      "stage": "segment",
      "rule": "segment",
      "note": "sounds from hundaz",
      "before": "hundaz",
      "after": "x u n d a z",
      "span": {"start": 0, "end": 6}
    },
    {
      "stage": "cluster",
      "rule": "eld.nasal-stop",
      "note": "A nasal directly before a stop is not written.",
      "before": "n",
      "after": "",
      "span": {"start": 2, "end": 3}
    },
    {
      "stage": "letter",
      "rule": "eld.z",
      "note": "z is written ᛉ; it never starts a word.",
      "before": "z",
      "after": "elder.algiz",
      "span": {"start": 5, "end": 6}
    }
    // … 4 more
  ],
  "warnings": [],
  "pairing": {
    "id": "gem-pro.elder-futhark",
    "phonology": {"id": "gem-pro.wiktionary", "version": "1.0.0"},
    "orthography": {"id": "elder-futhark.early", "version": "1.0.0"},
    "transliteration": {"id": "elder-futhark.standard", "version": "1.0.0"}
  },
  "rule_pack_version": "2026.12.6",
  "basis": {
    "kind": "convention",
    "text_id": "basis.gem-pro.elder-futhark",
    "text": "Proto-Germanic is reconstructed and was never written in runes. The oldest runic inscriptions are in…"
  },
  "direction": "ltr",
  "label": {"kind": "reconstructed", "inscriptions": [], "checked_against": "2026.12.20-1"}
}
```

A letter that Proto-Germanic does not have:

```js
wurda.write({text_or_id: "xylo"}).error
```

```json
{
  "code": "unmapped_input",
  "message": "unmapped_input: character 'x' at 0..1",
  "details": {
    "pack_code": null,
    "field": null,
    "limit": null,
    "id": null,
    "character": "x",
    "sound": null,
    "profile": null,
    "span": {"start": 0, "end": 1},
    "candidates": null,
    "detail": null
  }
}
```

## Answer

A [WriteResult](/docs/reference/types/#writeresult):

| Field | Type | Meaning |
| --- | --- | --- |
| `text` | text | The runes. |
| `transliteration` | text | Standard Latin transliteration. |
| `direction` | text | Writing direction hint. |
| `glyphs` | list of [GlyphItem](/docs/reference/types/#glyphitem) | The runes one by one, each with the letters it came from. |
| `trace` | list of [TraceStep](/docs/reference/types/#tracestep) | Every step, when you asked for it. |
| `alternatives` | list of [WriteAlternative](/docs/reference/types/#writealternative) | Alternative spellings. |
| `warnings` | list of [WarningInfo](/docs/reference/types/#warninginfo) | Things to know that are not errors. |
| `pairing` | [PairingRef](/docs/reference/types/#pairingref) | The pairing that was used. |
| `basis` | [BasisRef](/docs/reference/types/#basisref) | What the spelling rests on. |
| `rule_pack_version` | text | The version of the rules. |
| `entry_id` | text | The entry, when you gave an entry ID. Can be `null`. |
| `label` | [Label](/docs/reference/types/#label) | Whether it is attested or reconstructed. |
