---
title: wurda translit
description: Convert Elder Futhark runes to Latin letters, or Latin letters to runes, one for one.
---

Swaps runes and Latin letters one for one. It knows nothing about words or sounds.

```sh
wurda translit [OPTIONS] <TEXT>
```

```console
$ wurda translit ᚺᛁᛚᛞᛁᛉ
hildiz
```

```console
$ wurda translit hildiz --reverse
ᚺᛁᛚᛞᛁᛉ
```

`--reverse` goes from Latin letters to runes. It expects the standard transliteration of the runes, in which ᛉ is `z` and ᚦ is `þ`. To write a dictionary word by the spelling habits of the early carvers, use [`write`](/docs/cli/write/). The two can differ:

```console
$ wurda translit hundaz --reverse
ᚺᚢᚾᛞᚨᛉ
```

```console wrap lines=1
$ wurda write hundaz
ᚺᚢᛞᚨᛉ   hudaz   reconstructed (checked 2026.12.20-1)
…
```
