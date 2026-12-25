---
title: Name parts
description: How Wurda joins two Germanic name parts, with every rule for the first part, the counts behind it, and women's names.
---

[How names are built](/docs/guides/names/) explains the idea and the four labels. This page has the rules behind it.

## What happens

1. **Find the first word.** You can give a headword, an entry ID, or the form a word takes in names, such as `hlewa`.
2. **Take its form in names.** If the dictionary knows one, that form is used. Otherwise a rule for the class of the word makes it.
3. **Find the second part.** It has to be in the list of known name endings.
4. **Join them.** The second part gives the gender and the class, so the whole name is declined like its second part.
5. **Look for the name.** First in the inscriptions, then among the names in the dictionary. That decides the label.
6. **Write the runes** and make all forms.

```console wrap
$ wurda name swēbaz harjaz
Swēbaharjaz  masculine, ja-stem (like *harjaz)
attested  Bo KJ73, granite runestone, Rö, Bohuslän, Sweden, Proto-Norse period, 160–375/400 (Imer 2007), carved: swabaharjaz
known     gem-pro/swebaharjaz-1
swēba-   *swēbaz "someone of the Suebi (a Swabian, but this has a modern meaning)"   attested first-part form
-harjaz  *harjaz "army"   attested name ending
runes    ᛊᚹᛖᛒᚨᚺᚨᚱᛃᚨᛉ

Trace
  s w ɛ:long b a x a r j a z   sounds from swēbaharjaz
  eld.length                   ɛ:long -> ɛ (Long and overlong vowels are written like short ones)
  eld.e1                       ɛ -> elder.ehwaz (Long ē (ē₁) is written ᛖ; Northwest Germanic had ā here)
  eld.z                        z is written ᛉ; it never starts a word
  ᛊ ᚹ ᛖ ᛒ ᚨ ᚺ ᚨ ᚱ ᛃ ᚨ ᛉ        letters

Paradigm
               Singular                  Plural
Nominative     swēbaharjaz               swēbaharjōz, swēbaharjōs
Vocative       swēbahari                 swēbaharjōz, swēbaharjōs
Accusative     swēbaharją                swēbaharjanz
Genitive       swēbaharjas, swēbaharis   swēbaharjǫ̂
Dative         swēbaharjai               swēbaharjamaz
Instrumental   swēbaharjō                swēbaharjamiz

Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas
```

## Rules for the first part

These are used only when no real first part is known. Each rule was tested against the names in the dictionary, and the numbers show how many agree with it.

<!-- data:name-first -->

| Rule | For classes | First part ends in | Known names that agree | Exceptions |
| --- | --- | --- | --- | --- |
| `gem.name.first.a` | `noun.a.m`, `noun.a.n`, `adj.a` | -a- | 16 of 18 | ala- (\*allaz); þursa- (\*þurisaz) |
| `gem.name.first.i` | `noun.i.m`, `noun.i.f`, `noun.i.n`, `adj.i` | -i- | 5 of 5 | – |
| `gem.name.first.u` | `noun.u.m`, `noun.u.f`, `noun.u.n`, `adj.u` | -u- | 5 of 5 | – |
| `gem.name.first.ja` | `noun.ja.m`, `noun.ja.n`, `adj.ja` | -a- (or -i-) | 2 of 2 | – |
| `gem.name.first.o` | `noun.o.f` | -ō- | 2 of 3 | agi- (\*agjō) |
| `gem.name.first.n` | `noun.an.m`, `noun.an.n`, `noun.on.f`, `adj.n`, `adj.in` | -a- | 1 of 4, weak evidence | anu- (\*anô); ingwô- (\*Ingwô); brunjō- (\*brunjǭ) |

<!-- /data -->

A guess by rule always comes with a warning that shows the same numbers, some names that agree and some that don't. In JSON it is under `warnings`, with the ID of the rule.

## Women's names

Name endings that are feminine by nature stay as they are. For a masculine ending, `--female` changes the ending of the name:

<!-- data:name-female -->

| Rule | Man's name in | Woman's name in | Declined like |
| --- | --- | --- | --- |
| `gem.name.female.a` | -az | -ō | `noun.o.f` |
| `gem.name.female.ja` | -jaz | -jō | `noun.jo.f` |
| `gem.name.female.an` | -ô | -ǭ | `noun.on.f` |
| `gem.name.female.i` | -iz | -iz | `noun.i.f` |
| `gem.name.female.u` | -uz | -uz | `noun.u.f` |

<!-- /data -->

## Which parts are known

`wurda name --elements` lists all of them, and [`name_elements`](/docs/reference/name-elements/) returns them in a program. The dictionary pack carries this list with the source of each part: names in English Wiktionary, and inscriptions in the Scandinavian Runic-text Database.

## In a program

See [`build_name`](/docs/reference/build-name/).
