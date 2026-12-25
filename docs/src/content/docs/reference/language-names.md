---
title: languageNames
description: English names for the language codes in family trees.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Returns the English name for each language code that can appear in [descendants](/docs/reference/descendants/). Needs no request.

| Language | Call |
| --- | --- |
| Rust | `wurda::descendants::language_names()` |
| JavaScript | `wurda.languageNames()` |
| Swift | `wurda.languageNames()` |

## Example

```js
wurda.languageNames().result
```

```json
{
  "gem-pro": "Proto-Germanic",
  "got": "Gothic",
  "non": "Old Norse",
  "ang": "Old English",
  "goh": "Old High German",
  "de": "German",
  "en": "English"
}
```

## Answer

A map from Wiktionary's language code to the English name.
