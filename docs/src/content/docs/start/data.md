---
title: Get the data
description: Download, verify and install the signed dictionary and inscription packs that Wurda reads.
---

The program and its data come separately. The data is a set of files called packs, with the ending `.wpk`. Wurda never goes online, so you download the packs yourself.

| Pack | Version | Size | What it holds |
| --- | --- | --- | --- |
| [Dictionary](https://github.com/andskur/wurda-lexicon-data/releases/tag/2026.10.01-3) | `2026.10.01-3` | 4.8 MB | 5,764 Proto-Germanic entries with all their forms |
| [Inscriptions, Scandinavia](https://github.com/andskur/wurda-inscriptions/releases/tag/2026.12.20-1) | `2026.12.20-1` | 213 KB | 278 inscriptions from the Scandinavian Runic-text Database |
| [Inscriptions, the continent](https://github.com/andskur/wurda-inscriptions-continental/releases/tag/2026.12.24-2) | `2026.12.24-2` | 146 KB | 151 finds from Germany and its neighbours |

The dictionary is the one you need. The two inscription packs are optional, and you can use either or both.

## Download

Take each pack together with its `.minisig` file, which is the signature.

```sh
base=https://github.com/andskur

curl -fLO $base/wurda-lexicon-data/releases/download/2026.10.01-3/wurda-lexicon-gem-pro-2026.10.01-3.wpk
curl -fLO $base/wurda-lexicon-data/releases/download/2026.10.01-3/wurda-lexicon-gem-pro-2026.10.01-3.wpk.minisig

curl -fLO $base/wurda-inscriptions/releases/download/2026.12.20-1/wurda-inscriptions-2026.12.20-1.wpk
curl -fLO $base/wurda-inscriptions/releases/download/2026.12.20-1/wurda-inscriptions-2026.12.20-1.wpk.minisig

curl -fLO $base/wurda-inscriptions-continental/releases/download/2026.12.24-2/wurda-inscriptions-continental-2026.12.24-2.wpk
curl -fLO $base/wurda-inscriptions-continental/releases/download/2026.12.24-2/wurda-inscriptions-continental-2026.12.24-2.wpk.minisig
```

## Install

Run this in the folder with the downloads:

```sh
wurda data install wurda-lexicon-gem-pro-2026.10.01-3.wpk
wurda data install wurda-inscriptions-2026.12.20-1.wpk
wurda data install wurda-inscriptions-continental-2026.12.24-2.wpk
```

Each command checks the pack and copies it to your data folder. An older pack of the same kind is replaced. Then see what is loaded:

```console wrap lines=8
$ wurda info
wurda 0.7.0 (alphabet 0.1.0, morphology 0.2.0, lexicon 0.3.0)
Rule/table packs: alphabet rules 2026.12.6, morphology tables 2026.12.7
Packs
  2026.10.01-3   gem-pro   5764 entries, 7790 senses, 178431 forms   CC BY-SA 4.0
Inscriptions packs
  scandinavia  2026.12.20-1  278 inscriptions, 887 tokens, 163 direct, 19 compound, 75 attested entries  ODbL-1.0 AND DbCL-1.0
  continental  2026.12.24-2  151 inscriptions, 298 tokens, 4 direct, 0 compound, 3 attested entries  CC-BY-SA-4.0
Licences: CC BY-SA 4.0; CC-BY-SA-4.0; ODbL-1.0 AND DbCL-1.0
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

Release packs are signed with the Wurda release key, `92C302CDDA0F3753`. The public half is built into the program and [published in the repository](https://github.com/andskur/wurda/blob/main/docs/wurda-release.pub).

- When a `.minisig` file lies next to a pack, Wurda checks it. A pack that fails the check does not load, and the command ends with exit code 6.
- A pack without a `.minisig` file, for example one you built yourself, loads with a warning. Add `--quiet` to hide the warning.

## What works without data

These need no pack, because the rules for scripts and sounds are part of the program: [`write`](/docs/cli/write/) with a word you type, [`translit`](/docs/cli/translit/), [`scripts`](/docs/cli/scripts/), [`profiles`](/docs/cli/profiles/), [`info`](/docs/cli/info/), and [`read`](/docs/cli/read/) with `--pairing none`.
