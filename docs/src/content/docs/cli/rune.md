---
title: wurda rune
description: "Look up one rune: its names, meaning, verses from the rune poems, kennings and its kin in other rune rows."
---

Shows what is known about one rune in every rune row that has it. It needs the [rune pack](/docs/start/data/).

```sh
wurda rune [OPTIONS] <QUERY>
```

The query is a rune such as `ᚠ`, or one of its names, such as `fé`, `feoh` or `*fehu`.

```console wrap lines=14
$ wurda rune fé --script younger-futhark.long-branch
=== Younger Futhark, long-branch (younger-futhark.long-branch): ᚠ [yf-lb.fe] ===
translit: f
sounds: f
names:
  fé (non; source: wikipedia-younger-futhark) [attested]
meaning [attested]: wealth, livestock, cattle
rune poems:
  [Abecedarium Nordmannicum / younger-futhark.long-branch] Feu forman,
    "Wealth (comes) first," [reviewed_wurda_translation]
  [Icelandic Rune Poem / medieval-runes] er frænda róg / ok flæðar viti / ok grafseiðs gata.
    "Wealth is strife of kinsfolk, beacon of the flood-tide (sea), and path of the grave-fish (serpent)." [reviewed_wurda_translation]
  [Norwegian Rune Poem / medieval-runes] vældr frænda róge; / føðesk ulfr í skóge.
    "Wealth brings conflict among kinsfolk; the wolf grows up in the forest." [reviewed_wurda_translation]
  [Swedish Rune Poem / medieval-runes] Fugle frände roo
…
```

Each name and meaning carries a label. A name from the oldest row is reconstructed, because nobody wrote those names down. Where scholars disagree about a meaning, Wurda marks it as disputed and lists the explanations with their sources.

| Option | What it does |
| --- | --- |
| `--script <SCRIPT>` | Keep one rune row. [`wurda scripts`](/docs/cli/scripts/) lists the names. |
| `--json` | Print the answer as [JSON](/docs/cli/json/). |

The English translation of the Swedish Rune Poem is © Nordic Animism and is used with permission. It is not covered by the open licence of the other texts.
