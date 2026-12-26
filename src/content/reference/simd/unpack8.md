---
slug: "simd/unpack8"
title: "unpack8"
description: "Sign extend each packed lane to int."
module: "simd"
kind: "fn"
name: "unpack8"
signature: "fn unpack8( I8x16 value, ) -> (int, int, int, int, int, int, int, int, int, int, int, int, int, int, int, int)"
import: "use simd::{unpack8};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/simd.coil#L513"
order: 52
---

Sign extend each packed lane to int.

## Parameters

| Name | Type |
|------|------|
| `value` | `I8x16` |

## Returns

`(int, int, int, int, int, int, int, int, int, int, int, int, int, int, int, int)`

## See also

- [`add2`](/docs/reference/simd/add2): Add corresponding lanes, returning (a0 + b0, a1 + b1).
- [`sub2`](/docs/reference/simd/sub2): Subtract corresponding lanes, returning (a0 - b0, a1 - b1).
- [`mul2`](/docs/reference/simd/mul2): Multiply corresponding lanes, returning (a0 * b0, a1 * b1).
- [`div2`](/docs/reference/simd/div2): Divide corresponding lanes, returning (a0 / b0, a1 / b1).
- [`add`](/docs/reference/simd/add): Compute a[i] + b[i] in a fresh vector.
- [`sub`](/docs/reference/simd/sub): Compute a[i] - b[i] in a fresh vector.
- [`mul`](/docs/reference/simd/mul): Compute a[i] * b[i] in a fresh vector.
- [`div`](/docs/reference/simd/div): Compute a[i] / b[i] in a fresh vector.
