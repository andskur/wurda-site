---
title: wurda analyse
description: Find the word and the grammatical form behind an inflected Proto-Germanic form.
---

Goes from a form back to its word, and names the form.

```sh
wurda analyse [OPTIONS] <FORM>
```

```console
$ wurda analyse swerdamaz
*swerdą   gem-pro/swerda-1   dative plural (Case=Dat|Number=Plur)   from the pack
```

One form often fits several places in the table. Then you get them all:

```console
$ wurda analyse gastiz
*gastiz   gem-pro/gastiz-1   genitive singular (Case=Gen|Number=Sing)     from the pack
*gastiz   gem-pro/gastiz-1   nominative plural (Case=Nom|Number=Plur)     from the pack
*gastiz   gem-pro/gastiz-1   nominative singular (Case=Nom|Number=Sing)   from the pack
*gastiz   gem-pro/gastiz-1   vocative plural (Case=Voc|Number=Plur)       from the pack
```

The last column says where the answer comes from:

| Text | Meaning |
| --- | --- |
| `from the pack` | The form is stored in the dictionary |
| `from analyser` | The rules produced it from a known word |
| `guess` | The rules suggest it, but no entry in the dictionary confirms it |

A form can have up to 48 characters. No answer is not an error: the exit code is 0.
