---
title: buildName
description: Join two words into a Germanic name.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Joins two parts into a name and returns its runes and all its forms. [Names](/docs/engine/names/) lists the rules. In Rust the call is `build_name`, and on the command line [`name`](/docs/cli/name/).

| Language | Call |
| --- | --- |
| Rust | `Core::build_name(&NameRequest)` |
| JavaScript | `wurda.buildName(first, second, female?)` |
| Swift | `wurda.buildName(NameRequest(…))` |

## Request

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `first` | text | yes | The first part: a headword, an entry ID, or the form it takes in names, such as `hlewa`. |
| `second` | text | yes | The second part: a headword, an entry ID, or a name ending. |
| `female` | yes or no | no | Build a woman's name. Off by default. |
| `language` | text | no | The language. `gem-pro` by default. |
| `pairing` | text | no | How to spell the name in runes. The usual pairing of the language by default. |

## Example

```js
wurda.buildName("hlewa", "gastiz").result
```

```json
{
  "name": "Hlewagastiz",
  "nominative": "hlewagastiz",
  "language": "gem-pro",
  "class": "noun.i.m",
  "class_label": "i-stem (like *gastiz)",
  "gender": "masc",
  "label": "attested",
  "wiktionary_entry_id": null,
  "inscriptions": [
    {
      "inscription_id": "dr-12",
      "signum": "DR 12",
      "token_index": 1,
      "object": "gold horn",
      "find_place": "Gallehus, Sønderjylland, Denmark",
      "dating": "Proto-Norse period, 375/400–460/470 (Imer 2007)",
      "carved_form": "hlewagastiz",
      "carved_runes": "ᚺᛚᛖᚹᚨᚷᚨᛊᛏᛁᛉ",
      "wiktionary_runic": "ᚺᛚᛖᚹᚨᚷᚨᛊᛏᛁᛉ",
      "wiktionary_entry_id": null
    }
  ],
  "carved_form": "hlewagastiz",
  "carved_runes": "ᚺᛚᛖᚹᚨᚷᚨᛊᛏᛁᛉ",
  "first": {
    "entry_id": "gem-pro/hlewaz-1",
    "lemma": "hlewaz",
    "form": "hlewa",
    "variants": [],
    "gloss_preview": "fame",
    "origin": {"kind": "attested"},
    "evidence": [
      {
        "kind": "inscription",
        "inscription_id": "dr-12",
        "signum": "DR 12",
        "token_index": 1
      }
    ]
  },
  "second": {
    "entry_id": "gem-pro/gastiz-1",
    "lemma": "gastiz",
    "form": "gastiz",
    "variants": [],
    "gloss_preview": "stranger, guest",
    "origin": {"kind": "attested"},
    "evidence": [
      {"kind": "entry", "entry_id": "gem-pro/harjagastiz-1"}
      // … 1 more
    ]
  },
  "warnings": [],
  "runes": {
    "text": "ᚺᛚᛖᚹᚨᚷᚨᛊᛏᛁᛉ",
    "transliteration": "hlewagastiz",
    "pairing": {
      "id": "gem-pro.elder-futhark",
      "phonology": {"id": "gem-pro.wiktionary", "version": "1.0.0"},
      "orthography": {"id": "elder-futhark.early", "version": "1.0.0"},
      "transliteration": {"id": "elder-futhark.standard", "version": "1.0.0"}
    },
    "rule_pack_version": "2026.12.6",
    "trace": [
      {
        "stage": "segment",
        "rule": "segment",
        "note": "sounds from hlewagastiz",
        "before": "hlewagastiz",
        "after": "x l e w a g a s t i z",
        "span": {"start": 0, "end": 11}
      }
      // … 11 more
    ],
    "warnings": []
  },
  "paradigm": [
    {
      "slot": "Case=Nom|Number=Sing",
      "forms": [
        {
          "form": "hlewagastiz",
          "origin": "generated",
          "rune_keys": [],
          "label": {
            "kind": "reconstructed",
            "inscriptions": [],
            "checked_against": "2026.12.20-1"
          }
        }
      ]
    }
    // … 11 more
  ],
  "inscriptions_attribution": "Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institut…"
}
```

## Answer

