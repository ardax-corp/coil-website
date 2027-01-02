---
slug: "stdlib/hash/Sha1/update_from"
package: "stdlib"
title: "Sha1::update_from"
description: "Adds everything that r has until its end, and returns how many bytes that was."
module: "hash"
kind: "method"
name: "update_from"
parent: "Sha1"
signature: "pub fn update_from<R: Read>(R r) -> Result<int, IoError>"
import: "use hash::{Sha1};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/579b776f5235e8fbca1209112ec25abc2758083b/src/hash.coil#L388"
order: 4
---

Adds everything that `r` has until its end, and returns how many bytes that was.

Called on a `Sha1` value as `value.update_from(…)`.

## Parameters

| Name | Type |
|------|------|
| `r` | `R` |

## Returns

`Result<int, IoError>`

## Errors

The [`io::IoError`](/docs/reference/io/IoError) of a read that failed.

## See also

- [`io::IoError`](/docs/reference/io/IoError)
- [`Sha1`](/packages/stdlib/reference/hash/Sha1): A SHA-1 (RFC 3174) of the data given to it so far, with the methods of `Sha256`.
- [`Sha1::new`](/packages/stdlib/reference/hash/Sha1/new): The hash of nothing yet.
- [`Sha1::of`](/packages/stdlib/reference/hash/Sha1/of): The hash of `data`.
- [`Sha1::update`](/packages/stdlib/reference/hash/Sha1/update): Adds `data`.
- [`Sha1::update_range`](/packages/stdlib/reference/hash/Sha1/update_range): Adds the bytes of `data` from `start` up to and without `end`.
- [`Sha1::digest`](/packages/stdlib/reference/hash/Sha1/digest): The hash as 20 bytes.
- [`Sha1::hex`](/packages/stdlib/reference/hash/Sha1/hex): The hash as 40 lower-case hexadecimal digits.
