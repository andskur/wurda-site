---
title: Swift
description: Use the wurda-swift package in an app for iPhone, Mac or Apple Watch.
---

[`wurda-swift`](https://github.com/wurdanet/wurda-swift) wraps the engine for Apple systems.

| System | From version | Chips |
| --- | --- | --- |
| iOS | 16.0 | arm64, and arm64 or x86-64 in the simulator |
| macOS | 13.0 | arm64 and x86-64 |
| watchOS | 27.0 | arm64 |

watchOS starts at 27 because earlier versions also run on watches with `arm64_32` chips, and stable Rust has no build for those.

## Add the package

In Xcode, or in `Package.swift`:

```swift
dependencies: [
    .package(url: "https://github.com/wurdanet/wurda-swift", from: "0.13.0"),
]
```

## Add the data

The package contains no data. Add the [packs](/docs/start/data/) and their `.minisig` files to the resources of your app, then open them:

```swift
import Foundation
import Wurda

guard let lexiconURL = Bundle.main.url(forResource: "wurda-lexicon-gem-pro-2026.10.01-3", withExtension: "wpk") else {
    fatalError("Missing lexicon pack")
}
let inscriptionsURL = Bundle.main.url(forResource: "wurda-inscriptions-2026.12.20-1", withExtension: "wpk")

let wurda = try Wurda(lexicon: lexiconURL, inscriptions: inscriptionsURL)
let hits = try wurda.search(SearchRequest(query: "wolf", limit: 3))
let runes = try wurda.write(WriteRequest(textOrId: "wulfaz"))
```

This checks each signature before it opens a pack. A missing or wrong signature throws a `WurdaError` with the code `.signature`. While you develop, `verify: .developmentOnly` accepts packs without a signature.

## Several inscription packs

Open packs from their bytes with `Wurda(packs:inscriptions:)`, which takes a list. This way checks only the inside of the packs, so check the signatures first with `Wurda.verifyPack(_:signature:)`.

```swift
let wurda = try Wurda(packs: [lexicon], inscriptions: [scandinavia, continent])
```

## Download data in the app

Check a downloaded pack with `Wurda.verifyPack(_:signature:)` or `Wurda.verifyRelease(manifest:manifestSig:pack:packSig:)` before you store it. A good place for it is a folder in Application Support.

## Everything else

The methods have the names in [this table](/docs/code/overview/#what-you-can-ask), and errors are thrown as `WurdaError`. Checking verse has no method of its own yet. The general method `json` reaches it and returns [the JSON answer](/docs/cli/json/) as text:

```swift
let answer = wurda.json("metre", #"{"text": "ek hlewagastiz holtijaz / horna tawido"}"#)
```
