---
slug: "simd/sub_i32x4"
title: "sub_i32x4"
description: "Lane-wise sub modulo 2^32."
module: "simd"
kind: "fn"
name: "sub_i32x4"
signature: "fn sub_i32x4(I32x4 a, I32x4 b) -> I32x4"
import: "use simd::{sub_i32x4};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/simd.coil#L1453"
order: 82
---

Lane-wise sub modulo 2^32.

## Parameters

| Name | Type |
|------|------|
| `a` | `I32x4` |
| `b` | `I32x4` |

## Returns

`I32x4`

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
