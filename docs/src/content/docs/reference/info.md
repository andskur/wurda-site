---
title: info
description: Versions, loaded packs, licences and credits.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Says which versions are running and which packs are open. Its `attribution` list holds the credit lines that you must show when you publish results. Needs no request.

| Language | Call |
| --- | --- |
| Rust | `Core::info()` |
| JavaScript | `wurda.info()` |
| Swift | `wurda.info()` |

## Example

```js
wurda.info().result
```

```json
{
  "sdk_version": "0.7.0",
  "alphabet_version": "0.1.0",
  "alphabet_rule_pack_version": "2026.12.6",
  "morphology_version": "0.2.0",
  "morphology_table_pack_version": "2026.12.7",
  "prosody_version": "0.2.0",
  "prosody_rule_pack_version": "2026.12.5",
  "lexicon_version": "0.3.0",
  "packs": [
    {
      "data_version": "2026.10.01-3",
      "format_major": 2,
      "format_minor": 2,
      "languages": ["gem-pro"],
      "licence": "CC BY-SA 4.0",
      "attribution": "English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contr…",
      "builder_version": "0.3.0",
      "alphabet_rule_pack": "2026.12.6",
      "morphology_table_pack": "2026.12.7",
      "orthography_majors": {"gem-pro.elder-futhark": 1},
      "counts": {
        "entries": 5764,
        "senses": 7790,
        "forms": 178431,
        "names": 60,
        "redirects": 0,
        "etymology_links": 7309,
        "descendants": 480940
      },
      "sources": [
        {
          "id": "enwiktionary-2026-10-01",
          "name": "English Wiktionary via kaikki.org (wiktextract)",
          "licence": "CC BY-SA 4.0",
          "url": "https://kaikki.org/dictionary/raw-wiktextract-data.jsonl.gz",
          "attribution": "English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022), CC BY-SA 4.0"
        }
      ]
    }
  ],
  "inscriptions_pack": {
    "corpus_id": "scandinavia",
    "corpus_label": "Scandinavia",
    "data_version": "2026.12.20-1",
    "format_major": 1,
    "format_minor": 0,
    "lexicon_version": "2026.10.01-1",
    "alphabet_rule_pack": "2026.12.6",
    "builder_version": "0.2.0",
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
    "counts": {
      "inscriptions": 278,
      "tokens": 887,
      "accepted_direct": 163,
      "accepted_compound": 19,
      "attested_entries": 75
    }
  },
  "inscriptions_packs": [
    {
      "corpus_id": "scandinavia",
      "corpus_label": "Scandinavia",
      "data_version": "2026.12.20-1",
      "format_major": 1,
      "format_minor": 0,
      "lexicon_version": "2026.10.01-1",
      "alphabet_rule_pack": "2026.12.6",
      "builder_version": "0.2.0",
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
      "counts": {
        "inscriptions": 278,
        "tokens": 887,
        "accepted_direct": 163,
        "accepted_compound": 19,
        "attested_entries": 75
      }
    }
    // … 1 more
  ],
  "licences": ["CC BY-SA 4.0", "CC-BY-SA-4.0", "ODbL-1.0 AND DbCL-1.0"],
  "attribution": [
    "English Wiktionary contributors via kaikki.org (wiktextract; Tatu Ylonen, LREC 2022) and Wurda contr…",
    "Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institut…",
    "Based on RunesDB.de find data, Göttingen Academy of Sciences and Humanities in Lower Saxony (RuneS),…"
  ],
  "warnings": []
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `sdk_version` | text | The version of Wurda itself. |
| `alphabet_version` | text | Alphabet engine crate version. |
| `morphology_version` | text | Morphology engine crate version. |
| `prosody_version` | text | Prosody engine crate version. |
| `lexicon_version` | text | Lexicon reader crate version. |
| `alphabet_rule_pack_version` | text | Loaded Alphabet rule pack content version. |
| `morphology_table_pack_version` | text | Loaded Morphology table pack content version. |
| `prosody_rule_pack_version` | text | Loaded Prosody rule pack content version. |
| `packs` | list of [PackSummary](#packsummary) | Summaries of all loaded lexicon packs. |
| `inscriptions_pack` | [InscriptionsPackSummary](#inscriptionspacksummary) | The first loaded pack of inscriptions. Use `inscriptions_packs` in new programs. Left out when there is none. |
| `inscriptions_packs` | list of [InscriptionsPackSummary](#inscriptionspacksummary) | Summaries of all loaded inscriptions packs in a fixed order. Left out when there is none. |
| `warnings` | list of text | Things to know that are not errors. |
| `licences` | list of text | Deduplicated licences across loaded packs. |
| `attribution` | list of text | Deduplicated attribution notices across loaded packs. |

### PackSummary

| Field | Type | Meaning |
| --- | --- | --- |
| `corpus_id` | text | Which collection the pack holds. Left out when there is none. |
| `corpus_label` | text | The name of that collection. Left out when there is none. |
| `data_version` | text | Data version. |
| `format_major` | whole number | Pack format major version. |
| `format_minor` | whole number | Pack format minor version. |
| `languages` | list of text | Language codes included in this pack. |
| `licence` | text | Combined data licence string. |
| `attribution` | text | Combined attribution notice. |
| `builder_version` | text | Builder version that created the pack. |
| `alphabet_rule_pack` | text | Alphabet rule pack version used for rune keys. Can be `null`. |
| `morphology_table_pack` | text | Morphology table pack version used for forms. Can be `null`. |
| `orthography_majors` | map | Orthography major versions used for rune keys, keyed by pairing ID. |
| `counts` | [PackCountsSummary](#packcountssummary) | Record counts inside the pack. |
| `sources` | list of [PackSourceSummary](#packsourcesummary) | Contributing sources. |

### PackCountsSummary

| Field | Type | Meaning |
| --- | --- | --- |
| `entries` | whole number | Active entries in the pack. |
| `senses` | whole number | Total senses across active entries. |
| `forms` | whole number | Total packed form rows. |
| `names` | whole number | Entries with name metadata. |
| `redirects` | whole number | Redirect and retirement records. |
| `etymology_links` | whole number | Total etymology links. |
| `descendants` | whole number | Total descendant tree nodes. |

### PackSourceSummary

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Stable source ID. |
| `name` | text | Human-readable source name. |
| `licence` | text | Licence ID. |
| `url` | text | Canonical URL. |
| `attribution` | text | Required attribution notice. |

### InscriptionsPackSummary

| Field | Type | Meaning |
| --- | --- | --- |
| `corpus_id` | text | Which collection the pack holds. Left out when there is none. |
| `corpus_label` | text | The name of that collection. Left out when there is none. |
| `data_version` | text | Data version. |
| `format_major` | whole number | Pack format major version. |
| `format_minor` | whole number | Pack format minor version. |
| `lexicon_version` | text | Lexicon pack version verified at build time. |
| `alphabet_rule_pack` | text | Alphabet rule pack version used at build time. |
| `builder_version` | text | Builder version that created the pack. |
| `source` | [InscriptionSourceInfo](/docs/reference/types/#inscriptionsourceinfo) | Where it comes from. |
| `counts` | [InscriptionsCountsSummary](#inscriptionscountssummary) | Record and accepted link counts. |

### InscriptionsCountsSummary

| Field | Type | Meaning |
| --- | --- | --- |
| `inscriptions` | whole number | Total inscriptions in the pack. |
| `tokens` | whole number | Total tokens across all inscriptions. |
| `accepted_direct` | whole number | Accepted direct links in the pack. |
| `accepted_compound` | whole number | Accepted compound links in the pack. |
| `attested_entries` | whole number | Distinct lexicon entries with at least one accepted link. |
