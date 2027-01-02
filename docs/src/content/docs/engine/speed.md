---
title: Speed and size
description: How long Wurda needs for each kind of question, measured with the full dictionary.
---

Wurda answers fast enough to search while you type. These times were measured on a laptop with Apple Silicon and the full Proto-Germanic dictionary.

| Task | Time |
| --- | --- |
| Open the dictionary | 1.7 ms |
| Write a word in runes | 0.007 ms |
| Make all forms of a noun | 0.02 ms |
| Read a word in runes | about 2.3 ms |
| Search, first time | 1.4 to 3.2 ms |
| Search, again | 0.6 to 0.8 ms |
| Find rhymes in the whole dictionary | 20 to 32 ms |
| Find alliterating words in the whole dictionary | about 43 ms |
| One call of the command line, from start to end | 14 to 21 ms |

The command line uses about 17 MB of memory with the full dictionary.

## In the browser

The WebAssembly module is about 604 KB when compressed. The dictionary pack is a separate download of 4.8 MB and can be kept in the browser's cache. After that, no question needs the network.

Rhyme and alliteration look at every headword. In a web page, run them in a worker, so that typing stays smooth. The [web app](https://app.wurda.net) does this for all calls.

## Tips

- Open the packs once and keep the object. Opening them for each question costs more than the question.
- In Rust and Swift, one object can serve many threads.
- Ask for as many results as you show. A limit of 20 is faster to pass on than one of 1,000.
- If you verified a pack once, you don't have to do it again for each start, as long as the file can't be changed by others.

The numbers and how they were measured are in [the budgets file](https://github.com/wurdanet/wurda/blob/main/docs/budgets.md). The build fails when a change makes a call much slower.
