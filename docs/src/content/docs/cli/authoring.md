---
title: Build your own packs
description: Commands for building, checking, signing and comparing Wurda data packs.
---

Nine more commands build and check data packs. You need them only if you make data for Wurda. They are part of the downloads from the release page. With Cargo, install them like this:

```sh
cargo install wurda --features authoring --locked
```

| Command | What it does |
| --- | --- |
| `data extract` | Cut one language out of a Wiktionary dump |
| `build lexicon` | Build a dictionary pack |
| `build inscriptions` | Build an inscription pack |
| `validate` | Check source files |
| `diff` | Compare two dictionary packs |
| `sign` | Sign files |
| `verify` | Check signatures and checksums |
| `vectors generate` | Write test answers |
| `vectors check` | Compare the test answers with today's |

## Extract a language

Takes a raw [wiktextract](https://kaikki.org/dictionary/) dump and keeps one language. The same input always gives the same file. It prints two checksums for the build settings.

```sh
wurda data extract --dump raw-wiktextract.jsonl.gz --lang gem-pro --out gem-pro-2026-10-01.jsonl.zst
```

## Build a dictionary

```sh
wurda build lexicon --config repo/config/build.toml --preview \
  --data-version 2026.10.01-1 --build-date 2026-10-30 --out dist
```

It writes the pack, exports as SQLite and JSON Lines, a manifest, checksums and a report. The source folder stays untouched.

| Option | What it does |
| --- | --- |
| `--config FILE` | Build settings, `config/build.toml` by default |
| `--out DIR` | Where to write |
| `--preview` | A trial build, which may contain facts nobody has reviewed |
| `--release` | A release build, which stops if a curated change was not reviewed |
| `--extract FILE` | Use this extract |
| `--data-version V` | Version of the data |
| `--build-date DATE` | Date written into the pack |
| `--prev-pack FILE` | The release before this one, for the report |

A failed build ends with exit code 5. If the extract does not match its checksum in the settings, the code is 6.

## Build an inscription pack

```sh
wurda build inscriptions --corpus inscriptions-repo --lexicon lexicon.wpk \
  --out dist --data-version 2026.12.19-1
```

It checks every inscription against its schema, every link against the dictionary, and every transliteration against the runes. Links that are only proposed are left out. Damaged or uncertain words are listed in the report and do not stop the build.

## Validate

```sh
wurda validate all repo
```

The scope can be `rules`, `tables`, `curated`, `config` or `all`.

## Compare two packs

```sh
wurda diff old.wpk new.wpk --format md
```

`--format json` gives the same report as JSON.

## Sign and verify

```sh
wurda sign dist/lexicon.wpk dist/manifest.json --key /path/to/release.key
wurda verify dist/manifest.json --pubkey /path/to/release.pub --require-packs
wurda verify --unsigned dist/lexicon.wpk
```

`sign` writes a `.minisig` file next to each file and asks for the password of the key. It refuses to run in continuous integration, or with a key that lies inside a git repository.

`verify` uses the built-in Wurda key unless you give another. `--unsigned` checks only the checksums. `--require-packs` fails if a pack in the manifest is missing. [How releases are signed](https://github.com/wurdanet/wurda/blob/main/docs/signing.md) has the full procedure.

## Test answers

```sh
wurda --pack lexicon.wpk vectors generate tests/vectors/cases --out tests/vectors
wurda --pack lexicon.wpk vectors check tests/vectors
```

These files hold the exact answer to many requests. `check` runs the requests again and fails with exit code 5 if a single byte differs.
