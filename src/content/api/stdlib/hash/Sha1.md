---
slug: "stdlib/hash/Sha1"
package: "stdlib"
title: "Sha1"
description: "A SHA-1 (RFC 3174) of the data given to it so far, with the methods of Sha256."
module: "hash"
kind: "class"
name: "Sha1"
signature: "class Sha1"
import: "use hash::{Sha1};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/579b776f5235e8fbca1209112ec25abc2758083b/src/hash.coil#L333"
order: 1
---

A SHA-1 (RFC 3174) of the data given to it so far, with the methods of [`Sha256`](/packages/stdlib/reference/hash/Sha256).

Two inputs with the same SHA-1 can be made on purpose, so it is only for
protocols that ask for it, such as the WebSocket handshake and git objects. Use
[`Sha256`](/packages/stdlib/reference/hash/Sha256) for anything new.

## Associated functions

| Name | Description |
|------|-------------|
| [`new`](/packages/stdlib/reference/hash/Sha1/new) | The hash of nothing yet. |
| [`of`](/packages/stdlib/reference/hash/Sha1/of) | The hash of `data`. |

## Methods

| Name | Description |
|------|-------------|
| [`update`](/packages/stdlib/reference/hash/Sha1/update) | Adds `data`. |
| [`update_range`](/packages/stdlib/reference/hash/Sha1/update_range) | Adds the bytes of `data` from `start` up to and without `end`. |
| [`update_from`](/packages/stdlib/reference/hash/Sha1/update_from) | Adds everything that `r` has until its end, and returns how many bytes that was. |
| [`digest`](/packages/stdlib/reference/hash/Sha1/digest) | The hash as 20 bytes. |
| [`hex`](/packages/stdlib/reference/hash/Sha1/hex) | The hash as 40 lower-case hexadecimal digits. |

## Examples

```coil
use hash::{Sha1};
use tests::assert;
assert!(Sha1::of("abc").hex() == "a9993e364706816aba3e25717850c26c9cd0d89d");
assert!(Sha1::of("abc").digest().len() == 20);
```

## See also

- [`hash::Sha256`](/packages/stdlib/reference/hash/Sha256)
- [`Crc32`](/packages/stdlib/reference/hash/Crc32): The CRC-32 of gzip, zlib, zip and PNG (ISO 3309) of the data given to it so far.
