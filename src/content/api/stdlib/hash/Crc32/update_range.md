---
slug: "stdlib/hash/Crc32/update_range"
package: "stdlib"
title: "Crc32::update_range"
description: "Adds the bytes of data from start up to and without end."
module: "hash"
kind: "method"
name: "update_range"
parent: "Crc32"
signature: "pub fn update_range(Vec<byte> data, int start, int end)"
import: "use hash::{Crc32};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/579b776f5235e8fbca1209112ec25abc2758083b/src/hash.coil#L502"
order: 3
---

Adds the bytes of `data` from `start` up to and without `end`.

Called on a `Crc32` value as `value.update_range(…)`.

## Parameters

| Name | Type |
|------|------|
| `data` | `Vec<byte>` |
| `start` | `int` |
| `end` | `int` |

## See also

- [`Crc32`](/packages/stdlib/reference/hash/Crc32): The CRC-32 of gzip, zlib, zip and PNG (ISO 3309) of the data given to it so far.
- [`Crc32::new`](/packages/stdlib/reference/hash/Crc32/new): The checksum of nothing yet.
- [`Crc32::of`](/packages/stdlib/reference/hash/Crc32/of): The checksum of `data`.
- [`Crc32::update`](/packages/stdlib/reference/hash/Crc32/update): Adds `data`.
- [`Crc32::value`](/packages/stdlib/reference/hash/Crc32/value): The checksum, from 0 to 0xffffffff.
