---
slug: "simd/ult_i8x16"
title: "ult_i8x16"
description: "All bits set for each unsigned less-than lane, zero otherwise."
module: "simd"
kind: "fn"
name: "ult_i8x16"
signature: "fn ult_i8x16(I8x16 a, I8x16 b) -> I8x16"
import: "use simd::{ult_i8x16};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/simd.coil#L851"
order: 59
---

All bits set for each unsigned less-than lane, zero otherwise.

## Parameters

| Name | Type |
|------|------|
| `a` | `I8x16` |
| `b` | `I8x16` |

## Returns

`I8x16`

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
