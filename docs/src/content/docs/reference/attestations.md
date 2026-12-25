---
title: attestations
description: The inscriptions that carry a word.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Lists the inscriptions that carry a word, alone or inside a compound. It needs at least one pack of inscriptions. On the command line this is [`attests`](/docs/cli/attests/).

| Language | Call |
| --- | --- |
| Rust | `Core::attests(id_or_lemma)` |
| JavaScript | `wurda.attestations(idOrLemma)` |
| Swift | `wurda.attestations(idOrLemma)` |

## Request

One text: an entry ID or a headword.

## Example

```js
wurda.attestations("harjaz").result
```

```json
{
  "entry_id": "gem-pro/harjaz-1",
  "lemma": "harjaz",
  "pos": "noun",
  "gloss_preview": "army; army leader; commander; warrior",
  "label": {
    "kind": "attested",
    "inscriptions": [
      {"id": "dr-207", "reading_id": null}
      // … 1 more
    ],
    "checked_against": "2026.12.20-1"
  },
  "attestations": [
    {
      "inscription_id": "dr-207",
      "signum": "DR 207",
      "object_type": "kam",
      "object_type_sv": "kam",
      "object_type_en": "comb",
      "find_place": "Vimose, Odense hd, Fyn, DK",
      "dating": "U ca 160 (Imer 2007)",
      "token_raw": "harja",
      "token_normalised": "harja",
      "kind": "direct",
      "matched_form": "harja",
      "reading": "\"Harja.",
      "translation": "Harja.",
      "basis": "sources_agree",
      "sources": [
        {
          "kind": "rundata",
          "database": "Rundata 3.1",
          "file": "RUNTEXT",
          "signum": "DR 207 U"
        }
        // … 1 more
      ],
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
      },
      "transliteration": "harja",
      "runes": "ᚺᚨᚱᛃᚨ",
      "token_span": {"start": 0, "end": 5},
      "token_runes_span": {"start": 0, "end": 15}
    }
    // … 1 more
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
  ]
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `entry_id` | text | The entry ID. |
| `lemma` | text | The headword, without an asterisk. |
| `pos` | text | The part of speech, such as `noun` or `verb`. |
| `gloss_preview` | text | The first English meaning, in short. |
| `label` | [Label](/docs/reference/types/#label) | Whether it is attested or reconstructed. |
| `attestations` | list of [Attestation](/docs/reference/types/#attestation) | The inscriptions that carry the word. |
| `source` | [InscriptionSourceInfo](/docs/reference/types/#inscriptionsourceinfo) | Where it comes from. |
| `sources` | list of [InscriptionSourceInfo](/docs/reference/types/#inscriptionsourceinfo) | All loaded inscriptions sources in a fixed order. Left out when there is none. |

In Rust, `attests_full` adds the whole text of each inscription.
