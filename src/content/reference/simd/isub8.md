---
slug: "simd/isub8"
title: "isub8"
description: "Apply isub2 to each consecutive lane pair."
module: "simd"
kind: "fn"
name: "isub8"
signature: "fn isub8(I64x8 a, I64x8 b) -> I64x8"
import: "use simd::{isub8};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/simd.coil#L337"
order: 36
---

Apply isub2 to each consecutive lane pair.

## Parameters

| Name | Type |
|------|------|
| `a` | `I64x8` |
| `b` | `I64x8` |

## Returns

`I64x8`

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
