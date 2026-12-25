---
title: Call reference
description: Every call of the Wurda engine with its request, its answer, all fields and a real example.
---

Every question you can put to the engine has its own page here. Each page shows the request, all fields of the answer, and an answer from the real dictionary.

The answers are shown as JSON, with the field names that Rust, JavaScript and the [`--json` output](/docs/cli/json/) of the command line use. In Swift the same names are written like `entryId`.

## Dictionary

| Call | What it does |
| --- | --- |
| [search](/docs/reference/search/) | Find words by headword, meaning or form |
| [entry](/docs/reference/entry/) | Everything about one word |
| [paradigm](/docs/reference/paradigm/) | All forms of a word |
| [analyse](/docs/reference/analyse/) | From a form back to its word |
| [etymology](/docs/reference/etymology/) | Where a word comes from |
| [descendants](/docs/reference/descendants/) | What it became later |
| [compare](/docs/reference/compare/) | Two to eight words side by side |

## Runes

| Call | What it does |
| --- | --- |
| [write](/docs/reference/write/) | A word in runes, with every step |
| [read](/docs/reference/read/) | The words that runes may stand for |
| [transliterate](/docs/reference/transliterate/) | Runes to Latin letters and back |
| [scripts](/docs/reference/scripts/) | The runes with their names and sounds |
| [pairings](/docs/reference/pairings/) | Which language can be written in which script |
| [profiles](/docs/reference/profiles/) | The sets of rules behind a pairing |

## Inscriptions

| Call | What it does |
| --- | --- |
| [attestations](/docs/reference/attestations/) | The inscriptions that carry a word |
| [inscription](/docs/reference/inscription/) | One inscription with everything |
| [inscriptions](/docs/reference/inscriptions/) | The list of all inscriptions |

## Names and verse

| Call | What it does |
| --- | --- |
| [build name](/docs/reference/build-name/) | Join two parts into a name |
| [name elements](/docs/reference/name-elements/) | The known name parts |
| [alliterate](/docs/reference/alliterate/) | Words with the same stave |
| [rhyme](/docs/reference/rhyme/) | Words that rhyme |
| [metre](/docs/reference/metre/) | Check a text against the old metres |
| [metres](/docs/reference/metres/) | The metres and their names |

## Versions and checks

| Call | What it does |
| --- | --- |
| [info](/docs/reference/info/) | Versions, counts and credit lines |
| [language names](/docs/reference/language-names/) | Names for language codes |
| [verify](/docs/reference/verify/) | Check the signature of a pack |

Objects that appear in many answers, such as the label, are explained once under [Shared types](/docs/reference/types/).
