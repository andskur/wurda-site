---
title: Wurda in your program
description: What the Rust, browser and Swift libraries share, and which one to choose.
---

The command line, the web app and the libraries run the same engine. A question gets the same answer everywhere.

| You write | Use | Runs on |
| --- | --- | --- |
| Rust | [the `wurda` crate](/docs/code/rust/) | Any system, and WebAssembly |
| JavaScript or TypeScript | [the WebAssembly module](/docs/code/browser/) | Browsers and Node.js |
| Swift | [the `wurda-swift` package](/docs/code/swift/) | iOS 16, macOS 13, watchOS 27 or later |

## How it works

1. **You bring the data.** The library opens no files and makes no network calls. You read the [packs](/docs/start/data/) and hand it the bytes.
2. **You open it once.** Opening checks the packs. After that nothing changes, and several threads can use it together.
3. **You ask.** Each question has a request with a few fields, and an answer with fixed fields.

## What you can ask

Each question leads to its page in the [call reference](/docs/reference/), with all fields and a real answer.

| Question | Rust | JavaScript | Swift |
| --- | --- | --- | --- |
| [Find words](/docs/reference/search/) | `search` | `search` | `search` |
| [One entry](/docs/reference/entry/) | `entry` | `entry` | `entry` |
| [Origin](/docs/reference/etymology/) | `etymology` | `etymology` | `etymology` |
| [Family tree](/docs/reference/descendants/) | `descendants` | `descendants` | `descendants` |
| [Table of forms](/docs/reference/paradigm/) | `paradigm` | `paradigm` | `paradigm` |
| [From a form to its word](/docs/reference/analyse/) | `analyse` | `analyse` | `analyse` |
| [Side by side](/docs/reference/compare/) | `compare` | `compare` | `compare` |
| [Write runes](/docs/reference/write/) | `write` | `write` | `write` |
| [Read runes](/docs/reference/read/) | `read` | `read` | `read` |
| [Letters only](/docs/reference/transliterate/) | `transliterate` | `transliterate` | `transliterate` |
| [Inscriptions of a word](/docs/reference/attestations/) | `attests` | `attestations` | `attestations` |
| [One inscription](/docs/reference/inscription/) | `inscription` | `inscription` | `inscription` |
| [All inscriptions](/docs/reference/inscriptions/) | `inscriptions` | `inscriptions` | `inscriptions` |
| [Build a name](/docs/reference/build-name/) | `build_name` | `buildName` | `buildName` |
| [Name parts](/docs/reference/name-elements/) | `name_elements` | `nameElements` | `nameElements` |
| [Alliteration](/docs/reference/alliterate/) | `alliterate` | `alliterate` | `alliterate` |
| [Rhyme](/docs/reference/rhyme/) | `rhyme` | `rhyme` | `rhyme` |
| [Check verse](/docs/reference/metre/) | `metre` | `metre` | `json("metre", …)` |
| [List the metres](/docs/reference/metres/) | `metres` | `metres` | `json("metres")` |
| [Scripts](/docs/reference/scripts/), [pairings](/docs/reference/pairings/), [rules](/docs/reference/profiles/) | `scripts`, `pairings`, `profiles` | the same | the same |
| [Versions and credits](/docs/reference/info/) | `info` | `info` | `info` |

## Show the credits

The data licences ask you to name the sources. `info` returns the exact lines in its `attribution` field. [Licences and credits](/docs/about/licences/) explains what each one needs.
