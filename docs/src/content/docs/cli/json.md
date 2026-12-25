---
title: JSON output
description: The JSON envelope that every wurda command prints with the --json option.
---

Add `--json` to any command, and it prints one JSON object. The browser and Swift libraries return the same object, so what you learn here works there too.

```console
$ wurda --json analyse swerdamaz
{
  "format": 1,
  "wurda": "0.7.0",
  "command": "analyse",
  "ok": true,
  "result": {
    "form": "swerdamaz",
    "analyses": [
      {
        "entry_id": "gem-pro/swerda-1",
        "lemma": "swerdą",
        "class": "noun.a.n",
        "slot": "Case=Dat|Number=Plur",
        "source": "pack",
        "score": 1000000,
        "undone_rules": [],
        "label": {
          "kind": "reconstructed",
          "inscriptions": [],
          "checked_against": "2026.12.20-1"
        }
      }
    ]
  },
  "error": null
}
```

| Field | Meaning |
| --- | --- |
| `format` | Version of this layout, now 1 |
| `wurda` | Version of Wurda |
| `command` | The command that answered |
| `ok` | `true` if it worked |
| `result` | The answer, or `null` after an error |
| `error` | `null`, or what went wrong |

## When something goes wrong

`error` has a fixed code for programs, a sentence for people, and details. Fields that do not apply are `null`.

```console fails
$ wurda --json forms ab
{
  "format": 1,
  "wurda": "0.7.0",
  "command": "forms",
  "ok": false,
  "result": null,
  "error": {
    "code": "invalid_input",
    "message": "ambiguous lemma 'ab'; specify an entry ID (gem-pro/ab-1, gem-pro/ab-2)",
    "details": {
      "pack_code": null,
      "field": "id_or_lemma",
      "limit": null,
      "id": null,
      "character": null,
      "sound": null,
      "profile": null,
      "span": null,
      "candidates": [
        "gem-pro/ab-1",
        "gem-pro/ab-2"
      ],
      "detail": null
    }
  }
}
```

Here the headword has two entries, and `candidates` lists them. [Exit codes and errors](/docs/cli/errors/) has all codes. Even a mistake in the options gives you a JSON object when `--json` is there.

## The label

Words, forms and spellings carry a `label`:

| Field | Meaning |
| --- | --- |
| `kind` | `attested`, `reconstructed`, or `mixed` |
| `inscriptions` | The inscriptions behind it, or an empty list |
| `checked_against` | The version of the inscription pack, or `null` if none is loaded |

## Schemas

The layout of every answer is written down as JSON Schema: [envelope.schema.json](https://github.com/andskur/wurda/blob/main/schemas/cli/envelope.schema.json). The requests are in [requests.schema.json](https://github.com/andskur/wurda/blob/main/schemas/cli/requests.schema.json).
