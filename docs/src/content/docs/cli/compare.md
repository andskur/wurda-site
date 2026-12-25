---
title: wurda compare
description: Compare 2 to 8 old Germanic words side by side.
---

Puts 2 to 8 words next to each other: runes, meaning, grammar, alliteration, rhyme, inscriptions and the main case forms.

```sh
wurda compare [OPTIONS] <WORD> <WORD>...
```

```console
$ wurda compare dagaz hundaz gōdaz
                *dagaz                                       hundaz             *gōdaz
label           reconstructed                                attested           reconstructed
runes           ᛞᚨᚷᚨᛉ 5                                      ᚺᚢᛞᚨᛉ 5            ᚷᛟᛞᚨᛉ 5
meaning         day (the period between sunrise and sunset)  dog                good
class           masculine, a-stem                            masculine, a-stem  adjective, a-stem
alliterates on  d                                            h                  g
rhymes on       -ag- (59)                                    -und- (34)         -ōd- (37)
attested in     -                                            DR EM85;128B       -
nominative      dagaz                                        hundaz             gōdaz
accusative      dagą                                         hundą              gōdanǭ
genitive        dagas, dagis                                 hundas, hundis     gōdas, gōdis
dative          dagai                                        hundai             gōdammai

Case forms for gōdaz: strong masculine singular.

Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas
```

- The number after the runes is how many runes there are.
- The number after the rhyme is how many words in the dictionary share it.
- Adjectives show the strong masculine singular. Verbs and adverbs have no case rows.
- Words in the list that alliterate or rhyme with each other are named under the table.

If the table is wider than your terminal, it is split into blocks.
