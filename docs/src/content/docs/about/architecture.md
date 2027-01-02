---
title: How Wurda is built
description: The four engines, the core that joins them, the data packs, and where the source code lives.
---

Wurda is four small engines, one core that joins them, and data that lives outside the code.

## The engines

| Engine | What it knows |
| --- | --- |
| [wurda-alphabet](https://github.com/wurdanet/wurda-alphabet) | Scripts, sounds and spelling: how to write, read and transliterate runes |
| [wurda-morphology](https://github.com/wurdanet/wurda-morphology) | Endings: every form of a word, and the way back |
| [wurda-lexicon](https://github.com/wurdanet/wurda-lexicon) | The dictionary file: search, entries, origins |
| [wurda-prosody](https://github.com/wurdanet/wurda-prosody) | Stress, alliteration, rhyme and verse |

Each engine reads its rules from data files. They hold no language rules in code, so a new language is mostly new data.

## The core

[wurda](https://github.com/wurdanet/wurda) joins the engines. When you read runes, for example, the alphabet engine makes the possible spellings, and the dictionary says which of them are words. The core also checks the [limits](/docs/code/limits/) and puts a [label](/docs/start/labels/) on every answer. The command line and the browser and Swift libraries are thin layers on top of it.

## Rules it keeps

- The engines open no files, make no network calls, read no clock and use no random numbers.
- The same question gives the same answer on every system. Scores are whole numbers, and the order is fixed.
- There is no `unsafe` Rust in the core.
- Every fact in the dictionary has a source.

## The data

Data has its own repositories and its own releases, apart from the code:

- [wurda-lexicon-data](https://github.com/wurdanet/wurda-lexicon-data): the dictionary
- [wurda-inscriptions](https://github.com/wurdanet/wurda-inscriptions): inscriptions from Scandinavia
- [wurda-inscriptions-continental](https://github.com/wurdanet/wurda-inscriptions-continental): inscriptions from Germany and its neighbours

The two sets of inscriptions stay apart because their licences can't be combined in one file.

## Design papers

For people who work on Wurda itself:

- [Architecture](https://github.com/wurdanet/wurda/blob/main/docs/architecture.md)
- [Specification of the core and the command line](https://github.com/wurdanet/wurda/blob/main/docs/spec.md)
- [Alliteration and rhyme](https://github.com/wurdanet/wurda/blob/main/docs/prosody.md)
- [Signing releases](https://github.com/wurdanet/wurda/blob/main/docs/signing.md)
- [Decisions](https://github.com/wurdanet/wurda/blob/main/docs/decisions.md)
