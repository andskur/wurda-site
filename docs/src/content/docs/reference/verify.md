---
title: verifyPack, verifyRelease
description: Check the signature of a data pack before you open it.
---

<!-- Written by tools/reference.py. Change tools/reference_pages.py instead. -->

Checks that a data pack is the one that Wurda released, before you open it. `verifyPack` needs the pack and its signature. `verifyRelease` also checks the list of files in the release, the manifest, and whether your version of Wurda is new enough. Both are functions of the module, so you can call them before you have opened anything.

The public key is built in. [Data packs](/docs/start/data/) says where to get the files.

| Language | Call |
| --- | --- |
| Rust | `wurda::release::verify_pack_signature(…)`, `wurda::release::verify_release_pack(…)` |
| JavaScript | `verifyPack(pack, signature)`, `verifyRelease(manifest, manifestSignature, pack, packSignature)` |
| Swift | `Wurda.verifyPack(_:signature:)`, `Wurda.verifyRelease(…)` |

## Request

| Argument | What it is |
| --- | --- |
| `pack` | The bytes of the `.wpk` file |
| `signature` | The text of its `.minisig` file |
| `manifest` | The bytes of `manifest.json` from the same release |
| `manifestSignature` | The text of its `.minisig` file |

## Example

```js
verifyPack(packBytes, signatureText).result
```

```json
{
  "size": 4766611,
  "sha256": "31629cc663c1408b14a251d6878e9f76ee0de342876592b913d2a5574c0179bd",
  "trusted_comment": "timestamp:1798076818\tfile:wurda-lexicon-gem-pro-2026.10.01-3.wpk",
  "public_key": "RWRTNw/azQLDkqWvKAxDrSRmBa9lweYlKvNClrJCH479SuzZe34o49Oa"
}
```

## Answer

`verifyPack` returns `size`, `sha256`, `trusted_comment` and `public_key`. `verifyRelease` returns:

| Field | Type | Meaning |
| --- | --- | --- |
| `corpus_id` | text | Which collection the pack holds. Left out when there is none. |
| `corpus_label` | text | The name of that collection. Left out when there is none. |
| `data_version` | text | Verified Data version. |
| `min_sdk` | text | Minimum compatible SDK version declared by the manifest. |
| `pack_name` | text | Logical pack name matched inside the manifest. |
| `language` | text | The language code. |
| `format` | text | Binary pack format (`MAJOR.MINOR`). |
| `size` | whole number | Verified pack byte length. |
| `sha256` | text | Verified lowercase hex SHA-256 digest of the pack bytes. |
| `manifest_trusted_comment` | text | Trusted comment embedded in the verified manifest signature. |
| `pack_trusted_comment` | text | Trusted comment embedded in the verified pack signature. |
| `public_key` | text | Base64 Ed25519 minisign public key used for verification. |

A pack that doesn't match its signature gives the error `signature` or `pack_hash`. Don't open it.
