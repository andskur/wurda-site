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

| Question | Rust | JavaScript | Swift |
| --- | --- | --- | --- |
| Find words | `search` | `search` | `search` |
| One entry | `entry` | `entry` | `entry` |
| Origin | `etymology` | `etymology` | `etymology` |
| Family tree | `descendants` | `descendants` | `descendants` |
| Table of forms | `paradigm` | `paradigm` | `paradigm` |
| From a form to its word | `analyse` | `analyse` | `analyse` |
| Side by side | `compare` | `compare` | `compare` |
| Write runes | `write` | `write` | `write` |
| Read runes | `read` | `read` | `read` |
| Letters only | `transliterate` | `transliterate` | `transliterate` |
| Inscriptions of a word | `attests` | `attestations` | `attestations` |
| One inscription | `inscription` | `inscription` | `inscription` |
| All inscriptions | `inscriptions` | `inscriptions` | `inscriptions` |
| Build a name | `build_name` | `buildName` | `buildName` |
| Name parts | `name_elements` | `nameElements` | `nameElements` |
| Alliteration | `alliterate` | `alliterate` | `alliterate` |
| Rhyme | `rhyme` | `rhyme` | `rhyme` |
| Check verse | `metre` | `metre` | `json("metre", …)` |
| List the metres | `metres` | `metres` | `json("metres")` |
| Scripts, pairings, rules | `scripts`, `pairings`, `profiles` | the same | the same |
| Versions and credits | `info` | `info` | `info` |

## Show the credits

The data licences ask you to name the sources. `info` returns the exact lines in its `attribution` field. [Licences and credits](/docs/about/licences/) explains what each one needs.
