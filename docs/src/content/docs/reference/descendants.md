---
title: descendants
description: The family tree of a word in the later languages.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Returns the words that came from this one, as a tree of languages. Spellings of one language that share the same branch are joined into one node.

| Language | Call |
| --- | --- |
| Rust | `Core::descendants(id)` |
| JavaScript | `wurda.descendants(id)` |
| Swift | `wurda.descendants(id)` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `id` | text | yes | The entry ID. |

## Example

```js
wurda.descendants({id: "gem-pro/wulfaz-1"}).result
```

```json
{
  "entry_id": "gem-pro/wulfaz-1",
  "nodes": [
    {
      "lang": "gmw-pro",
      "lang_name": "Proto-West Germanic",
      "terms": [{"term": "*wulf"}],
      "uncertain": false,
      "children": [
        {
          "lang": "ang",
          "lang_name": "Old English",
          "terms": [{"term": "wulf"}],
          "uncertain": false,
          "children": [
            {
              "lang": "enm",
              "lang_name": "Middle English",
              "terms": [
                {"term": "wolf"}
                // … 3 more
              ],
              "uncertain": false,
              "children": [
                {
                  "lang": "en",
                  "lang_name": "English",
                  "terms": [{"term": "wolf"}],
                  "uncertain": false,
                  "children": [
                    {
                      "lang": "io",
                      "lang_name": "Ido",
                      "terms": [{"term": "volfo"}],
                      "uncertain": false,
                      "children": []
                    }
                    // … 1 more
                  ]
                }
                // … 1 more
              ]
            }
          ]
        }
        // … 4 more
      ]
    }
    // … 2 more
  ],
  "total_nodes": 45,
  "language_count": 45
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `entry_id` | text | The entry ID. |
| `nodes` | list of [MergedDescendant](#mergeddescendant) | Merged descendant tree preserving input order and optional Wiktionary `roman` spellings. |
| `total_nodes` | whole number | Total merged nodes across all levels. |
| `language_count` | whole number | Count of distinct language codes across all levels. |

### MergedDescendant

| Field | Type | Meaning |
| --- | --- | --- |
| `lang` | text | Wiktionary language code. |
| `lang_name` | text | Full English language name, if known in the bundled table. Left out when there is none. |
| `terms` | list of [DescendantTerm](#descendantterm) | Merged reflex terms sharing this language, certainty, and child subtree. |
| `uncertain` | yes or no | Whether this derivation is marked uncertain. |
| `children` | list of [MergedDescendant](#mergeddescendant) | Merged nested child reflexes. |

### DescendantTerm

| Field | Type | Meaning |
| --- | --- | --- |
| `term` | text | Term in the descendant language's own script. |
| `roman` | text | A spelling in Latin letters, as Wiktionary gives it. Left out when there is none. |

`lang` is Wiktionary's code of the language. [languageNames](/docs/reference/language-names/) has the names.
