---
title: wurda data install
description: Verify a data pack and install it in your data folder.
---

Checks a pack and copies it to your data folder. It takes dictionary packs and inscription packs.

```sh
wurda data install [OPTIONS] <FILE>
```

```sh
wurda data install wurda-lexicon-gem-pro-2026.10.01-3.wpk
```

It prints the version, the new place of the file and its SHA-256 sum.

- It checks every section of the file, and the signature if a `.minisig` file lies next to it. If a check fails, nothing is installed and the exit code is 6.
- A pack without a signature is installed with a warning.
- An older pack of the same kind and language is replaced. The two inscription packs, Scandinavia and the continent, stay side by side.
- Use `--data DIR` to install into another folder.

[Get the data](/docs/start/data/) has the download links.
