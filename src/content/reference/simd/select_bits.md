---
slug: "simd/select_bits"
title: "select_bits"
description: "Select bits from yes where mask is set, otherwise from no."
module: "simd"
kind: "fn"
name: "select_bits"
signature: "fn select_bits(I64x2 mask, I64x2 yes, I64x2 no) -> I64x2"
import: "use simd::{select_bits};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/simd.coil#L478"
order: 47
---

Select bits from yes where mask is set, otherwise from no.

## Parameters

| Name | Type |
|------|------|
| `mask` | `I64x2` |
| `yes` | `I64x2` |
| `no` | `I64x2` |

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
