---
title: Rust
description: Use the wurda crate in a Rust program, with a complete example.
---

```sh
cargo add wurda
```

The crate needs Rust 1.100.1 or later. Without extra features it is only the library: no command line, no files, no network, no clock, and no `unsafe` code. It also builds for `wasm32-unknown-unknown`.

## A complete example

It opens the dictionary with both inscription packs, finds a word, writes it in runes, and handles an error.

```rust title="src/main.rs"
use std::{fs, sync::Arc};
use wurda::{Core, CoreConfig, EntryRequest, SearchRequest, WriteRequest};

fn load(path: &str) -> std::io::Result<Arc<[u8]>> {
    Ok(Arc::from(fs::read(path)?))
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let lexicon = load("wurda-lexicon-gem-pro-2026.10.01-3.wpk")?;
    let config = CoreConfig::new(vec![lexicon]).with_inscriptions_packs(vec![
        load("wurda-inscriptions-2026.12.20-1.wpk")?,
        load("wurda-inscriptions-continental-2026.12.24-2.wpk")?,
    ]);
    let wurda = Core::open(config)?;

    let found = wurda.search(&SearchRequest::new("wolf"))?;
    let wolf = &found.hits[0];
    println!("{} ({})", wolf.lemma, wolf.gloss_preview);

    let runes = wurda.write(&WriteRequest {
        text_or_id: wolf.entry_id.clone(),
        pairing: None,
        separator: None,
        direction: None,
        max_alternatives: 4,
        trace: false,
    })?;
    println!("{}", runes.text);

    let forms = wurda.paradigm(&wolf.entry_id)?;
    println!("{} rows", forms.rows.len());

    match wurda.entry(&EntryRequest {
        id_or_lemma: "nosuchword".into(),
        language: None,
        with_runes: false,
    }) {
        Ok(_) => println!("found"),
        Err(e) => println!("{:?}: {}", e.code, e.message),
    }
    Ok(())
}
```

It prints:

```txt
wulfaz (wolf)
ᚹᚢᛚᚠᚨᛉ
12 rows
NotFound: entry 'nosuchword' not found
```

## Opening

| Function | Use it when |
| --- | --- |
| `Core::open(config)` | You want inscriptions, or your own rules |
| `Core::open_builtin(packs, verify)` | You only need dictionary packs |

`CoreConfig::new(packs)` checks the sections of every pack when it opens. Add inscriptions with `with_inscriptions_pack` for one pack or `with_inscriptions_packs` for several.

Checking the signature is a step of its own. `verify_pack_signature` takes the bytes of a pack and the text of its `.minisig` file. `verify_release_pack` also checks the release list.

`Core` is cheap to clone and safe to share between threads.

## Extra detail

`entry_full`, `attests_full` and `inscription_full` return the same answers with the full text of the inscriptions, and with the place of the word in it.

## Errors

Every call that can fail returns a `WurdaError` with a `code`, a `message` and `details`. The codes are listed under [Exit codes and errors](/docs/cli/errors/). Without an inscription pack, the calls about inscriptions return `NotAvailable`. `check_manifest` and `install_pack` are reserved and return `NotAvailable` as well.

The full list of types is on [docs.rs](https://docs.rs/wurda).
