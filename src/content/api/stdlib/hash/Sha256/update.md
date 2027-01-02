---
slug: "stdlib/hash/Sha256/update"
package: "stdlib"
title: "Sha256::update"
description: "Adds data."
module: "hash"
kind: "method"
name: "update"
parent: "Sha256"
signature: "pub fn update(Vec<byte> data)"
import: "use hash::{Sha256};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/579b776f5235e8fbca1209112ec25abc2758083b/src/hash.coil#L203"
order: 3
---

Adds `data`.

Called on a `Sha256` value as `value.update(…)`.

## Parameters

| Name | Type |
|------|------|
| `data` | `Vec<byte>` |

## See also

- [`Sha256`](/packages/stdlib/reference/hash/Sha256): A SHA-256 (FIPS 180-4) of the data given to it so far.
- [`Sha256::new`](/packages/stdlib/reference/hash/Sha256/new): The hash of nothing yet.
- [`Sha256::of`](/packages/stdlib/reference/hash/Sha256/of): The hash of `data`.
- [`Sha256::of_file`](/packages/stdlib/reference/hash/Sha256/of_file): The hash of the file at `path`, which is read in pieces.
- [`Sha256::update_range`](/packages/stdlib/reference/hash/Sha256/update_range): Adds the bytes of `data` from `start` up to and without `end`, such as the filled part of a read buffer.
- [`Sha256::update_from`](/packages/stdlib/reference/hash/Sha256/update_from): Adds everything that `r` has until its end, and returns how many bytes that was.
- [`Sha256::digest`](/packages/stdlib/reference/hash/Sha256/digest): The hash as 32 bytes.
- [`Sha256::hex`](/packages/stdlib/reference/hash/Sha256/hex): The hash as 64 lower-case hexadecimal digits.
