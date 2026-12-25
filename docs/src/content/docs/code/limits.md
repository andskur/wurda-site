---
title: Limits
description: The largest input that each Wurda command and method accepts.
---

Wurda checks these before it starts work. The command line and all libraries share them. Over a limit you get the error `input_too_long` or `invalid_input`.

| Where | Limit |
| --- | --- |
| `search` query | 64 characters |
| `search` results | 20 by default, 100 at most |
| Entry ID or headword | 128 characters |
| `write` | 256 characters, 32 words, 16 alternatives |
| `read` | 16 words, 64 runes in a word |
| `read` suggestions | 20 for a word by default, 50 at most |
| `analyse` | 48 characters |
| `transliterate` | 1,088 characters |
| `compare` | 2 to 8 words |
| `alliterate` and `rhyme` word | 64 characters |
| `alliterate` and `rhyme` results | 50 by default, 1,000 at most |
| `metre` | 8,192 characters, 512 words, 64 lines |
