---
title: Verbs
description: Strong, weak and preterite-present verbs of Proto-Germanic in Wurda, with their stems and endings.
---

A strong verb makes its past tense by changing the vowel, like English *sing, sang, sung*. A weak verb adds a *d* or *t*, like *love, loved*. Both kinds were already there in Proto-Germanic.

## All classes

<!-- data:verb-classes -->

| Class | Words | Example |
| --- | --- | --- |
| `verb.st.1` | 103 | *wrītaną* “to scratch” |
| `verb.st.2` | 93 | *fleuganą* “to fly” |
| `verb.st.3` | 141 | *geldaną* “to pay” |
| `verb.st.4` | 34 | *temaną* “to fit” |
| `verb.st.5` | 55 | *gebaną* “to give” |
| `verb.st.6` | 44 | *slahaną* “to hit” |
| `verb.st.7` | 83 | *haitaną* “to address” |
| `verb.st-j.5` | 7 | *sitjaną* “to sit” |
| `verb.st-j.6` | 18 | *dawjaną* “to die” |
| `verb.st-j.7` | 1 | *arjaną* “to plough/plow” |
| `verb.wk.1` | 670 | *faihijaną* “to color” |
| `verb.wk.2` | 443 | *banōną* “to hit” |
| `verb.wk.3` | 79 | *rutāną* “to rot” |
| `verb.wk.3-j` | 7 | *sagjaną* “to say” |
| `verb.wk.4` | 22 | *wisnaną* “to wither” |
| `verb.pp` | 15 | *unnaną* “to grant” |
| `verb.irreg` | 10 | *beuną* “to be” |

<!-- /data -->

## The four stems

A strong verb needs four stems. They come from the dictionary, because the vowels can't be worked out safely from the headword:

| Stem | *\*beraną*, "to carry" | Used for |
| --- | --- | --- |
| Present | *ber-* | Present, infinitive, present participle |
| Past singular | *bar-* | "I" and "he, she, it" in the past, and "you" |
| Past plural | *bēr-* | The rest of the past |
| Past participle | *bur-* | "carried" |

```console lines=16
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
…
```

## Strong verbs

Classes 1 to 7 share one set of endings:

<!-- data:verb-st-1 -->

|  | Present | Past | Present subjunctive | Past subjunctive | Imperative | Passive | Passive subjunctive |
| --- | --- | --- | --- | --- | --- | --- | --- |
| I | -ō | no ending | -aų | -į̄ | – | -ai | – |
| you (one) | -izi | -t | -aiz | -īz | no ending | -azai | -aizau |
| he, she, it | -idi | no ending | -ai | -ī | -adau | -adai | -aidau |
| we two | -ōz | -ū | -aiw | -īw | – | – | – |
| you two | -adiz | -udiz | -aidiz | -īdiz | -adiz | – | – |
| we | -amaz | -um | -aim | -īm | – | -andai | -aindau |
| you (many) | -id | -ud | -aid | -īd | -id | -andai | -aindau |
| they | -andi | -un | -ain | -īn | -andau | -andai | -aindau |

Infinitive -aną, present participle -andz, past participle -anaz.

<!-- /data -->

<!-- data:verb-same -->

The same endings serve `verb.st.2`, `verb.st.3`, `verb.st.4`, `verb.st.5`, `verb.st.6`, `verb.st.7`.

<!-- /data -->

## Weak verbs and the rest

A preterite-present verb has a present tense that looks like a strong past tense. English *can*, *shall* and *may* come from this group.

<!-- data:verb-rest -->

<details>
<summary><code>verb.st-j.5</code>, <code>verb.st-j.6</code>, <code>verb.st-j.7</code></summary>

|  | Present | Past | Present subjunctive | Past subjunctive | Imperative | Passive | Passive subjunctive |
| --- | --- | --- | --- | --- | --- | --- | --- |
| I | -ō | no ending | -aų | -į̄ | – | -ai | – |
| you (one) | -isi | -t | -ais | -īz | -i | -asai | -aisau |
| he, she, it | -iþi | no ending | -ai | -ī | -aþau | -aþai | -aiþau |
| we two | -ōs | -ū | -aiw | -īw | – | – | – |
| you two | -aþiz | -udiz | -aiþiz | -īdiz | -aþiz | – | – |
| we | -amaz | -um | -aim | -īm | – | -anþai | -ainþau |
| you (many) | -iþ | -ud | -aiþ | -īd | -iþ | -anþai | -ainþau |
| they | -anþi | -un | -ain | -īn | -anþau | -anþai | -ainþau |

Infinitive -aną, present participle -andz, past participle -anaz.

</details>

<details>
<summary><code>verb.wk.1</code></summary>

|  | Present | Past | Present subjunctive | Past subjunctive | Imperative | Passive | Passive subjunctive |
| --- | --- | --- | --- | --- | --- | --- | --- |
| I | -jō | -idǭ | -jaų | -idēdį̄ | – | -jai | – |
| you (one) | -isi | -idēz | -jais | -idēdīz | -i | -jasai | -jaisau |
| he, she, it | -iþi | -idē | -jai | -idēdī | -jaþau | -jaþai | -jaiþau |
| we two | -jōs | -idēdū | -jaiw | -idēdīw | – | – | – |
| you two | -jaþiz | -idēdudiz | -jaiþiz | -idēdīdiz | -jaþiz | – | – |
| we | -jamaz | -idēdum | -jaim | -idēdīm | – | -janþai | -jainþau |
| you (many) | -iþ | -idēdud | -jaiþ | -idēdīd | -iþ | -janþai | -jainþau |
| they | -janþi | -idēdun | -jain | -idēdīn | -janþau | -janþai | -jainþau |

