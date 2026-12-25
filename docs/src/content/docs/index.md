---
title: Wurda documentation
description: How to install and use Wurda, the open system for old Germanic words, runes and inscriptions.
---

Wurda is an open system for the old Germanic languages. It looks words up, shows every form of a word, writes and reads runes, finds the inscriptions that carry a word, builds names, and checks verse. You can use it [in the browser](https://app.wurda.net), from the command line, or inside your own program.

These pages describe Wurda 0.7.0. It works with Proto-Germanic written in Elder Futhark, and with 429 early runic inscriptions from Scandinavia, Germany and the neighbouring lands.

## Pick your way in

| You want to | Go to |
| --- | --- |
| Look up a word right now, with nothing to install | [app.wurda.net](https://app.wurda.net) |
| Learn what the web app can do, page by page | [Guide to the web app](/docs/web/) |
| Use Wurda in a terminal | [Install the command line](/docs/start/install/) |
| Get the dictionary and the inscriptions as files | [Get the data](/docs/start/data/) |
| Try the main commands in five minutes | [First steps](/docs/start/first-steps/) |
| Build Wurda into an app or a website | [In your own program](/docs/code/overview/) |
| Look up one call with all its fields | [Call reference](/docs/reference/) |
| Understand how Wurda gets to an answer, with every rule | [How the engine works](/docs/engine/overview/) |
| Know what the word "attested" means here | [Attested and reconstructed](/docs/start/labels/) |

## One example

Ask for a word by its English meaning, then write it in runes:

```console lines=3
$ wurda search wolf --limit 3
*wulfaz   gem-pro/wulfaz-1   noun, masculine, a-stem    wolf   reconstructed
*frekô    gem-pro/freko-1    noun, masculine, an-stem   wolf   reconstructed
*wargaz   gem-pro/wargaz-1   noun, masculine, a-stem    wolf   reconstructed
…
```

```console wrap
$ wurda write wulfaz
ᚹᚢᛚᚠᚨᛉ   wulfaz   reconstructed (checked 2026.12.20-1)

Trace
  w u l f a z   sounds from wulfaz
  eld.z         z is written ᛉ; it never starts a word
  ᚹ ᚢ ᛚ ᚠ ᚨ ᛉ   letters

Basis: Proto-Germanic in Elder Futhark, a convention based on inscriptions of the 2nd to 5th century. Pairing gem-pro.elder-futhark, profiles 1.0.0.
```

Every answer says how it is known. A word that stands on a stone, a comb or a brooch is marked attested and comes with its inscriptions. A word that scholars rebuilt from the later languages is marked reconstructed.

## What is inside

- **5,764 dictionary entries** with meanings, 178,431 word forms, origins and descendants, from English Wiktionary and a reviewed layer of corrections.
- **278 inscriptions** from the Scandinavian Runic-text Database at Uppsala University, and **151 more** from Germany and its neighbours, from the RuneS project in Göttingen.
- **Four engines** written in Rust: one for scripts, one for word forms, one for the dictionary, and one for alliteration, rhyme and verse.

All pages are also in [one plain text file](/docs/llms.txt), for AI tools and for reading offline.

The code is open under the MPL-2.0 licence. The data has its own licences, listed under [Licences and credits](/docs/about/licences/).
