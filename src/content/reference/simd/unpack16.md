---
slug: "simd/unpack16"
title: "unpack16"
description: "Sign extend each packed lane to int."
module: "simd"
kind: "fn"
name: "unpack16"
signature: "fn unpack16(I16x8 value) -> (int, int, int, int, int, int, int, int)"
import: "use simd::{unpack16};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/simd.coil#L1082"
order: 66
---

Sign extend each packed lane to int.

## Parameters

| Name | Type |
|------|------|
| `value` | `I16x8` |

## Returns

`(int, int, int, int, int, int, int, int)`

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
