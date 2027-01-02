---
title: Rule files and versions
description: Where Wurda keeps its spelling, inflection and verse rules, how they are versioned, and how to load your own.
---

The rules are plain text files in the TOML format, kept in the repositories of the engines. When an engine is built, its rules are checked against a schema and packed into the program. So they are always there, without any download.

## Where the rules are

| Rules | Repository | Files |
| --- | --- | --- |
| Sounds, scripts, spelling, transliteration, pairings | [wurda-alphabet](https://github.com/wurdanet/wurda-alphabet/tree/main/data) | `sounds.toml`, `scripts/`, `phonology/`, `orthography/`, `translit/`, `pairings.toml` |
| Endings and sound changes | [wurda-morphology](https://github.com/wurdanet/wurda-morphology/tree/main/data) | `gem-pro/nouns.toml`, `adjectives.toml`, `verbs.toml`, `rules.toml`, `names.toml` |
| Stress, staves and metres | [wurda-prosody](https://github.com/wurdanet/wurda-prosody/tree/main/data) | `gem-pro.toml`, `non.toml`, `metres/` |

## Profiles and pairings

Writing a language in a script needs three files, and each can be used again:

- a **phonology profile** for the language and its spelling, such as `gem-pro.wiktionary`
- an **orthography profile** for the script in one period, such as `elder-futhark.early`
- a **transliteration profile** for the script, such as `elder-futhark.standard`

A **pairing** joins them under one name, such as `gem-pro.elder-futhark`. It also holds the standard settings, for example that words run together. [`wurda profiles`](/docs/cli/profiles/) lists them.

## A rule looks like this

This is the rule that leaves out the *n* in *hundaz*, as it stands in the file, without its review mark:

```toml
[[rule]]
id = "eld.nasal-stop"
stage = "cluster"
note = "A nasal directly before a stop is not written."
match = [{ manner = "nasal", place = ["labial", "dental", "alveolar"] }]
right = [{ manner = "stop" }]
action = "delete"
mode = "default"
status = "attested"
sources = ["jhsl-2015-0004", "rundata"]
examples = ["*hundaz as ᚺᚢᛞᚨᛉ", "tune:witadahalaiban"]
```

It says: take a nasal made with the lips or the tip of the tongue, look whether a stop follows on the right, and if so, delete it. `mode` makes it a rule that can be switched off for an [alternative](/docs/engine/writing/#three-kinds-of-rules).

Rules match sounds and their features, never pieces of text. There are no regular expressions, and each rule runs once from left to right, so the result can always be followed.

## Versions

```console lines=2
$ wurda info
wurda 0.13.0 (alphabet 0.6.0, morphology 0.6.0, lexicon 0.9.0)
Rule/table packs: alphabet rules 2026.12.13, morphology tables 2026.12.13
…
```

There are three kinds of version numbers:

| Number | Looks like | Changes when |
| --- | --- | --- |
| Program | `0.13.0` | The code changes |
| Rules | `2026.12.6` | A rule is added or changed |
| Data | `2026.10.01-3` | A new pack is released |

Answers from rules carry the version of the rules. Keep it with a result if you want to repeat it later.

## Your own rules

In Rust you can open Wurda with other rules. Compile them with the `authoring` feature of the engine and pass the bytes:

```rust
use std::path::Path;
use wurda::{Core, CoreConfig, WriteRequest};
use wurda_alphabet::authoring::compile_rule_pack_from_dir;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let rules = compile_rule_pack_from_dir(Path::new("my-rules"), "2026.12.99")?;

    let mut config = CoreConfig::new(vec![]);
    config.alphabet_rules = Some(rules.into());
    let core = Core::open(config)?;

    let word = core.write(&WriteRequest {
        text_or_id: "hundaz".into(),
        pairing: None,
        separator: None,
        direction: None,
        max_alternatives: 0,
        trace: false,
    })?;
    println!("{}", word.text);
    Ok(())
}
```

Here `my-rules` is a copy of the `data` folder of wurda-alphabet, in which `eld.nasal-stop` has `place = ["labial"]`, so that it only drops an *m*. The program prints ᚺᚢᚾᛞᚨᛉ, with the *n*, where the built-in rules give ᚺᚢᛞᚨᛉ.

In `Cargo.toml` you need the engine next to Wurda:

```toml
wurda = "0.7"
wurda-alphabet = { version = "0.1", features = ["authoring"] }
```

`morphology_tables` and `prosody_rules` work the same way. The browser and Swift libraries always use the built-in rules.

A rule file that is damaged or too new is refused when Wurda opens, with the error [`rule_pack` or `table_pack`](/docs/cli/errors/).
