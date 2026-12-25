---
title: metre
description: Check a verse against the old Germanic metres.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Checks verse lines against one metre or all six, and explains every line. [Metre rules](/docs/engine/metre/) lists what is checked. Give exactly one of `text`, `words` and `inscription`.

| Language | Call |
| --- | --- |
| Rust | `Core::metre(&MetreRequest)` |
| JavaScript | `wurda.metre(request)` |
| Swift | `wurda.json("metre", request)` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `language` | text | no | `gem-pro` (the default) or `non`, Old Norse. |
| `metre` | text | no | Check only this metre. Without it, all six are checked. |
| `text` | text | no | The verse. A new line or ` / ` ends a line. Up to 64 lines, 512 words and 8,192 characters. |
| `words` | list of [MetreWordInput](#metrewordinput) | no | The verse word by word, when you want to set the stress or name the entries yourself. |
| `inscription` | text | no | The number of an inscription in a loaded pack. |
| `section` | text | no | One part of that inscription, such as `§C`. |

### MetreWordInput

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `form` | text | yes | The word in normalised spelling. |
| `entry_id` | text | no | Its dictionary entry, if you know it. |
| `stress` | `stressed` or `unstressed` | no | Set the stress yourself instead of leaving it to the rules. |
| `line_break_after` | yes or no | no | The verse line ends after this word. |

## Example

```js
wurda.metre({text: "ek hlewagastiz holtijaz / horna tawido", metre: "germanic_long_line"}).result
```

```json
{
  "source": {"kind": "composition", "label": "composition", "inscription": null},
  "language": "gem-pro",
  "rule_pack_version": "2026.12.5",
  "not_found_words": ["hlewagastiz", "holtijaz", "horna"],
  "suggestions": [],
  "metres": [
    {
      "metre_id": "germanic_long_line",
      "metre_name": "Germanic long line",
      "usage": "period_form",
      "usage_note": null,
      "verdict": "fits",
      "fragment": false,
      "division": "given",
      "equally_good_divisions": 1,
      "assumptions": [
        {
          "line_index": null,
          "code": "rhythm_not_judged",
          "detail": "For early runic and Proto-Germanic texts, only alliteration is judged; rhythm and syllable weight we…"
        }
        // … 3 more
      ],
      "lines": [
        {
          "index": 0,
          "role": "on_verse",
          "words": ["ek", "hlewagastiz", "holtijaz"],
          "raw_syllables": 8,
          "resolved_syllables": 7,
          "stressed_words": [1, 2],
          "staves": [
            {
              "word_index": 1,
              "word": "hlewagastiz",
              "stave": "h",
              "is_head_stave": false,
              "promoted": false
            },
            {
              "word_index": 2,
              "word": "holtijaz",
              "stave": "h",
              "is_head_stave": false,
              "promoted": false
            }
          ],
          "head_stave": null,
          "rhymes": [],
          "rules": [
            {
              "rule": "alliteration",
              "status": "pass",
              "reason_code": "staves_match",
              "detail": "2 stave(s) match head stave 'h'.",
              "source": "Sievers 1893, §18.1, p. 36; Pettit 2023, p. 20 n. 26"
            },
            {
              "rule": "positions",
              "status": "unknown",
              "reason_code": "rhythm_not_judged",
              "detail": "Rhythm and syllable weight are not judged for early runic and Proto-Germanic texts.",
              "source": "Marold 2011, pp. 74-75, 86"
            }
          ]
        }
        // … 1 more
      ]
    }
  ]
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `source` | [MetreSource](#metresource) | Where it comes from. |
| `language` | text | The language code. |
| `rule_pack_version` | text | The version of the rules. |
| `not_found_words` | list of text | Proto-Germanic words that are not in the dictionary. |
| `suggestions` | list of [MetreSuggestion](#metresuggestion) | Commands that find a fitting word when a stave or rhyme is missing. Only for Proto-Germanic. |
| `metres` | list of [MetreCheckItem](#metrecheckitem) | One result for each metre, with metres of the period first. |

### MetreSource

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | `composition` or `inscription` | Source category (`composition` or `inscription`). |
| `label` | text | Whether it is attested or reconstructed. |
| `inscription` | [MetreInscriptionCitation](#metreinscriptioncitation) | Inscription citation details when `kind == MetreSourceKind::Inscription`. Can be `null`. |

### MetreInscriptionCitation

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Stable inscription ID. |
| `signum` | text | The number of the inscription, such as `DR 207`. |
| `rundata_signum` | text | Full Rundata signum with flags. |
| `section` | text | Selected section label, if applicable. Can be `null`. |
| `reading_kind` | text | Reading kind (`fornspr`, `fvn`, or `transliteration`). |
| `attribution` | text | Required Rundata attribution line. |

### MetreSuggestion

| Field | Type | Meaning |
| --- | --- | --- |
| `line_index` | whole number | Counted from 0: line index where the rule failed. |
| `stave` | text | Missing stave value, if applicable. Can be `null`. |
| `missing_kind` | text | Rule kind (`alliteration` or `rhyme`). |
| `word` | text | Seed word used in the suggested command. Can be `null`. |
| `command` | text | Ready-to-run `wurda alliterate` or `wurda rhyme` command. |
| `reason` | text | Plain-English explanation. |

### MetreCheckItem

| Field | Type | Meaning |
| --- | --- | --- |
| `metre_id` | text | Metre ID (for example `drottkvaett`). |
| `metre_name` | text | Display name. |
| `usage` | `period_form` or `modern_use` | Period classification label. |
| `usage_note` | text | Human-readable usage note when `usage == MetreUsage::ModernUse`. Can be `null`. |
| `verdict` | `fits`, `close`, `does_not_fit` or `cannot_tell` | Four-valued verdict. |
| `fragment` | yes or no | True when the input is shorter than a complete stanza. |
| `division` | `given` or `chosen_by_wurda` | Whether line breaks were supplied or chosen automatically. |
| `equally_good_divisions` | whole number | Number of equally good divisions found when chosen automatically. |
| `assumptions` | list of [MetreAssumption](#metreassumption) | What had to be assumed to get this result. |
| `lines` | list of [MetreLine](#metreline) | Per-line analysis results. |

### MetreAssumption

| Field | Type | Meaning |
| --- | --- | --- |
| `line_index` | whole number | Counted from 0: line index where the note applies. Can be `null`. |
| `code` | text | Stable machine-readable code. |
| `detail` | text | Plain-English explanation. |

### MetreLine

| Field | Type | Meaning |
| --- | --- | --- |
| `index` | whole number | Counted from 0: line index. |
| `role` | `on_verse`, `off_verse` or `full_line` | Structural role assigned to the line. |
| `words` | list of text | Words assigned to the line. |
| `raw_syllables` | whole number | Raw syllable count before resolution or enclitic merging. |
| `resolved_syllables` | whole number | Position count after resolution and enclitic merging. |
| `stressed_words` | list of whole number | Indices of words treated as stressed. |
| `staves` | list of [MetreStave](#metrestave) | Alliterating staves participating in this line. |
| `head_stave` | text | Head stave of this line, if off-verse. Can be `null`. |
| `rhymes` | list of [MetreRhyme](#metrerhyme) | Internal rhyme pairs found on this line. |
| `rules` | list of [MetreRuleOutcome](#metreruleoutcome) | Individual rule outcomes for this line. |

### MetreStave

| Field | Type | Meaning |
| --- | --- | --- |
| `word_index` | whole number | Counted from 0: word index within the line. |
| `word` | text | Surface word text. |
| `stave` | text | Normalised stave value (for example `h`, `st`, `vowel:a`). |
| `is_head_stave` | yes or no | True if this word carries the head stave (*höfuðstafr*). |
| `promoted` | yes or no | True if a normally unstressed word was promoted to carry this stave. |

### MetreRhyme

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | `full` or `half` | Full or half rhyme. |
| `first_word_index` | whole number | Counted from 0: index of the first word. |
| `first_word` | text | First word text. |
| `first_syllable` | whole number | First rhyming syllable index inside the word. |
| `first_segment` | text | Matched vowel+coda snippet for the first syllable. |
| `second_word_index` | whole number | Counted from 0: index of the second word. |
| `second_word` | text | Second word text. |
| `second_syllable` | whole number | Second rhyming syllable index inside the word. |
| `second_segment` | text | Matched vowel+coda snippet for the second syllable. |
| `second_is_penultimate` | yes or no | Whether the second rhyming syllable sits on the penultimate syllable. |
| `used_vowel_equivalence` | yes or no | True when matched using an early skaldic vowel equivalence (such as `a` : `ǫ`). |

### MetreRuleOutcome

| Field | Type | Meaning |
| --- | --- | --- |
| `rule` | text | Rule category (`alliteration`, `positions`, `stresses`, `cadence`, or `rhyme`). |
| `status` | `pass`, `miss` or `unknown` | Pass, miss, or unknown. |
| `reason_code` | text | Stable reason code. |
| `detail` | text | Plain-English explanation. |
| `source` | text | Where it comes from. |

In Swift, `json` takes the request as JSON text and returns the answer as JSON text.
