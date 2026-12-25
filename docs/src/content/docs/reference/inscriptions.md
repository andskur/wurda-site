---
title: inscriptions
description: All inscriptions in the loaded packs.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Lists every inscription in the loaded packs, with place, object and date. Use it for a list, a filter or a map, and [inscription](/docs/reference/inscription/) for the details. Needs no request.

| Language | Call |
| --- | --- |
| Rust | `Core::inscriptions()` |
| JavaScript | `wurda.inscriptions()` |
| Swift | `wurda.inscriptions()` |

## Example

```js
wurda.inscriptions().result
```

```json
{
  "inscriptions": [
    {
      "id": "bo-kj47",
      "signum": "Bo KJ47",
      "find_place": {
        "place": "Svarteborg",
        "parish": "Svarteborgs sn",
        "district": "Tunge hd",
        "municipality": "Munkedal",
        "country": "SE"
      },
      "object_type_sv": "medaljong",
      "object_type_en": "medallion",
      "dating": {
        "text": "U ca 450-550",
        "period": "proto_norse",
        "year_from": 450,
        "year_to": 550
      },
      "transliteration": "§PA ssigaduz §PB ... §QA igaduz §QB ...",
      "runes": "ᛊᛊᛁᚷᚨᛞᚢᛉ ᛁᚷᚨᛞᚢᛉ",
      "attests_count": 0,
      "corpus": "scandinavia",
      "corpus_label": "Scandinavia",
      "source": {
        "database": "Samnordisk runtextdatabas (Scandinavian Runic-text Database), Uppsala University",
        "version": "Rundata 3.1",
        "archive": "srd2014.zip",
        "sha256": "7ca23e9ef9355581bacb7dcffe00bf19bbfd67c1f4d4225291b1f0c1f5c3ed2b",
        "downloaded": "2026-12-19",
        "url": "https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas",
        "licence": "ODbL-1.0 AND DbCL-1.0",
        "attribution": "Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institut…"
      }
    }
    // … 428 more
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
  "sources": [
    {
      "database": "Samnordisk runtextdatabas (Scandinavian Runic-text Database), Uppsala University",
      "version": "Rundata 3.1",
      "archive": "srd2014.zip",
      "sha256": "7ca23e9ef9355581bacb7dcffe00bf19bbfd67c1f4d4225291b1f0c1f5c3ed2b",
      "downloaded": "2026-12-19",
      "url": "https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas",
      "licence": "ODbL-1.0 AND DbCL-1.0",
      "attribution": "Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institut…"
    }
    // … 1 more
  ]
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `inscriptions` | list of [InscriptionSummary](#inscriptionsummary) | All inscriptions stored across all loaded packs in a fixed order. |
| `source` | [InscriptionSourceInfo](/docs/reference/types/#inscriptionsourceinfo) | Where it comes from. |
| `sources` | list of [InscriptionSourceInfo](/docs/reference/types/#inscriptionsourceinfo) | All loaded inscriptions sources in a fixed order. Left out when there is none. |

### InscriptionSummary

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Its ID in Wurda, such as `dr-207`. |
| `signum` | text | The number of the inscription, such as `DR 207`. |
| `find_place` | [InscriptionFindPlace](#inscriptionfindplace) | Find place details. |
| `object_type_sv` | text | Object type in Swedish, as in Rundata. Can be `null`. |
| `object_type_en` | text | Plain-English object type translation. Can be `null`. |
| `dating` | [InscriptionDatingInfo](#inscriptiondatinginfo) | How old it is. |
| `transliteration` | text | The reading in Latin letters, as the source has it. |
| `runes` | text | The reading in runes, where the letters allow it. Can be `null`. |
| `attests_count` | whole number | How many dictionary words it carries. |
| `corpus` | text | The ID of the collection, `scandinavia` or `continental`. Left out when there is none. |
| `corpus_label` | text | The name of that collection. Left out when there is none. |
| `region_label` | text | The region or group, if the source names one. Left out when there is none. |
| `source_url` | text | The record in the source database. Left out when there is none. |
| `title_en` | text | English object title. Left out when there is none. |
| `title_de` | text | German object title. Left out when there is none. |
| `source` | [InscriptionSourceInfo](/docs/reference/types/#inscriptionsourceinfo) | Where it comes from. Left out when there is none. |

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
