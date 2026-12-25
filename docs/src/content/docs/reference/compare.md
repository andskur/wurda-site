---
title: compare
description: Put two to eight words side by side.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Puts words side by side: runes, sound, inscriptions and case forms. It also says which of them alliterate or rhyme with each other. If one headword fits several entries, the answer is `ambiguous`, with the word and its candidates.

| Language | Call |
| --- | --- |
| Rust | `Core::compare(&CompareRequest)` |
| JavaScript | `wurda.compare(request)` |
| Swift | `wurda.compare(CompareRequest(…))` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `words` | list of text | yes | Two to eight headwords or entry IDs. |
| `language` | text | no | Only look in this language, such as `gem-pro`. Without it, all loaded dictionaries are used. |

## Example

```js
wurda.compare({words: ["harjaz", "hildiz"]}).result
```

```json
{
  "compared": {
    "words": [
      {
        "entry_id": "gem-pro/harjaz-1",
        "language": "gem-pro",
        "lemma": "harjaz",
        "label": {
          "kind": "attested",
          "inscriptions": [
            {"id": "dr-207", "reading_id": null}
            // … 1 more
          ],
          "checked_against": "2026.12.20-1"
        },
        "runes": "ᚺᚨᚱᛃᚨᛉ",
        "rune_count": 6,
        "meaning": "army",
        "pos": "noun",
        "gender": "masc",
        "class": "noun.ja.m",
        "stave": {"kind": "consonant", "value": "h"},
        "rime": {"nucleus": "a", "coda": "rj", "total": 18},
        "attestations": [
          {
            "inscription_id": "dr-207",
            "signum": "DR 207",
            "form": "harja",
            "kind": "direct"
          }
          // … 1 more
        ],
        "cases": {
          "scope": "singular",
          "nominative": ["harjaz"],
          "accusative": ["harją"],
          "genitive": ["harjas", "haris"],
          "dative": ["harjai"]
        }
      }
      // … 1 more
    ],
    "alliteration_groups": [
      {
        "stave": "h",
        "is_vowel": false,
        "entry_ids": ["gem-pro/harjaz-1", "gem-pro/hildiz-1"]
      }
    ],
    "rhyme_groups": [],
    "inscriptions_source": {
      "database": "Samnordisk runtextdatabas (Scandinavian Runic-text Database), Uppsala University",
      "version": "Rundata 3.1",
      "archive": "srd2014.zip",
      "sha256": "7ca23e9ef9355581bacb7dcffe00bf19bbfd67c1f4d4225291b1f0c1f5c3ed2b",
      "downloaded": "2026-12-19",
      "url": "https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas",
      "licence": "ODbL-1.0 AND DbCL-1.0",
      "attribution": "Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institut…"
    },
    "inscriptions_sources": [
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
}
```

## Answer

Either `compared`, with a `ComparePayload`, or `ambiguous`, with a `word` and its `candidates`.

| Field | Type | Meaning |
| --- | --- | --- |
| `words` | list of [CompareWord](#compareword) | Compared words in the exact order requested. |
| `alliteration_groups` | list of [CompareAlliterationGroup](#comparealliterationgroup) | Groups of two or more compared words that alliterate together. |
| `rhyme_groups` | list of [CompareRhymeGroup](#comparerhymegroup) | Groups of two or more compared words that rhyme together. |
| `inscriptions_source` | [InscriptionSourceInfo](/docs/reference/types/#inscriptionsourceinfo) | First loaded inscriptions source metadata and attribution, when loaded. Can be `null`. |
| `inscriptions_sources` | list of [InscriptionSourceInfo](/docs/reference/types/#inscriptionsourceinfo) | All loaded inscriptions sources in a fixed order. Left out when there is none. |

### CompareWord

| Field | Type | Meaning |
| --- | --- | --- |
| `entry_id` | text | The entry ID. |
| `language` | text | The language code. |
| `lemma` | text | The headword, without an asterisk. |
| `label` | [Label](/docs/reference/types/#label) | Whether it is attested or reconstructed. |
| `runes` | text | Runic rendering of the lemma, if a pairing exists for the language. Can be `null`. |
| `rune_count` | whole number | Number of rune glyphs in `runes` (excluding separators and spaces). |
| `meaning` | text | Preview of the first English gloss. |
| `pos` | text | The part of speech, such as `noun` or `verb`. |
| `gender` | `masc`, `fem` or `neut` | `masc`, `fem` or `neut`. Can be `null`. |
| `class` | text | The [class](/docs/engine/forms/) that decides its endings. Can be `null`. |
| `stave` | [StaveInfo](/docs/reference/types/#staveinfo) | Extracted alliteration stave. Can be `null`. |
| `rime` | [CompareRime](#comparerime) | Extracted full rhyme rime and lexicon total. Can be `null`. |
| `attestations` | list of [CompareAttestation](#compareattestation) | The inscriptions that carry the word. |
| `cases` | [CompareCases](#comparecases) | Singular case forms (or empty when the word has none). |

### CompareRime

| Field | Type | Meaning |
| --- | --- | --- |
| `nucleus` | text | Stressed vowel or diphthong nucleus. |
| `coda` | text | Post-vocalic consonant coda. |
| `total` | whole number | How many matches there are in all. |

### CompareAttestation

| Field | Type | Meaning |
| --- | --- | --- |
| `inscription_id` | text | Its ID in Wurda, such as `dr-207`. |
| `signum` | text | The number of the inscription, such as `DR 207`. |
| `form` | text | Form as inscribed (or full compound text for compound links). |
| `kind` | `direct` or `compound` | Whether the link is direct or part of a compound. |

### CompareCases

| Field | Type | Meaning |
| --- | --- | --- |
| `scope` | `singular` or `strong_masculine_singular` | Which subset of forms is shown, or `null` when the word has no such forms. Can be `null`. |
| `nominative` | list of text | Nominative variants stored in the pack. |
| `accusative` | list of text | Accusative variants stored in the pack. |
| `genitive` | list of text | Genitive variants stored in the pack. |
| `dative` | list of text | Dative variants stored in the pack. |

### CompareAlliterationGroup

| Field | Type | Meaning |
| --- | --- | --- |
| `stave` | text | Shared consonant stave, or `"vowel"` for any vowel group. |
| `is_vowel` | yes or no | Whether the group alliterates on vowels. |
| `entry_ids` | list of text | Entry IDs in input order. |

### CompareRhymeGroup

| Field | Type | Meaning |
| --- | --- | --- |
| `rime` | [RimeInfo](/docs/reference/types/#rimeinfo) | Shared rhyme nucleus and coda. |
| `entry_ids` | list of text | Entry IDs in input order. |
