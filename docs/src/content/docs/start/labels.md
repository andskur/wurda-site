---
title: Attested and reconstructed
description: What the labels attested and reconstructed mean in Wurda, and which items can carry them.
---

Some old words are carved on objects that we still have. Others are rebuilt by comparing the later languages. Wurda never mixes the two up: every word, form, spelling and reading carries a label.

- **attested** means that at least one inscription in your loaded packs carries it, and that the link between the two was accepted. The answer names the inscriptions.
- **reconstructed** means that no loaded inscription carries it. In print, linguists mark such words with an asterisk, as in \*swerdą, and so does Wurda.

```console lines=2
$ wurda search sword --limit 2
*swerdą   gem-pro/swerda-1    noun, neuter, a-stem       sword   reconstructed
mēkijaz   gem-pro/mekijaz-1   noun, masculine, ja-stem   sword   attested
…
```

*Mēkijaz* is attested. *Swerdą* is not in the inscriptions that Wurda has.

## The word is not the form

A word can be attested while a certain spelling or form of it is not. Wurda keeps these apart:

| What you see | Can it be attested? |
| --- | --- |
| A dictionary word | Yes, when an accepted inscription carries it, alone or inside a compound |
| The runes Wurda writes for an entry | Only when an inscription has the word on its own in exactly that spelling |
| Runes for text you typed | No, always reconstructed |
| A form in a table, such as a dative plural | No, tables are always generated |
| A reading of runes | Yes, when it comes from a published reading of an inscription |

So the entry *harjaz* says "attested" at the top and "reconstructed" beside its runes. The comb from Vimose has *harja*, without the ending.

```console wrap lines=2
$ wurda entry harjaz
harjaz (gem-pro/harjaz-1)  noun, masculine, ja-stem  attested
Runes: ᚺᚨᚱᛃᚨᛉ (harjaz)  reconstructed
…
```

## Without an inscription pack

Then Wurda has nothing to check against, and says so: "reconstructed, no inscriptions checked yet". With a pack it adds the version it used, as in "checked 2026.12.20-1".

## Runes for a reconstructed word

The runes that `wurda write` gives are a convention, not a copy of a carving. The rules come from inscriptions of the 2nd to 5th centuries. The output ends with a `Basis:` line that says this, and the trace lists every rule.

## Where the facts come from

Each entry names its sources, and says whether a fact was imported or has been reviewed. Links between words and inscriptions are only counted when they are accepted. Proposed links are left out of the packs.
