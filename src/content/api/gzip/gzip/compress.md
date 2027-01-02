---
slug: "gzip/gzip/compress"
package: "gzip"
title: "compress"
description: "Wraps data in a single gzip member (RFC 1952). Same as Gzip::compress."
module: "gzip"
kind: "fn"
name: "compress"
signature: "fn compress(Vec<byte> data) -> Result<Vec<byte>, GzipError>"
import: "use gzip::{compress};"
origin: "package"
source: "https://github.com/ardax-corp/coil-gzip/blob/55998e7411b53fdac61d6b9f316fb3cdb6cafc04/src/gzip.coil#L292"
order: 2
---

Wraps `data` in a single gzip member (RFC 1952). Same as [`Gzip::compress`](/packages/gzip/reference/gzip/Gzip/compress).

The body is raw DEFLATE from the [`deflate`](/packages/deflate/reference/deflate) package; the trailer is the
CRC32 and length of `data`.

## Parameters

| Name | Type |
|------|------|
| `data` | `Vec<byte>` |

## Returns

`Result<Vec<byte>, GzipError>`

## Errors

Returns [`GzipError::Invalid`](/packages/gzip/reference/gzip/GzipError#variant-invalid) only if the DEFLATE encoder fails, which it
does not today.

## Examples

```coil
use gzip::{compress, decompress};
use string::{to_bytes, from_bytes};
use tests::assert;
let gz = compress(to_bytes("hello hello hello hello")).ok() ?? Vec::new();
let back = decompress(gz).ok() ?? Vec::new();
assert!((from_bytes(back).ok() ?? "") == "hello hello hello hello");
```

## See also

- [`Gzip::compress`](/packages/gzip/reference/gzip/Gzip/compress)
- [`deflate`](/packages/deflate/reference/deflate)
- [`gzip::GzipError`](/packages/gzip/reference/gzip/GzipError)
- [`decompress`](/packages/gzip/reference/gzip/decompress): Decompresses one gzip member (RFC 1952) and checks its CRC32 and length.
