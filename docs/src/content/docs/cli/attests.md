---
title: wurda attests
description: List the runic inscriptions that carry a word, with runes, transliteration and translation.
---

Lists the inscriptions that carry a word. It needs an [inscription pack](/docs/start/data/).

```sh
wurda attests [OPTIONS] <LEMMA_OR_ID>
```

```console wrap
$ wurda attests harjaz
harjaz  noun, "army; army leader; commander; warrior"  attested
  SG-134   other object, Unterweser   400–500   hari
    Runes: ᚢᛚᚢ ᚺᚨᚱᛁ / ᛞᛖᛞᛖ
    Transliteration: ulu ˈ [[hari]] |
                     dede |
  DR 207   comb, Vimose, Fyn, Denmark   Proto-Norse period, ca 160 (Imer 2007)   harja
    Runes: [[ᚺᚨᚱᛃᚨ]]
    Transliteration: [[harja]]
    Translation: Harja.
  Bo KJ73   runestone, Rö, Bohuslän, Sweden   Proto-Norse period, 160–375/400 (Imer 2007)   in swabaharjaz
    Runes: ᛖᚲ ᚺᚱᚨᛉᚨᛉ ᛊᚨᛏᛁᛞᛟ [[ᛊᚹᚨᛒᚨᚺᚨᚱᛃᚨᛉ]] ᛊᛏᚨᛁᚾᚨᚹᚨᚱᛁᛃᚨᛉ ᚠᚨᚺᛁᛞᛟ
    Transliteration: ek hra(z)az/hra(þ)az satido -tain ¶ ana----(r) ¶
                     [[swabaharjaz]] ¶ s-irawidaz ¶ ... stainawarijaz fahido
    Translation: I, Hrazaz/Hraþaz raised the stone ... Swabaharjaz with wide
                 wounds. ... Stainawarijaz carved.
Based on RunesDB.de find data, Göttingen Academy of Sciences and Humanities in Lower Saxony (RuneS), CC BY-SA 4.0, https://zenodo.org/records/17531311
Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas
```

Inscriptions that have the word on its own come first. After them come those that have it inside a longer word, marked `in ...`. The word itself is highlighted, or set in `[[ ]]` when the output is not a terminal.

## One line each

```console wrap
$ wurda attests harjaz --short
harjaz  noun, "army; army leader; commander; warrior"  attested
  SG-134    other object, Unterweser          400–500                                       hari
  DR 207    comb, Vimose, Fyn, Denmark        Proto-Norse period, ca 160 (Imer 2007)        harja
  Bo KJ73   runestone, Rö, Bohuslän, Sweden   Proto-Norse period, 160–375/400 (Imer 2007)   in swabaharjaz
Based on RunesDB.de find data, Göttingen Academy of Sciences and Humanities in Lower Saxony (RuneS), CC BY-SA 4.0, https://zenodo.org/records/17531311
Based on the Scandinavian Runic-text Database, Uppsala University (ODbL), https://www.uu.se/institution/nordiska-sprak/forskning/projekt/samnordisk-runtextdatabas
```

## Reading the text

The transliteration, the translation and the dating are those of the source. In the transliteration, `¶` marks a new line, `-` a rune that can't be read, and `( )` a rune that is hard to read.
