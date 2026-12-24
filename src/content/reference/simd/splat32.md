---
slug: "simd/splat32"
title: "splat32"
description: "Broadcast the low 32 bits to four packed lanes in two words. Each word holds two copies, including the sign bit."
module: "simd"
kind: "fn"
name: "splat32"
signature: "fn splat32(int x) -> I64x2"
import: "use simd::{splat32};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/simd.coil#L186"
order: 20
---

Broadcast the low 32 bits to four packed lanes in two words. Each word holds two copies, including the sign bit.

## Parameters

| Name | Type |
|------|------|
| `x` | `int` |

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
