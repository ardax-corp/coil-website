---
slug: "simd/iand8"
title: "iand8"
description: "Apply iand2 to each consecutive lane pair."
module: "simd"
kind: "fn"
name: "iand8"
signature: "fn iand8(I64x8 a, I64x8 b) -> I64x8"
import: "use simd::{iand8};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/simd.coil#L359"
order: 38
---

Apply iand2 to each consecutive lane pair.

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
