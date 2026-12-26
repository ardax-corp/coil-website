---
slug: "simd/sum_i16x8"
title: "sum_i16x8"
description: "Sum sign-extended lanes, wrapping at 64 bits."
module: "simd"
kind: "fn"
name: "sum_i16x8"
signature: "fn sum_i16x8(I16x8 a) -> int"
import: "use simd::{sum_i16x8};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/simd.coil#L1395"
order: 77
---

Sum sign-extended lanes, wrapping at 64 bits.

## Parameters

| Name | Type |
|------|------|
| `a` | `I16x8` |

## Returns

`int`

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
