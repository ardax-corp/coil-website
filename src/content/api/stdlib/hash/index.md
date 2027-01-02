---
slug: "stdlib/hash/index"
package: "stdlib"
title: "hash"
description: "The hash module."
module: "hash"
kind: "module"
name: "hash"
origin: "stdlib"
auto: false
order: 18
---

Part of [coil-stdlib](/packages/stdlib), not the compiler. spool projects declare it as their `stdlib` dependency (`spool new` adds it); with plain `coil`, pass `--root` with the `src` of a coil-stdlib checkout.

Import what you use (`use path::*` is not allowed):

```coil
use hash::{Sha256, Sha1};
```

## Types

| Name | Description |
|------|-------------|
| [`Sha256`](/packages/stdlib/reference/hash/Sha256) | A SHA-256 (FIPS 180-4) of the data given to it so far. |
| [`Sha1`](/packages/stdlib/reference/hash/Sha1) | A SHA-1 (RFC 3174) of the data given to it so far, with the methods of [`Sha256`](/packages/stdlib/reference/hash/Sha256). |
| [`Crc32`](/packages/stdlib/reference/hash/Crc32) | The CRC-32 of gzip, zlib, zip and PNG (ISO 3309) of the data given to it so far. |

## Constants

| Name | Description |
|------|-------------|
| [`BLOCK`](/packages/stdlib/reference/hash/BLOCK) | What a block is for SHA-1 and SHA-256, in bytes. |
| [`PIECE`](/packages/stdlib/reference/hash/PIECE) | How much of a stream is read at a time. |
