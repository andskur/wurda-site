---
title: Exit codes and errors
description: Exit codes of the wurda command and the error codes behind them.
---

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | It worked. An empty search result counts as success |
| 2 | The command line was wrong, for example a missing word |
| 3 | The input could not be used, or the word was not found |
| 4 | Data is missing or can't be opened |
| 5 | Building or validating data failed |
| 6 | A signature or a checksum is wrong |

## Error codes

You see these in `error.code` with [`--json`](/docs/cli/json/), and in the libraries.

| Code | Exit | When |
| --- | --- | --- |
| `invalid_input` | 3 | The input makes no sense here, or a headword has several entries |
| `input_too_long` | 3 | Over one of the [limits](/docs/code/limits/) |
| `not_found` | 3 | No such entry or inscription |
| `retired` | 3 | The entry ID existed once and was withdrawn |
| `unknown_language` | 3 | No such language code |
| `unknown_pairing` | 3 | No such pairing |
| `unknown_script` | 3 | No such script |
| `unknown_character` | 3 | A character that is not in the script |
| `unmapped_input` | 3 | A letter that is not in the spelling of the language |
| `unmapped_sound` | 3 | A sound with no rune for it |
| `lemma_class_mismatch` | 3 | The word does not fit the class it was given |
| `missing_stems` | 3 | A word needs stems that were not given |
| `pack` | 4 | A data pack can't be read. When the cause is a wrong checksum, the exit code is 6 |
| `rule_pack` | 4 | A file with script or verse rules can't be read |
| `table_pack` | 4 | A file with form tables can't be read |
| `duplicate_language` | 4 | Two dictionary packs for one language |
| `not_available` | 4 | It needs a pack that is not loaded |
| `build_failed` | 5 | A pack could not be built |
| `validation_failed` | 5 | Source files did not pass a check |
| `signature` | 6 | The signature does not match |
| `manifest` | 6 | The release list does not match |
| `incompatible` | 6 | The pack needs another version of Wurda |
| `pack_hash` | 6 | The checksum of a pack does not match |

## Common problems

**"no inscriptions pack loaded"**: `attests` and `inscription` need an inscription pack. See [Get the data](/docs/start/data/).

**"ambiguous lemma"**: the headword has several entries. Use one of the IDs in the message.

**"unknown_character" from `read` or `translit`**: these expect runes. To go from Latin letters to runes, use `translit --reverse` or `write`.
