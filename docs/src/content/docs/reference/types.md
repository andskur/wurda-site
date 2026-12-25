---
title: Shared types
description: The small objects that many answers of Wurda have in common.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

These objects appear inside the answers of several calls.

## Label

Says how sure a word, form, spelling or reading is. [Attested and reconstructed](/docs/start/labels/) explains it.

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | `reconstructed`, `attested` or `mixed` | `attested` or `reconstructed`. |
| `inscriptions` | list of text or [InscriptionRef](#inscriptionref) | The inscriptions that carry it. Empty for `reconstructed`. |
| `checked_against` | text | The version of the inscriptions that was checked. Can be `null`. |

## InscriptionRef

One inscription in a label.

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Stable inscription ID. |
| `reading_id` | text | Reading ID within the inscription. Can be `null`. |

## EntrySummary

A short description of an entry.

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | The entry ID. |
| `language` | text | The language code. |
| `lemma` | text | The headword, without an asterisk. |
| `pos` | text | The part of speech, such as `noun` or `verb`. |
| `gender` | text | `masc`, `fem` or `neut`. Can be `null`. |
| `class` | text | The [class](/docs/engine/forms/) that decides its endings. Can be `null`. |
| `gloss_preview` | text | The first English meaning, in short. |
| `label` | [Label](#label) | Whether it is attested or reconstructed. |

## SourceInfo

Where a fact comes from. Which fields it has depends on `kind`.

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | text | `wiktionary`, `work` (a book or paper) or `inscription`. |
| `page` | text | The Wiktionary page. Left out when there is none. |
| `url` | text | Its address. Left out when there is none. |
| `dump_date` | text | The date of the Wiktionary copy that was used. Left out when there is none. |
| `work` | text | The key of the book or paper. Left out when there is none. |
| `locator` | text | The page or section in it. Left out when there is none. |
| `citation` | text | The reference in words. Left out when there is none. |
| `inscription` | text | The inscription. Left out when there is none. |

## ReviewInfo

Whether somebody has checked a fact.

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | text | `imported` as it stands, `reviewed` by the project, or `verified` by an expert. |
| `by` | text | Who checked it. Can be `null`. |
| `date` | text | When. Can be `null`. |

## Attestation

One place where an inscription carries a word.

| Field | Type | Meaning |
| --- | --- | --- |
| `inscription_id` | text | Its ID in Wurda, such as `dr-207`. |
| `signum` | text | The number of the inscription, such as `DR 207`. |
| `object_type` | text | Object type as in the source database. Can be `null`. |
| `object_type_sv` | text | Object type in Swedish, as in Rundata. Left out when there is none. |
| `object_type_en` | text | Plain-English object type translation. Left out when there is none. |
| `find_place` | text | Compact find place label (place, district, country). Can be `null`. |
| `dating` | text | Dating string as in the source database. |
| `token_raw` | text | Token text as carved/transliterated in the source. |
| `token_normalised` | text | Normalised lowercase transliteration token. Can be `null`. |
| `kind` | `direct` or `compound` | `direct` when the word stands alone, `compound` when it is part of a longer word. |
| `matched_form` | text | Full matched inscription word form. |
| `reading` | text | Normal spelling (`FORNSPR`). Can be `null`. |
| `translation` | text | English translation. Can be `null`. |
| `basis` | text | Why the link was accepted: `sources_agree` or `reviewed`. |
| `sources` | list of [AttestationSource](#attestationsource) | Source citations backing this accepted link. |
| `corpus` | text | The ID of the collection, `scandinavia` or `continental`. Left out when there is none. |
| `corpus_label` | text | The name of that collection. Left out when there is none. |
| `region_label` | text | The region or group, if the source names one. Left out when there is none. |
| `source_url` | text | The record in the source database. Left out when there is none. |
| `source` | [InscriptionSourceInfo](#inscriptionsourceinfo) | Where it comes from. Left out when there is none. |
| `transliteration` | text | The whole inscription in Latin letters. Left out when there is none. |
| `runes` | text | The whole inscription in runes, if it can be shown. Left out when there is none. |
| `token_span` | [Span](#span) | Where the word stands in `transliteration`. Left out when there is none. |
| `token_runes_span` | [Span](#span) | Where the word stands in `runes`. Left out when there is none. |

## AttestationSource

What an accepted link between a word and an inscription rests on.

| `kind` | Other fields |
| --- | --- |
| `rundata` | `database`, `file` and `signum`: a record in the Scandinavian Runic-text Database |
| `wiktionary` | `page`, `url`, `dump_date`, `lexicon_pack` and `term`: a Wiktionary page that names the inscription |
| `corpus` | `database`, `signum`, and if known `file`, `id` and `url`: a record in another collection |

## InscriptionSourceInfo

The database behind a pack of inscriptions, with the credit line that its licence asks for.

| Field | Type | Meaning |
| --- | --- | --- |
| `database` | text | Upstream database name. |
| `version` | text | Upstream database version. |
| `archive` | text | Official archive filename. |
| `sha256` | text | Archive SHA-256 hex digest. |
| `downloaded` | text | Download date (`YYYY-MM-DD`). |
| `url` | text | Official upstream URL. |
| `licence` | text | Licence ID string. |
| `attribution` | text | Required human-readable attribution line. |

## WriteResult

A word or text in runes. It is the whole answer of [write](/docs/reference/write/), and part of the answer of [entry](/docs/reference/entry/).

| Field | Type | Meaning |
| --- | --- | --- |
| `text` | text | The runes. |
| `transliteration` | text | Standard Latin transliteration. |
| `direction` | text | Writing direction hint. |
| `glyphs` | list of [GlyphItem](#glyphitem) | The runes one by one, each with the letters it came from. |
| `trace` | list of [TraceStep](#tracestep) | Every step, when you asked for it. |
| `alternatives` | list of [WriteAlternative](#writealternative) | Alternative spellings. |
| `warnings` | list of [WarningInfo](#warninginfo) | Things to know that are not errors. |
| `pairing` | [PairingRef](#pairingref) | The pairing that was used. |
| `basis` | [BasisRef](#basisref) | What the spelling rests on. |
| `rule_pack_version` | text | The version of the rules. |
| `entry_id` | text | The entry, when you gave an entry ID. Can be `null`. |
| `label` | [Label](#label) | Whether it is attested or reconstructed. |

## GlyphItem

One rune in a result.

| Field | Type | Meaning |
| --- | --- | --- |
| `char` | text | Primary Unicode character. Can be `null`. |
| `letter` | text | Script letter ID. Can be `null`. |
| `variant` | text | Variant shape ID. Can be `null`. |
| `input_span` | [Span](#span) | Input byte span. |

## WriteAlternative

Another possible spelling.

| Field | Type | Meaning |
| --- | --- | --- |
| `text` | text | The runes. |
| `transliteration` | text | Standard Latin transliteration. |
| `toggled` | list of [RuleToggle](#ruletoggle) | Rule toggles applied. |

## RuleToggle

A spelling rule that was switched for an alternative.

| Field | Type | Meaning |
| --- | --- | --- |
| `rule` | text | Toggled rule ID. |
| `active` | yes or no | Whether the rule was active. |

## TraceStep

One step from letters to runes.

| Field | Type | Meaning |
| --- | --- | --- |
| `stage` | text | Pipeline stage. |
| `rule` | text | Rule ID. |
| `before` | text | Representation before the rule fired. |
| `after` | text | Representation after the rule fired. |
| `span` | [Span](#span) | Input byte span. |
| `note` | text | Plain-English explanation. Can be `null`. |

## WarningInfo

Something to know about a result that is not an error.

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | text | `unattested_in_period`, `disputed_sound_value` or `input_substitution`. |
| `message` | text | Plain-English message. |
| `subject` | text | Related letter or rule ID. Can be `null`. |
| `span` | [Span](#span) | Related byte span. Can be `null`. |

## PairingRef

The pairing that was used, with the versions of its three profiles.

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Pairing ID. |
| `phonology` | [ProfileRef](#profileref) | The Phonology profile. |
| `orthography` | [ProfileRef](#profileref) | The Orthography profile. |
| `transliteration` | [ProfileRef](#profileref) | The Transliteration profile. |

## ProfileRef

A set of rules and its version.

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | text | Profile ID. |
| `version` | text | Semantic version string. |

## BasisRef

What a spelling in runes rests on.

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | text | Basis classification. |
| `text_id` | text | Basis entry ID. |
| `text` | text | Plain-English basis text. |

## ParadigmRow

One line in a table of forms.

| Field | Type | Meaning |
| --- | --- | --- |
| `slot` | text | Which form it is, such as `Case=Dat\|Number=Plur`. |
| `forms` | list of [ParadigmForm](#paradigmform) | Forms for this slot in display order. |

## ParadigmForm

One form.

| Field | Type | Meaning |
| --- | --- | --- |
| `form` | text | Inflected form text. |
| `origin` | text | `generated` by the rules, `overridden` or `curated` by hand, or taken from `wiktionary`. |
| `rune_keys` | list of text | Precomputed rune keys for this form. |
| `label` | [Label](#label) | Whether it is attested or reconstructed. |

## StaveInfo

The sound that alliterates.

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | `vowel` or `consonant` | `vowel` or `consonant`. |
| `value` | text | The sound, such as `h` or `st`. |

## RimeInfo

The part of a word that rhymes.

| Field | Type | Meaning |
| --- | --- | --- |
| `nucleus` | text | The stressed vowel or diphthong. |
| `coda` | text | The consonants after it. |

## Span

A stretch of text, counted in bytes.

| Field | Type | Meaning |
| --- | --- | --- |
| `start` | whole number | Where it starts, in bytes of UTF-8. |
| `end` | whole number | Where it ends, the first byte after it. |

## WurdaError

What you get when a call fails. [Exit codes and errors](/docs/cli/errors/) lists every code.

| Field | Type | Meaning |
| --- | --- | --- |
| `code` | text | Stable error code. |
| `message` | text | Plain-English error message. |
| `details` | [ErrorDetails](#errordetails) | Structured error details. |

## ErrorDetails

The facts behind an error. Fields that don't apply are `null`.

| Field | Type | Meaning |
| --- | --- | --- |
| `pack_code` | text | Underlying pack error code (`pack_magic`, `pack_major`, `pack_hash`, and so on). Can be `null`. |
| `field` | text | Offending request field name. Can be `null`. |
| `limit` | whole number | Configured upper limit when `input_too_long` triggers. Can be `null`. |
| `id` | text | Identifier involved in the error (entry, language, pairing, or script). Can be `null`. |
| `character` | text | Offending input character. Can be `null`. |
| `sound` | text | Unmapped sound ID. Can be `null`. |
| `profile` | text | Profile ID involved in the error. Can be `null`. |
| `span` | [Span](#span) | Byte span in caller input. Can be `null`. |
| `candidates` | list of text | Candidate entry IDs when a lookup is ambiguous. Can be `null`. |
| `detail` | text | Additional plain-English detail. Can be `null`. |
