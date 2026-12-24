---
slug: "prelude/num/wrapping_mul"
title: "wrapping_mul"
description: "a * b modulo 2^64."
module: "prelude::num"
kind: "fn"
name: "wrapping_mul"
signature: "fn wrapping_mul(int a, int b) -> int"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/builtin_docs/prelude/num.coil#L27"
order: 3
---

`a * b` modulo 2^64.

## Parameters

| Name | Type |
|------|------|
| `a` | `int` |
| `b` | `int` |

## Returns

`int`

## See also

- [`sqrt`](/docs/reference/prelude/num/sqrt): The square root of `x`, correctly rounded: NaN when `x` is negative, `-0.0` for `-0.0`.
- [`wrapping_add`](/docs/reference/prelude/num/wrapping_add): `a + b` modulo 2^64.
- [`wrapping_sub`](/docs/reference/prelude/num/wrapping_sub): `a - b` modulo 2^64.
- [`wrapping_neg`](/docs/reference/prelude/num/wrapping_neg): `-a` modulo 2^64: `INT_MIN` stays `INT_MIN`.
- [`mul_fits`](/docs/reference/prelude/num/mul_fits): Whether `a * b` fits an `int`, so that `a * b` does not panic.
