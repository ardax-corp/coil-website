---
slug: "simd/store_bytes"
title: "store_bytes"
description: "Store a packed vector in 16 consecutive bytes."
module: "simd"
kind: "fn"
name: "store_bytes"
signature: "fn store_bytes(Vec<byte> data, int index, I64x2 value)"
import: "use simd::{store_bytes};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/simd.coil#L470"
order: 46
---

Store a packed vector in 16 consecutive bytes.

## Parameters

| Name | Type |
|------|------|
| `data` | `Vec<byte>` |
| `index` | `int` |
| `value` | `I64x2` |

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
