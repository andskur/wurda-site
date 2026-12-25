---
title: How names are built
description: The rules behind the Wurda name builder, its four labels and its sources.
---

Many old Germanic names have two parts. *Hlewagastiz* on the golden horn from Gallehus joins *hlewa-*, "fame", and *-gastiz*, "guest". Wurda builds names the same way, from parts that are really found in names, and says when it has to guess.

You can build names with [`wurda name`](/docs/cli/name/), and with `build_name` in the [libraries](/docs/code/overview/). You need the dictionary pack. An inscription pack adds the objects on which a name is carved.

## Four labels

| Label | Meaning |
| --- | --- |
| `attested` | An inscription carries this name. You see the object, its find place and its date |
| `known` | Wiktionary has an entry for this reconstructed name |
| `new` | Both parts are known from names, but this combination is not recorded |
| `guessed` | At least one part, or the feminine ending, was made by a rule |

An attested name:

```console wrap lines=5
$ wurda name hlewaz gastiz
Hlewagastiz  masculine, i-stem (like *gastiz)
attested  DR 12, gold horn, Gallehus, Sønderjylland, Denmark, Proto-Norse period, 375/400–460/470 (Imer 2007), carved: hlewagastiz
hlewa-   *hlewaz "fame"   attested first-part form (DR 12)
-gastiz  *gastiz "stranger, guest"   attested name ending
runes    ᚺᛚᛖᚹᚨᚷᚨᛊᛏᛁᛉ
…
```

A new one:

```console wrap lines=5
$ wurda name ansuz wulfaz
Ansuwulfaz  masculine, a-stem (like *wulfaz)
new
ansu-    *ansuz "deity, god"   attested first-part form
-wulfaz  *wulfaz "wolf"   attested name ending
runes    ᚨᚾᛊᚢᚹᚢᛚᚠᚨᛉ
…
```

A guessed one. The warning gives the rule, and names that support it or speak against it:

```console wrap lines=5
$ wurda name dagaz gastiz
Dagagastiz  masculine, i-stem (like *gastiz)
warning  guessed first-part form 'daga-' from '*dagaz' (noun.a.m) by rule 'gem.name.first.a' (16 of 18 attested); examples: gaiza-, auda-, aþala-, staina-; not: ala- (*allaz), þursa- (*þurisaz)
guessed
daga-    *dagaz "day (the period between sunrise and sunset)"   guessed by rule gem.name.first.a
-gastiz  *gastiz "stranger, guest"   attested name ending
…
```

## The first part

If the word is known as the first part of a name, Wurda uses the form found there. That form often differs from the dictionary word: *hlewaz* becomes *hlewa-*.

For any other noun or adjective, a rule for its class makes the form, and you get a warning. Verbs, adverbs and pronouns are refused.

## The second part

Only endings that are known from names are accepted. The ending decides the gender and the forms of the whole name, so a guess here would be worth little. `wurda name --elements` lists them all.

## Women's names

Endings that are feminine by nature, such as *-hildiz* and *-bergō*, stay as they are. A masculine ending changes with `--female`, by the rule that adjectives follow, and you get a warning. Root nouns such as *-rīks* are refused.

For *-munduz* the warning mentions the stone from Rosseland, N KJ69. It carries the woman's name *agilamundon*, with an ending in *-mundo-*, while the rule keeps *-munduz*.

## When a word has several entries

Then you choose one:

```console wrap fails
$ wurda name waldaz gastiz
error: ambiguous first element 'waldaz'; choose one entry ID: gem-pro/waldaz-1, gem-pro/waldaz-2
```

## Sources

The name parts come from English Wiktionary and from inscriptions in the Scandinavian Runic-text Database. See [Licences and credits](/docs/about/licences/).
