---
title: Get the data
description: Download, verify and install the signed dictionary and inscription packs that Wurda reads.
---

The program and its data come separately. The data is a set of files called packs, with the ending `.wpk`. Wurda never goes online, so you download the packs yourself.

| Pack | Release | Size | What it holds |
| --- | --- | --- | --- |
| [Proto-Germanic](https://github.com/wurdanet/wurda-lexicon-data/releases/tag/2026.10.01-3) | `2026.10.01-3` | 4.8 MB | 5,764 entries |
| [Old Norse](https://github.com/wurdanet/wurda-lexicon-data/releases/tag/non-2026.12.25-4) | `non-2026.12.25-4` | 5.0 MB | 30,737 entries |
| [Old Gutnish, loads beside Old Norse](https://github.com/wurdanet/wurda-lexicon-data/releases/tag/gmq-ogt-2026.12.25-4) | `gmq-ogt-2026.12.25-4` | 256 KB | 1,512 entries |
| [Old English](https://github.com/wurdanet/wurda-lexicon-data/releases/tag/ang-2026.12.26-1) | `ang-2026.12.26-1` | 6.9 MB | 34,523 entries |
| [Old Frisian](https://github.com/wurdanet/wurda-lexicon-data/releases/tag/ofs-2026.12.26-1) | `ofs-2026.12.26-1` | 919 KB | 9,033 entries |
| [Gothic](https://github.com/wurdanet/wurda-lexicon-data/releases/tag/got-2026.12.26-1) | `got-2026.12.26-1` | 1.9 MB | 3,675 entries |
| [Inscriptions, early Scandinavia](https://github.com/wurdanet/wurda-inscriptions/releases/tag/2026.12.20-1) | `2026.12.20-1` | 213 KB | 278 inscriptions |
| [Inscriptions, Viking Age](https://github.com/wurdanet/wurda-inscriptions/releases/tag/viking-age-2026.12.25-4) | `viking-age-2026.12.25-4` | 832 KB | 3,400 inscriptions |
| [Inscriptions, Middle Ages](https://github.com/wurdanet/wurda-inscriptions/releases/tag/medieval-2026.12.25-4) | `medieval-2026.12.25-4` | 402 KB | 2,462 inscriptions |
| [Inscriptions, medieval Gotland](https://github.com/wurdanet/wurda-inscriptions/releases/tag/gotland-medieval-2026.12.25-4) | `gotland-medieval-2026.12.25-4` | 94 KB | 302 inscriptions |
| [Inscriptions, the continent](https://github.com/wurdanet/wurda-inscriptions-continental/releases/tag/2026.12.27-1) | `2026.12.27-1` | 155 KB | 155 finds from Germany, Frisia and their neighbours |
| [Inscriptions, England](https://github.com/wurdanet/wurda-inscriptions-continental/releases/tag/2026.12.26-1) | `2026.12.26-1` | 31 KB | 93 finds |
| [Rune names and poems](https://github.com/wurdanet/wurda-rune-lore/releases/tag/2026.12.27-1) | `2026.12.27-1` | 50 KB | Names, meanings, five rune poems and their kennings |

You need one dictionary. Everything else is optional: take the inscription packs for the ages you want, and the rune pack for [`wurda rune`](/docs/cli/rune/). A language and its carvings belong together as [The five languages](/docs/start/languages/) shows.

## Download

Take each pack together with its `.minisig` file, which is the signature. Every address has the same shape:

```text
https://github.com/wurdanet/REPOSITORY/releases/download/RELEASE/FILE.wpk
https://github.com/wurdanet/REPOSITORY/releases/download/RELEASE/FILE.wpk.minisig
```

For Proto-Germanic with its early inscriptions:

```sh
base=https://github.com/wurdanet

curl -fLO "$base/wurda-lexicon-data/releases/download/2026.10.01-3/wurda-lexicon-gem-pro-2026.10.01-3.wpk{,.minisig}"
curl -fLO "$base/wurda-inscriptions/releases/download/2026.12.20-1/wurda-inscriptions-2026.12.20-1.wpk{,.minisig}"
curl -fLO "$base/wurda-inscriptions-continental/releases/download/2026.12.27-1/wurda-inscriptions-continental-2026.12.27-1.wpk{,.minisig}"
```

For Old Norse with the Viking Age stones and the rune poems:

```sh
curl -fLO "$base/wurda-lexicon-data/releases/download/non-2026.12.25-4/wurda-lexicon-non-2026.12.25-4.wpk{,.minisig}"
curl -fLO "$base/wurda-inscriptions/releases/download/viking-age-2026.12.25-4/wurda-inscriptions-viking-age-2026.12.25-4.wpk{,.minisig}"
curl -fLO "$base/wurda-rune-lore/releases/download/2026.12.27-1/wurda-rune-lore-2026.12.27-1.wpk{,.minisig}"
```

The files of the other packs:

| Pack | Repository | File |
| --- | --- | --- |
| Proto-Germanic | `wurda-lexicon-data` | `wurda-lexicon-gem-pro-2026.10.01-3.wpk` |
| Old Norse | `wurda-lexicon-data` | `wurda-lexicon-non-2026.12.25-4.wpk` |
| Old Gutnish, loads beside Old Norse | `wurda-lexicon-data` | `wurda-lexicon-gmq-ogt-2026.12.25-4.wpk` |
| Old English | `wurda-lexicon-data` | `wurda-lexicon-ang-2026.12.26-1.wpk` |
| Old Frisian | `wurda-lexicon-data` | `wurda-lexicon-ofs-2026.12.26-1.wpk` |
| Gothic | `wurda-lexicon-data` | `wurda-lexicon-got-2026.12.26-1.wpk` |
| Inscriptions, early Scandinavia | `wurda-inscriptions` | `wurda-inscriptions-2026.12.20-1.wpk` |
| Inscriptions, Viking Age | `wurda-inscriptions` | `wurda-inscriptions-viking-age-2026.12.25-4.wpk` |
| Inscriptions, Middle Ages | `wurda-inscriptions` | `wurda-inscriptions-medieval-2026.12.25-4.wpk` |
| Inscriptions, medieval Gotland | `wurda-inscriptions` | `wurda-inscriptions-gotland-medieval-2026.12.25-4.wpk` |
| Inscriptions, the continent | `wurda-inscriptions-continental` | `wurda-inscriptions-continental-2026.12.27-1.wpk` |
| Inscriptions, England | `wurda-inscriptions-continental` | `wurda-inscriptions-old-english-2026.12.26-1.wpk` |
| Rune names and poems | `wurda-rune-lore` | `wurda-rune-lore-2026.12.27-1.wpk` |

## Install

Run this in the folder with the downloads, once for each pack:

```sh
wurda data install wurda-lexicon-gem-pro-2026.10.01-3.wpk
wurda data install wurda-inscriptions-2026.12.20-1.wpk
wurda data install wurda-inscriptions-continental-2026.12.27-1.wpk
```

Each command checks the pack and copies it to your data folder. An older pack of the same kind is replaced. Then see what is loaded:

```console wrap lines=8
$ wurda info
wurda 0.13.0 (alphabet 0.6.0, morphology 0.6.0, lexicon 0.9.0)
Rule/table packs: alphabet rules 2026.12.13, morphology tables 2026.12.13
Packs
  2026.12.26-1   ang       34523 entries, 52244 senses, 314987 forms   CC BY-SA 4.0
  2026.10.01-3   gem-pro   5764 entries, 7790 senses, 178431 forms     CC BY-SA 4.0
  2026.12.25-4   gmq-ogt   1512 entries, 1591 senses, 4207 forms       CC BY-SA 4.0
  2026.12.26-1   got       3675 entries, 4240 senses, 97675 forms      CC BY-SA 4.0
  2026.12.25-4   non       30737 entries, 41796 senses, 90309 forms    CC BY-SA 4.0
…
```

## Where Wurda looks for packs

It uses the first of these that you give it:

1. `--pack FILE` loads exactly that file. You can repeat it, and no folder is searched.
2. `--data DIR` loads the packs in that folder.
3. The environment variable `WURDA_DATA` names a folder.
4. Otherwise it uses the standard folder of your system:

| System | Folder |
| --- | --- |
| Linux | `~/.local/share/wurda` |
| macOS | `~/Library/Application Support/wurda` |
| Windows | `%APPDATA%\wurda` |

You can also copy the `.wpk` and `.minisig` files into that folder by hand.

## Signatures

Release packs are signed with the Wurda release key, `92C302CDDA0F3753`. The public half is built into the program and [published in the repository](https://github.com/wurdanet/wurda/blob/main/docs/wurda-release.pub).

- When a `.minisig` file lies next to a pack, Wurda checks it. A pack that fails the check does not load, and the command ends with exit code 6.
- A pack without a `.minisig` file, for example one you built yourself, loads with a warning. Add `--quiet` to hide the warning.

## What works without data

These need no pack, because the rules for scripts and sounds are part of the program: [`write`](/docs/cli/write/) with a word you type, [`translit`](/docs/cli/translit/), [`scripts`](/docs/cli/scripts/), [`profiles`](/docs/cli/profiles/), [`info`](/docs/cli/info/), and [`read`](/docs/cli/read/) with `--pairing none`.
