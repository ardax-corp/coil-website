---
slug: "stdlib/hash/Sha1/new"
package: "stdlib"
title: "Sha1::new"
description: "The hash of nothing yet."
module: "hash"
kind: "static method"
name: "new"
parent: "Sha1"
signature: "pub static fn new() -> Sha1"
import: "use hash::{Sha1};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/579b776f5235e8fbca1209112ec25abc2758083b/src/hash.coil#L343"
order: 0
---

The hash of nothing yet.

## Returns

`Sha1`

## See also

- [`Sha1`](/packages/stdlib/reference/hash/Sha1): A SHA-1 (RFC 3174) of the data given to it so far, with the methods of `Sha256`.
- [`Sha1::of`](/packages/stdlib/reference/hash/Sha1/of): The hash of `data`.
- [`Sha1::update`](/packages/stdlib/reference/hash/Sha1/update): Adds `data`.
- [`Sha1::update_range`](/packages/stdlib/reference/hash/Sha1/update_range): Adds the bytes of `data` from `start` up to and without `end`.
- [`Sha1::update_from`](/packages/stdlib/reference/hash/Sha1/update_from): Adds everything that `r` has until its end, and returns how many bytes that was.
- [`Sha1::digest`](/packages/stdlib/reference/hash/Sha1/digest): The hash as 20 bytes.
- [`Sha1::hex`](/packages/stdlib/reference/hash/Sha1/hex): The hash as 40 lower-case hexadecimal digits.
