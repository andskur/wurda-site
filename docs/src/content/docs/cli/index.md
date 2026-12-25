---
title: The wurda command
description: All commands of the wurda command line tool, with the options that work everywhere.
---

Every command has the same shape: `wurda`, then the command, then a word or an ID.

```sh
wurda entry harjaz
wurda entry gem-pro/harjaz-1
```

Add `--help` to any command for a short reminder of its options.

## Look up words

| Command | What it does |
| --- | --- |
| [`search`](/docs/cli/search/) | Find words by meaning, by headword or by any form |
| [`entry`](/docs/cli/entry/) | Show everything about one word |
| [`forms`](/docs/cli/forms/) | Show the full table of forms |
| [`analyse`](/docs/cli/analyse/) | Go from a form back to its word |
| [`compare`](/docs/cli/compare/) | Put 2 to 8 words side by side |

## Runes and inscriptions

| Command | What it does |
| --- | --- |
| [`write`](/docs/cli/write/) | Write a word in runes and show the rules used |
| [`read`](/docs/cli/read/) | Read runes and suggest which words they are |
| [`translit`](/docs/cli/translit/) | Swap runes and Latin letters one for one |
| [`attests`](/docs/cli/attests/) | List the inscriptions that carry a word |
| [`inscription`](/docs/cli/inscription/) | Show one inscription in full |

## Names and verse

| Command | What it does |
| --- | --- |
| [`name`](/docs/cli/name/) | Build a two-part personal name |
| [`alliterate`](/docs/cli/alliterate/) | Find words that begin with the same stave |
| [`rhyme`](/docs/cli/rhyme/) | Find words that rhyme inside the line, the Norse way |
| [`metre`](/docs/cli/metre/) | Check verse against six metres |

## Setup and information

| Command | What it does |
| --- | --- |
| [`info`](/docs/cli/info/) | Show versions, loaded packs, licences and credits |
| [`scripts`](/docs/cli/scripts/) | List the scripts Wurda knows |
| [`profiles`](/docs/cli/profiles/) | List the spelling rules and what they pair with |
| [`data install`](/docs/cli/data-install/) | Check a pack and install it |

The downloads from the release page also have [nine commands for building data packs](/docs/cli/authoring/).

## Options for every command

| Option | Standard | What it does |
| --- | --- | --- |
| `--json` | off | Print [JSON](/docs/cli/json/) instead of text |
| `--data DIR` | [your data folder](/docs/start/data/#where-wurda-looks-for-packs) | Load the packs in this folder |
| `--pack FILE` | none | Load exactly this pack. Repeat it for more packs. Replaces `--data` |
| `--lang CODE` | `gem-pro` | Language code. `gem-pro` is Proto-Germanic |
| `--pairing ID` | `gem-pro.elder-futhark` | Which spelling rules `write`, `read` and `translit` use |
| `--color WHEN` | `auto` | `auto`, `always` or `never` |
| `-q`, `--quiet` | off | Leave out summaries and warnings |

## A word or an ID

Where a command asks for a word, you can type the headword or its entry ID. Some headwords have more than one entry. Then Wurda lists the choices, and you pick one by its ID:

```console
$ wurda entry ab
Multiple entries match (2):
*ab   gem-pro/ab-1   adverb       away                reconstructed
*ab   gem-pro/ab-2   adposition   away from, off of   reconstructed
```
