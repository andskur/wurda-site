---
title: wurda forms
description: Show the full table of forms for a noun, verb, adjective or pronoun.
---

Shows every stored form of a word, arranged like a table in a grammar.

```sh
wurda forms [OPTIONS] <ID_OR_LEMMA>
```

## A noun

```console
$ wurda forms swerdą
*swerdą, noun, neuter, a-stem (gem-pro/swerda-1)

               Singular           Plural
Nominative     swerdą             swerdō
Vocative       swerdą             swerdō
Accusative     swerdą             swerdō
Genitive       swerdas, swirdis   swerdǫ̂
Dative         swerdai            swerdamaz
Instrumental   swerdō             swerdamiz
```

If the word is attested, a `Carved:` line names the forms found on objects:

```console lines=2
$ wurda forms harjaz
harjaz, noun, masculine, ja-stem (gem-pro/harjaz-1)
Carved: hari (SG-134), harja (DR 207), in swabaharjaz (Bo KJ73)
…
```

## A verb

Verbs show the infinitive and participles first, then the present, the past and the passive. Old Germanic also has a dual, the forms for two people.

```console
$ wurda forms beraną
*beraną, verb, strong class 4 (gem-pro/berana-1)

Infinitive beraną   Present participle berandz   Past participle buranaz

Present active
        Indicative  Subjunctive  Imperative
1st sg  berō        beraų        –
2nd sg  birizi      beraiz       ber
3rd sg  biridi      berai        beradau
1st du  berōz       beraiw       –
2nd du  beradiz     beraidiz     beradiz
1st pl  beramaz     beraim       –
2nd pl  birid       beraid       birid
3rd pl  berandi     berain       berandau

Past active
        Indicative  Subjunctive
1st sg  bar         bērį̄
2nd sg  bart        bērīz
3rd sg  bar         bērī
1st du  bērū        bērīw
2nd du  bērudiz     bērīdiz
1st pl  bērum       bērīm
2nd pl  bērud       bērīd
3rd pl  bērun       bērīn

Present passive
        Indicative  Subjunctive
1st sg  berai       –
2nd sg  berazai     beraizau
3rd sg  beradai     beraidau
1st pl  berandai    beraindau
2nd pl  berandai    beraindau
3rd pl  berandai    beraindau
```

## An adjective

Adjectives have a strong and a weak set of endings, each in three genders.

```console lines=14
$ wurda forms gōdaz
*gōdaz, adjective, a-stem (gem-pro/godaz-1)

Comparative batizô   Superlative batistaz

Strong
                 Masculine     Feminine  Neuter
Nominative sg    gōdaz         gōdō      gōdą, gōdat, gōdatō
Accusative sg    gōdanǭ        gōdǭ      gōdą, gōdat, gōdatō
Genitive sg      gōdas, gōdis  gōdaizōz  gōdas, gōdis
Dative sg        gōdammai      gōdaizōi  gōdammai
Instrumental sg  gōdanō        gōdaizō   gōdanō
Nominative pl    gōdai         gōdôz     gōdō
Accusative pl    gōdanz        gōdōz     gōdō
Genitive pl      gōdaizǫ̂       gōdaizǫ̂   gōdaizǫ̂
…
```

All forms in the table are generated or taken from Wiktionary, so in JSON each one is labelled reconstructed, even when the word itself is attested.
