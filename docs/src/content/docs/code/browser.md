---
title: Browser and Node.js
description: Build the Wurda WebAssembly module and use it from JavaScript or TypeScript.
---

The engine compiles to WebAssembly, with types for TypeScript. The [web app](https://app.wurda.net) runs on it. You build the module from source.

## Build it

You need Rust 1.100.1 and `wasm-bindgen-cli` 0.2.130.

```sh
git clone https://github.com/wurdanet/wurda.git
cd wurda
rustup target add wasm32-unknown-unknown
cargo install --locked wasm-bindgen-cli --version 0.2.130

cargo build --manifest-path wasm/Cargo.toml --target-dir target --locked --release --target wasm32-unknown-unknown
```

For the browser:

```sh
wasm-bindgen --target web --out-dir target/wasm-pkg/web target/wasm32-unknown-unknown/release/wurda_wasm.wasm
cp wasm/types.d.ts target/wasm-pkg/web/types.d.ts
```

For Node.js, use `--target nodejs` and the folder `nodejs` instead.

## In Node.js

```js title="wolf.mjs"
import fs from "node:fs";
import { Wurda, verifyPack } from "./wurda_wasm.js";

const file = "wurda-lexicon-gem-pro-2026.10.01-3.wpk";
const pack = new Uint8Array(fs.readFileSync(file));

const check = verifyPack(pack, fs.readFileSync(`${file}.minisig`, "utf8"));
if (!check.ok) throw new Error(check.error.message);

const wurda = new Wurda([pack]);

const found = wurda.search({ query: "wolf", limit: 3 });
for (const hit of found.result.hits) {
  console.log(hit.lemma, hit.gloss_preview, hit.label.kind);
}

console.log(wurda.write({ text_or_id: "wulfaz" }).result.text);
```

It prints:

```txt
wulfaz wolf reconstructed
frekô wolf reconstructed
wargaz wolf reconstructed
ᚹᚢᛚᚠᚨᛉ
```

## In the browser

Load the module once, then fetch the pack from your own site:

```js
import init, { Wurda } from "./wurda_wasm.js";

await init();
const bytes = await (await fetch("/packs/lexicon.wpk")).arrayBuffer();
const wurda = new Wurda([new Uint8Array(bytes)]);
```

A long search can hold up the page, so the web app runs the engine in a worker.

## With inscriptions

```js
const wurda = Wurda.withInscriptionsPacks([lexicon], [scandinavia, continent]);

const comb = wurda.inscription("DR 207");
const carved = wurda.attestations("gem-pro/harjaz-1");
```

## Answers and errors

Every method returns the same object as the command line with [`--json`](/docs/cli/json/). Look at `ok` first. A question that fails does not throw:

```js
const answer = wurda.entry({ id_or_lemma: "nosuchword" });
answer.ok;          // false
answer.error.code;  // "not_found"
```

A headword with several entries is not an error in `entry`. Then `result` has the list `ambiguous` instead of `found`.

The names of the dividers in `write` differ from the command line: `"single-dot"` and `"double-dot"` instead of `dot` and `double`.
