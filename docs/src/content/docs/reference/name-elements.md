---
title: nameElements
description: The parts that known Germanic names are made of.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Lists the first and second parts that are known from names, with the evidence for each. Use it to offer a choice. Needs no request in JavaScript. Rust and Swift take a language, which can be left empty.

| Language | Call |
| --- | --- |
| Rust | `Core::name_elements(language)` |
| JavaScript | `wurda.nameElements()` |
| Swift | `wurda.nameElements()` |

## Example

```js
wurda.nameElements().result
```

```json
{
  "language": "gem-pro",
  "dump_date": "2026-10-01",
  "inscriptions_release": "2026.12.20-1",
  "first_elements": [
    {
      "entry_id": "gem-pro/agjo-1",
      "lemma": "agjō",
      "forms": ["agi"],
      "gloss_preview": "edge, corner",
      "evidence": [{"kind": "entry", "entry_id": "gem-pro/agithewaz-1"}]
    }
    // … 41 more
  ],
  "second_elements": [
    {
      "entry_id": "gem-pro/bergo-1",
      "lemma": "bergō",
      "ending_form": "bergō",
      "class": "noun.o.f",
      "gender": "fem",
      "female_ending": "bergō",
      "gloss_preview": "help",
      "evidence": [{"kind": "entry", "entry_id": "gem-pro/walubergo-1"}]
    }
    // … 24 more
  ],
  "inscriptions_attribution": "Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institut…"
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `language` | text | The language code. |
| `dump_date` | text | Pinned Wiktionary dump date (`YYYY-MM-DD`). |
| `inscriptions_release` | text | Inscriptions corpus release version referenced by attested names. |
| `first_elements` | list of [NameElementListItem](#nameelementlistitem) | Attested first elements sorted by lemma then entry ID. |
| `second_elements` | list of [NameSecondElementListItem](#namesecondelementlistitem) | Attested second elements sorted by ending form then entry ID. |
| `inscriptions_attribution` | text | Required Rundata attribution line when inscription evidence is cited. Can be `null`. |

### NameElementListItem

| Field | Type | Meaning |
| --- | --- | --- |
| `entry_id` | text | The entry ID. |
| `lemma` | text | The headword, without an asterisk. |
| `forms` | list of text | Attested first-part compounding forms. |
| `gloss_preview` | text | The first English meaning, in short. |
| `evidence` | list of [NameEvidenceInfo](#nameevidenceinfo) | Evidence items supporting this first element. |

### NameEvidenceInfo

| `kind` | Other fields |
| --- | --- |
| `entry` | `entry_id`: a name in the dictionary |
| `inscription` | `inscription_id`, `signum` and `token_index`: a word in an inscription |

### NameSecondElementListItem

| Field | Type | Meaning |
| --- | --- | --- |
| `entry_id` | text | The entry ID. |
| `lemma` | text | The headword, without an asterisk. |
| `ending_form` | text | Lowercase name-ending form used in dithematic names. |
| `class` | text | The [class](/docs/engine/forms/) that decides its endings. |
| `gender` | `masc`, `fem` or `neut` | `masc`, `fem` or `neut`. |
| `female_ending` | text | Attested feminine ending form. Can be `null`. |
| `gloss_preview` | text | The first English meaning, in short. |
| `evidence` | list of [NameEvidenceInfo](#nameevidenceinfo) | Evidence items supporting this second element. |
