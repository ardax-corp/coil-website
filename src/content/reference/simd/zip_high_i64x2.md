---
slug: "simd/zip_high_i64x2"
title: "zip_high_i64x2"
description: "Interleave the high halves, starting with a."
module: "simd"
kind: "fn"
name: "zip_high_i64x2"
signature: "fn zip_high_i64x2(I64x2 a, I64x2 b) -> I64x2"
import: "use simd::{zip_high_i64x2};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/simd.coil#L1677"
order: 96
---

Interleave the high halves, starting with a.

## Parameters

| Name | Type |
|------|------|
| `a` | `I64x2` |
| `b` | `I64x2` |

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
