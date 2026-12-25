---
title: entry
description: Everything the dictionary knows about one word.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Returns everything about one word: meanings, class, origin, relatives, runes and inscriptions. Several entries can share one headword. Then the answer is `ambiguous`, with a list to choose from, instead of `found`. Ask again with an entry ID.

| Language | Call |
| --- | --- |
| Rust | `Core::entry(&EntryRequest)` |
| JavaScript | `wurda.entry(request)` |
| Swift | `wurda.entry(EntryRequest(…))` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id_or_lemma` | text | yes | An entry ID such as `gem-pro/wulfaz-1`, or a headword, with or without the asterisk. |
| `language` | text | no | Only look in this language, such as `gem-pro`. Without it, all loaded dictionaries are used. |
| `with_runes` | yes or no | no | Add the word in runes to the answer. |

## Examples

```js
wurda.entry({id_or_lemma: "gem-pro/hundaz-1"}).result
```

```json
{
  "found": {
    "id": "gem-pro/hundaz-1",
    "language": "gem-pro",
    "lemma": "hundaz",
    "pos": "noun",
    "affix": null,
    "gender": "masc",
    "class": "noun.a.m",
    "senses": [
      {
        "id": "s1",
        "glosses": [
          {
            "lang": "en",
            "text": "dog",
            "source": {
              "kind": "wiktionary",
              "page": "Reconstruction:Proto-Germanic/hundaz",
              "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/hundaz",
              "dump_date": "2026-10-01"
            },
            "review": {"status": "imported", "by": null, "date": null}
          }
        ],
        "tags": ["masculine", "reconstruction"]
      }
    ],
    "etymology": {
      "text": "From Pre-Germanic *ḱun-tós, *ḱwn̥tós, an enlargement of Proto-Indo-European *ḱwṓ (“dog”). For the en…",
      "links": [
        {
          "relation": "derived",
          "lang": "ine-pro",
          "term": "*ḱwṓ",
          "gloss": "dog",
          "target_id": null,
          "source": {
            "kind": "wiktionary",
            "page": "Reconstruction:Proto-Germanic/hundaz",
            "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/hundaz",
            "dump_date": "2026-10-01"
          },
          "review": {"status": "imported", "by": null, "date": null}
        }
        // … 1 more
      ],
      "descendants": [
        {
          "lang": "gmw-pro",
          "term": "*hund",
          "target_id": null,
          "uncertain": false,
          "source": {
            "kind": "wiktionary",
            "page": "Reconstruction:Proto-Germanic/hundaz",
            "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/hundaz",
            "dump_date": "2026-10-01"
          },
          "review": {"status": "imported", "by": null, "date": null},
          "children": [
            {
              "lang": "ang",
              "term": "hund",
              "target_id": null,
              "uncertain": false,
              "source": {
                "kind": "wiktionary",
                "page": "Reconstruction:Proto-Germanic/hundaz",
                "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/hundaz",
                "dump_date": "2026-10-01"
              },
              "review": {"status": "imported", "by": null, "date": null},
              "children": [
                {
                  "lang": "enm",
                  "term": "hound",
                  "target_id": null,
                  "uncertain": false,
                  "source": {
                    "kind": "wiktionary",
                    "page": "Reconstruction:Proto-Germanic/hundaz",
                    "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/hundaz",
                    "dump_date": "2026-10-01"
                  },
                  "review": {"status": "imported", "by": null, "date": null},
                  "children": [
                    {
                      "lang": "en",
                      "term": "hound",
                      "target_id": null,
                      "uncertain": false,
                      "source": {
                        "kind": "wiktionary",
                        "page": "Reconstruction:Proto-Germanic/hundaz",
                        "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/hundaz",
                        "dump_date": "2026-10-01"
                      },
                      "review": {"status": "imported", "by": null, "date": null},
                      "children": []
                    }
                    // … 1 more
                  ]
                }
                // … 2 more
              ]
            }
            // … 4 more
          ]
        }
        // … 2 more
      ]
    },
    "runes": {
      "text": "ᚺᚢᛞᚨᛉ",
      "transliteration": "hudaz",
      "entry_id": "gem-pro/hundaz-1",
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
      "trace": [],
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
      "label": {
        "kind": "reconstructed",
        "inscriptions": [],
        "checked_against": "2026.12.20-1"
      }
    },
    "sources": [
      {
        "kind": "wiktionary",
        "page": "Reconstruction:Proto-Germanic/hundaz",
        "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/hundaz",
        "dump_date": "2026-10-01"
      }
    ],
    "review": {"status": "imported", "by": null, "date": null},
    "label": {
      "kind": "attested",
      "inscriptions": [{"id": "dr-em85-128b", "reading_id": null}],
      "checked_against": "2026.12.20-1"
    },
    "attestations": [
      {
        "inscription_id": "dr-em85-128b",
        "signum": "DR EM85;128B",
        "object_type": "rosettfibula",
        "object_type_sv": "rosettfibula",
        "object_type_en": "rosette fibula",
        "find_place": "Himlingøje, Bjæverskov hd, Sjælland, DK",
        "dating": "U 210/220-250/260 (Imer 2007)",
        "token_raw": "(w)iduhudaz",
        "token_normalised": "widuhudaz",
        "kind": "compound",
        "matched_form": "widuhudaz",
        "reading": "§P \"Widuhundaz §Q ... \"Widuhundaz",
        "translation": "§P Widuhundaz §Q ... Widuhundaz",
        "basis": "sources_agree",
        "sources": [
          {
            "kind": "rundata",
            "database": "Rundata 3.1",
            "file": "RUNTEXT",
            "signum": "DR EM85;128B $U"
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
        "transliteration": "§P (w)iduhudaz §Q ... (w)iduhudaz",
        "runes": "ᚹᛁᛞᚢᚺᚢᛞᚨᛉ ᚹᛁᛞᚢᚺᚢᛞᚨᛉ",
        "token_span": {"start": 4, "end": 15},
        "token_runes_span": {"start": 0, "end": 27}
      }
      // … 1 more
    ]
  }
}
```

A headword that several entries share:

```js
wurda.entry({id_or_lemma: "ab"}).result
```

```json
{
  "ambiguous": [
    {
      "id": "gem-pro/ab-1",
      "language": "gem-pro",
      "lemma": "ab",
      "pos": "adv",
      "gender": null,
      "class": null,
      "gloss_preview": "away",
      "label": {
        "kind": "reconstructed",
        "inscriptions": [],
        "checked_against": "2026.12.20-1"
      }
    },
    {
      "id": "gem-pro/ab-2",
      "language": "gem-pro",
      "lemma": "ab",
      "pos": "adp",
      "gender": null,
      "class": null,
      "gloss_preview": "away from, off of",
      "label": {
        "kind": "reconstructed",
        "inscriptions": [],
        "checked_against": "2026.12.20-1"
      }
    }
  ]
}
```

## Answer

Either `found`, with an `EntryDetail`, or `ambiguous`, with a list of [EntrySummary](/docs/reference/types/#entrysummary).

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | The entry ID. |
| `language` | text | The language code. |
| `lemma` | text | The headword, without an asterisk. |
| `pos` | text | The part of speech, such as `noun` or `verb`. |
| `affix` | text | For parts of words: `prefix` or `suffix`. Can be `null`. |
| `gender` | text | `masc`, `fem` or `neut`. Can be `null`. |
| `class` | text | The [class](/docs/engine/forms/) that decides its endings. Can be `null`. |
| `senses` | list of [SenseItem](#senseitem) | Ordered senses. |
| `sources` | list of [SourceInfo](/docs/reference/types/#sourceinfo) | Entry-level sources. |
| `review` | [ReviewInfo](/docs/reference/types/#reviewinfo) | Whether somebody has checked it. |
| `etymology` | [EntryEtymology](#entryetymology) | Etymology summary. |
| `runes` | [WriteResult](/docs/reference/types/#writeresult) | The headword in runes, when you asked for it with `with_runes`. Can be `null`. |
| `label` | [Label](/docs/reference/types/#label) | Whether it is attested or reconstructed. |
| `attestations` | list of [Attestation](/docs/reference/types/#attestation) | The inscriptions that carry the word. Left out when there is none. |

### SenseItem

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Sense ID. |
| `glosses` | list of [GlossItem](#glossitem) | Glosses in this sense. |
| `tags` | list of text | Usage or semantic tags. |

### GlossItem

| Field | Type | Meaning |
| --- | --- | --- |
| `lang` | text | Gloss language code. |
| `text` | text | Gloss text. |
| `source` | [SourceInfo](/docs/reference/types/#sourceinfo) | Where it comes from. |
| `review` | [ReviewInfo](/docs/reference/types/#reviewinfo) | Whether somebody has checked it. |

### EntryEtymology

| Field | Type | Meaning |
| --- | --- | --- |
| `text` | text | Prose etymology summary. Can be `null`. |
| `links` | list of [EtymologyLink](#etymologylink) | Outgoing ancestor, donor, and cognate links. |
| `descendants` | list of [DescendantNode](#descendantnode) | Nested descendant reflexes. |

### EtymologyLink

| Field | Type | Meaning |
| --- | --- | --- |
| `relation` | text | `inherited`, `derived`, `borrowed`, `cognate` or `uncertain`. |
| `lang` | text | Related language code. |
| `term` | text | Related term text. Can be `null`. |
| `gloss` | text | Gloss. Can be `null`. |
| `target_id` | text | Its entry in Wurda, if there is one. Can be `null`. |
| `source` | [SourceInfo](/docs/reference/types/#sourceinfo) | Where it comes from. |
| `review` | [ReviewInfo](/docs/reference/types/#reviewinfo) | Whether somebody has checked it. |

### DescendantNode

| Field | Type | Meaning |
| --- | --- | --- |
| `lang` | text | Daughter language code. |
| `term` | text | The word. |
| `roman` | text | A spelling in Latin letters, as Wiktionary gives it. Left out when there is none. |
| `target_id` | text | Its entry in Wurda, if there is one. Can be `null`. |
| `uncertain` | yes or no | Whether the derivation is uncertain. |
| `source` | [SourceInfo](/docs/reference/types/#sourceinfo) | Where it comes from. |
| `review` | [ReviewInfo](/docs/reference/types/#reviewinfo) | Whether somebody has checked it. |
| `children` | list of [DescendantNode](#descendantnode) | Nested child reflexes. |

In Rust, `entry_full` also adds the whole text of each inscription. The other libraries always do.
