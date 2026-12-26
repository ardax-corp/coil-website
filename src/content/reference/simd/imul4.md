---
slug: "simd/imul4"
title: "imul4"
description: "Apply imul2 to each consecutive lane pair."
module: "simd"
kind: "fn"
name: "imul4"
signature: "fn imul4(I64x4 a, I64x4 b) -> I64x4"
import: "use simd::{imul4};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/simd.coil#L290"
order: 31
---

Apply imul2 to each consecutive lane pair.

## Parameters

| Name | Type |
|------|------|
| `a` | `I64x4` |
| `b` | `I64x4` |

## Returns

`I64x4`

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
