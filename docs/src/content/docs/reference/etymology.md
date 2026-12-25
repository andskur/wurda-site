---
title: etymology
description: Follow a word to its origins, step by step.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Starts at a word and follows its links to older words and to the words it was made from. It also gathers relatives in other languages.

| Language | Call |
| --- | --- |
| Rust | `Core::etymology(id, max_depth)` |
| JavaScript | `wurda.etymology(request)` |
| Swift | `wurda.etymology(EtymologyRequest(…))` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | text | yes | The entry ID. |
| `max_depth` | whole number | no | How many steps to follow from word to word. 4 by default, 16 at most. |

## Example

```js
wurda.etymology({id: "gem-pro/wulfaz-1", max_depth: 1}).result
```

```json
{
  "root": {
    "id": "gem-pro/wulfaz-1",
    "language": "gem-pro",
    "lemma": "wulfaz",
    "pos": "noun",
    "gender": "masc",
    "class": "noun.a.m",
    "gloss_preview": "wolf",
    "label": {"kind": "reconstructed", "inscriptions": [], "checked_against": "2026.12.20-1"}
  },
  "steps": [
    {
      "entry": {
        "id": "gem-pro/wulfaz-1",
        "language": "gem-pro",
        "lemma": "wulfaz",
        "pos": "noun",
        "gender": "masc",
        "class": "noun.a.m",
        "gloss_preview": "wolf",
        "label": {
          "kind": "reconstructed",
          "inscriptions": [],
          "checked_against": "2026.12.20-1"
        }
      },
      "depth": 0,
      "via_relation": null,
      "text": "From Pre-Germanic *wúlpos, from Proto-Indo-European *wĺ̥kʷos (“wolf”). In detail, the development ca…",
      "links": [
        {
          "relation": "inherited",
          "lang": "ine-pro",
          "term": "*wĺ̥kʷos",
          "gloss": "wolf",
          "target_id": null,
          "source": {
            "kind": "wiktionary",
            "page": "Reconstruction:Proto-Germanic/wulfaz",
            "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/wulfaz",
            "dump_date": "2026-10-01"
          },
          "review": {"status": "imported", "by": null, "date": null}
        }
      ],
      "descendants": [
        {
          "lang": "gmw-pro",
          "term": "*wulf",
          "target_id": null,
          "uncertain": false,
          "source": {
            "kind": "wiktionary",
            "page": "Reconstruction:Proto-Germanic/wulfaz",
            "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/wulfaz",
            "dump_date": "2026-10-01"
          },
          "review": {"status": "imported", "by": null, "date": null},
          "children": [
            {
              "lang": "ang",
              "term": "wulf",
              "target_id": null,
              "uncertain": false,
              "source": {
                "kind": "wiktionary",
                "page": "Reconstruction:Proto-Germanic/wulfaz",
                "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/wulfaz",
                "dump_date": "2026-10-01"
              },
              "review": {"status": "imported", "by": null, "date": null},
              "children": [
                {
                  "lang": "enm",
                  "term": "wolf",
                  "target_id": null,
                  "uncertain": false,
                  "source": {
                    "kind": "wiktionary",
                    "page": "Reconstruction:Proto-Germanic/wulfaz",
                    "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/wulfaz",
                    "dump_date": "2026-10-01"
                  },
                  "review": {"status": "imported", "by": null, "date": null},
                  "children": [
                    {
                      "lang": "en",
                      "term": "wolf",
                      "target_id": null,
                      "uncertain": false,
                      "source": {
                        "kind": "wiktionary",
                        "page": "Reconstruction:Proto-Germanic/wulfaz",
                        "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/wulfaz",
                        "dump_date": "2026-10-01"
                      },
                      "review": {"status": "imported", "by": null, "date": null},
                      "children": [
                        {
                          "lang": "io",
                          "term": "volfo",
                          "target_id": null,
                          "uncertain": false,
                          "source": {
                            "kind": "wiktionary",
                            "page": "Reconstruction:Proto-Germanic/wulfaz",
                            "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/wulfaz",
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
                // … 3 more
              ]
            }
            // … 2 more
          ]
        }
      ]
    }
  ],
  "cognates": [],
  "descendants": [
    {
      "lang": "gmw-pro",
      "term": "*wulf",
      "target_id": null,
      "uncertain": false,
      "source": {
        "kind": "wiktionary",
        "page": "Reconstruction:Proto-Germanic/wulfaz",
        "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/wulfaz",
        "dump_date": "2026-10-01"
      },
      "review": {"status": "imported", "by": null, "date": null},
      "children": [
        {
          "lang": "ang",
          "term": "wulf",
          "target_id": null,
          "uncertain": false,
          "source": {
            "kind": "wiktionary",
            "page": "Reconstruction:Proto-Germanic/wulfaz",
            "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/wulfaz",
            "dump_date": "2026-10-01"
          },
          "review": {"status": "imported", "by": null, "date": null},
          "children": [
            {
              "lang": "enm",
              "term": "wolf",
              "target_id": null,
              "uncertain": false,
              "source": {
                "kind": "wiktionary",
                "page": "Reconstruction:Proto-Germanic/wulfaz",
                "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/wulfaz",
                "dump_date": "2026-10-01"
              },
              "review": {"status": "imported", "by": null, "date": null},
              "children": [
                {
                  "lang": "en",
                  "term": "wolf",
                  "target_id": null,
                  "uncertain": false,
                  "source": {
                    "kind": "wiktionary",
                    "page": "Reconstruction:Proto-Germanic/wulfaz",
                    "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/wulfaz",
                    "dump_date": "2026-10-01"
                  },
                  "review": {"status": "imported", "by": null, "date": null},
                  "children": [
                    {
                      "lang": "io",
                      "term": "volfo",
                      "target_id": null,
                      "uncertain": false,
                      "source": {
                        "kind": "wiktionary",
                        "page": "Reconstruction:Proto-Germanic/wulfaz",
                        "url": "https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/wulfaz",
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
            // … 3 more
          ]
        }
        // … 2 more
      ]
    }
  ],
  "truncated": true,
  "cycle_detected": false,
  "label": {"kind": "reconstructed", "inscriptions": [], "checked_against": "2026.12.20-1"}
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `root` | [EntrySummary](/docs/reference/types/#entrysummary) | Root entry summary. |
| `steps` | list of [EtymologyStep](#etymologystep) | Visited entries in a fixed order. |
| `cognates` | list of [EtymologyLink](#etymologylink) | Deduplicated cognate links across walked steps. |
| `descendants` | list of [DescendantNode](#descendantnode) | Root descendant tree. |
| `truncated` | yes or no | There was more than you asked for. |
| `cycle_detected` | yes or no | Whether a cycle was encountered. |
| `label` | [Label](/docs/reference/types/#label) | Whether it is attested or reconstructed. |

### EtymologyStep

| Field | Type | Meaning |
| --- | --- | --- |
| `entry` | [EntrySummary](/docs/reference/types/#entrysummary) | Entry summary at this step. |
| `depth` | whole number | Hop depth from root. |
| `via_relation` | text | Relation that reached this step. Can be `null`. |
| `text` | text | Prose etymology summary. Can be `null`. |
| `links` | list of [EtymologyLink](#etymologylink) | Outgoing links from this entry. |
| `descendants` | list of [DescendantNode](#descendantnode) | Nested descendants of this entry. |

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

One walk visits at most 256 entries. For the whole family tree of a word, use [descendants](/docs/reference/descendants/).
