---
title: Data packs
description: What is inside a Wurda data pack, how it is checked, and why it opens so fast.
---

All dictionary and inscription data comes in packs, files with the ending `.wpk`. A pack can only be read. A new release is a new file.

| Pack | Size | Content |
| --- | --- | --- |
| Dictionary `2026.10.01-3` | 4.8 MB | 5,764 entries, 7,790 meanings, 178,431 forms, 480,940 descendants |
| Inscriptions, Scandinavia `2026.12.20-1` | 213 KB | 278 inscriptions, 887 words |
| Inscriptions, the continent `2026.12.27-1` | 155 KB | 155 inscriptions, 302 words |

These three are the Proto-Germanic set. [Get the data](/docs/start/data/) lists the packs of the other languages.

[Get the data](/docs/start/data/) explains the download.

## Small and still quick

The dictionary holds hundreds of thousands of words in under 5 MB, and nothing is left out. This works because

- each text is stored once, however often it is used,
- shared branches of the family trees are stored once too,
- the indexes for search are packed so that they can be searched without unpacking,
- everything else is compressed in small blocks, and only the blocks that a question needs are unpacked.

So a pack does not have to be loaded into memory as a whole before the first answer. The full dictionary opens in about two milliseconds on a laptop.

## The layout

For those who want to look inside:

| Part | Content |
| --- | --- |
| Header | 32 bytes, beginning with `WURDAPK` and a zero byte, then the format version |
| Directory | One line for each section, with its place, size and SHA-256 checksum |
| Texts, entries, forms, etymology, descendants, sources, reviews | The data, in blocks of up to 32 KiB compressed with zstd |
| Indexes | By ID, headword, form, English word and rune key |
| Name parts and spellings | In newer releases |

The format has a main version and a small one. A higher small version only adds things, so older programs can still read the pack. A higher main version is refused with a clear error.

Inscription packs are a separate, simpler format with their own version.

## Two checks

**Is it complete?** Every section has a SHA-256 checksum. A damaged file is refused when it is opened.

**Is it genuine?** Release packs are signed with [minisign](https://jedisct1.github.io/minisign/), an Ed25519 signature in a small file next to the pack. The command line checks it by itself. In your own program you call [`verify`](/docs/reference/verify/) before you open the pack.

The public key is in the program and [in the repository](https://github.com/wurdanet/wurda/blob/main/docs/wurda-release.pub).

## Which version did I use?

Every answer can be traced to its data. `wurda info` and [`info`](/docs/reference/info/) list the versions of the packs and of the rules. An answer with a label also says which inscriptions it was checked against.

## Make your own

You can build a pack from your own word list or from a Wiktionary extract. The [authoring commands](/docs/cli/authoring/) show how.
