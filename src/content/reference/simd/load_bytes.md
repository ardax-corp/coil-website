---
slug: "simd/load_bytes"
title: "load_bytes"
description: "Read 16 bytes starting at a byte index, least significant byte first."
module: "simd"
kind: "fn"
name: "load_bytes"
signature: "fn load_bytes(Vec<byte> data, int index) -> I64x2"
import: "use simd::{load_bytes};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/simd.coil#L435"
order: 45
---

Read 16 bytes starting at a byte index, least significant byte first.

## Parameters

| Name | Type |
|------|------|
| `data` | `Vec<byte>` |
| `index` | `int` |

## Returns

`I64x2`

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