| Field | Type | Meaning |
| --- | --- | --- |
| `name` | text | Display form with initial capital (for example `Hlewagastiz`). |
| `nominative` | text | Lowercase NFC nominative singular form. |
| `language` | text | The language code. |
| `class` | text | The [class](/docs/engine/forms/) that decides its endings. |
| `class_label` | text | Human-readable class label (for example `i-stem (like *gastiz)`). |
| `gender` | `masc`, `fem` or `neut` | `masc`, `fem` or `neut`. |
| `label` | `attested`, `known`, `new` or `guessed` | Whether it is attested or reconstructed. |
| `wiktionary_entry_id` | text | Matching Wiktionary given-name entry ID. Can be `null`. |
| `inscriptions` | list of [AttestedNameCitation](#attestednamecitation) | Attesting inscription citations (non-empty for `attested` names). |
| `carved_form` | text | Carved form from the primary attesting inscription, if attested. Can be `null`. |
| `carved_runes` | text | Carved runes from the primary attesting inscription, if attested. Can be `null`. |
| `first` | [NameElementPartInfo](#nameelementpartinfo) | First element (prototheme) breakdown. |
| `second` | [NameElementPartInfo](#nameelementpartinfo) | Second element (deuterotheme) breakdown. |
| `warnings` | list of [NameWarningInfo](#namewarninginfo) | Things to know that are not errors. |
| `runes` | [NameRunesInfo](#namerunesinfo) | Elder Futhark spelling and Alphabet trace for the built name. |
| `paradigm` | list of [ParadigmRow](/docs/reference/types/#paradigmrow) | Full generated inflectional paradigm in canonical slot order. |
| `inscriptions_attribution` | text | Required Rundata attribution line when inscription citations are present. Can be `null`. |

### AttestedNameCitation

| Field | Type | Meaning |
| --- | --- | --- |
| `inscription_id` | text | Its ID in Wurda, such as `dr-207`. |
| `signum` | text | The number of the inscription, such as `DR 207`. |
| `token_index` | whole number | Counted from 0: token index in the inscription. |
| `object` | text | Concise object description (type and material). Can be `null`. |
| `find_place` | text | Concise find-place label. Can be `null`. |
| `dating` | text | Dating summary. Can be `null`. |
| `carved_form` | text | Carved/normalised form from the inscription token (or `agreed_form` if no inscriptions pack). |
| `carved_runes` | text | Carved runic text from the inscription token (or Wiktionary runic form if no inscriptions pack). |
| `wiktionary_runic` | text | Runic `gmq-pro` descendant form recorded from Wiktionary. |
| `wiktionary_entry_id` | text | Matching Wiktionary compound given-name entry ID. Can be `null`. |

### NameElementPartInfo

| Field | Type | Meaning |
| --- | --- | --- |
| `entry_id` | text | The entry ID. |
| `lemma` | text | The headword, without an asterisk. |
| `form` | text | Lowercase compounding stem (first) or name-ending lemma (second) used in the built name. |
| `variants` | list of text | Rule-derived stem variants (for example `hari` for `harjaz`). |
| `gloss_preview` | text | The first English meaning, in short. |
| `origin` | [NamePartOrigin](#namepartorigin) | `attested` when the form is known from names. Otherwise `rule`, with the rule and whether the evidence for it is weak. |
| `evidence` | list of [NameEvidenceInfo](#nameevidenceinfo) | Evidence items supporting this attested element (empty for rule-guessed first elements). |

### NamePartOrigin

| `kind` | Other fields |
| --- | --- |
| `attested` | None. The form is known from names |
| `rule` | `rule_id`, and `weak_evidence`, which is true when few known names support the rule |

### NameEvidenceInfo

| `kind` | Other fields |
| --- | --- |
| `entry` | `entry_id`: a name in the dictionary |
| `inscription` | `inscription_id`, `signum` and `token_index`: a word in an inscription |

### NameWarningInfo

| Field | Type | Meaning |
| --- | --- | --- |
| `part` | text | Part that emitted the warning (`"first"` or `"second"`). |
| `rule_id` | text | Rule ID responsible for the warning. |
| `message` | text | Plain-English warning naming the rule, supporting counts, and counter-examples. |

### NameRunesInfo

| Field | Type | Meaning |
| --- | --- | --- |
| `text` | text | The runes. |
| `transliteration` | text | Standard Latin transliteration. |
| `pairing` | [PairingRef](/docs/reference/types/#pairingref) | The pairing that was used. |
| `rule_pack_version` | text | The version of the rules. |
| `trace` | list of [TraceStep](/docs/reference/types/#tracestep) | Pipeline trace steps. |
| `warnings` | list of [WarningInfo](/docs/reference/types/#warninginfo) | Things to know that are not errors. |

| `label` | Meaning |
| --- | --- |
| `attested` | An inscription carries this name |
| `known` | The dictionary has it, but no loaded inscription does |
| `new` | Both parts are known from names, but not together |
| `guessed` | At least one part was formed by a rule |
