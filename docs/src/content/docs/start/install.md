---
title: Install the command line
description: Install the wurda command on macOS, Linux or Windows, with an installer, with Cargo, or from source.
---

The `wurda` command runs on macOS, Linux and Windows. Choose one of the three ways below, then [get the data](/docs/start/data/).

## With the installer

On macOS and Linux:

```sh
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/wurdanet/wurda/releases/download/v0.13.0/wurda-installer.sh | sh
```

On Windows, in PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -c "irm https://github.com/wurdanet/wurda/releases/download/v0.13.0/wurda-installer.ps1 | iex"
```

You can also download the program by hand from the [release page](https://github.com/wurdanet/wurda/releases). There are builds for Apple silicon and Intel Macs, for Linux on x86-64 and ARM64, and for Windows on x86-64.

## With Cargo

If you have Rust 1.100.1 or later:

```sh
cargo install wurda --features cli --locked
```

## From source

```sh
git clone https://github.com/wurdanet/wurda.git
cd wurda
cargo build --release --features cli
```

The program is then at `target/release/wurda`. Use `--features authoring` instead of `cli` to add the commands that [build and sign data packs](/docs/cli/authoring/). The downloads from the release page already contain them.

## Check that it works

Writing runes needs no data, so this works at once:

```console
$ wurda translit harjaz --reverse
ᚺᚨᚱᛃᚨᛉ
```

```sh
wurda --version
```

Next: [get the dictionary and the inscriptions](/docs/start/data/).