Infinitive -janą, present participle -jandz, past participle -idaz.

</details>

<details>
<summary><code>verb.wk.2</code></summary>

|  | Present | Past | Present subjunctive | Past subjunctive | Imperative | Passive | Passive subjunctive |
| --- | --- | --- | --- | --- | --- | --- | --- |
| I | -ō | -ōdǭ | -ǭ | -ōdēdį̄ | – | -ōi | – |
| you (one) | -ōsi | -ōdēz | -ōs | -ōdēdīz | -ō | -ōsai | -ōsau |
| he, she, it | -ōþi | -ōdē | -ō | -ōdēdī | -ōþau | -ōþai | -ōþau |
| we two | -ōs | -ōdēdū | -ōw | -ōdēdīw | – | – | – |
| you two | -ōþiz | -ōdēdudiz | -ōþiz | -ōdēdīdiz | -ōþiz | – | – |
| we | -ōmaz | -ōdēdum | -ōm | -ōdēdīm | – | -ōnþai | -ōnþau |
| you (many) | -ōþ | -ōdēdud | -ōþ | -ōdēdīd | -ōþ | -ōnþai | -ōnþau |
| they | -ōnþi | -ōdēdun | -ōn | -ōdēdīn | -ōnþau | -ōnþai | -ōnþau |

Infinitive -ōną, present participle -ōndz, past participle -ōdaz.

</details>

<details>
<summary><code>verb.wk.3</code></summary>

|  | Present | Past | Past subjunctive | Imperative | Passive |
| --- | --- | --- | --- | --- | --- |
| I | -ō | -adǭ | -adēdį̄ | – | – |
| you (one) | -aisi | -adēz | -adēdīz | -ai | -āsai |
| he, she, it | -aiþi | -adē | -adēdī | -āþau | -āþai |
| we two | -ōs | -adēdū | -adēdīw | – | – |
| you two | -āþiz | -adēdudiz | -adēdīdiz | -āþiz | – |
| we | -āmaz | -adēdum | -adēdīm | – | -ānþai |
| you (many) | -aiþ | -adēdud | -adēdīd | -aiþ | -ānþai |
| they | -ānþi | -adēdun | -adēdīn | -ānþau | -ānþai |

Infinitive -āną, present participle -āndz, past participle -adaz.

</details>

<details>
<summary><code>verb.wk.3-j</code></summary>

|  | Present | Past | Present subjunctive | Past subjunctive | Imperative |
| --- | --- | --- | --- | --- | --- |
| I | -jō | -dǭ | -jaų | -dēdį̄ | – |
| you (one) | -aisi | -dēz | -jais | -dēdīz | -ai |
| he, she, it | -aiþi | -dē | -jai | -dēdī | -jaþau |
| we two | -jōs | -dēdū | -jaiw | -dēdīw | – |
| you two | -jaþiz | -dēdudiz | -jaiþiz | -dēdīdiz | -jaþiz |
| we | -jamaz | -dēdum | -jaim | -dēdīm | – |
| you (many) | -aiþ | -dēdud | -jaiþ | -dēdīd | -aiþ |
| they | -janþi | -dēdun | -jain | -dēdīn | -janþau |

Infinitive -janą, present participle -jandz, past participle -daz.

</details>

<details>
<summary><code>verb.wk.4</code></summary>

|  | Present | Past | Present subjunctive | Past subjunctive | Imperative |
| --- | --- | --- | --- | --- | --- |
| I | -nō | -nōdǭ | -naų | -nōdēdį̄ | – |
| you (one) | -nōsi | -nōdēz | -nais | -nōdēdīz | -nō |
| he, she, it | -nōþi | -nōdē | -nai | -nōdēdī | -nōþau |
| we two | -nōs | -nōdēdū | -naiw | -nōdēdīw | – |
| you two | -naþiz | -nōdēdudiz | -naiþiz | -nōdēdīdiz | -naþiz |
| we | -namaz | -nōdēdum | -naim | -nōdēdīm | – |
| you (many) | -naþ | -nōdēdud | -naiþ | -nōdēdīd | -naþ |
| they | -nanþi | -nōdēdun | -nain | -nōdēdīn | -nanþau |

Infinitive -naną, present participle -nandz, past participle –.

</details>

<details>
<summary><code>verb.pp</code></summary>

|  | Present | Past | Present subjunctive | Past subjunctive |
| --- | --- | --- | --- | --- |
| I | no ending | -ǭ | -į̄ | -ēdį̄ |
| you (one) | -t | -ēz | -īz | -ēdīz |
| he, she, it | no ending | -ē | -ī | -ēdī |
| we two | -ū | -ēdū | -īw | -ēdīw |
| you two | -udiz | -ēdudiz | -īdiz | -ēdīdiz |
| we | -um | -ēdum | -īm | -ēdīm |
| you (many) | -ud | -ēdud | -īd | -ēdīd |
| they | -un | -ēdun | -īn | -ēdīn |

Infinitive -aną, present participle -andz, past participle -az.

</details>

<!-- /data -->

## Persons and numbers

Verbs have three numbers. The dual is for two people, "we two" and "you two", and has no third person. There is an active and a passive voice, but the passive exists only in the present tense.
