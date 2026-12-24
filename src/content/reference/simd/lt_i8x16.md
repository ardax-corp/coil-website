---
slug: "simd/lt_i8x16"
title: "lt_i8x16"
description: "All bits set for each signed less-than lane, zero otherwise."
module: "simd"
kind: "fn"
name: "lt_i8x16"
signature: "fn lt_i8x16(I8x16 a, I8x16 b) -> I8x16"
import: "use simd::{lt_i8x16};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/simd.coil#L790"
order: 58
---

All bits set for each signed less-than lane, zero otherwise.

## Parameters

| Name | Type |
|------|------|
| `a` | `I8x16` |
| `b` | `I8x16` |

## Returns

`I8x16`

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
