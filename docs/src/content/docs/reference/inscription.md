---
title: inscription
description: One inscription with the object, the runes, the readings and the words.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Returns one inscription with its object, date, runes, readings and linked words.

| Language | Call |
| --- | --- |
| Rust | `Core::inscription(id_or_signum)` |
| JavaScript | `wurda.inscription(idOrSignum)` |
| Swift | `wurda.inscription(idOrSignum)` |

## Request

One text: the number of the inscription, such as `DR 207`, or its ID, `dr-207`. Capitals and spaces don't matter.

## Example

```js
wurda.inscription("DR 207").result
```

```json
{
  "id": "dr-207",
  "signum": "DR 207",
  "rundata_signum": "DR 207 U",
  "other_signa": ["KJ 26", "DK Fyn 19"],
  "object": {
    "object_type": "kam",
    "object_type_sv": "kam",
    "object_type_en": "comb",
    "material_type": "ben/horn",
    "material_type_sv": "ben/horn",
    "material_type_en": "bone/horn",
    "material": "ben",
    "material_sv": "ben",
    "material_en": "bone",
    "find_place": {
      "place": "Vimose",
      "parish": "Næsbyhoved Broby sn",
      "district": "Odense hd, Fyn",
      "municipality": "Odense",
      "country": "DK"
    },
    "current_location": "Nationalmuseet (22657)",
    "lost": false
  },
  "dating": {
    "text": "U ca 160 (Imer 2007)",
    "period": "proto_norse",
    "year_from": 160,
    "year_to": 160
  },
  "transliteration": "harja",
  "runes": "ᚺᚨᚱᛃᚨ",
  "readings": [
    {
      "kind": "fornspr",
      "language_label": "urnordisk",
      "text": "\"Harja.",
      "source_file": "FORNSPR",
      "source_signum": "DR 207 U"
    }
    // … 2 more
  ],
  "tokens": [
    {
      "index": 0,
      "section": "A",
      "raw": "harja",
      "normalised": "harja",
      "runes": "ᚺᚨᚱᛃᚨ",
      "links": [
        {
          "entry": "gem-pro/harjaz-1",
          "kind": "direct",
          "basis": "sources_agree",
          "matched_form": "harja",
          "sources": [
            {
              "kind": "rundata",
              "database": "Rundata 3.1",
              "file": "RUNTEXT",
              "signum": "DR 207 U"
            }
            // … 1 more
          ]
        }
      ],
      "span": {"start": 0, "end": 5},
      "runes_span": {"start": 0, "end": 15}
    }
  ],
  "source": {
    "database": "Samnordisk runtextdatabas (Scandinavian Runic-text Database), Uppsala University",
    "version": "Rundata 3.1",
    "archive": "srd2014.zip",
    "sha256": "7ca23e9ef9355581bacb7dcffe00bf19bbfd67c1f4d4225291b1f0c1f5c3ed2b",
    "downloaded": "2026-12-19",
    "url": "https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas",
    "licence": "ODbL-1.0 AND DbCL-1.0",
    "attribution": "Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institut…"
  },
  "corpus": "scandinavia",
  "corpus_label": "Scandinavia"
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Its ID in Wurda, such as `dr-207`. |
| `signum` | text | The number of the inscription, such as `DR 207`. |
| `rundata_signum` | text | The number in Rundata with its marks. Empty for other sources. |
| `other_signa` | list of text | Other numbers for the same object. |
| `object` | [InscriptionObjectInfo](#inscriptionobjectinfo) | What it is and where it was found. |
| `dating` | [InscriptionDatingInfo](#inscriptiondatinginfo) | How old it is. |
| `transliteration` | text | The reading in Latin letters, as the source has it. |
| `runes` | text | The reading in runes, where the letters allow it. Can be `null`. |
| `readings` | list of [InscriptionReadingInfo](#inscriptionreadinginfo) | The text in normal spelling, translations and notes. |
| `tokens` | list of [InscriptionTokenInfo](#inscriptiontokeninfo) | The words, with their links to the dictionary. |
| `source` | [InscriptionSourceInfo](/docs/reference/types/#inscriptionsourceinfo) | The database, with its credit line. |
| `corpus` | text | The ID of the collection, `scandinavia` or `continental`. Left out when there is none. |
| `corpus_label` | text | The name of that collection. Left out when there is none. |
| `region_label` | text | The region or group, if the source names one. Left out when there is none. |
| `source_id` | text | Upstream record ID. Left out when there is none. |
| `source_url` | text | The record in the source database. Left out when there is none. |
| `title_en` | text | English object title. Left out when there is none. |
| `title_de` | text | German object title. Left out when there is none. |
| `certainty_note` | text | A note when few runes or none are certain. Left out when there is none. |
| `sections` | list of [InscriptionSectionInfo](#inscriptionsectioninfo) | The parts and lines of the inscription, with damaged places. Left out when there is none. |
| `additional_matches` | list of [InscriptionResult](#answer) | Other objects that share the number you asked for. Left out when there is none. |

### InscriptionObjectInfo

| Field | Type | Meaning |
| --- | --- | --- |
| `object_type` | text | Object type as in Rundata. Can be `null`. |
| `object_type_sv` | text | Object type in Swedish, as in Rundata. Left out when there is none. |
| `object_type_en` | text | Plain-English object type translation. Left out when there is none. |
| `material_type` | text | Material category as in Rundata. Can be `null`. |
| `material_type_sv` | text | Material category in Swedish, as in Rundata. Left out when there is none. |
| `material_type_en` | text | Plain-English material category translation. Left out when there is none. |
| `material` | text | Specific material as in Rundata. Can be `null`. |
| `material_sv` | text | Specific material in Swedish, as in Rundata. Left out when there is none. |
| `material_en` | text | Plain-English material translation. Left out when there is none. |
| `find_place` | [InscriptionFindPlace](#inscriptionfindplace) | Find place details. |
| `current_location` | text | Current museum or location. Can be `null`. |
| `lost` | yes or no | Whether the object is lost. |

### InscriptionFindPlace

| Field | Type | Meaning |
| --- | --- | --- |
| `place` | text | Place name. Can be `null`. |
| `parish` | text | Parish (*socken*). Can be `null`. |
| `district` | text | District (*härad* or *fylke*). Can be `null`. |
| `municipality` | text | Municipality (*kommun*). Can be `null`. |
| `country` | text | Two-letter country code, such as `DK`. Can be `null`. |
| `coordinates` | [Coordinates](#coordinates) | Geographic coordinates of the find spot. Left out when there is none. |
| `unknown_provenance` | yes or no | `true` when provenance is unknown or bought on the art market. Left out when there is none. |

### Coordinates

| Field | Type | Meaning |
| --- | --- | --- |
| `lat` | number | Latitude in decimal degrees. |
| `lon` | number | Longitude in decimal degrees. |

### InscriptionDatingInfo

| Field | Type | Meaning |
| --- | --- | --- |
| `text` | text | Rundata dating text. |
| `period` | text | Period classification tag. |
| `year_from` | whole number | Earliest stated year, if numeric. Can be `null`. |
| `year_to` | whole number | Latest stated year, if numeric. Can be `null`. |

### InscriptionReadingInfo

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | text | Reading kind (`fornspr`, `fvn`, `english`). |
| `language_label` | text | Language label. |
| `text` | text | Reading or translation text. |
| `source_file` | text | Rundata source file (`FORNSPR`, `FVN`, `ENGLISH`). |
| `source_signum` | text | Rundata signum. |

### InscriptionTokenInfo

| Field | Type | Meaning |
| --- | --- | --- |
| `index` | whole number | Counted from 0: token index. |
| `section` | text | Parent section label. |
| `raw` | text | Raw transliteration token text. |
| `normalised` | text | Normalised lowercase transliteration string. Can be `null`. |
| `runes` | text | Runes rendered from `normalised`. Can be `null`. |
| `links` | list of [InscriptionTokenLinkInfo](#inscriptiontokenlinkinfo) | Accepted links only. |
| `span` | [Span](/docs/reference/types/#span) | Where the word stands in the transliteration. Left out when there is none. |
| `runes_span` | [Span](/docs/reference/types/#span) | Where the word stands in the runes. Left out when there is none. |

### InscriptionTokenLinkInfo

| Field | Type | Meaning |
| --- | --- | --- |
| `entry` | text | Stable lexicon entry ID. |
| `kind` | `direct` or `compound` | Direct or compound link kind. |
| `basis` | text | Why the link was accepted: `sources_agree` or `reviewed`. |
| `matched_form` | text | Matched inscription word form. |
| `sources` | list of [AttestationSource](/docs/reference/types/#attestationsource) | Source citations. |

### InscriptionSectionInfo

| Field | Type | Meaning |
| --- | --- | --- |
| `label` | text | Whether it is attested or reconstructed. |
| `variant_group` | text | Variant group ID. Left out when there is none. |
| `period` | text | Period classification tag. |
| `lines` | list of [InscriptionLineInfo](#inscriptionlineinfo) | Lines inside the section. |

### InscriptionLineInfo

| Field | Type | Meaning |
| --- | --- | --- |
| `index` | whole number | Counted from 0: line index within its section. |
| `text` | text | Transliteration line text. |
| `cleaned` | text | Cleaned reading string preserving uncertainty markers. Left out when there is none. |
| `runes` | text | Rendered runic line string. Left out when there is none. |
| `runes_basis` | text | Basis for `runes` (`rendering_of_reading`). Left out when there is none. |
| `runes_reason` | text | Reason why `runes` is omitted. Left out when there is none. |
| `damage` | list of [DamageSpan](#damagespan) | Structured damage spans on `text`. Left out when there is none. |

### DamageSpan

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | text | Damage category (`uncertain`, `supplied`, `lacuna`, `unreadable`). |
| `start` | whole number | Inclusive UTF-8 start byte offset in line text. |
| `end` | whole number | Exclusive UTF-8 end byte offset in line text. |

The runes are made from the published reading. They are not a drawing of the object.

In Rust, `inscription_full` also says where each word stands in the text. The other libraries always do.
