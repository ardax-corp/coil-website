---
slug: "simd/div"
title: "div"
description: "Compute a[i] / b[i] in a fresh vector. Panics if lengths differ."
module: "simd"
kind: "fn"
name: "div"
signature: "fn div(Vec<float> a, Vec<float> b) -> Vec<float>"
import: "use simd::{div};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/simd.coil#L101"
order: 8
---

Compute a[i] / b[i] in a fresh vector. Panics if lengths differ.

## Parameters

| Name | Type |
|------|------|
| `a` | `Vec<float>` |
| `b` | `Vec<float>` |

## Returns

`Vec<float>`

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`iadd2`](/docs/reference/simd/iadd2): Add corresponding lanes modulo 2^64.
