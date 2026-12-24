---
slug: "simd/pack16"
title: "pack16"
description: "Truncate each lane to its low 16 bits."
module: "simd"
kind: "fn"
name: "pack16"
signature: "fn pack16((int, int, int, int, int, int, int, int) lanes) -> I16x8"
import: "use simd::{pack16};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/simd.coil#L1072"
order: 65
---

Truncate each lane to its low 16 bits.

## Parameters

| Name | Type |
|------|------|
| `lanes` | `(int, int, int, int, int, int, int, int)` |

## Returns

`I16x8`

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
