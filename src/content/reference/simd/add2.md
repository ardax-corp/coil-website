---
slug: "simd/add2"
title: "add2"
description: "Add corresponding lanes, returning (a0 + b0, a1 + b1)."
module: "simd"
kind: "fn"
name: "add2"
signature: "fn add2(F64x2 a, F64x2 b) -> F64x2"
import: "use simd::{add2};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/simd.coil#L10"
order: 1
---

Add corresponding lanes, returning (a0 + b0, a1 + b1).

## Parameters

| Name | Type |
|------|------|
| `a` | `F64x2` |
| `b` | `F64x2` |

## Returns

`F64x2`

## See also

- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
- [`iadd2`](/docs/reference/simd/iadd2): Add corresponding lanes modulo 2^64.
