---
slug: "simd/div2"
title: "div2"
description: "Divide corresponding lanes, returning (a0 / b0, a1 / b1)."
module: "simd"
kind: "fn"
name: "div2"
signature: "fn div2(F64x2 a, F64x2 b) -> F64x2"
import: "use simd::{div2};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/simd.coil#L34"
order: 4
---

Divide corresponding lanes, returning (a0 / b0, a1 / b1).

## Parameters

| Name | Type |
|------|------|
| `a` | `F64x2` |
| `b` | `F64x2` |

## Returns

`F64x2`

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
- [`iadd2`](/docs/reference/simd/iadd2): Add corresponding lanes modulo 2^64.
