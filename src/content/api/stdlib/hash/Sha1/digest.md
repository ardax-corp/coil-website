---
slug: "stdlib/hash/Sha1/digest"
package: "stdlib"
title: "Sha1::digest"
description: "The hash as 20 bytes. More data may still be added after it."
module: "hash"
kind: "method"
name: "digest"
parent: "Sha1"
signature: "pub fn digest() -> Vec<byte>"
import: "use hash::{Sha1};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/579b776f5235e8fbca1209112ec25abc2758083b/src/hash.coil#L400"
order: 5
---

The hash as 20 bytes. More data may still be added after it.

Called on a `Sha1` value as `value.digest(…)`.

## Returns

`Vec<byte>`

## See also

- [`Sha1`](/packages/stdlib/reference/hash/Sha1): A SHA-1 (RFC 3174) of the data given to it so far, with the methods of `Sha256`.
- [`Sha1::new`](/packages/stdlib/reference/hash/Sha1/new): The hash of nothing yet.
- [`Sha1::of`](/packages/stdlib/reference/hash/Sha1/of): The hash of `data`.
- [`Sha1::update`](/packages/stdlib/reference/hash/Sha1/update): Adds `data`.
- [`Sha1::update_range`](/packages/stdlib/reference/hash/Sha1/update_range): Adds the bytes of `data` from `start` up to and without `end`.
- [`Sha1::update_from`](/packages/stdlib/reference/hash/Sha1/update_from): Adds everything that `r` has until its end, and returns how many bytes that was.
- [`Sha1::hex`](/packages/stdlib/reference/hash/Sha1/hex): The hash as 40 lower-case hexadecimal digits.
