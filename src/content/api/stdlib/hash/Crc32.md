---
slug: "stdlib/hash/Crc32"
package: "stdlib"
title: "Crc32"
description: "The CRC-32 of gzip, zlib, zip and PNG (ISO 3309) of the data given to it so far."
module: "hash"
kind: "class"
name: "Crc32"
signature: "class Crc32"
import: "use hash::{Crc32};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/579b776f5235e8fbca1209112ec25abc2758083b/src/hash.coil#L478"
order: 2
---

The CRC-32 of gzip, zlib, zip and PNG (ISO 3309) of the data given to it so far.

It finds damage by accident, not on purpose. The polynomial is 0xEDB88320
(reflected), with all ones to begin with and an inverted result; the CRC-32 of
nothing is 0.

## Associated functions

| Name | Description |
|------|-------------|
| [`new`](/packages/stdlib/reference/hash/Crc32/new) | The checksum of nothing yet. |
| [`of`](/packages/stdlib/reference/hash/Crc32/of) | The checksum of `data`. |

## Methods

| Name | Description |
|------|-------------|
| [`update`](/packages/stdlib/reference/hash/Crc32/update) | Adds `data`. |
| [`update_range`](/packages/stdlib/reference/hash/Crc32/update_range) | Adds the bytes of `data` from `start` up to and without `end`. |
| [`value`](/packages/stdlib/reference/hash/Crc32/value) | The checksum, from 0 to 0xffffffff. |

## Examples

```coil
use hash::{Crc32};
use tests::assert;
assert!(Crc32::of("123456789").value() == 0xcbf43926);
let c = Crc32::new();
c.update("12345");
c.update("6789");
assert!(c.value() == 0xcbf43926);
```

## See also

- [`Sha256`](/packages/stdlib/reference/hash/Sha256): A SHA-256 (FIPS 180-4) of the data given to it so far.
- [`Sha1`](/packages/stdlib/reference/hash/Sha1): A SHA-1 (RFC 3174) of the data given to it so far, with the methods of `Sha256`.
